export interface CourseItem {
  id: string;
  code: string;
  name: string;
  level: string;
  instructor: string;
  desc: string;
}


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

