export interface MissionItem {
  id: string;
  title: string;
  desc: string;
  icon: 'graduation-cap' | 'microscope' | 'users';
}

export interface UpdateItem {
  id: string;
  title: string;
  category: 'Publication' | 'Event' | 'Opportunity' | 'Repository';
  date: string;
  imageUrl: string;
  desc: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  category: 'Leadership' | 'Collaborators' | 'PhD Students' | 'MSc Students' | 'Undergraduate Students';
  affiliation?: string;
  bio: string;
  imageUrl: string;
  github?: string;
  linkedin?: string;
  lattes?: string;
  email?: string;
}

export interface ResearchLine {
  id: string;
  title: string;
  desc: string;
  keywords: string[];
}

export interface ActiveProject {
  id: string;
  title: string;
  agency: string;
  duration: string;
  desc: string;
}

export interface RepositoryItem {
  id: string;
  title: string;
  type: 'Dataset' | 'Code';
  sizeOrLang: string;
  desc: string;
  link: string;
}

export interface Publication {
  id: string;
  authors: string;
  title: string;
  source: string;
  year: number;
  type: 'Journal' | 'Conference' | 'Book' | 'Talk';
  link: string;
  metrics?: string;
}

export interface NewsItem {
  id: string;
  title: string;
  desc: string;
  date: string;
  type: 'Announcement' | 'Participation';
  link?: string;
}

export interface OpeningItem {
  id: string;
  title: string;
  type: string;
  requirements: string;
  stipend: string;
  desc: string;
}

export interface AwardItem {
  id: string;
  title: string;
  recepient: string;
  year: number;
  desc: string;
}

export interface CourseItem {
  id: string;
  code: string;
  name: string;
  level: string;
  instructor: string;
  desc: string;
}

export const missionData: MissionItem[] = [
  {
    id: 'm1',
    title: 'Teaching & Education',
    desc: 'To train and mentor the next generation of researchers and engineers, equipping them with deep expertise in artificial intelligence, computer vision, and medical image computing.',
    icon: 'graduation-cap',
  },
  {
    id: 'm2',
    title: 'Applied Research',
    desc: 'To pioneer state-of-the-art computational methods and machine learning models that address complex scientific challenges and drive impactful technological innovations.',
    icon: 'microscope',
  },
  {
    id: 'm3',
    title: 'Partnerships',
    desc: 'To foster interdisciplinary collaborations with academic institutions, clinical centers, and industry partners to translate theoretical research into real-world solutions.',
    icon: 'users',
  },
];

export const updatesData: UpdateItem[] = [
  {
    id: 'u1',
    title: 'New medical computer vision model published in top-tier journal...',
    category: 'Publication',
    date: 'October 12, 2026',
    imageUrl: 'https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&w=400&q=80',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor.',
  },
  {
    id: 'u2',
    title: 'LIPAI hosts state-of-the-art medical AI workshop...',
    category: 'Event',
    date: 'October 05, 2026',
    imageUrl: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=400&q=80',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor.',
  },
  {
    id: 'u3',
    title: 'Open applications for undergraduate research fellowships...',
    category: 'Opportunity',
    date: 'September 28, 2026',
    imageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=400&q=80',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor.',
  },
  {
    id: 'u4',
    title: 'High-resolution histopathology dataset released for public use...',
    category: 'Repository',
    date: 'September 15, 2026',
    imageUrl: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=400&q=80',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor.',
  },
];

