export interface ResearchLine {
  id: string;
  title: string;
  desc: string;
  keywords: string[];
}

// Aligned with research interests and applications published on https://lipai.unifesp.br/
export const researchLinesData: ResearchLine[] = [
  {
    id: 'rl1',
    title: 'Medical Image Computing & Histopathology',
    desc: 'Development of computational methods for H&E stain color normalization, nuclei and lesion segmentation, and automated grading across histopathological images (oral epithelial dysplasia, breast, colorectal, prostate, and lymphoma), white blood cell images, and magnetic resonance imaging (MRI).',
    keywords: ['Histopathology (H&E)', 'Stain Normalization', 'Nuclei Segmentation', 'White Blood Cells', 'MRI'],
  },
  {
    id: 'rl2',
    title: 'Computer Vision & Pattern Recognition',
    desc: 'Extraction and combination of handcrafted and deep visual representations—including fractal geometry, percolation features, multidimensional sample entropy, polynomial classifiers, and convolutional and hybrid Vision Transformer ensembles.',
    keywords: ['Computer Vision', 'Fractal Geometry', 'Percolation Features', 'Sample Entropy', 'Vision Transformers'],
  },
  {
    id: 'rl3',
    title: 'Artificial Intelligence, Machine Learning & XAI',
    desc: 'Investigation of deep learning, ensemble learning, explainable artificial intelligence (XAI), generative models (GANs and autoencoders), data augmentation, evolutionary optimization, and model compression for reliable clinical decision support.',
    keywords: ['Deep Learning', 'Explainable AI (XAI)', 'Generative Models (GANs)', 'Ensemble Learning', 'Model Compression'],
  },
];
