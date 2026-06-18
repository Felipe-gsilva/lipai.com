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