export const teamData: TeamMember[] = [
  {
    id: 'team-1',
    name: 'Adriano Barbosa Silva',
    role: 'BSc in Systems Analysis and Development (Federal Institute of São Paulo - IFSP)',
    category: 'Leadership',
    affiliation: 'LIPAI',
    bio: `Adriano Barbosa Silva holds a Master's and a PhD in Computer Science from the Federal University of Uberlândia (UFU). He is a researcher associated with LIPAI, focusing on image processing, computer vision, and artificial intelligence applied to healthcare.`,
    imageUrl: '',
    linkedin: 'https://www.linkedin.com/in/adriano-b-silva-b093821a6/'
  },
  {
    id: 'team-2',
    name: 'Alessandro Martins Santana',
    role: 'Associate Professor',
    category: 'Leadership',
    affiliation: 'LIPAI',
    bio: `Alessandro Martins Santana is an associate professor at the Instituto Federal do Triângulo Mineiro (IFTM) and a researcher at LIPAI. His work involves interdisciplinary research in artificial intelligence, computer vision, and applied computing.`,
    imageUrl: ''
  },
  {
    id: 'team-3',
    name: 'Leandro Alves Neves',
    role: 'Assistant Professor',
    category: 'Leadership',
    affiliation: 'LIPAI',
    bio: `Leandro Alves Neves is an Associate Professor at the Department of Computer Science and Statistics at UNESP, São José do Rio Preto. He is a collaborating member of LIPAI, with research focusing on digital image processing, machine learning, and computational intelligence applied to medical images.`,
    imageUrl: '',
    lattes: 'http://lattes.cnpq.br/5782782725225439'
  },
  {
    id: 'team-4',
    name: 'Marcelo Zanchetta do Nascimento',
    role: 'Full Professor',
    category: 'Leadership',
    affiliation: 'LIPAI',
    bio: `Marcelo Zanchetta do Nascimento is a Full Professor at the Faculty of Computer Science at UFU and a leading member of LIPAI. His academic expertise encompasses medical image analysis, pattern recognition, computer vision, and deep learning.`,
    imageUrl: '',
    lattes: 'http://lattes.cnpq.br/5800175874658088'
  },
  {
    id: 'team-5',
    name: 'Paulo Rogério de Faria, DDS, PhD',
    role: 'Associate Professor',
    category: 'Leadership',
    affiliation: 'LIPAI',
    bio: `Paulo Rogério de Faria is a dental surgeon and Professor at the Institute of Biomedical Sciences at UFU. His research at LIPAI and other groups involves oral pathology, tumor biology, and the application of artificial intelligence to histological image processing.`,
    imageUrl: '',
    lattes: 'http://lattes.cnpq.br/5225028169106950'
  },
  {
    id: 'team-6',
    name: 'Thaína Aparecida Azevedo Tosta',
    role: 'Associate Professor',
    category: 'Leadership',
    affiliation: 'LIPAI',
    bio: `Thaína Aparecida Azevedo Tosta is an Adjunct Professor at the Institute of Science and Technology of UNIFESP. She holds a PhD in Information Engineering from UFABC and focuses her research on medical image processing, computer vision, and artificial intelligence.`,
    imageUrl: '',
    lattes: 'http://lattes.cnpq.br/1778040224217145'
  },
  {
    id: 'team-7',
    name: 'Anna Clara Medina Roissmann',
    role: 'BSc in Science and Technology (Federal University of São Paulo - UNIFESP ICT)',
    category: 'Undergraduate Students',
    affiliation: 'LIPAI',
    bio: `Anna Clara Medina Roissmann is an undergraduate researcher in Computer Science at UNIFESP and a member of LIPAI. Her research involves deep learning, color normalization in histopathological images, and computer-aided diagnosis for cancer.`,
    imageUrl: '',
    lattes: 'http://lattes.cnpq.br/3699840550870215'
  },
  {
    id: 'team-8',
    name: 'Betânia Caroline Silva de Albuquerque',
    role: 'BSc in Science and Technology (Federal University of São Paulo - UNIFESP ICT)',
    category: 'Undergraduate Students',
    affiliation: 'LIPAI',
    bio: `Betânia Caroline Silva de Albuquerque is a researcher and student in Biomedical Engineering at UNIFESP's Institute of Science and Technology. As a member of LIPAI, she develops deep learning models and transformers for histological image classification, such as for prostate and colorectal cancer.`,
    imageUrl: '',
    lattes: 'http://lattes.cnpq.br/5576743906375083'
  },
  {
    id: 'team-9',
    name: 'Daniel Borges Gonçalves',
    role: 'BSc in Computer Science (Federal University of Uberlândia - UFU)',
    category: 'Undergraduate Students',
    affiliation: 'LIPAI',
    bio: `Daniel Borges Gonçalves holds a Bachelor's degree in Computer Science from UFU. He is an associated researcher at LIPAI, contributing to interdisciplinary projects in data analysis and intelligent image processing.`,
    imageUrl: ''
  },
  {
    id: 'team-10',
    name: 'Danilo César Pereira',
    role: 'BSc in Computer Engineering (University Center of Votuporanga  - UNIFEV)',
    category: 'PhD Students',
    affiliation: 'LIPAI',
    bio: `Danilo César Pereira is a professor at the Instituto Federal de São Paulo (IFSP), Campinas campus, and holds a PhD in Computer Science from UFU. His research interests include artificial intelligence, database systems, and image processing.`,
    imageUrl: '',
    lattes: 'http://lattes.cnpq.br/8221556036771096'
  },
  {
    id: 'team-11',
    name: 'Domingos Lucas Latorre de Oliveira',
    role: 'BSc in Computer Science (School of Technology - FATEC)',
    category: 'PhD Students',
    affiliation: 'LIPAI',
    bio: `Domingos Lucas Latorre de Oliveira is a professor at the Instituto Federal de São Paulo (IFSP) and a PhD candidate in Computer Science at UFU. His research at LIPAI focuses on computer vision, artificial intelligence, and histopathological image analysis using CNNs and transformers.`,
    imageUrl: '',
    linkedin: 'https://www.linkedin.com/in/domingos-lucas-latorre/'
  },
  {
    id: 'team-12',
    name: 'Felipe Braga Alves da Silva',
    role: 'BSc in Applied Mathematics for Business student (University of São Paulo - USP DCM)',
    category: 'Undergraduate Students',
    affiliation: 'LIPAI',
    bio: `Felipe Braga Alves da Silva is an undergraduate student in Applied Mathematics to Business at the University of São Paulo (USP). He contributes as a member of the Laboratory of Image Processing and Applied Intelligence (LIPAI).`,
    imageUrl: ''
  },
  {
    id: 'team-13',
    name: 'Gustavo Costa Miranda',
    role: 'BSc in Computer Science (Federal University of Uberlândia - UFU)',
    category: 'Undergraduate Students',
    affiliation: 'LIPAI',
    bio: `Gustavo Costa Miranda holds a bachelor's degree in Computer Science from the Federal University of Uberlândia (UFU). He is part of the team at the Laboratory of Image Processing and Applied Intelligence (LIPAI).`,
    imageUrl: ''
  },
  {
    id: 'team-14',
    name: 'Hanna Beatriz Couto Monteiro Fernandes de Castro',
    role: 'BSc in Science and Technology (Federal University of São Paulo - UNIFESP ICT)',
    category: 'MSc Students',
    affiliation: 'LIPAI',
    bio: `Hanna Beatriz Couto Monteiro Fernandes de Castro holds degrees in Science and Technology and Biomedical Engineering from the Federal University of São Paulo (UNIFESP). Her research in the LIPAI group focuses on medical engineering, image processing, and deep learning applied to healthcare.`,
    imageUrl: ''
  },
  {
    id: 'team-15',
    name: 'Luana Rodrigues Borges',
    role: 'BSc in Computer Science (Federal University of Uberlândia - UFU)',
    category: 'Undergraduate Students',
    affiliation: 'LIPAI',
    bio: `Luana Rodrigues Borges holds a bachelor's degree in Computer Science from the Federal University of Uberlândia (UFU), where she was part of the PET Computação group. She conducts research associated with the Laboratory of Image Processing and Applied Intelligence (LIPAI).`,
    imageUrl: '',
    lattes: 'http://lattes.cnpq.br/3722586963728305'
  },
  {
    id: 'team-16',
    name: 'Vitória Fernandes Costa Silva',
    role: 'BSc in Computer Science (Federal University of Uberlândia - UFU)',
    category: 'Undergraduate Students',
    affiliation: 'LIPAI',
    bio: `Vitória Fernandes Costa Silva is a Computer Science graduate from the Federal University of Uberlândia (UFU). She has been involved with the PET Computação group and the Laboratory of Image Processing and Applied Intelligence (LIPAI).`,
    imageUrl: ''
  },
  {
    id: 'team-17',
    name: 'Wagner Lopes Cardozo',
    role: 'BSc in Data Science (São Paulo State College of Technology - FATEC Ourinhos)',
    category: 'MSc Students',
    affiliation: 'LIPAI',
    bio: `Wagner Lopes Cardozo is a Data Science graduate from FATEC Ourinhos and a researcher in artificial intelligence within the LIPAI group. He is notable for developing 'Águeda', an AI system designed for early breast cancer detection.`,
    imageUrl: '',
    lattes: 'http://lattes.cnpq.br/6547870140740849',
    linkedin: 'https://www.linkedin.com/in/wagner-lopes-cardozo-8b4a031ab'
  },
  {
    id: 'team-18',
    name: 'Zilliana Sousa Santos de Jesus',
    role: 'BSc in Business Management Technology (São Paulo State College of Technology - FATEC)',
    category: 'MSc Students',
    affiliation: 'LIPAI',
    bio: `Zilliana Sousa Santos de Jesus is a member of the Laboratory of Image Processing and Applied Intelligence (LIPAI). Detailed public information regarding her academic background and current research role is limited.`,
    imageUrl: ''
  },
  {
    id: 'team-19',
    name: 'André Dias Freitas',
    role: 'BSc in Computer Science (Federal University of Uberlândia - UFU)',
    category: 'Collaborators',
    affiliation: 'LIPAI',
    bio: `André Dias Freitas holds a master's degree in Computer Science from the Federal University of Uberlândia (UFU). As a researcher in the LIPAI group, his work primarily focuses on histopathological image processing and artificial intelligence.`,
    imageUrl: ''
  },
  {
    id: 'team-20',
    name: 'André Fernando Quaresma da Silva',
    role: 'BSc in Science and Technology (Federal University of São Paulo - UNIFESP ICT)',
    category: 'Collaborators',
    affiliation: 'LIPAI',
    bio: `André Fernando Quaresma da Silva is a researcher holding degrees in Science and Technology and Computer Science from the Federal University of São Paulo (UNIFESP). He collaborates with UFU and UNESP through LIPAI, focusing on artificial intelligence, text processing, and complex networks.`,
    imageUrl: ''
  },
  {
    id: 'team-21',
    name: 'Guilherme Freire Roberto',
    role: 'BSc in Computer Science (Department of Computer Science and Statistics (DCCE), São Paulo State University - UNESP)',
    category: 'Collaborators',
    affiliation: 'LIPAI',
    bio: `Guilherme Freire Roberto is a professor at the Department of Computer Science and Statistics at São Paulo State University (UNESP) in São José do Rio Preto. He holds a PhD in Computer Science from UFU and specializes in image processing, machine learning, and medical image analysis.`,
    imageUrl: ''
  },
  {
    id: 'team-22',
    name: 'João Paulo Paixão Rocha',
    role: 'BSc in Science and Technology (Federal University of São Paulo - UNIFESP ICT)',
    category: 'Collaborators',
    affiliation: 'LIPAI',
    bio: `João Paulo Paixão Rocha is an undergraduate student in Computer Engineering at the Federal University of São Paulo (UNIFESP). He is active in the CodeLab UNIFESP and conducts research in biomedical engineering and image processing as part of the LIPAI group.`,
    imageUrl: '',
    lattes: 'http://buscatextual.cnpq.br/buscatextual/visualizacv.do?id=K8221805H8'
  },
  {
    id: 'team-23',
    name: 'João Pedro Miranda Miguel',
    role: 'BSc in Science and Technology (Federal University of São Paulo - UNIFESP ICT)',
    category: 'Collaborators',
    affiliation: 'LIPAI',
    bio: `João Pedro Miranda Miguel holds a BSc in Science and Technology and is a Computer Engineering student at UNIFESP. He is a researcher at LIPAI with a focus on machine learning, computer vision, and histopathological image classification.`,
    imageUrl: ''
  },
  {
    id: 'team-24',
    name: 'Jonatas Carrocine',
    role: 'BSc in Science and Technology (Federal University of São Paulo - UNIFESP ICT)',
    category: 'Collaborators',
    affiliation: 'LIPAI',
    bio: `Jonatas Carrocine is a student at the Federal University of São Paulo (UNIFESP) pursuing degrees in Science and Technology and Computer Engineering. He is an active member of LIPAI, where he researches morphological features for classifying medical images.`,
    imageUrl: ''
  },
  {
    id: 'team-25',
    name: 'Keziah Emerick',
    role: 'BSc in Science and Technology (Federal University of São Paulo - UNIFESP ICT)',
    category: 'Collaborators',
    affiliation: 'LIPAI',
    bio: `Keziah Emerick is an undergraduate student in Science and Technology at the Federal University of São Paulo (UNIFESP). She contributes to research at LIPAI, focusing on the normalization of stains in histological images.`,
    imageUrl: ''
  },
  {
    id: 'team-26',
    name: 'Laís Pereira da Silva',
    role: 'BSc in Science and Technology (Federal University of São Paulo - UNIFESP ICT)',
    category: 'Collaborators',
    affiliation: 'LIPAI',
    bio: `Laís Pereira da Silva graduated in Science and Technology and Computer Science from the Federal University of São Paulo (UNIFESP). As a researcher at LIPAI, she works on applying deep learning techniques for image segmentation tasks.`,
    imageUrl: ''
  },
  {
    id: 'team-27',
    name: 'Lavínia Ferreira Novais',
    role: 'BSc in Science and Technology (Federal University of São Paulo - UNIFESP ICT)',
    category: 'Collaborators',
    affiliation: 'LIPAI',
    bio: `Lavínia Ferreira Novais holds a Bachelor's degree in Science and Technology from the Federal University of São Paulo (UNIFESP). She is an active member of LIPAI, engaging in research related to artificial intelligence and medical image processing.`,
    imageUrl: ''
  },
  {
    id: 'team-28',
    name: 'Leon Nilson Gomes de Lima',
    role: 'BSc in Science and Technology (Federal University of São Paulo - UNIFESP ICT)',
    category: 'Collaborators',
    affiliation: 'LIPAI',
    bio: `Leon Nilson Gomes de Lima is an undergraduate student in Science and Technology at the Federal University of São Paulo (UNIFESP). He works as a researcher at LIPAI, developing projects in image processing and computer-aided diagnosis systems.`,
    imageUrl: ''
  },
  {
    id: 'team-29',
    name: 'Ludmila Pinhal Martinez',
    role: 'BSc in Science and Technology (Federal University of São Paulo - UNIFESP ICT)',
    category: 'Collaborators',
    affiliation: 'LIPAI',
    bio: `Ludmila Pinhal Martinez holds a degree in Science and Technology from the Federal University of São Paulo (UNIFESP). She is a researcher at LIPAI, conducting studies on the classification of histological images using artificial intelligence.`,
    imageUrl: ''
  },
  {
    id: 'team-30',
    name: 'Rafael Henrique de Oliveira Carvalho',
    role: 'BSc in Mechatronics Engineering (Federal University of Uberlândia - UFU)',
    category: 'Collaborators',
    affiliation: 'LIPAI',
    bio: `Rafael Henrique de Oliveira Carvalho holds a Master's in Computer Science from the Federal University of Uberlândia (UFU). He is a researcher at LIPAI focusing on computer vision, convolutional neural networks, and computer-aided diagnosis for medical imaging.`,
    imageUrl: ''
  },
  {
    id: 'team-31',
    name: 'Rafael Moreira Corrêa',
    role: 'BSc in Science and Technology (Federal University of São Paulo - UNIFESP ICT)',
    category: 'Collaborators',
    affiliation: 'LIPAI',
    bio: `Rafael Moreira Corrêa holds degrees in Science and Technology and Computer Science from the Federal University of São Paulo (UNIFESP). As a researcher at LIPAI, he has contributed to supervised projects in the field of artificial intelligence.`,
    imageUrl: ''
  },
  {
    id: 'team-32',
    name: 'Alessandra Lumini',
    role: 'University of Bologna',
    category: 'Collaborators',
    affiliation: 'LIPAI',
    bio: `Alessandra Lumini is an Associate Professor at the Department of Computer Science and Engineering at the University of Bologna, Italy. She collaborates with LIPAI and specializes in biometric systems, machine learning, and pattern recognition.`,
    imageUrl: ''
  },
  {
    id: 'team-33',
    name: 'Carlos Soares',
    role: 'University of Porto',
    category: 'Collaborators',
    affiliation: 'LIPAI',
    bio: `Carlos Soares is an Associate Professor at the Faculty of Engineering of the University of Porto (FEUP) in Portugal. He is an international collaborator with LIPAI, and his extensive research focuses on meta-learning, AutoML, and data mining.`,
    imageUrl: ''
  },
  {
    id: 'team-34',
    name: 'Chetna Kaushal',
    role: 'Chitkara University',
    category: 'Collaborators',
    affiliation: 'LIPAI',
    bio: `Dr. Chetna Kaushal is an Assistant Professor at the Chitkara University Institute of Engineering and Technology, specializing in machine learning, soft computing, and pattern recognition. She collaborates with the Interdisciplinary Laboratory of Image Processing and Analysis (LIPAI) on research applying artificial intelligence to medical image processing.`,
    imageUrl: ''
  },
  {
    id: 'team-new-1',
    name: 'Gabriel Martins Brum',
    role: 'Scientific Initiation Student',
    category: 'Undergraduate Students',
    affiliation: 'UNESP - Ibilce',
    bio: `Gabriel Martins Brum is a Computer Science student and software developer currently studying at São Paulo State University (UNESP). He engages in academic research and software development, contributing to computer vision and artificial intelligence projects within the LIPAI research group.`,
    imageUrl: '',
    email: 'g.brum@unesp.br',
    lattes: 'http://lattes.cnpq.br/4932630202732874',
    linkedin: 'https://www.linkedin.com/in/gabrielbrumdev',
    github: 'https://github.com/gabrielmbrum'
  },
  {
    id: 'team-new-2',
    name: 'Felipe Gomes da Silva',
    role: 'Scientific Initiation Student',
    category: 'Undergraduate Students',
    affiliation: 'UNESP - Ibilce',
    bio: `Felipe Gomes da Silva is an undergraduate student in Computer Science at São Paulo State University (UNESP) in São José do Rio Preto. He is an active software developer with an interest in low-level programming and computer graphics, contributing his technical skills to the LIPAI laboratory.`,
    imageUrl: '',
    email: 'felipe.gomes-silva@unesp.br',
    lattes: 'https://lattes.cnpq.br/0558727786432116',
    github: 'https://github.com/Felipe-gsilva'
  },
  {
    id: 'team-new-3',
    name: 'Matheus Thomé da Silva',
    role: 'Scientific Initiation Student',
    category: 'Undergraduate Students',
    affiliation: 'UNESP - Ibilce',
    bio: `Matheus Thomé da Silva is a Computer Science student at São Paulo State University (UNESP), having joined the campus in São José do Rio Preto. As a member of the Interdisciplinary Laboratory of Image Processing and Analysis (LIPAI), he is involved in academic studies related to computing and applied technology.`,
    imageUrl: '',
    email: 'matheus.thome@unesp.br',
    lattes: 'http://lattes.cnpq.br/6911813099802191'
  },
  {
    id: 'team-new-4',
    name: 'Matheus Henrique Ribeiro Cardoso',
    role: 'Scientific Initiation Student',
    category: 'Undergraduate Students',
    affiliation: 'UFU - FACOM',
    bio: `Matheus Henrique Ribeiro Cardoso is an academic researcher and student engaged with the Interdisciplinary Laboratory of Image Processing and Analysis (LIPAI). His work is situated within the intersection of computer science and applied intelligence in collaboration with Brazilian academic institutions.`,
    imageUrl: '',
    email: 'matheus.cardoso@ufu.br',
    lattes: 'https://lattes.cnpq.br/1829895129933155'
  },
  {
    id: 'team-new-5',
    name: 'Vicente Buzo Frias',
    role: 'Scientific Initiation Student',
    category: 'Undergraduate Students',
    affiliation: 'UNESP - Ibilce',
    bio: `Vicente Buzo Frias is a Computer Science student at São Paulo State University (UNESP) in São José do Rio Preto. He participates in academic activities and technological development as a member of the Interdisciplinary Laboratory of Image Processing and Applied Intelligence (LIPAI).`,
    imageUrl: '',
    email: 'vicente.frias@unesp.br',
    lattes: 'http://lattes.cnpq.br/8835663863344182'
  },
  {
    id: 'team-new-6',
    name: 'Gustavo dos Santos Ferreira',
    role: 'MSc Student',
    category: 'MSc Students',
    affiliation: 'UNIFESP',
    bio: `Gustavo dos Santos Ferreira is a graduate student in the Mathematics Master's program at the Federal University of Uberlândia (UFU). He applies his mathematical background to interdisciplinary research initiatives at the Laboratory of Image Processing and Applied Intelligence (LIPAI).`,
    imageUrl: '',
    email: 'gsferreira16@unifesp.br',
    lattes: 'http://lattes.cnpq.br/4250913877020693'
  },
  {
    id: 'team-new-7',
    name: 'Luiz Fernando Segato dos Santos',
    role: 'Student',
    category: 'Undergraduate Students',
    affiliation: 'LIPAI',
    bio: `Luiz Fernando Segato dos Santos is an academic researcher whose work focuses on data science, entropy, and time series analysis. He contributes to the Interdisciplinary Laboratory of Image Processing and Analysis (LIPAI), with his research frequently referenced in computational libraries like EntropyHub.`,
    imageUrl: '',
    email: 'luiz.segato@unesp.br',
    lattes: 'http://lattes.cnpq.br/6638563602602519'
  },
  {
    id: 'team-new-8',
    name: 'Thiago Leal Pozait',
    role: 'MSc Student',
    category: 'MSc Students',
    affiliation: 'UNESP - Ibilce',
    bio: `Thiago Leal Pozati is a researcher with experience in applied mathematics and computer science, having studied at UNESP's IBILCE campus. He collaborates with the Federal University of Uberlândia (UFU) and LIPAI, focusing on generative modeling, artificial intelligence, and histological image processing.`,
    imageUrl: '',
    email: 'thiago.pozati@unesp.br',
    lattes: 'http://lattes.cnpq.br/9329811091261080'
  },
  {
    id: 'team-new-9',
    name: 'Sérgio Augusto Pelicano Junior',
    role: 'PhD Student',
    category: 'PhD Students',
    affiliation: 'UNESP - Ibilce',
    bio: `Sérgio Augusto Pelicano Junior holds a professional master's degree in Management and Technology in Productive Systems from Centro Paula Souza. He is a collaborator in the field of Internet Informatics and participates in applied computational research within the LIPAI group.`,
    imageUrl: '',
    email: 's.pelicano@unesp.br',
    lattes: 'http://lattes.cnpq.br/2799512626719149'
  },
  {
    id: 'team-new-10',
    name: 'Bianca Lançoni de Oliveira Garcia',
    role: 'PhD Student',
    category: 'PhD Students',
    affiliation: 'UNESP - Ibilce',
    bio: `Bianca Lançoni de Oliveira Garcia is a Computer Science graduate from São Paulo State University (UNESP). Her research interests include artificial intelligence, generative adversarial networks (GANs), and the analysis of medical and histopathological images as part of her work with LIPAI.`,
    imageUrl: '',
    email: 'bianca.lanconi@unesp.br',
    lattes: 'http://lattes.cnpq.br/7718917049966895'
  }
];

