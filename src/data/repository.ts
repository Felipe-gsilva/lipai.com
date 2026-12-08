export interface RepositoryItem {
  id: string;
  title: string;
  type: 'Dataset' | 'Code';
  sizeOrLang: string;
  year: number;
  venue: string;
  desc: string;
  link: string;
  secondaryLink?: string;
}

// Source: Real datasets and source-code repositories linked from https://lipai.unifesp.br/
export const repositoryData: RepositoryItem[] = [
  // --- DATASETS ---
  {
    id: 'r-ds-1',
    title: 'OralEpitheliumDB Dataset',
    type: 'Dataset',
    sizeOrLang: 'Histopathology (H&E)',
    year: 2024,
    venue: 'Journal of Imaging Informatics in Medicine',
    desc: 'Public dataset for oral epithelial dysplasia (OED) histological image segmentation and classification, published by Silva et al. (2024).',
    link: 'https://github.com/LIPAI-Org/OralEpitheliumDB_Dataset/',
  },
  {
    id: 'r-ds-2',
    title: 'Histological Tissue Segmentation Dataset (RCAug)',
    type: 'Dataset',
    sizeOrLang: 'Zenodo Dataset',
    year: 2025,
    venue: 'IEEE SIBGRAPI 2025',
    desc: 'Annotated histological tissue dataset accompanying the U-Net + RCAug data augmentation segmentation study by de Oliveira et al. (2025).',
    link: 'https://zenodo.org/records/17754089',
  },

  // --- CODE REPOSITORIES ---
  {
    id: 'r-code-1',
    title: 'Norm_HE_ProtoSeg — Dictionary Learning Color Normalization',
    type: 'Code',
    sizeOrLang: 'LIPAI-Org / GitHub',
    year: 2025,
    venue: 'IEEE CBMS 2025',
    desc: 'Color normalization by dictionary learning with nuclear segmentation evaluation in H&E histological images (da Silva et al., 2025).',
    link: 'https://github.com/LIPAI-Org/Norm_HE_ProtoSeg/tree/main',
    secondaryLink: 'https://github.com/andreqsilva/TCC',
  },
  {
    id: 'r-code-2',
    title: 'unet-rcaug-histoseg — U-Net Histological Tissue Segmentation',
    type: 'Code',
    sizeOrLang: 'LIPAI-Org / GitHub',
    year: 2025,
    venue: 'IEEE SIBGRAPI 2025',
    desc: 'U-Net-based approach for histological tissue segmentation using RCAug data augmentation (de Oliveira et al., 2025).',
    link: 'https://github.com/LIPAI-Org/unet-rcaug-histoseg',
  },
  {
    id: 'r-code-3',
    title: 'ViT-ensemble-norm-class — Prostate Histological Image Classification',
    type: 'Code',
    sizeOrLang: 'LIPAI-Org / GitHub',
    year: 2025,
    venue: 'SIBGRAPI 2025 (SBC)',
    desc: 'Classification of prostate histological images using Vision Transformers with stain normalization and ensemble learning (de Albuquerque et al., 2025).',
    link: 'https://github.com/LIPAI-Org/ViT-ensemble-norm-class',
  },
  {
    id: 'r-code-4',
    title: 'lightweight-hybrid-ensemble — Ameloblastoma Classification',
    type: 'Code',
    sizeOrLang: 'LIPAI-Org / GitHub',
    year: 2025,
    venue: 'IEEE SIBGRAPI 2025 (Honorable Mention)',
    desc: 'Lightweight hybrid ensemble for ameloblastoma and ameloblastic carcinoma classification (de Oliveira et al., 2025).',
    link: 'https://github.com/LIPAI-Org/lightweight-hybrid-ensemble',
  },
  {
    id: 'r-code-5',
    title: 'Ensemble_Semantic_Seg — OED Semantic Segmentation Ensemble',
    type: 'Code',
    sizeOrLang: 'LIPAI-Org / GitHub',
    year: 2024,
    venue: 'IEEE SIBGRAPI 2024',
    desc: 'Ensemble of semantic segmentation models for oral epithelial dysplasia histological images (Silva et al., 2024).',
    link: 'https://github.com/LIPAI-Org/Ensemble_Semantic_Seg',
  },
  {
    id: 'r-code-6',
    title: 'CNN_Decomposition_Tucker — Deep Network Compression',
    type: 'Code',
    sizeOrLang: 'LIPAI-Org / GitHub',
    year: 2024,
    venue: 'SCITEPRESS 2024',
    desc: 'Investigation of deep neural network compression based on Tucker decomposition for oral cavity lesion classification (Fernandes et al., 2024).',
    link: 'https://github.com/LIPAI-Org/CNN_Decomposition_Tucker',
  },
  {
    id: 'r-code-7',
    title: 'normalization_sparsity_EA — Evolutionary Stain Normalization',
    type: 'Code',
    sizeOrLang: 'LIPAI-Org / GitHub',
    year: 2024,
    venue: 'Pattern Analysis and Applications 2024',
    desc: 'Evaluation of sparsity metrics and evolutionary algorithms applied for normalization of H&E histological images (Tosta et al., 2024).',
    link: 'https://github.com/LIPAI-Org/normalization_sparsity_EA',
  },
  {
    id: 'r-code-8',
    title: 'Higuchi Fractal Dimension (Multidimensional Color Images)',
    type: 'Code',
    sizeOrLang: 'Software Impacts / GitHub',
    year: 2024,
    venue: 'Software Impacts 2024',
    desc: 'Multidimensional Higuchi fractal dimension implementation for color image analysis (Tenguam et al., 2024).',
    link: 'https://github.com/SoftwareImpacts/SIMPAC-2024-57',
    secondaryLink: 'https://github.com/JaquelineJunko/Higuchi-Fractal-Dimension-with-a-multidimensional-approach-for-color-images/blob/main/README.md',
  },
  {
    id: 'r-code-9',
    title: 'SCN-RDL-normalization — Robust Dictionary Learning Stain Normalization',
    type: 'Code',
    sizeOrLang: 'LIPAI-Org / GitHub',
    year: 2023,
    venue: 'Biomedical Signal Processing and Control 2023',
    desc: 'Stain color normalization with robust dictionary learning for breast cancer histological images processing (Tosta et al., 2023).',
    link: 'https://github.com/LIPAI-Org/SCN-RDL-normalization',
  },
  {
    id: 'r-code-10',
    title: 'Percolation Features — Fractal Properties in Color Images',
    type: 'Code',
    sizeOrLang: 'Software Impacts / GitHub',
    year: 2022,
    venue: 'Software Impacts 2022',
    desc: 'Approach for evaluating fractal properties in color images using percolation theory (Roberto et al., 2022).',
    link: 'https://github.com/SoftwareImpacts/SIMPAC-2022-101',
  },
  {
    id: 'r-code-11',
    title: 'Sample Entropy Signatures (SampEn)',
    type: 'Code',
    sizeOrLang: 'Software Impacts / GitHub',
    year: 2022,
    venue: 'Software Impacts 2022',
    desc: 'Sample entropy signatures software package for interpreting SampEn values in image analysis (Rozendo et al., 2022).',
    link: 'https://github.com/SoftwareImpacts/SIMPAC-2022-64',
  },
];
