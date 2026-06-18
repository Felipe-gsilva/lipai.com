export interface OpeningItem {
  id: string;
  title: string;
  type: string;
  requirements: string;
  stipend: string;
  desc: string;
}


export const openingsData: OpeningItem[] = [
  {
    id: 'o1',
    title: 'Postdoctoral Fellowship in Computational Histopathology',
    type: 'Postdoc',
    requirements: 'Ph.D. in Computer Science, Bioengineering, or related field with strong PyTorch coding background and publications in top-tier medical AI journals.',
    stipend: 'Competitive (FAPESP Standard Postdoc Salary)',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor. Ut eget imperdiet neque. In sit amet imperdiet ante. Curabitur convallis felis ac sodales tristique.',
  },
  {
    id: 'o2',
    title: 'Ph.D. Positions in Generative AI for Diagnostic MR Reconstruction',
    type: 'PhD Fellowship',
    requirements: 'Master\'s degree in Computer Science or Electrical Engineering, solid knowledge of Deep Learning and Generative Diffusion Models.',
    stipend: 'Standard Graduate Research Fellowship',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor. Ut eget imperdiet neque. In sit amet imperdiet ante.',
  },
  {
    id: 'o3',
    title: 'Undergraduate Scientific Initiation (IC) in Medical Image Segmentation',
    type: 'Undergrad Research',
    requirements: 'Enrolled in Computer Science or Biomedical Engineering, basic programming skills in Python, and strong interest in Healthcare AI.',
    stipend: 'CNPq/FAPESP Institutional Fellowship',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor. Ut eget imperdiet neque.',
  },
];
