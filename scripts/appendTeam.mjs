import fs from 'fs';

const newMembers = [
  {
    id: 'team-new-1',
    name: 'Gabriel Martins Brum',
    role: 'Scientific Initiation Student',
    category: 'Undergraduate Students',
    affiliation: 'UNESP - Ibilce',
    bio: 'Email: g.brum@unesp.br\\nLattes: http://lattes.cnpq.br/4932630202732874',
    imageUrl: 'https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=400&q=80'
  },
  {
    id: 'team-new-2',
    name: 'Felipe Gomes da Silva',
    role: 'Scientific Initiation Student',
    category: 'Undergraduate Students',
    affiliation: 'UNESP - Ibilce',
    bio: 'Email: felipe.gomes-silva@unesp.br\\nLattes: https://lattes.cnpq.br/0558727786432116',
    imageUrl: 'https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=400&q=80'
  },
  {
    id: 'team-new-3',
    name: 'Matheus Thomé da Silva',
    role: 'Scientific Initiation Student',
    category: 'Undergraduate Students',
    affiliation: 'UNESP - Ibilce',
    bio: 'Email: matheus.thome@unesp.br\\nLattes: http://lattes.cnpq.br/6911813099802191',
    imageUrl: 'https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=400&q=80'
  },
  {
    id: 'team-new-4',
    name: 'Matheus Henrique Ribeiro Cardoso',
    role: 'Scientific Initiation Student',
    category: 'Undergraduate Students',
    affiliation: 'UFU - FACOM',
    bio: 'Email: matheus.cardoso@ufu.br\\nLattes: https://lattes.cnpq.br/1829895129933155',
    imageUrl: 'https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=400&q=80'
  },
  {
    id: 'team-new-5',
    name: 'Vicente Buzo Frias',
    role: 'Scientific Initiation Student',
    category: 'Undergraduate Students',
    affiliation: 'UNESP - Ibilce',
    bio: 'Email: vicente.frias@unesp.br\\nLattes: http://lattes.cnpq.br/8835663863344182',
    imageUrl: 'https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=400&q=80'
  },
  {
    id: 'team-new-6',
    name: 'Gustavo dos Santos Ferreira',
    role: 'MSc Student',
    category: 'MSc Students',
    affiliation: 'UNIFESP',
    bio: 'Email: gsferreira16@unifesp.br\\nLattes: http://lattes.cnpq.br/4250913877020693',
    imageUrl: 'https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=400&q=80'
  },
  {
    id: 'team-new-7',
    name: 'Luiz Fernando Segato dos Santos',
    role: 'Student',
    category: 'Undergraduate Students',
    affiliation: 'LIPAI',
    bio: 'Email: luiz.segato@unesp.br',
    imageUrl: 'https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=400&q=80'
  },
  {
    id: 'team-new-8',
    name: 'Thiago Leal Pozait',
    role: 'MSc Student',
    category: 'MSc Students',
    affiliation: 'UNESP - Ibilce',
    bio: 'Email: thiago.pozati@unesp.br\\nLattes: http://lattes.cnpq.br/9329811091261080',
    imageUrl: 'https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=400&q=80'
  },
  {
    id: 'team-new-9',
    name: 'Sérgio Augusto Pelicano Junior',
    role: 'PhD Student',
    category: 'PhD Students',
    affiliation: 'UNESP - Ibilce',
    bio: 'Email: s.pelicano@unesp.br\\nLattes: https://lattes.cnpq.br/5831002627296597',
    imageUrl: 'https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=400&q=80'
  },
  {
    id: 'team-new-10',
    name: 'Bianca Lançoni de Oliveira Garcia',
    role: 'PhD Student',
    category: 'PhD Students',
    affiliation: 'UNESP - Ibilce',
    bio: 'Email: bianca.lanconi@unesp.br\\nLattes: http://lattes.cnpq.br/7718917049966895',
    imageUrl: 'https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=400&q=80'
  }
];

const dbPath = 'src/data/database.ts';
let db = fs.readFileSync(dbPath, 'utf8');

const regex = /export const teamData: TeamMember\[\] = \[([\s\S]*?)\];/;
const match = db.match(regex);

if (match) {
  let existingContent = match[1];
  
  // Format the new members
  const newMembersFormatted = newMembers.map(m => {
    return `  {
    id: '${m.id}',
    name: '${m.name}',
    role: '${m.role}',
    category: '${m.category}',
    affiliation: '${m.affiliation}',
    bio: '${m.bio}',
    imageUrl: '${m.imageUrl}'
  }`;
  }).join(',\\n');
  
  // Remove Wagner Lopes Cardozo from old to avoid duplication if we want
  // Wait, I will just append them.
  let replacement = existingContent.replace(/\\s+$/, '') + ',\\n' + newMembersFormatted + '\\n';
  
  db = db.replace(regex, 'export const teamData: TeamMember[] = [\\n' + replacement + '];');
  fs.writeFileSync(dbPath, db);
  console.log('Appended new members to teamData.');
}
