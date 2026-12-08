export interface NewsItem {
  id: string;
  title: string;
  desc: string;
  date: string;
  type: 'Announcement' | 'Participation';
  link?: string;
}

// Source: https://lipai.unifesp.br/news + verified milestones from awards/publications
export const newsData: NewsItem[] = [
  {
    id: 'n1',
    title: 'Registration to review manuscripts of image processing and computer vision',
    desc: 'Researchers and specialists interested in reviewing scientific manuscripts in image processing, computer vision, and medical image analysis can register through our official reviewer form.',
    date: 'Open Call',
    type: 'Announcement',
    link: 'https://forms.gle/sbXCqES3XRPU52K19',
  },
  {
    id: 'n2',
    title: 'New 2026 article published in Biomedical Signal Processing and Control',
    desc: 'Pereira et al. published "Evaluation of fractal descriptors, deep features and XAI representations with LASSO-regularized Hermite polynomial classifier for H&E histological image classification" (Vol. 112, 108393).',
    date: '2026',
    type: 'Announcement',
    link: 'https://doi.org/10.1016/j.bspc.2025.108393',
  },
  {
    id: 'n3',
    title: 'Calendar with upcoming scientific events related to our research projects',
    desc: 'Consult the curated spreadsheet of upcoming conferences, workshops, and deadlines in image processing, computer vision, and medical AI maintained by LIPAI (updated Feb. 19, 2026).',
    date: 'Feb. 19, 2026',
    type: 'Participation',
    link: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTbUgLLhIpa_imWou7fR_D6JzYOKoWXK_DrXA5JX5keqceERFNQYFW0slDifmTxPw/pubhtml',
  },
  {
    id: 'n4',
    title: 'Honorable Mention at SIBGRAPI 2025 (CV/PR/IP Track)',
    desc: 'The paper "Lightweight Hybrid Ensemble for Ameloblastoma and Ameloblastic Carcinoma Classification" by de Oliveira et al. received Honorable Mention at the 38th SIBGRAPI in recognition of its outstanding contribution.',
    date: 'September 2025',
    type: 'Participation',
    link: 'https://doi.org/10.1109/SIBGRAPI67909.2025.11223358',
  },
  {
    id: 'n5',
    title: 'Best Paper Award at CIARP 2023 (IAPR)',
    desc: 'The paper "Detection of Covid-19 in Chest X-Ray Images Using Percolation Features and Hermite Polynomial Classification" by Roberto et al. won the Best Paper Award at the 26th Iberoamerican Congress on Pattern Recognition.',
    date: 'November 2023',
    type: 'Participation',
    link: 'https://doi.org/10.1007/978-3-031-49018-7_12',
  },
];