export const coursesData: CourseItem[] = [
  {
    id: 'c1',
    code: 'PG-VC',
    name: 'Visão Computacional',
    level: 'Graduate',
    instructor: 'LIPAI Team',
    desc: 'Universidade Federal de São Paulo'
  },
  {
    id: 'c2',
    code: 'PG-PIM',
    name: 'Processamento de Imagens Médicas',
    level: 'Graduate',
    instructor: 'LIPAI Team',
    desc: 'Universidade Federal de São Paulo'
  },
  {
    id: 'c3',
    code: 'UG-IC1',
    name: 'Introdução à Computação I',
    level: 'Undergraduate',
    instructor: 'LIPAI Team',
    desc: 'Universidade de São Paulo'
  },
  {
    id: 'c4',
    code: 'UG-AOC',
    name: 'Arquitetura e Organização de Computadores',
    level: 'Undergraduate',
    instructor: 'LIPAI Team',
    desc: 'Universidade Federal de São Paulo'
  },
  {
    id: 'c5',
    code: 'UG-CD',
    name: 'Circuitos Digitais',
    level: 'Undergraduate',
    instructor: 'LIPAI Team',
    desc: 'Universidade Federal de São Paulo'
  },
  {
    id: 'c6',
    code: 'UG-COMP',
    name: 'Compiladores',
    level: 'Undergraduate',
    instructor: 'LIPAI Team',
    desc: 'Universidade Federal de São Paulo'
  },
  {
    id: 'c7',
    code: 'UG-LSC',
    name: 'Laboratório de Sistemas Computacionais: Compiladores',
    level: 'Undergraduate',
    instructor: 'LIPAI Team',
    desc: 'Universidade Federal de São Paulo'
  },
  {
    id: 'c8',
    code: 'UG-RPI',
    name: 'Reconhecimento de Padrões em Imagens',
    level: 'Undergraduate',
    instructor: 'LIPAI Team',
    desc: 'Universidade de São Paulo'
  },
  {
    id: 'c9',
    code: 'UG-SO',
    name: 'Sistemas Operacionais',
    level: 'Undergraduate',
    instructor: 'LIPAI Team',
    desc: 'Universidade Federal de São Paulo'
  },
  {
    id: 'c10',
    code: 'UG-TCC1',
    name: 'Trabalho de Conclusão de Curso I',
    level: 'Undergraduate',
    instructor: 'LIPAI Team',
    desc: 'Universidade Federal de São Paulo'
  }
];

