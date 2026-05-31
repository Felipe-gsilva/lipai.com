export type UniversityId = 'ifsp' | 'iftm' | 'ufu' | 'unesp' | 'unifesp' | 'usp';

export interface UniversityItem {
  id: UniversityId;
  shortName: string;
  fullName: string;
  href: string;
  logoSrc: string;
}

export const DEFAULT_UNIVERSITIES: UniversityItem[] = [
  {
    id: 'ifsp',
    shortName: 'IFSP',
    fullName: 'Instituto Federal de São Paulo',
    href: 'https://ifsp.edu.br/',
    logoSrc: '/universities/ifsp.png',
  },
  {
    id: 'iftm',
    shortName: 'IFTM',
    fullName: 'Instituto Federal do Triângulo Mineiro',
    href: 'https://iftm.edu.br/',
    logoSrc: '/universities/iftm.png',
  },
  {
    id: 'ufu',
    shortName: 'UFU',
    fullName: 'Universidade Federal de Uberlândia',
    href: 'https://ufu.br/',
    logoSrc: '/universities/ufu.png',
  },
  {
    id: 'unesp',
    shortName: 'UNESP',
    fullName: 'Universidade Estadual Paulista (UNESP)',
    href: 'https://www.unesp.br/',
    logoSrc: '/universities/unesp.png',
  },
  {
    id: 'unifesp',
    shortName: 'UNIFESP',
    fullName: 'Universidade Federal de São Paulo (UNIFESP)',
    href: 'https://www.unifesp.br/',
    logoSrc: '/universities/unifesp.png',
  },
  {
    id: 'usp',
    shortName: 'USP',
    fullName: 'Universidade de São Paulo (USP)',
    href: 'https://www5.usp.br/',
    logoSrc: '/universities/usp.png',
  },
];
