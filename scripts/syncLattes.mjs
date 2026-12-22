// Syncs public Lattes CV data for every team member that lists a `lattes` URL.
//
//   npm run sync:lattes            # refresh every member
//   npm run sync:lattes -- <id>…   # refresh only the given 16-digit Lattes IDs
//
// Reads the IDs from src/data/team.ts and writes src/data/lattes.generated.json, which
// the profile page (PersonPage) merges with the hand-written data in team.ts.
//
// This runs at build/maintenance time on purpose: the CNPq API sends no CORS headers,
// so the browser cannot call it directly (only the photo works, as a plain <img>).
// The API is the one behind https://busca-cv-lattes.cnpq.br and is not officially
// documented, so every field is read defensively and a failed member keeps its
// previously synced data.

import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TEAM_FILE = path.join(ROOT, 'src/data/team.ts');
const OUT_FILE = path.join(ROOT, 'src/data/lattes.generated.json');
const API = 'https://busca-cv-lattes-api.cnpq.br/busca-textual-api/v1/busca-curriculo/cv';
const DELAY_MS = 400;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const request = async (url, accept) => {
  const res = await fetch(url, {
    headers: { Accept: accept, 'User-Agent': 'lattes-sync' },
    signal: AbortSignal.timeout(60_000),
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} — ${url}`);
  return res.text();
};

const decodeEntities = (value) => {
  let out = value;
  // Lattes double-encodes some fields ("&amp;amp;#10;"), so decode until stable.
  for (let i = 0; i < 4; i++) {
    const next = out
      .replace(/&amp;/g, '&')
      .replace(/&quot;/g, '"')
      .replace(/&apos;/g, "'")
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)));
    if (next === out) break;
    out = next;
  }
  return out.replace(/\s+/g, ' ').trim();
};

/** Returns the attribute maps of every `<tag …>` element in a flat Lattes XML section. */
const elements = (xml, tags) => {
  const found = [];
  const re = /<([A-Z][A-Z-]*)\s([^<>]*?)\/?>/g;
  for (let m = re.exec(xml); m; m = re.exec(xml)) {
    if (!tags.includes(m[1])) continue;
    const attrs = {};
    for (const [, key, val] of m[2].matchAll(/([A-Z][A-Z0-9-]*)="([^"]*)"/g)) {
      attrs[key] = decodeEntities(val);
    }
    found.push({ tag: m[1], attrs });
  }
  return found;
};

const DEGREES = {
  'LIVRE-DOCENCIA': 'Habilitation (Livre-docência)',
  'POS-DOUTORADO': 'Postdoctoral research',
  DOUTORADO: 'PhD',
  MESTRADO: 'MSc',
  'MESTRADO-PROFISSIONALIZANTE': 'Professional MSc',
  ESPECIALIZACAO: 'Specialization',
  'APERFEICOAMENTO': 'Professional development',
  'RESIDENCIA-MEDICA': 'Medical residency',
  GRADUACAO: 'BSc',
  'CURSO-TECNICO-PROFISSIONALIZANTE': 'Technical degree',
};

const toYear = (value) => (/^\d{4}$/.test(value ?? '') ? Number(value) : undefined);

const parseEducation = (xml) =>
  elements(xml ?? '', Object.keys(DEGREES))
    .map(({ tag, attrs }) => {
      const start = toYear(attrs['ANO-DE-INICIO']);
      const end = toYear(attrs['ANO-DE-CONCLUSAO']) ?? toYear(attrs['ANO-DE-OBTENCAO-DO-TITULO']);
      return {
        degree: DEGREES[tag],
        course: attrs['NOME-CURSO-INGLES'] || attrs['NOME-CURSO'] || undefined,
        institution: attrs['NOME-INSTITUICAO'] || undefined,
        start,
        end,
        inProgress: attrs['STATUS-DO-CURSO'] === 'EM_ANDAMENTO' || undefined,
        advisor: attrs['NOME-COMPLETO-DO-ORIENTADOR'] || attrs['NOME-DO-ORIENTADOR'] || undefined,
        title:
          attrs['TITULO-DA-DISSERTACAO-TESE'] ||
          attrs['TITULO-DO-TRABALHO-DE-CONCLUSAO-DE-CURSO'] ||
          attrs['TITULO-DO-TRABALHO'] ||
          attrs['TITULO-DA-MONOGRAFIA'] ||
          undefined,
      };
    })
    .filter((entry) => entry.institution)
    .sort((a, b) => (b.end ?? b.start ?? 9999) - (a.end ?? a.start ?? 9999));

const parseAreas = (xml) => {
  const areas = [];
  for (const { attrs } of elements(xml ?? '', ['AREA-DE-ATUACAO'])) {
    // Most specific level available, preferring the English label.
    const label =
      attrs['NOME-DA-ESPECIALIDADE-INGLES'] ||
      attrs['NOME-DA-ESPECIALIDADE'] ||
      attrs['NOME-DA-SUB-AREA-DO-CONHECIMENTO-INGLES'] ||
      attrs['NOME-DA-SUB-AREA-DO-CONHECIMENTO'] ||
      attrs['NOME-DA-AREA-DO-CONHECIMENTO-INGLES'] ||
      attrs['NOME-DA-AREA-DO-CONHECIMENTO'];
    const clean = label?.replace(/^.*Sub[áa]rea:\s*/i, '').trim();
    if (clean && !areas.includes(clean)) areas.push(clean);
  }
  return areas;
};

const parseAwards = (xml) =>
  elements(xml ?? '', ['PREMIO-TITULO'])
    .map(({ attrs }) => ({
      year: toYear(attrs['ANO-DA-PREMIACAO']),
      title: attrs['NOME-DO-PREMIO-OU-TITULO-INGLES'] || attrs['NOME-DO-PREMIO-OU-TITULO'],
      entity: attrs['NOME-DA-ENTIDADE-PROMOTORA'] || undefined,
    }))
    .filter((award) => award.title)
    .sort((a, b) => (b.year ?? 0) - (a.year ?? 0));

const normalizeName = (value) =>
  value
    .split(',')[0]
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z]+/g, ' ')
    .trim();

/** Same person when one name's words are all contained in the other's. */
const sameName = (a, b) => {
  const [x, y] = [normalizeName(a).split(' '), normalizeName(b).split(' ')];
  return x.every((w) => y.includes(w)) || y.every((w) => x.includes(w));
};

const syncMember = async (id, expectedName) => {
  const raw = await request(`${API}/${id}/estrutura`, 'application/json');
  if (!raw) return null;

  const payload = JSON.parse(raw);
  const cv = typeof payload.cvdoc === 'string' ? JSON.parse(payload.cvdoc) : payload.cvdoc;
  if (!cv) return null;

  const general = cv['DADOS-GERAIS'] ?? {};

  // The Lattes link in team.ts points at somebody else's CV: record only that fact, so
  // the site shows neither this CV nor its photo for the member.
  if (expectedName && general['NOME-COMPLETO'] && !sameName(expectedName, general['NOME-COMPLETO'])) {
    return { name: general['NOME-COMPLETO'], mismatch: true };
  }
  const summary = general['RESUMO-CV'] ?? {};
  const section = async (name) => {
    await sleep(DELAY_MS);
    return request(`${API}/${id}/secao.xml?secao=${name}`, 'application/xml');
  };

  const updated = String(cv['DATA-ATUALIZACAO'] ?? '').match(/^(\d{2})(\d{2})(\d{4})$/);

  return {
    name: general['NOME-COMPLETO'] || undefined,
    updatedAt: updated ? `${updated[3]}-${updated[2]}-${updated[1]}` : undefined,
    orcid: general['ORCID-ID'] || undefined,
    summary: (summary['TEXTO-RESUMO-CV-RH'] ?? '').replace(/\s+/g, ' ').trim() || undefined,
    citationNames: String(general['NOME-EM-CITACOES-BIBLIOGRAFICAS'] ?? '')
      .split(';')
      .map((name) => name.trim())
      .filter(Boolean),
    scholarship: cv.BOLSA?.dscModalidade || undefined,
    education: parseEducation(await section('formacao')),
    areas: parseAreas(await section('areas-atuacao')),
    awards: parseAwards(await section('premios-titulos')),
  };
};

const main = async () => {
  const teamSource = await readFile(TEAM_FILE, 'utf8');
  const only = process.argv.slice(2).filter((arg) => /^\d{16}$/.test(arg));
  // Each `name: '…'` in team.ts is followed, within the same object, by its `lattes: '…'`.
  const names = new Map();
  for (const m of teamSource.matchAll(/name: '([^']+)'(?:(?!\n  \},)[\s\S])*?lattes\.cnpq\.br\/(?:curriculo\/)?(\d{16})/g)) {
    names.set(m[2], m[1]);
  }
  const ids = [...names.keys()].filter((id) => only.length === 0 || only.includes(id));

  let data = {};
  try {
    data = JSON.parse(await readFile(OUT_FILE, 'utf8'));
  } catch {
    // First run: no previous file.
  }

  // Drop members that no longer exist in team.ts (only on a full sync).
  if (only.length === 0) {
    for (const id of Object.keys(data)) if (!ids.includes(id)) delete data[id];
  }

  let failures = 0;
  for (const id of ids) {
    try {
      const entry = await syncMember(id, names.get(id));
      if (entry?.mismatch) {
        data[id] = entry;
        failures += 1;
        console.error(`✗ ${id}  WRONG LINK: team.ts says "${names.get(id)}" but this CV belongs to "${entry.name}"`);
      } else if (entry) {
        data[id] = entry;
        console.log(`✓ ${id}  ${entry.name ?? ''}`);
      } else {
        delete data[id];
        console.warn(`– ${id}  not found on Lattes (${names.get(id)})`);
      }
    } catch (error) {
      failures += 1;
      console.error(`✗ ${id}  ${error.message} (keeping previous data)`);
    }
    await sleep(DELAY_MS);
  }

  const sorted = Object.fromEntries(Object.entries(data).sort(([a], [b]) => a.localeCompare(b)));
  await writeFile(OUT_FILE, `${JSON.stringify(sorted, null, 2)}\n`);
  console.log(`\nWrote ${Object.keys(sorted).length} profiles to ${path.relative(ROOT, OUT_FILE)}`);
  if (failures > 0) process.exitCode = 1;
};

await main();