export const awardsData: AwardItem[] = [
  {
    id: 'a1',
    title: 'Honorable Mention',
    recepient: 'LIPAI Member',
    year: 2025,
    desc: 'Lightweight Hybrid Ensemble for Ameloblastoma and Ameloblastic Carcinoma Classification, Awarded at the CV/PR/IP/ of the SIBGRAPI 2025 in recognition of the outstanding contribution.'
  },
  {
    id: 'a2',
    title: 'Best Paper Award',
    recepient: 'LIPAI Member',
    year: 2023,
    desc: 'Detection of Covid-19 in Chest X-Ray Images Using Percolation Features and Hermite Polynomial Classification, 26th Iberoamerican Congress on Pattern Recognition - CIARP 2023, International Association for Pattern Recognition (IAPR).'
  },
  {
    id: 'a3',
    title: 'Melhor Trabalho de Doutorado',
    recepient: 'LIPAI Member',
    year: 2019,
    desc: 'Classificação de tumores de mama e colorretais baseada em percolação de imagens normalizadas, XIII Workshop de Teses e Dissertações em Ciência da Computação - Universidade Federal de Uberlândia.'
  },
  {
    id: 'a4',
    title: 'Melhor Trabalho',
    recepient: 'LIPAI Member',
    year: 2018,
    desc: '3º Lugar - An Investigation of Jaya Optimization for non-Hodgkin Lymphoma Classification, XIV Workshop de Visão Computacional - WVC, XIV Workshop de Visão Computacional.'
  },
  {
    id: 'a5',
    title: 'Melhor Pôster',
    recepient: 'LIPAI Member',
    year: 2018,
    desc: '3º Lugar (Iniciação Científica) - Uso de Dispositivos Móveis para Ensino de Biologia Celular e Histologia no Âmbito da UFU, XII Workshop de Teses e Dissertações em Ciência da Computação, XIII Workshop de Teses e Dissertações em Ciência da Computação - Universidade Federal de Uberlândia.'
  },
  {
    id: 'a6',
    title: 'Melhor Artigo',
    recepient: 'LIPAI Member',
    year: 2017,
    desc: 'Avaliação de Atributos de Textura de Núcleos Neoplásicos para a Classificação de Imagens Histológicas de Linfoma, 17º Workshop de Imagens Médicas, 37ª edição do Congresso da Sociedade Brasileira de Computação.'
  }
];

