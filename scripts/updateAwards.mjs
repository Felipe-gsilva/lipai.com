import fs from 'fs';

const raw = JSON.parse(fs.readFileSync('../lipai_scraped_data/awards.json', 'utf8')).text;

// Lines that start with a year "20XX."
const lines = raw.split('\n').map(l => l.trim()).filter(l => /^(19|20)\d{2}\./.test(l));

const awards = lines.map((line, idx) => {
  const match = line.match(/^((?:19|20)\d{2})\.\s+(.*?)$/);
  const year = match ? parseInt(match[1]) : 2026;
  const content = match ? match[2] : line;

  // Split by first dash if any to get title vs description
  const dashIndex = content.indexOf('-');
  let title = content;
  let desc = '';
  
  if (dashIndex > 0) {
    title = content.substring(0, dashIndex).trim();
    desc = content.substring(dashIndex + 1).trim();
  }

  return `  {
    id: 'a${idx + 1}',
    title: '${title.replace(/'/g, "\\'")}',
    recepient: 'LIPAI Member',
    year: ${year},
    desc: '${desc.replace(/'/g, "\\'")}'
  }`;
});

const awardsContent = 'export const awardsData: AwardItem[] = [\n' + awards.join(',\n') + '\n];';

const dbPath = 'src/data/database.ts';
let db = fs.readFileSync(dbPath, 'utf8');

const regex = /export const awardsData: AwardItem\[\] = \[[\s\S]*?\];/;
db = db.replace(regex, awardsContent);

fs.writeFileSync(dbPath, db);
console.log('database.ts updated with awardsData');
