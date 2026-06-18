export interface AwardItem {
  id: string;
  title: string;
  recepient: string;
  year: number;
  desc: string;
}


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

