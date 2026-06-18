export interface RepositoryItem {
  id: string;
  title: string;
  type: 'Dataset' | 'Code';
  sizeOrLang: string;
  desc: string;
  link: string;
}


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