export const researchLinesData: ResearchLine[] = [
  {
    id: 'rl1',
    title: 'Medical Image Classification & Segmentation',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor. Ut eget imperdiet neque. In sit amet imperdiet ante. Curabitur convallis felis ac sodales tristique. Proin porta est eu ex facilisis vulputate.',
    keywords: ['Convolutional Networks', 'UNet', 'Magnetic Resonance', 'CT Scans', 'Self-Supervised Learning'],
  },
  {
    id: 'rl2',
    title: 'Digital Pathology & Computational Histology',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor. Ut eget imperdiet neque. In sit amet imperdiet ante. Curabitur convallis felis ac sodales tristique. Proin porta est eu ex facilisis vulputate.',
    keywords: ['Whole Slide Images', 'Cell Segmentation', 'Cancer Grading', 'Vision Transformers', 'Weakly-Supervised Learning'],
  },
  {
    id: 'rl3',
    title: 'Generative AI & Image Synthesis for Data Scarcity',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor. Ut eget imperdiet neque. In sit amet imperdiet ante. Curabitur convallis felis ac sodales tristique. Proin porta est eu ex facilisis vulputate.',
    keywords: ['Diffusion Models', 'Generative Adversarial Networks (GANs)', 'Virtual Histology', 'Data Augmentation', 'Class Imbalance'],
  },
];

