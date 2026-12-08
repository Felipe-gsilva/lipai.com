export interface CourseItem {
  id: string;
  code: string;
  name: string;
  level: 'Graduate' | 'Undergraduate';
  instructor: string;
  institution: string;
  desc: string;
  slidesUrl?: string;
  videosUrl?: string;
}

// Source: https://lipai.unifesp.br/teaching (all 10 courses with slides & video links)
export const coursesData: CourseItem[] = [
  {
    id: 'c1',
    code: 'PG-VC',
    name: 'Visão Computacional',
    level: 'Graduate',
    instructor: 'LIPAI Team',
    institution: 'Universidade Federal de São Paulo (UNIFESP)',
    desc: 'Disciplina de Pós-Graduação ministrada na Universidade Federal de São Paulo (em português).',
    slidesUrl: 'https://drive.google.com/drive/folders/1L8SKAoxXQv2j9bpFrXFHI9r7pHbJtz3B?usp=sharing',
    videosUrl: 'https://eduplay.rnp.br/portal/playlist/187017',
  },
  {
    id: 'c2',
    code: 'PG-PIM',
    name: 'Processamento de Imagens Médicas',
    level: 'Graduate',
    instructor: 'LIPAI Team',
    institution: 'Universidade Federal de São Paulo (UNIFESP)',
    desc: 'Disciplina de Pós-Graduação ministrada na Universidade Federal de São Paulo (em português).',
    slidesUrl: 'https://drive.google.com/drive/folders/1B3bhDsQIlMPGemik8E2VCHGUPrD2xvUK?usp=sharing',
    videosUrl: 'https://eduplay.rnp.br/portal/playlist/187795',
  },
  {
    id: 'c3',
    code: 'UG-IC1',
    name: 'Introdução à Computação I',
    level: 'Undergraduate',
    instructor: 'LIPAI Team',
    institution: 'Universidade de São Paulo (USP)',
    desc: 'Disciplina de Graduação ministrada na Universidade de São Paulo (em português).',
    slidesUrl: 'https://drive.google.com/drive/folders/18CZQp49Q3NdlTZBU7zzVI4W6wb3cBmpT?usp=sharing',
  },
  {
    id: 'c4',
    code: 'UG-AOC',
    name: 'Arquitetura e Organização de Computadores',
    level: 'Undergraduate',
    instructor: 'LIPAI Team',
    institution: 'Universidade Federal de São Paulo (UNIFESP)',
    desc: 'Disciplina de Graduação ministrada na Universidade Federal de São Paulo (em português).',
    slidesUrl: 'https://drive.google.com/drive/folders/1ZMfzwXhxImc6O-tnwmzEJ9YRdqToH1MW?usp=sharing',
  },
  {
    id: 'c5',
    code: 'UG-CD',
    name: 'Circuitos Digitais',
    level: 'Undergraduate',
    instructor: 'LIPAI Team',
    institution: 'Universidade Federal de São Paulo (UNIFESP)',
    desc: 'Disciplina de Graduação ministrada na Universidade Federal de São Paulo (em português).',
    slidesUrl: 'https://drive.google.com/drive/folders/1sgmMBLArrTDK-DRz9Yk1gYm4emGMCR2g?usp=sharing',
  },
  {
    id: 'c6',
    code: 'UG-COMP',
    name: 'Compiladores',
    level: 'Undergraduate',
    instructor: 'LIPAI Team',
    institution: 'Universidade Federal de São Paulo (UNIFESP)',
    desc: 'Disciplina de Graduação ministrada na Universidade Federal de São Paulo (em português).',
  },
  {
    id: 'c7',
    code: 'UG-LSC',
    name: 'Laboratório de Sistemas Computacionais: Compiladores',
    level: 'Undergraduate',
    instructor: 'LIPAI Team',
    institution: 'Universidade Federal de São Paulo (UNIFESP)',
    desc: 'Disciplina de Graduação ministrada na Universidade Federal de São Paulo (em português).',
  },
  {
    id: 'c8',
    code: 'UG-RPI',
    name: 'Reconhecimento de Padrões em Imagens',
    level: 'Undergraduate',
    instructor: 'LIPAI Team',
    institution: 'Universidade de São Paulo (USP)',
    desc: 'Disciplina de Graduação ministrada na Universidade de São Paulo (em português).',
    slidesUrl: 'https://drive.google.com/drive/folders/19blbrAnvE2xfJ2KIltL-xoB2cAD6CJBP?usp=drive_link',
  },
  {
    id: 'c9',
    code: 'UG-SO',
    name: 'Sistemas Operacionais',
    level: 'Undergraduate',
    instructor: 'LIPAI Team',
    institution: 'Universidade Federal de São Paulo (UNIFESP)',
    desc: 'Disciplina de Graduação ministrada na Universidade Federal de São Paulo (em português).',
    slidesUrl: 'https://drive.google.com/drive/folders/15WdrI1ope2IRyKpbLZotoOlByxhzsxOt?usp=sharing',
  },
  {
    id: 'c10',
    code: 'UG-TCC1',
    name: 'Trabalho de Conclusão de Curso I',
    level: 'Undergraduate',
    instructor: 'LIPAI Team',
    institution: 'Universidade Federal de São Paulo (UNIFESP)',
    desc: 'Disciplina de Graduação ministrada na Universidade Federal de São Paulo (em português).',
    slidesUrl: 'https://drive.google.com/drive/folders/1lvyZ1eYZOzf1ggJskWjWVsAqKQ0Y8Gah?usp=sharing',
  },
];
