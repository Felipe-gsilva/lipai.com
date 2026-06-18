export interface ResearchLine {
  id: string;
  title: string;
  desc: string;
  keywords: string[];
}


export const researchLinesData: ResearchLine[] = [
  {
    id: 'rl1',
    title: 'Medical Image Classification & Segmentation',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor. Ut eget imperdiet neque. In sit amet imperdiet ante. Curabitur convallis felis ac sodales tristique. Proin porta est eu ex facilisis vulputate.',
    keywords: ['Convolutional Networks', 'UNet', 'Magnetic Resonance', 'CT Scans', 'Self-Supervised Learning'],
  },
  {
    id: 'rl2',
    title: 'Digital Pathology & Computational Histology',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor. Ut eget imperdiet neque. In sit amet imperdiet ante. Curabitur convallis felis ac sodales tristique. Proin porta est eu ex facilisis vulputate.',
    keywords: ['Whole Slide Images', 'Cell Segmentation', 'Cancer Grading', 'Vision Transformers', 'Weakly-Supervised Learning'],
  },
  {
    id: 'rl3',
    title: 'Generative AI & Image Synthesis for Data Scarcity',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor. Ut eget imperdiet neque. In sit amet imperdiet ante. Curabitur convallis felis ac sodales tristique. Proin porta est eu ex facilisis vulputate.',
    keywords: ['Diffusion Models', 'Generative Adversarial Networks (GANs)', 'Virtual Histology', 'Data Augmentation', 'Class Imbalance'],
  },
];