export const activeProjectsData: ActiveProject[] = [
  {
    id: 'ap1',
    title: 'Computational Diagnosis in Whole Slide Histopathology',
    agency: 'FAPESP (São Paulo Research Foundation)',
    duration: '2024 - 2027',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor. Ut eget imperdiet neque. In sit amet imperdiet ante. Curabitur convallis felis ac sodales tristique.',
  },
  {
    id: 'ap2',
    title: 'Privacy-Preserving Federated Deep Learning for Multisite Medical Imaging',
    agency: 'CNPq (National Council for Scientific and Technological Development)',
    duration: '2025 - 2028',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor. Ut eget imperdiet neque. In sit amet imperdiet ante. Curabitur convallis felis ac sodales tristique.',
  },
  {
    id: 'ap3',
    title: 'Synthetic Medical Data Augmentation for Underrepresented Demographics',
    agency: 'CAPES (Coordination for the Improvement of Higher Education Personnel)',
    duration: '2025 - 2027',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor. Ut eget imperdiet neque. In sit amet imperdiet ante.',
  },
];

export const repositoryData: RepositoryItem[] = [
  {
    id: 'r1',
    title: 'LIPAI Histopathological Cell Dataset (LIPAI-HCD)',
    type: 'Dataset',
    sizeOrLang: '14.2 GB (PNG & TIF)',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor. Ut eget imperdiet neque. In sit amet imperdiet ante.',
    link: '#/research/repository',
  },
  {
    id: 'r2',
    title: 'White Blood Cell Classification Baseline (LIPAI-WBC)',
    type: 'Dataset',
    sizeOrLang: '2.8 GB (JPEG)',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor. Ut eget imperdiet neque. In sit amet imperdiet ante.',
    link: '#/research/repository',
  },
  {
    id: 'r3',
    title: 'MedSynthesize-Diffusion: PyTorch Virtual Histology Model',
    type: 'Code',
    sizeOrLang: 'Python (PyTorch)',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor. Ut eget imperdiet neque. In sit amet imperdiet ante.',
    link: 'https://github.com/lipai-lab/medsynthesize-diffusion',
  },
  {
    id: 'r4',
    title: 'Multi-Unet Medical Image Segmentation Package',
    type: 'Code',
    sizeOrLang: 'Python (PyTorch & Lightning)',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor. Ut eget imperdiet neque. In sit amet imperdiet ante.',
    link: 'https://github.com/lipai-lab/multi-unet-segmentation',
  },
];

