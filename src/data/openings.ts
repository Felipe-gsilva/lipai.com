export interface OpeningItem {
  id: string;
  title: string;
  type: string;
  requirements: string;
  stipend: string;
  desc: string;
  link?: string;
}

// Aligned with https://lipai.unifesp.br/join-us and https://lipai.unifesp.br/news
export const openingsData: OpeningItem[] = [
  {
    id: 'o1',
    title: 'Scientific Initiation (Iniciação Científica)',
    type: 'Undergraduate Research',
    requirements:
      'Highly desirable to have studied one or more of: Algorithms and data structures II, Algorithms in bioinformatics, Applications of machine learning, Artificial intelligence, Biomedical images, Computer vision, Digital image processing, or Pattern recognition.',
    stipend: 'FAPESP / CNPq / FAPEMIG / Institutional fellowships (subject to agency calls)',
    desc: 'Undergraduate students from partner institutions (UNIFESP, USP, UNESP, UFU, IFTM, IFSP) interested in computer vision, medical image computing, histopathology, and machine learning are invited to contact lipai.group@gmail.com.',
    link: 'mailto:lipai.group@gmail.com',
  },
  {
    id: 'o2',
    title: "Master's and PhD Research Tracks",
    type: 'Graduate Research (MSc / PhD)',
    requirements:
      'Background in Computer Science, Biomedical Engineering, Mathematics, or related fields, ideally with coursework in machine learning, computer vision, digital image processing, or pattern recognition.',
    stipend: 'CAPES / CNPq / FAPESP / FAPEMIG graduate fellowships (subject to program admission)',
    desc: 'Prospective graduate candidates interested in histopathology images, white blood cell analysis, magnetic resonance imaging (MRI), explainable AI, and deep learning can reach out via lipai.group@gmail.com.',
    link: 'mailto:lipai.group@gmail.com',
  },
  {
    id: 'o3',
    title: 'Postdoctoral Research & International Collaboration',
    type: 'Postdoc / Visiting Scholar',
    requirements:
      'PhD in Computer Science, Biomedical Engineering, or a closely related field with research experience in medical image computing, computer vision, or artificial intelligence.',
    stipend: 'FAPESP / CNPq / CAPES postdoctoral fellowships or joint institutional grants',
    desc: 'Researchers interested in postdoctoral fellowships or interdisciplinary collaborations with LIPAI can get in touch through lipai.group@gmail.com.',
    link: 'mailto:lipai.group@gmail.com',
  },
  {
    id: 'o4',
    title: 'Manuscript Reviewer Registration (Image Processing & Computer Vision)',
    type: 'Academic Service',
    requirements:
      'Experience in image processing, computer vision, pattern recognition, or medical image analysis.',
    stipend: 'Volunteer academic peer review',
    desc: 'Register to review scientific manuscripts in image processing and computer vision through the official LIPAI form.',
    link: 'https://forms.gle/sbXCqES3XRPU52K19',
  },
];
