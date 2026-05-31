export type FunderId = 'capes' | 'cnpq' | 'fapemig' | 'fapesp';

export interface FunderItem {
  id: FunderId;
  shortName: string;
  fullName: string;
  href: string;
  logoSrc: string;
  logoClassName?: string;
}

export const DEFAULT_FUNDERS: FunderItem[] = [
  {
    id: 'capes',
    shortName: 'CAPES',
    fullName: 'Coordenação de Aperfeiçoamento de Pessoal de Nível Superior (CAPES)',
    href: 'https://www.gov.br/capes/pt-br',
    logoSrc: '/funders/capes.png',
  },
  {
    id: 'cnpq',
    shortName: 'CNPq',
    fullName: 'Conselho Nacional de Desenvolvimento Científico e Tecnológico (CNPq)',
    href: 'https://www.gov.br/cnpq/pt-br',
    logoSrc: '/funders/cnpq.png',
  },
  {
    id: 'fapemig',
    shortName: 'FAPEMIG',
    fullName: 'Fundação de Amparo à Pesquisa do Estado de Minas Gerais (FAPEMIG)',
    href: 'https://fapemig.br/',
    logoSrc: '/funders/fapemig.png',
    logoClassName: 'scale-200',
  },
  {
    id: 'fapesp',
    shortName: 'FAPESP',
    fullName: 'Fundação de Amparo à Pesquisa do Estado de São Paulo (FAPESP)',
    href: 'https://fapesp.br/',
    logoSrc: '/funders/fapesp.png',
    logoClassName: 'scale-50',
  },
];