export const publicationsData: Publication[] = [
  {
    id: 'pub-1',
    authors: 'Pereira, D. C., Silva, A. B., Longo, L. H., Loyola, A. M., Cardoso, S. V., de Faria, P. R., ... & Nascimento, M. Z.',
    title: 'Evaluation of fractal descriptors, deep features and XAI representations with LASSO-regularized Hermite polynomial classifier for H&E histological image classification',
    source: 'Biomedical Signal Processing and Control, 112, 108393.',
    year: 2026,
    type: 'Journal',
    link: 'https://doi.org/10.1016/j.bspc.2025.108393'
  },
  {
    id: 'pub-2',
    authors: 'Roberto, G. F., Pereira, D. C., Martins, A. S., Tosta, T. A., Soares, C., Lumini, A., ... & Nascimento, M. Z.',
    title: 'Exploring percolation features with polynomial algorithms for classifying Covid-19 in chest X-ray images',
    source: 'Pattern Recognition Letters, 189, 248-255.',
    year: 2025,
    type: 'Journal',
    link: 'https://doi.org/10.1016/j.patrec.2024.07.022'
  },
  {
    id: 'pub-3',
    authors: 'Miguel, P. L., Neves, L. A., Lumini, A., Medalha, G. C., Roberto, G. F., Rozendo, G. B., ... & do Nascimento, M. Z.',
    title: 'Entropy-Regularized Attention for Explainable Histological Classification with Convolutional and Hybrid Models',
    source: 'Entropy, 27(7), 722.',
    year: 2025,
    type: 'Journal',
    link: 'https://doi.org/10.3390/e27070722'
  },
  {
    id: 'pub-4',
    authors: 'Rozendo, G. B., Garcia, B. L. D. O., Borgue, V. A. T., Lumini, A., Tosta, T. A. A., Nascimento, M. Z. D., & Neves, L. A.',
    title: 'Data augmentation in histopathological classification: An analysis exploring gans with xai and vision transformers',
    source: 'Applied Sciences, 14(18), 8125.',
    year: 2024,
    type: 'Journal',
    link: 'https://doi.org/10.3390/app14188125'
  },
  {
    id: 'pub-5',
    authors: 'Roberto, G. F., Neves, L. A., Lumini, A., Martins, A. S., & Nascimento, M. Z. D.',
    title: 'An ensemble of learned features and reshaping of fractal geometry-based descriptors for classification of histological images',
    source: 'Pattern Analysis and Applications, 27(1), 8.',
    year: 2024,
    type: 'Journal',
    link: 'https://doi.org/10.1007/s10044-024-01223-w'
  },
  {
    id: 'pub-6',
    authors: 'Tenguam, J. J., da Costa Longo, L. H., Roberto, G. F., Tosta, T. A., Silva, A. B., do Nascimento, M. Z., & Neves, L. A.',
    title: 'Higuchi Fractal Dimension with a multidimensional approach for color images',
    source: 'Software Impacts, 21, 100690.',
    year: 2024,
    type: 'Journal',
    link: 'https://doi.org/10.1016/j.simpa.2024.100690'
  },
  {
    id: 'pub-7',
    authors: 'Silva, A. B., Martins, A. S., Tosta, T. A. A., Loyola, A. M., Cardoso, S. V., Neves, L. A., ... & do Nascimento, M. Z.',
    title: 'OralEpitheliumDB: A dataset for oral epithelial dysplasia image segmentation and classification',
    source: 'Journal of Imaging Informatics in Medicine, 1-20.',
    year: 2024,
    type: 'Journal',
    link: 'https://doi.org/10.1007/s10278-024-01041-w'
  },
  {
    id: 'pub-8',
    authors: 'Tenguam, J. J., Longo, L. H. D. C., Roberto, G. F., Tosta, T. A., de Faria, P. R., Loyola, A. M., ... & Neves, L. A.',
    title: 'Ensemble learning-based solutions: An approach for evaluating multiple features in the context of H&E histological images',
    source: 'Applied Sciences, 14(3), 1084.',
    year: 2024,
    type: 'Journal',
    link: 'https://doi.org/10.3390/app14031084'
  },
  {
    id: 'pub-9',
    authors: 'Tosta, T. A. A., de Faria, P. R., Neves, L. A., Martins, A. S., Kaushal, C., & do Nascimento, M. Z.',
    title: 'Evaluation of sparsity metrics and evolutionary algorithms applied for normalization of H&E histological images',
    source: 'Pattern Analysis and Applications, 27(1), 11.',
    year: 2024,
    type: 'Journal',
    link: 'https://doi.org/10.1007/s10044-024-01218-7'
  },
  {
    id: 'pub-10',
    authors: 'Martinez, J. M. C., Neves, L. A., Longo, L. H. D. C., Rozendo, G. B., Roberto, G. F., Tosta, T. A. A., ... & do Nascimento, M. Z.',
    title: 'Exploring DeepDream and XAI representations for classifying histological images',
    source: 'SN Computer Science, 5(4), 362.',
    year: 2024,
    type: 'Journal',
    link: 'https://doi.org/10.1007/s42979-024-02671-1'
  },
  {
    id: 'pub-11',
    authors: 'de Oliveira, C. I., do Nascimento, M. Z., Roberto, G. F., Tosta, T. A., Martins, A. S., & Neves, L. A.',
    title: 'Hybrid models for classifying histological images: An association of deep features by transfer learning with ensemble classifier',
    source: 'Multimedia Tools and Applications, 83(8), 21929-21952.',
    year: 2024,
    type: 'Journal',
    link: 'https://doi.org/10.1007/s11042-023-16351-4'
  },
  {
    id: 'pub-12',
    authors: 'Dos Santos, D. F., de Faria, P. R., Travençolo, B. A., & do Nascimento, M. Z.',
    title: 'Influence of data augmentation strategies on the segmentation of Oral histological images using fully convolutional neural networks',
    source: 'Journal of Digital Imaging, 36(4), 1608-1623.',
    year: 2023,
    type: 'Journal',
    link: 'https://doi.org/10.1007/s10278-023-00814-z'
  },
  {
    id: 'pub-13',
    authors: 'Tosta, T. A. A., Freitas, A. D., de Faria, P. R., Neves, L. A., Martins, A. S., & do Nascimento, M. Z.',
    title: 'A stain color normalization with robust dictionary learning for breast cancer histological images processing',
    source: 'Biomedical Signal Processing and Control, 85, 104978.',
    year: 2023,
    type: 'Journal',
    link: 'https://doi.org/10.1016/j.bspc.2023.104978'
  },
  {
    id: 'pub-14',
    authors: 'Longo, L. H. D. C., Roberto, G. F., Tosta, T. A., de Faria, P. R., Loyola, A. M., Cardoso, S. V., ... & Neves, L. A.',
    title: 'Classification of multiple H&E images via an ensemble computational scheme',
    source: 'Entropy, 26(1), 34.',
    year: 2023,
    type: 'Journal',
    link: 'https://doi.org/10.3390/e26010034'
  },
  {
    id: 'pub-15',
    authors: 'Miguel, J. P. M., Neves, L. A., Martins, A. S., do Nascimento, M. Z., & Tosta, T. A. A.',
    title: 'Analysis of neural networks trained with evolutionary algorithms for the classification of breast cancer histological images',
    source: 'Expert Systems with Applications, 120609.',
    year: 2023,
    type: 'Journal',
    link: 'https://doi.org/10.1016/j.eswa.2023.120609'
  },
  {
    id: 'pub-16',
    authors: 'Roberto, G. F., Neves, L. A., da Costa Longo, L. H., Rozendo, G. B., Tosta, T. A. A., de Faria, P. R., ... & do Nascimento, M. Z.',
    title: 'Percolation Features: An approach for evaluating fractal properties in colour images',
    source: 'Software Impacts, 14, 100387.',
    year: 2022,
    type: 'Journal',
    link: 'https://doi.org/10.1016/j.simpa.2022.100387'
  },
  {
    id: 'pub-17',
    authors: 'Silva, A. B., Martins, A. S., Tosta, T. A. A., Neves, L. A., Servato, J. P. S., de Araújo, M. S., ... & do Nascimento, M. Z.',
    title: 'Computational analysis of histological images from hematoxylin and eosin-stained oral epithelial dysplasia tissue sections',
    source: 'Expert Systems with Applications, 193, 116456.',
    year: 2022,
    type: 'Journal',
    link: 'https://doi.org/10.1016/j.eswa.2021.116456'
  },
  {
    id: 'pub-18',
    authors: '',
    title: 'Segato Dos Santos, L. F.; Neves, L. A.; Rozendo, G. B.; Ribeiro, M. G.; Nascimento, M. Z.; Azevedo Tosta, T. A. Multidimensional and fuzzy sample entropy (SampEnMF) for quantifying H&E histological images of colorectal cancer. Computers In Biology And Medicine, v. 103, p. 148-160, 2018. https://doi.org/10.1016/j.compbiomed.2018.10.013',
    source: '',
    year: 2026,
    type: 'Journal',
    link: ''
  }
];

