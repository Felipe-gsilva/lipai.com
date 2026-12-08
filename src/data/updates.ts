export interface UpdateItem {
  id: string;
  title: string;
  category: 'Publication' | 'Event' | 'Opportunity' | 'Repository';
  date: string;
  imageUrl: string;
  desc: string;
}

// Highlighted real items from https://lipai.unifesp.br/
export const updatesData: UpdateItem[] = [
  {
    id: 'u1',
    title: 'Fractal descriptors, deep features & XAI for H&E classification (BSPC)',
    category: 'Publication',
    date: '2026',
    imageUrl: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=900&q=85',
    desc: 'New journal article by Pereira et al. in Biomedical Signal Processing and Control (Vol. 112) combining fractal descriptors, deep features, and LASSO-regularized Hermite polynomial classification.',
  },
  {
    id: 'u2',
    title: 'Upcoming scientific events calendar & SIBGRAPI 2025 Honorable Mention',
    category: 'Event',
    date: 'Feb. 19, 2026',
    imageUrl: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=85',
    desc: 'Updated calendar of scientific conferences in image processing and computer vision, plus our SIBGRAPI 2025 Honorable Mention for ameloblastoma classification.',
  },
  {
    id: 'u3',
    title: 'Manuscript reviewer registration & research opportunities at LIPAI',
    category: 'Opportunity',
    date: 'Open Call',
    imageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=85',
    desc: 'Register to review manuscripts in image processing and computer vision, or contact lipai.group@gmail.com regarding scientific initiation, MSc, PhD, and postdoc tracks.',
  },
  {
    id: 'u4',
    title: 'Open datasets & code on LIPAI-Org GitHub and Zenodo (OralEpitheliumDB)',
    category: 'Repository',
    date: '2024–2025',
    imageUrl: 'https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&w=900&q=85',
    desc: 'Public datasets (OralEpitheliumDB and Zenodo RCAug histological tissue segmentation) and open-source implementations available on github.com/LIPAI-Org.',
  },
];
