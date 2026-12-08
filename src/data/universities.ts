export type UniversityId = 'ifsp' | 'iftm' | 'ufu' | 'unesp' | 'unifesp' | 'usp';

export interface UniversityItem {
  id: UniversityId;
  shortName: string;
  fullName: string;
  href: string;
  logoSrc: string;
}

// Campus links aligned with https://lipai.unifesp.br/
export const DEFAULT_UNIVERSITIES: UniversityItem[] = [
  {
    id: 'ifsp',
    shortName: 'IFSP',
    fullName: 'Instituto Federal de São Paulo (IFSP)',
    href: 'https://ifsp.edu.br/',
    logoSrc: '/universities/ifsp.png',
  },
  {
    id: 'iftm',
    shortName: 'IFTM',
    fullName: 'Instituto Federal do Triângulo Mineiro (IFTM — Ituiutaba)',
    href: 'https://iftm.edu.br/ituiutaba/',
    logoSrc: '/universities/iftm.png',
  },
  {
    id: 'ufu',
    shortName: 'UFU',
    fullName: 'Universidade Federal de Uberlândia (UFU)',
    href: 'https://ufu.br/',
    logoSrc: '/universities/ufu.png',
  },
  {
    id: 'unesp',
    shortName: 'UNESP',
    fullName: 'Universidade Estadual Paulista (UNESP — IBILCE)',
    href: 'https://www.ibilce.unesp.br/',
    logoSrc: '/universities/unesp.png',
  },
  {
    id: 'unifesp',
    shortName: 'UNIFESP',
    fullName: 'Universidade Federal de São Paulo (UNIFESP — SJC)',
    href: 'https://unifesp.br/campus/sjc/',
    logoSrc: '/universities/unifesp.png',
  },
  {
    id: 'usp',
    shortName: 'USP',
    fullName: 'Universidade de São Paulo (USP — Ribeirão Preto)',
    href: 'https://dcm.ffclrp.usp.br/',
    logoSrc: '/universities/usp.png',
  },
];