export const newsData: NewsItem[] = [
  {
    id: 'n1',
    title: 'LIPAI receives national funding award for Digital Pathology development',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor. Ut eget imperdiet neque. In sit amet imperdiet ante. Curabitur convallis felis ac sodales tristique. Proin porta est eu ex facilisis vulputate.',
    date: 'May 10, 2026',
    type: 'Announcement',
  },
  {
    id: 'n2',
    title: 'Professor Jane Doe elected board member of National Computer Vision Association',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor. Ut eget imperdiet neque. In sit amet imperdiet ante. Curabitur convallis felis ac sodales tristique.',
    date: 'April 22, 2026',
    type: 'Announcement',
  },
  {
    id: 'n3',
    title: 'LIPAI researchers present 3 papers at IEEE Medical Imaging Symposium',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor. Ut eget imperdiet neque. In sit amet imperdiet ante. Curabitur convallis felis ac sodales tristique. Proin porta est eu ex facilisis vulputate.',
    date: 'March 15, 2026',
    type: 'Participation',
  },
  {
    id: 'n4',
    title: 'Graduate students participate in Clinical AI Hackathon in Hospital Albert Einstein',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor. Ut eget imperdiet neque. In sit amet imperdiet ante.',
    date: 'February 10, 2026',
    type: 'Participation',
  },
];

export const openingsData: OpeningItem[] = [
  {
    id: 'o1',
    title: 'Postdoctoral Fellowship in Computational Histopathology',
    type: 'Postdoc',
    requirements: 'Ph.D. in Computer Science, Bioengineering, or related field with strong PyTorch coding background and publications in top-tier medical AI journals.',
    stipend: 'Competitive (FAPESP Standard Postdoc Salary)',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor. Ut eget imperdiet neque. In sit amet imperdiet ante. Curabitur convallis felis ac sodales tristique.',
  },
  {
    id: 'o2',
    title: 'Ph.D. Positions in Generative AI for Diagnostic MR Reconstruction',
    type: 'PhD Fellowship',
    requirements: 'Master\'s degree in Computer Science or Electrical Engineering, solid knowledge of Deep Learning and Generative Diffusion Models.',
    stipend: 'Standard Graduate Research Fellowship',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor. Ut eget imperdiet neque. In sit amet imperdiet ante.',
  },
  {
    id: 'o3',
    title: 'Undergraduate Scientific Initiation (IC) in Medical Image Segmentation',
    type: 'Undergrad Research',
    requirements: 'Enrolled in Computer Science or Biomedical Engineering, basic programming skills in Python, and strong interest in Healthcare AI.',
    stipend: 'CNPq/FAPESP Institutional Fellowship',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor. Ut eget imperdiet neque.',
  },
];
