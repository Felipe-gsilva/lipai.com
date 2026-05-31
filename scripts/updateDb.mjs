import fs from 'fs';

const dbPath = 'src/data/database.ts';
let db = fs.readFileSync(dbPath, 'utf8');

const teamContent = fs.readFileSync('teamData.ts', 'utf8');

// Replace teamData
const teamRegex = /export const teamData: TeamMember\[\] = \[[\s\S]*?\];/;
db = db.replace(teamRegex, teamContent.trim());

fs.writeFileSync(dbPath, db);
console.log('database.ts updated with teamData');
