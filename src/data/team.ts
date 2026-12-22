export type TeamCategory =
  | 'Leadership'
  | 'Collaborators'
  | 'PhD Students'
  | 'MSc Students'
  | 'Undergraduate Students';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  category: TeamCategory;
  affiliation?: string;
  /** Short summary shown on the People cards (clamped to 3 lines). */
  bio: string;
  /** Extended description for the profile page, one string per paragraph. Falls back to `bio`. */
  about?: string[];
  /** Research interest tags shown on the profile page. */
  interests?: string[];
  /**
   * Explicit portrait (e.g. '/people/jane-doe.jpg'). Optional: when absent the photo is
   * resolved at runtime from the provided profiles (Lattes → GitHub → Google Scholar)
   * and finally falls back to a typographic monogram. See `src/data/people.ts`.
   */
  imageUrl?: string;
  github?: string;
  linkedin?: string;
  lattes?: string;
  orcid?: string;
  scholar?: string;
  website?: string;
  /** Extra "Surname, I. I." forms used to match this member in publication author lists. */
  citationNames?: string[];
  institutionUrl?: string;
  email?: string;
  secondaryEmail?: string;
}

// Active professors, students, and international partnerships of LIPAI
export const teamData: TeamMember[] = [
  // =========================================================================
  // ADVISORS / PROFESSORS (7)
  // =========================================================================
  {
    id: 'team-1',
    name: 'Adriano Barbosa Silva',
    role: 'PhD in Computer Science (UFU)',
    category: 'Leadership',
    affiliation: 'IFSP / UFU',
    bio: 'BSc in Systems Analysis and Development (IFSP); Master and PhD in Computer Science (UFU). Researcher at LIPAI focusing on image processing, computer vision, and artificial intelligence applied to histopathology and healthcare.',
    email: 'adrianobs@gmail.com',
    lattes: 'http://lattes.cnpq.br/7862099925808472',
    linkedin: 'https://www.linkedin.com/in/adriano-b-silva-b093821a6/',
    institutionUrl: 'http://www.ppgco.facom.ufu.br/',
  },
  {
    id: 'team-2',
    name: 'Alessandro Santana Martins',
    role: 'Associate Professor',
    category: 'Leadership',
    affiliation: 'IFTM',
    bio: 'Associate Professor at the Federal Institute of Education, Science and Technology of Triângulo Mineiro (IFTM) and researcher at LIPAI. His work involves interdisciplinary research in artificial intelligence, computer vision, and applied computing.',
    email: 'alessandro@iftm.edu.br',
    lattes: 'http://lattes.cnpq.br/5858025881688783',
    institutionUrl: 'https://iftm.edu.br/',
  },
  {
    id: 'team-21',
    name: 'Guilherme Freire Roberto',
    role: 'Associate Professor',
    category: 'Leadership',
    affiliation: 'UNESP — DCCE / IBILCE',
    bio: 'Associate Professor at the Department of Computer Science and Statistics (DCCE) at São Paulo State University (UNESP — IBILCE, São José do Rio Preto). Holds a BSc and MSc in Computer Science (UNESP) and a PhD in Computer Science (UFU), specializing in percolation features, fractal geometry, machine learning, and medical image analysis.',
    email: 'guilhermefroberto@gmail.com',
    lattes: 'http://lattes.cnpq.br/0038449177338647',
    institutionUrl: 'https://www.ibilce.unesp.br/#!/',
  },
  {
    id: 'team-3',
    name: 'Leandro Alves Neves',
    role: 'Assistant Professor',
    category: 'Leadership',
    affiliation: 'UNESP — DCCE / IBILCE',
    bio: 'Assistant Professor at the Department of Computer Science and Statistics (DCCE) at São Paulo State University (UNESP — IBILCE, São José do Rio Preto). Researcher at LIPAI focusing on digital image processing, machine learning, fractal geometry, and computational intelligence applied to medical images.',
    email: 'leandro.neves@unesp.br',
    secondaryEmail: 'neves.leandro@gmail.com',
    lattes: 'http://lattes.cnpq.br/2139053814879312',
    scholar: 'https://scholar.google.com/citations?user=1V2LaGsAAAAJ&hl=pt-BR&oi=ao',
    institutionUrl: 'https://www.ibilce.unesp.br/#!/',
  },
  {
    id: 'team-4',
    name: 'Marcelo Zanchetta do Nascimento',
    role: 'Full Professor',
    category: 'Leadership',
    affiliation: 'UFU — FACOM',
    bio: 'Full Professor at the Faculty of Computer Science (FACOM) at the Federal University of Uberlândia (UFU) and advisor at LIPAI. His expertise encompasses medical image analysis, pattern recognition, computer vision, and deep learning.',
    email: 'marcelo.nascimento@ufu.br',
    secondaryEmail: 'marcelo.zanchetta@gmail.com',
    lattes: 'http://lattes.cnpq.br/5800175874658088',
    scholar: 'https://scholar.google.com.br/citations?user=qCLjRUFiICAC&hl=pt-BR',
    institutionUrl: 'https://facom.ufu.br/',
  },
  {
    id: 'team-5',
    name: 'Paulo Rogério de Faria, DDS, PhD',
    role: 'Associate Professor',
    category: 'Leadership',
    affiliation: 'UFU — ICBIM',
    bio: 'Associate Professor at the Institute of Biomedical Sciences (Department of Cell Biology, Histology, and Embryology) at the Federal University of Uberlândia (UFU). His research at LIPAI bridges oral pathology, tumor biology, and computational histopathology.',
    email: 'paulo.faria@ufu.br',
    secondaryEmail: 'paulorfaria1976@gmail.com',
    lattes: 'http://lattes.cnpq.br/9929793565253378',
    scholar: 'https://scholar.google.com.br/citations?user=SMjQjqAAAAAJ&hl=pt-BR',
    institutionUrl: 'http://www.icbim.ufu.br/',
  },
  {
    id: 'team-6',
    name: 'Thaína Aparecida Azevedo Tosta',
    role: 'Associate Professor',
    category: 'Leadership',
    affiliation: 'USP — DCM / FFCLRP',
    bio: 'Associate Professor at the Department of Computing and Mathematics (DCM — FFCLRP) at the University of São Paulo (USP). Holds a PhD in Information Engineering (UFABC) and focuses her research on medical image processing, H&E stain normalization, computer vision, and artificial intelligence.',
    email: 'tosta.thaina@gmail.com',
    lattes: 'http://lattes.cnpq.br/4356087560272126',
    scholar: 'https://scholar.google.com.br/citations?user=0P-kEzsAAAAJ&hl=pt-BR&oi=ao',
    institutionUrl: 'https://dcm.ffclrp.usp.br/',
  },

  // =========================================================================
  // STUDENTS (11 from lipai.unifesp.br + 11 additional members)
  // =========================================================================
  {
    id: 'team-7',
    name: 'Anna Clara Medina Roissmann',
    role: 'BSc Student in Computer Science (UNIFESP ICT)',
    category: 'Undergraduate Students',
    affiliation: 'UNIFESP — ICT',
    bio: 'BSc in Science and Technology and BSc Student in Computer Science at UNIFESP ICT. Her research at LIPAI involves deep learning, preprocessing, color normalization in histopathological images, and Open Science systematic reviews.',
    email: 'anna.medina28@unifesp.br',
    lattes: 'https://lattes.cnpq.br/3699840550870215',
    institutionUrl: 'https://www.unifesp.br/campus/sjc/',
  },
  {
    id: 'team-8',
    name: 'Betânia Caroline Silva de Albuquerque',
    role: 'Biomedical Engineering Student (UNIFESP ICT)',
    category: 'Undergraduate Students',
    affiliation: 'UNIFESP — ICT',
    bio: 'BSc in Science and Technology and Biomedical Engineering student at UNIFESP ICT. As a member of LIPAI, she develops deep learning models and Vision Transformers for histological image classification, including prostate cancer analysis.',
    email: 'betania.caroline@unifesp.br',
    institutionUrl: 'https://www.unifesp.br/campus/sjc/',
  },
  {
    id: 'team-9',
    name: 'Daniel Borges Gonçalves',
    role: 'BSc in Computer Science (UFU)',
    category: 'Undergraduate Students',
    affiliation: 'UFU — PPGCO',
    bio: 'BSc in Computer Science from the Federal University of Uberlândia (UFU). Student researcher at LIPAI contributing to interdisciplinary projects in data analysis and intelligent image processing.',
    email: 'danielbgoncalves@ufu.br',
    lattes: 'http://lattes.cnpq.br/2220712879678742',
    institutionUrl: 'http://www.ppgco.facom.ufu.br/',
  },
  {
    id: 'team-10',
    name: 'Danilo César Pereira',
    role: 'PhD Student in Computer Science (UFU)',
    category: 'PhD Students',
    affiliation: 'IFSP / UFU',
    bio: 'BSc in Computer Engineering (UNIFEV), Master of Information Engineering (UFABC), and PhD candidate in Computer Science at UFU. Professor at IFSP (Campinas campus), researching artificial intelligence, polynomial classifiers, XAI, and histopathological image processing.',
    email: 'danilocesarpereira@gmail.com',
    lattes: 'http://lattes.cnpq.br/8221556036771096',
    institutionUrl: 'http://www.ppgco.facom.ufu.br/',
  },
  {
    id: 'team-11',
    name: 'Domingos Lucas Latorre de Oliveira',
    role: 'PhD Student in Computer Science (UFU)',
    category: 'PhD Students',
    affiliation: 'IFSP / UFU',
    bio: 'BSc in Computer Science (FATEC), Master of Information Engineering (UFABC), and PhD candidate in Computer Science at UFU. Professor at IFSP researching computer vision, hybrid CNN-transformer models, and histopathological image segmentation and classification.',
    email: 'domingos.latorre@gmail.com',
    lattes: 'http://lattes.cnpq.br/3326209293690103',
    linkedin: 'https://www.linkedin.com/in/domingos-lucas-latorre/',
    institutionUrl: 'http://www.ppgco.facom.ufu.br/',
  },
  {
    id: 'team-12',
    name: 'Felipe Braga Alves da Silva',
    role: 'BSc Student in Applied Mathematics for Business (USP DCM)',
    category: 'Undergraduate Students',
    affiliation: 'USP — DCM',
    bio: 'Undergraduate student in Applied Mathematics for Business at the University of São Paulo (USP — DCM). Contributes as a student researcher at the Interdisciplinary Laboratory of Image Processing and Analysis (LIPAI).',
    email: 'felipebsilvarp@usp.br',
    lattes: 'http://lattes.cnpq.br/7133534737492297',
    institutionUrl: 'https://dcm.ffclrp.usp.br/',
  },
  {
    id: 'team-13',
    name: 'Gustavo Costa Miranda',
    role: 'BSc in Computer Science (UFU)',
    category: 'Undergraduate Students',
    affiliation: 'UFU — PPGCO',
    bio: 'BSc in Computer Science from the Federal University of Uberlândia (UFU). Student researcher at the Interdisciplinary Laboratory of Image Processing and Analysis (LIPAI).',
    email: 'gustavo.miranda@ufu.br',
    lattes: 'http://lattes.cnpq.br/6655431627472189',
    institutionUrl: 'http://www.ppgco.facom.ufu.br/',
  },
  {
    id: 'team-15',
    name: 'Luana Rodrigues Borges',
    role: 'BSc in Computer Science (UFU)',
    category: 'Undergraduate Students',
    affiliation: 'UFU — PPGCO',
    bio: 'BSc in Computer Science from the Federal University of Uberlândia (UFU), where she participated in the PET Computação group. Conducts research associated with the Interdisciplinary Laboratory of Image Processing and Analysis (LIPAI).',
    email: 'luana.borges1@ufu.br',
    institutionUrl: 'http://www.ppgco.facom.ufu.br/',
  },
  {
    id: 'team-16',
    name: 'Vitória Fernandes Costa Silva',
    role: 'BSc in Computer Science (UFU)',
    category: 'Undergraduate Students',
    affiliation: 'UFU — PPGCO',
    bio: 'BSc in Computer Science from the Federal University of Uberlândia (UFU). Involved with PET Computação and the Interdisciplinary Laboratory of Image Processing and Analysis (LIPAI).',
    email: 'vitoria.fernandes@ufu.br',
    lattes: 'http://lattes.cnpq.br/4600883544057646',
    institutionUrl: 'http://www.ppgco.facom.ufu.br/',
  },
  {
    id: 'team-17',
    name: 'Wagner Lopes Cardozo',
    role: 'MSc Student in Computer Science (UNIFESP ICT)',
    category: 'MSc Students',
    affiliation: 'UNIFESP — PPG-CC',
    bio: 'BSc in Data Science (FATEC Ourinhos) and Master in Computer Science student at UNIFESP ICT. Researcher at LIPAI working on deep learning ensembles and region-of-interest analysis for colorectal histological image classification.',
    email: 'wagner.cardozo@unifesp.br',
    lattes: 'http://lattes.cnpq.br/3618944237090356',
    linkedin: 'https://www.linkedin.com/in/wagner-lopes-cardozo-8b4a031ab',
    institutionUrl: 'https://ppg.unifesp.br/cc/',
  },
  {
    id: 'team-18',
    name: 'Zilliana Sousa Santos de Jesus',
    role: 'MSc Student in Applied Computing (USP DCM)',
    category: 'MSc Students',
    affiliation: 'USP — DCM',
    bio: 'BSc in Business Management Technology (FATEC) and Master in Applied Computing student at the Department of Computing and Mathematics (USP — DCM). Member of the Interdisciplinary Laboratory of Image Processing and Analysis (LIPAI).',
    email: 'zilliana.veg@gmail.com',
    lattes: 'http://lattes.cnpq.br/2508259629077295',
    institutionUrl: 'https://dcm.ffclrp.usp.br/',
  },

  // --- Additional current students maintained in the repository (11) ---
  {
    id: 'team-new-1',
    name: 'Gabriel Martins Brum',
    role: 'Scientific Initiation Student',
    category: 'Undergraduate Students',
    affiliation: 'UNESP — IBILCE',
    bio: 'Computer Science student and software developer at São Paulo State University (UNESP — IBILCE). Engages in academic research and software development, contributing to computer vision and artificial intelligence projects at LIPAI.',
    email: 'g.brum@unesp.br',
    lattes: 'http://lattes.cnpq.br/4932630202732874',
    linkedin: 'https://www.linkedin.com/in/gabrielbrumdev',
    github: 'https://github.com/gabrielmbrum',
  },
  {
    id: 'team-new-2',
    name: 'Felipe Gomes da Silva',
    role: 'Scientific Initiation Student',
    category: 'Undergraduate Students',
    affiliation: 'UNESP — IBILCE',
    bio: 'Undergraduate student in Computer Science at São Paulo State University (UNESP — IBILCE) in São José do Rio Preto. Software developer interested in low-level programming and computer graphics, contributing to LIPAI.',
    email: 'felipe.gomes-silva@unesp.br',
    lattes: 'https://lattes.cnpq.br/0558727786432116',
    github: 'https://github.com/Felipe-gsilva',
  },
  {
    id: 'team-new-3',
    name: 'Matheus Thomé da Silva',
    role: 'Scientific Initiation Student',
    category: 'Undergraduate Students',
    affiliation: 'UNESP — IBILCE',
    bio: 'Computer Science student at São Paulo State University (UNESP — IBILCE) in São José do Rio Preto. Member of the Interdisciplinary Laboratory of Image Processing and Analysis (LIPAI) working on computing and applied image analysis.',
    email: 'matheus.thome@unesp.br',
    lattes: 'http://lattes.cnpq.br/6911813099802191',
  },
  {
    id: 'team-new-4',
    name: 'Matheus Henrique Ribeiro Cardoso',
    role: 'Scientific Initiation Student',
    category: 'Undergraduate Students',
    affiliation: 'UFU — FACOM',
    bio: 'Undergraduate researcher at the Federal University of Uberlândia (UFU — FACOM), engaged with the Interdisciplinary Laboratory of Image Processing and Analysis (LIPAI) in computer science and applied intelligence.',
    email: 'matheus.cardoso@ufu.br',
    lattes: 'https://lattes.cnpq.br/1829895129933155',
  },
  {
    id: 'team-new-5',
    name: 'Vicente Buzo Frias',
    role: 'Scientific Initiation Student',
    category: 'Undergraduate Students',
    affiliation: 'UNESP — IBILCE',
    bio: 'Computer Science student at São Paulo State University (UNESP — IBILCE) in São José do Rio Preto. Participates in research and technological development as a member of LIPAI.',
    email: 'vicente.frias@unesp.br',
    lattes: 'http://lattes.cnpq.br/8835663863344182',
  },
  {
    id: 'team-new-6',
    name: 'Gustavo dos Santos Ferreira',
    role: 'MSc Student',
    category: 'MSc Students',
    affiliation: 'UNIFESP',
    bio: 'Graduate student applying his mathematical background to interdisciplinary research initiatives at the Interdisciplinary Laboratory of Image Processing and Analysis (LIPAI).',
    email: 'gsferreira16@unifesp.br',
    lattes: 'http://lattes.cnpq.br/4250913877020693',
  },
  {
    id: 'team-new-7',
    name: 'Luiz Fernando Segato dos Santos',
    role: 'Researcher / Student',
    category: 'PhD Students',
    affiliation: 'UNESP — IBILCE',
    bio: 'Researcher focusing on data science, multidimensional sample entropy, Enriched-CNNs, and histological image analysis at the Interdisciplinary Laboratory of Image Processing and Analysis (LIPAI).',
    email: 'luiz.segato@unesp.br',
    lattes: 'http://lattes.cnpq.br/6638563602602519',
  },
  {
    id: 'team-new-8',
    name: 'Thiago Leal Pozati',
    role: 'MSc Student',
    category: 'MSc Students',
    affiliation: 'UNESP — IBILCE',
    bio: 'Researcher with experience in applied mathematics and computer science at UNESP (IBILCE). Collaborates with UFU and LIPAI focusing on generative modeling, artificial intelligence, and histological image processing.',
    email: 'thiago.pozati@unesp.br',
    lattes: 'http://lattes.cnpq.br/9329811091261080',
  },
  {
    id: 'team-new-9',
    name: 'Sérgio Augusto Pelicano Junior',
    role: 'PhD Student',
    category: 'PhD Students',
    affiliation: 'UNESP — IBILCE',
    bio: 'Holds a professional master’s degree in Management and Technology in Productive Systems (Centro Paula Souza) and conducts PhD research within LIPAI exploring fractal geometry, GANs, and XAI for histological images.',
    email: 's.pelicano@unesp.br',
    lattes: 'https://lattes.cnpq.br/5831002627296597',
    linkedin: 'https://www.linkedin.com/in/sergiopelicano',
  },
  {
    id: 'team-new-10',
    name: 'Bianca Lançoni de Oliveira Garcia',
    role: 'PhD Student',
    category: 'PhD Students',
    affiliation: 'UNESP — IBILCE',
    bio: 'Computer Science graduate from São Paulo State University (UNESP). Her PhD research at LIPAI focuses on artificial intelligence, generative adversarial networks (GANs), XAI, and histopathological image analysis.',
    email: 'bianca.lanconi@unesp.br',
    lattes: 'http://lattes.cnpq.br/7718917049966895',
  },

  {
    id: 'team-new-11',
    name: 'Matheus Gomes Andreaça',
    role: 'Scientific Initiation Student',
    category: 'Undergraduate Students',
    affiliation: 'UNESP — IBILCE',
    bio: 'Undergraduate researcher at São Paulo State University (UNESP). His scientific initiation at LIPAI covers the identification, segmentation, and feature extraction of retinal images.',
    email: 'matheus.andreaca@unesp.br',
    lattes: 'https://lattes.cnpq.br/7291747873099876',
  },

  // =========================================================================
  // INTERNATIONAL PARTNERSHIPS / COLLABORATORS (3)
  // =========================================================================
  {
    id: 'team-32',
    name: 'Alessandra Lumini',
    role: 'Associate Professor, Dept. of Computer Science and Engineering',
    category: 'Collaborators',
    affiliation: 'University of Bologna (Italy)',
    bio: 'Associate Professor at the Department of Computer Science and Engineering, University of Bologna, Italy. Collaborates with LIPAI on deep ensembles, explainable AI, generative models, and pattern recognition for medical imaging.',
    email: 'alessandra.lumini@unibo.it',
    scholar: 'https://scholar.google.it/citations?user=eEx_yvUAAAAJ&hl=en',
    institutionUrl: 'https://scholar.google.it/citations?view_op=view_org&hl=en&org=12196438281951558804',
  },
  {
    id: 'team-33',
    name: 'Carlos Soares',
    role: 'Associate Professor, Faculty of Engineering',
    category: 'Collaborators',
    affiliation: 'University of Porto (Portugal)',
    bio: 'Associate Professor at the Faculty of Engineering of the University of Porto (FEUP), Portugal. International collaborator with LIPAI in machine learning, meta-learning, explainability, and medical pattern recognition.',
    email: 'csoares@fe.up.pt',
    scholar: 'https://scholar.google.com/citations?user=NKIi7CUAAAAJ&hl=en',
  },
  {
    id: 'team-34',
    name: 'Chetna Kaushal',
    role: 'Assistant Professor, Institute of Engineering and Technology',
    category: 'Collaborators',
    affiliation: 'Chitkara University (India)',
    bio: 'Assistant Professor at the Chitkara University Institute of Engineering and Technology. Collaborates with the Interdisciplinary Laboratory of Image Processing and Analysis (LIPAI) on evolutionary algorithms, machine learning, and stain normalization for medical images.',
    email: 'chetnakaushal3558@gmail.com',
    scholar: 'https://scholar.google.com.br/citations?user=z5CZCU8AAAAJ&hl=pt-BR&oi=ao',
  },
];
