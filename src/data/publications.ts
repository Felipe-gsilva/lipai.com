export interface Publication {
  id: string;
  authors: string;
  title: string;
  source: string;
  year: number;
  type: 'Journal' | 'Conference' | 'Book' | 'Talk';
  link: string;
  metrics?: string;
}


export const publicationsData: Publication[] = [
  {
    id: 'pub-1',
    authors: 'Pereira, D. C., Silva, A. B., Longo, L. H., Loyola, A. M., Cardoso, S. V., de Faria, P. R., ... & Nascimento, M. Z.',
    title: 'Evaluation of fractal descriptors, deep features and XAI representations with LASSO-regularized Hermite polynomial classifier for H&E histological image classification',
    source: 'Biomedical Signal Processing and Control, 112, 108393.',
    year: 2026,
    type: 'Journal',
    link: 'https://doi.org/10.1016/j.bspc.2025.108393'
  },
  {
    id: 'pub-2',
    authors: 'Roberto, G. F., Pereira, D. C., Martins, A. S., Tosta, T. A., Soares, C., Lumini, A., ... & Nascimento, M. Z.',
    title: 'Exploring percolation features with polynomial algorithms for classifying Covid-19 in chest X-ray images',
    source: 'Pattern Recognition Letters, 189, 248-255.',
    year: 2025,
    type: 'Journal',
    link: 'https://doi.org/10.1016/j.patrec.2024.07.022'
  },
  {
    id: 'pub-3',
    authors: 'Miguel, P. L., Neves, L. A., Lumini, A., Medalha, G. C., Roberto, G. F., Rozendo, G. B., ... & do Nascimento, M. Z.',
    title: 'Entropy-Regularized Attention for Explainable Histological Classification with Convolutional and Hybrid Models',
    source: 'Entropy, 27(7), 722.',
    year: 2025,
    type: 'Journal',
    link: 'https://doi.org/10.3390/e27070722'
  },
  {
    id: 'pub-4',
    authors: 'Rozendo, G. B., Garcia, B. L. D. O., Borgue, V. A. T., Lumini, A., Tosta, T. A. A., Nascimento, M. Z. D., & Neves, L. A.',
    title: 'Data augmentation in histopathological classification: An analysis exploring gans with xai and vision transformers',
    source: 'Applied Sciences, 14(18), 8125.',
    year: 2024,
    type: 'Journal',
    link: 'https://doi.org/10.3390/app14188125'
  },
  {
    id: 'pub-5',
    authors: 'Roberto, G. F., Neves, L. A., Lumini, A., Martins, A. S., & Nascimento, M. Z. D.',
    title: 'An ensemble of learned features and reshaping of fractal geometry-based descriptors for classification of histological images',
    source: 'Pattern Analysis and Applications, 27(1), 8.',
    year: 2024,
    type: 'Journal',
    link: 'https://doi.org/10.1007/s10044-024-01223-w'
  },
  {
    id: 'pub-6',
    authors: 'Tenguam, J. J., da Costa Longo, L. H., Roberto, G. F., Tosta, T. A., Silva, A. B., do Nascimento, M. Z., & Neves, L. A.',
    title: 'Higuchi Fractal Dimension with a multidimensional approach for color images',
    source: 'Software Impacts, 21, 100690.',
    year: 2024,
    type: 'Journal',
    link: 'https://doi.org/10.1016/j.simpa.2024.100690'
  },
  {
    id: 'pub-7',
    authors: 'Silva, A. B., Martins, A. S., Tosta, T. A. A., Loyola, A. M., Cardoso, S. V., Neves, L. A., ... & do Nascimento, M. Z.',
    title: 'OralEpitheliumDB: A dataset for oral epithelial dysplasia image segmentation and classification',
    source: 'Journal of Imaging Informatics in Medicine, 1-20.',
    year: 2024,
    type: 'Journal',
    link: 'https://doi.org/10.1007/s10278-024-01041-w'
  },
  {
    id: 'pub-8',
    authors: 'Tenguam, J. J., Longo, L. H. D. C., Roberto, G. F., Tosta, T. A., de Faria, P. R., Loyola, A. M., ... & Neves, L. A.',
    title: 'Ensemble learning-based solutions: An approach for evaluating multiple features in the context of H&E histological images',
    source: 'Applied Sciences, 14(3), 1084.',
    year: 2024,
    type: 'Journal',
    link: 'https://doi.org/10.3390/app14031084'
  },
  {
    id: 'pub-9',
    authors: 'Tosta, T. A. A., de Faria, P. R., Neves, L. A., Martins, A. S., Kaushal, C., & do Nascimento, M. Z.',
    title: 'Evaluation of sparsity metrics and evolutionary algorithms applied for normalization of H&E histological images',
    source: 'Pattern Analysis and Applications, 27(1), 11.',
    year: 2024,
    type: 'Journal',
    link: 'https://doi.org/10.1007/s10044-024-01218-7'
  },
  {
    id: 'pub-10',
    authors: 'Martinez, J. M. C., Neves, L. A., Longo, L. H. D. C., Rozendo, G. B., Roberto, G. F., Tosta, T. A. A., ... & do Nascimento, M. Z.',
    title: 'Exploring DeepDream and XAI representations for classifying histological images',
    source: 'SN Computer Science, 5(4), 362.',
    year: 2024,
    type: 'Journal',
    link: 'https://doi.org/10.1007/s42979-024-02671-1'
  },
  {
    id: 'pub-11',
    authors: 'de Oliveira, C. I., do Nascimento, M. Z., Roberto, G. F., Tosta, T. A., Martins, A. S., & Neves, L. A.',
    title: 'Hybrid models for classifying histological images: An association of deep features by transfer learning with ensemble classifier',
    source: 'Multimedia Tools and Applications, 83(8), 21929-21952.',
    year: 2024,
    type: 'Journal',
    link: 'https://doi.org/10.1007/s11042-023-16351-4'
  },
  {
    id: 'pub-12',
    authors: 'Dos Santos, D. F., de Faria, P. R., Travençolo, B. A., & do Nascimento, M. Z.',
    title: 'Influence of data augmentation strategies on the segmentation of Oral histological images using fully convolutional neural networks',
    source: 'Journal of Digital Imaging, 36(4), 1608-1623.',
    year: 2023,
    type: 'Journal',
    link: 'https://doi.org/10.1007/s10278-023-00814-z'
  },
  {
    id: 'pub-13',
    authors: 'Tosta, T. A. A., Freitas, A. D., de Faria, P. R., Neves, L. A., Martins, A. S., & do Nascimento, M. Z.',
    title: 'A stain color normalization with robust dictionary learning for breast cancer histological images processing',
    source: 'Biomedical Signal Processing and Control, 85, 104978.',
    year: 2023,
    type: 'Journal',
    link: 'https://doi.org/10.1016/j.bspc.2023.104978'
  },
  {
    id: 'pub-14',
    authors: 'Longo, L. H. D. C., Roberto, G. F., Tosta, T. A., de Faria, P. R., Loyola, A. M., Cardoso, S. V., ... & Neves, L. A.',
    title: 'Classification of multiple H&E images via an ensemble computational scheme',
    source: 'Entropy, 26(1), 34.',
    year: 2023,
    type: 'Journal',
    link: 'https://doi.org/10.3390/e26010034'
  },
  {
    id: 'pub-15',
    authors: 'Miguel, J. P. M., Neves, L. A., Martins, A. S., do Nascimento, M. Z., & Tosta, T. A. A.',
    title: 'Analysis of neural networks trained with evolutionary algorithms for the classification of breast cancer histological images',
    source: 'Expert Systems with Applications, 120609.',
    year: 2023,
    type: 'Journal',
    link: 'https://doi.org/10.1016/j.eswa.2023.120609'
  },
  {
    id: 'pub-16',
    authors: 'Roberto, G. F., Neves, L. A., da Costa Longo, L. H., Rozendo, G. B., Tosta, T. A. A., de Faria, P. R., ... & do Nascimento, M. Z.',
    title: 'Percolation Features: An approach for evaluating fractal properties in colour images',
    source: 'Software Impacts, 14, 100387.',
    year: 2022,
    type: 'Journal',
    link: 'https://doi.org/10.1016/j.simpa.2022.100387'
  },
  {
    id: 'pub-17',
    authors: 'Silva, A. B., Martins, A. S., Tosta, T. A. A., Neves, L. A., Servato, J. P. S., de Araújo, M. S., ... & do Nascimento, M. Z.',
    title: 'Computational analysis of histological images from hematoxylin and eosin-stained oral epithelial dysplasia tissue sections',
    source: 'Expert Systems with Applications, 193, 116456.',
    year: 2022,
    type: 'Journal',
    link: 'https://doi.org/10.1016/j.eswa.2021.116456'
  },
  {
    id: 'pub-18',
    authors: '',
    title: 'Segato Dos Santos, L. F.; Neves, L. A.; Rozendo, G. B.; Ribeiro, M. G.; Nascimento, M. Z.; Azevedo Tosta, T. A. Multidimensional and fuzzy sample entropy (SampEnMF) for quantifying H&E histological images of colorectal cancer. Computers In Biology And Medicine, v. 103, p. 148-160, 2018. https://doi.org/10.1016/j.compbiomed.2018.10.013',
    source: '',
    year: 2026,
    type: 'Journal',
    link: ''
  }
];

