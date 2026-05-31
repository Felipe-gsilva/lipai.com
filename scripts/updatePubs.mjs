import fs from 'fs';

const dbPath = 'src/data/database.ts';
let db = fs.readFileSync(dbPath, 'utf8');

const pubsContent = fs.readFileSync('pubsData.ts', 'utf8');

// The original mock data probably has a publicationsData array, let's find and replace it
const pubsRegex = /export const publicationsData: Publication\[\] = \[[\s\S]*?\];/;
db = db.replace(pubsRegex, pubsContent.trim());

fs.writeFileSync(dbPath, db);
console.log('database.ts updated with publicationsData');
