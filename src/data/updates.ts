export interface UpdateItem {
  id: string;
  title: string;
  category: 'Publication' | 'Event' | 'Opportunity' | 'Repository';
  date: string;
  imageUrl: string;
  desc: string;
}


export const updatesData: UpdateItem[] = [
  {
    id: 'u1',
    title: 'New medical computer vision model published in top-tier journal...',
    category: 'Publication',
    date: 'October 12, 2026',
    imageUrl: 'https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&w=400&q=80',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor.',
  },
  {
    id: 'u2',
    title: 'LIPAI hosts state-of-the-art medical AI workshop...',
    category: 'Event',
    date: 'October 05, 2026',
    imageUrl: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=400&q=80',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor.',
  },
  {
    id: 'u3',
    title: 'Open applications for undergraduate research fellowships...',
    category: 'Opportunity',
    date: 'September 28, 2026',
    imageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=400&q=80',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor.',
  },
  {
    id: 'u4',
    title: 'High-resolution histopathology dataset released for public use...',
    category: 'Repository',
    date: 'September 15, 2026',
    imageUrl: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=400&q=80',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor.',
  },
];

