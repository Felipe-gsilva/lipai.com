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
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor. Ut eget imperdiet neque. In sit amet imperdiet ante.',
    icon: 'graduation-cap',
  },
  {
    id: 'm2',
    title: 'Applied Research',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor. Ut eget imperdiet neque. In sit amet imperdiet ante.',
    icon: 'microscope',
  },
  {
    id: 'm3',
    title: 'Partnerships',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor. Ut eget imperdiet neque. In sit amet imperdiet ante.',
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
    id: 't1',
    name: 'Dr. Jane Doe',
    role: 'Lab Coordinator & Professor',
    category: 'Leadership',
    affiliation: 'UNIFESP',
    bio: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor. Ut eget imperdiet neque. In sit amet imperdiet ante. Curabitur convallis felis ac sodales tristique.',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 't2',
    name: 'Dr. John Smith',
    role: 'Associate Coordinator & Professor',
    category: 'Leadership',
    affiliation: 'USP',
    bio: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor. Ut eget imperdiet neque. In sit amet imperdiet ante. Curabitur convallis felis ac sodales tristique.',
    imageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 't3',
    name: 'Dr. Alice Cooper',
    role: 'Visiting Researcher',
    category: 'Collaborators',
    affiliation: 'UNESP',
    bio: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    imageUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 't4',
    name: 'Dr. Bob Martinez',
    role: 'Clinical Pathologist Partner',
    category: 'Collaborators',
    affiliation: 'Hospital Albert Einstein',
    bio: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    imageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 't5',
    name: 'Carlos Oliveira',
    role: 'PhD Candidate (Medical AI)',
    category: 'PhD Students',
    bio: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor. Ut eget imperdiet neque.',
    imageUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 't6',
    name: 'Sarah Jenkins',
    role: 'PhD Candidate (Computer Vision)',
    category: 'PhD Students',
    bio: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor. Ut eget imperdiet neque.',
    imageUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 't7',
    name: 'David Lee',
    role: 'MSc Student (Image Processing)',
    category: 'MSc Students',
    bio: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 't8',
    name: 'Mariana Santos',
    role: 'MSc Student (Generative Deep Learning)',
    category: 'MSc Students',
    bio: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 't9',
    name: 'Arthur Pendragon',
    role: 'Undergraduate Researcher',
    category: 'Undergraduate Students',
    bio: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 't10',
    name: 'Guilherme Silva',
    role: 'Undergraduate Researcher (Web Developer)',
    category: 'Undergraduate Students',
    bio: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    imageUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=300&q=80',
  },
];

export const coursesData: CourseItem[] = [
  {
    id: 'c1',
    code: 'CS-801',
    name: 'Introduction to Computer Vision',
    level: 'Graduate & Undergraduate',
    instructor: 'Dr. Jane Doe',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor. Ut eget imperdiet neque. In sit amet imperdiet ante. Curabitur convallis felis ac sodales tristique.',
  },
  {
    id: 'c2',
    code: 'CS-902',
    name: 'Deep Learning in Medical Imaging',
    level: 'Graduate (PhD/MSc)',
    instructor: 'Dr. John Smith',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor. Ut eget imperdiet neque. In sit amet imperdiet ante. Curabitur convallis felis ac sodales tristique.',
  },
  {
    id: 'c3',
    code: 'CS-403',
    name: 'Digital Image Processing Essentials',
    level: 'Undergraduate Elective',
    instructor: 'Dr. Jane Doe',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor. Ut eget imperdiet neque.',
  },
];

