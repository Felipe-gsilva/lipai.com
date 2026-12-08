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
    logoClassName: 'h-12 sm:h-14 md:h-16',
  },
  {
    id: 'cnpq',
    shortName: 'CNPq',
    fullName: 'Conselho Nacional de Desenvolvimento Científico e Tecnológico (CNPq)',
    href: 'https://www.gov.br/cnpq/pt-br',
    logoSrc: '/funders/cnpq.png',
    logoClassName: 'h-[52px] sm:h-[60px] md:h-[68px]',
  },
  {
    id: 'fapemig',
    shortName: 'FAPEMIG',
    fullName: 'Fundação de Amparo à Pesquisa do Estado de Minas Gerais (FAPEMIG)',
    href: 'https://fapemig.br/',
    logoSrc: '/funders/fapemig.png',
    logoClassName: 'h-12 sm:h-14 md:h-16',
  },
  {
    id: 'fapesp',
    shortName: 'FAPESP',
    fullName: 'Fundação de Amparo à Pesquisa do Estado de São Paulo (FAPESP)',
    href: 'https://fapesp.br/',
    logoSrc: '/funders/fapesp.png',
    logoClassName: 'h-8 sm:h-9 md:h-10',
  },
];
