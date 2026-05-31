import fs from 'fs';

const raw = JSON.parse(fs.readFileSync('../lipai_scraped_data/scientific-journals.json', 'utf8')).text;

const lines = raw.split('\n').map(l => l.trim()).filter(l => l.length > 50 && l.includes('('));

const publications = lines.map((line, idx) => {
  // Very rough parsing of APA-like citation
  // Example: Pereira, D. C., ... & Nascimento, M. Z. (2026). Evaluation of fractal descriptors... Biomedical Signal Processing and Control, 112, 108393. https://doi...
  const yearMatch = line.match(/\((\d{4})\)\./);
  const year = yearMatch ? parseInt(yearMatch[1]) : new Date().getFullYear();
  
  let authors = '';
  let title = '';
  let source = '';
  let link = '';
  
  if (yearMatch) {
    const parts = line.split(yearMatch[0]);
    authors = parts[0].trim();
    const rest = parts[1].trim();
    const restParts = rest.split('. ');
    title = restParts[0] || '';
    source = restParts.slice(1).join('. ').split('https://')[0].trim();
    
    if (line.includes('https://doi.org')) {
      link = 'https://doi.org' + line.split('https://doi.org')[1].split(' ')[0];
    }
  } else {
    title = line;
  }

  return `  {
    id: 'pub-${idx + 1}',
    authors: '${authors.replace(/'/g, "\\'")}',
    title: '${title.replace(/'/g, "\\'")}',
    source: '${source.replace(/'/g, "\\'")}',
    year: ${year},
    type: 'Journal',
    link: '${link}'
  }`;
});

fs.writeFileSync('pubsData.ts', 'export const publicationsData: Publication[] = [\n' + publications.join(',\n') + '\n];\n');
console.log('Generated pubsData.ts');