export const awardsData: AwardItem[] = [
  {
    id: 'a1',
    title: 'Best Academic Vision Model of the Year',
    recepient: 'LIPAI Medical Neural Net Team',
    year: 2025,
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor. Ut eget imperdiet neque. In sit amet imperdiet ante.',
  },
  {
    id: 'a2',
    title: 'Outstanding Young Researcher Award',
    recepient: 'Carlos Oliveira (PhD Candidate)',
    year: 2025,
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor. Ut eget imperdiet neque.',
  },
  {
    id: 'a3',
    title: 'National Innovation in Healthcare Tech',
    recepient: 'LIPAI & UNIFESP Joint Lab',
    year: 2024,
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor. Ut eget imperdiet neque. In sit amet imperdiet ante.',
  },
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
    id: 'p1',
    authors: 'Oliveira, C., Smith, J., Doe, J.',
    title: 'Dual-Branch Vision Transformers for Joint Classification and Segmentation of Histopathological Whole Slide Images',
    source: 'IEEE Transactions on Medical Imaging',
    year: 2026,
    type: 'Journal',
    link: 'https://doi.org/10.1109/TMI.2026.1234567',
    metrics: 'Impact Factor: 10.6 | SJR: Q1',
  },
  {
    id: 'p2',
    authors: 'Jenkins, S., Doe, J.',
    title: 'Self-Supervised Representation Learning on Small-Scale Medical Datasets via Multimodal Contrastive Clustering',
    source: 'Medical Image Analysis',
    year: 2025,
    type: 'Journal',
    link: 'https://doi.org/10.1016/j.media.2025.101112',
    metrics: 'Impact Factor: 13.8 | SJR: Q1',
  },
  {
    id: 'p3',
    authors: 'Oliveira, C., Martinez, B., Smith, J., Doe, J.',
    title: 'Generative Synthesis of Glomus Cells Using Denoising Diffusion Probabilistic Models',
    source: 'International Conference on Medical Image Computing and Computer-Assisted Intervention (MICCAI)',
    year: 2025,
    type: 'Conference',
    link: 'https://link.springer.com/chapter/10.1007/978-3-031-12345',
    metrics: 'Qualis: A1 | Peer Reviewed',
  },
  {
    id: 'p4',
    authors: 'Lee, D., Cooper, A., Doe, J.',
    title: 'Pixel-Level Unsupervised Domain Adaptation for Multi-Scanner Magnetic Resonance Imaging Segmentation',
    source: 'Computer Vision and Pattern Recognition Conference (CVPR) - Workshop on Medical Imaging',
    year: 2024,
    type: 'Conference',
    link: 'https://openaccess.thecvf.com/content/CVPR2024/workshop/medical',
    metrics: 'Peer Reviewed',
  },
  {
    id: 'p5',
    authors: 'Doe, J., Smith, J.',
    title: 'Computational Anatomy: Principles and Applications of Vision Models in Medicine',
    source: 'Academic Press, Elsevier',
    year: 2025,
    type: 'Book',
    link: 'https://www.elsevier.com/books/computational-anatomy',
    metrics: 'ISBN: 978-0-12-345678-9',
  },
  {
    id: 'p6',
    authors: 'Smith, J.',
    title: 'Chapter 4: Neural Networks for Radiology and Diagnostic Scan Analysis',
    source: 'Deep Learning in Clinical Workflows (Ed. A. Peterson)',
    year: 2024,
    type: 'Book',
    link: '#/publications/books',
    metrics: 'Book Chapter',
  },
  {
    id: 'p7',
    authors: 'Doe, J.',
    title: 'Invited Talk: Overcoming the Class Imbalance Challenge in Histopathology via Generative Synthesis',
    source: 'Latin American Congress on Medical Informatics (LACMI)',
    year: 2025,
    type: 'Talk',
    link: '#/publications/talks',
    metrics: 'Keynote Lecture',
  },
  {
    id: 'p8',
    authors: 'Smith, J.',
    title: 'Workshop Seminar: Designing Self-Supervised Neural Ensembles for Rare Disease Diagnostics',
    source: 'LIPAI Winter School Seminars',
    year: 2025,
    type: 'Talk',
    link: '#/publications/talks',
    metrics: 'Lecture Slides Available',
  },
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
