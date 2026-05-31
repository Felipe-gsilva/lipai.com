import fs from 'fs';

const raw = JSON.parse(fs.readFileSync('../lipai_scraped_data/team.json', 'utf8')).text;

const lines = raw.split('\n').map(l => l.trim()).filter(l => l.length > 0);

// We need to find the sections
const sections = ['Advisors', 'Students', 'Graduates and post-graduates', 'Partnerships'];

let currentSection = null;
let members = [];
let currentMember = null;

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  
  if (sections.includes(line)) {
    currentSection = line;
    continue;
  }
  
  if (['Skip to main content', 'Skip to navigation', 'LIPAI', 'HomeNewsRepositoryProjectsTeachingTeamJoin us', 'Team', 'Universidade Federal de São Paulo - desde 1933', 'Page updated', 'Report abuse'].includes(line)) {
    continue;
  }

  // A very simple heuristic: if a line is short and doesn't contain common text like email, it's a name.
  // Actually, emails always end a member's block in this dump!
  if (line.includes('@')) {
    if (currentMember) {
      currentMember.email = line;
      // Add member to list and start fresh
      members.push(currentMember);
      currentMember = null;
    }
  } else if (!currentMember) {
    currentMember = {
      name: line,
      section: currentSection,
      bio: []
    };
  } else {
    currentMember.bio.push(line);
  }
}

// Convert to the data format
const mapCategory = (section, bioLines) => {
  if (section === 'Advisors') return 'Leadership';
  if (section === 'Partnerships') return 'Collaborators';
  if (section === 'Graduates and post-graduates') return 'Collaborators'; // or alumni if we had it
  
  const bio = bioLines.join(' ').toLowerCase();
  if (bio.includes('phd')) return 'PhD Students';
  if (bio.includes('master')) return 'MSc Students';
  return 'Undergraduate Students';
};

const getRole = (bioLines) => {
  return bioLines[0] || 'Researcher';
}

const teamData = members.map((m, idx) => {
  return `  {
    id: 'team-${idx + 1}',
    name: '${m.name}',
    role: '${getRole(m.bio).replace(/'/g, "\\'")}',
    category: '${mapCategory(m.section, m.bio)}',
    affiliation: 'LIPAI',
    bio: '${m.bio.join('\\n').replace(/'/g, "\\'")}',
    imageUrl: 'https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=400&q=80'
  }`;
});

fs.writeFileSync('teamData.ts', 'export const teamData: TeamMember[] = [\n' + teamData.join(',\n') + '\n];\n');
console.log('Generated teamData.ts');
