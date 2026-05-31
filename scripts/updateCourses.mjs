import fs from 'fs';

const dbPath = 'src/data/database.ts';
let db = fs.readFileSync(dbPath, 'utf8');

const courseContent = fs.readFileSync('coursesData.ts', 'utf8');

// Replace coursesData
const courseRegex = /export const coursesData: CourseItem\[\] = \[[\s\S]*?\];/;
db = db.replace(courseRegex, courseContent.trim());

fs.writeFileSync(dbPath, db);
console.log('database.ts updated with coursesData');
