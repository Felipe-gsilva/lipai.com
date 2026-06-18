export interface NewsItem {
  id: string;
  title: string;
  desc: string;
  date: string;
  type: 'Announcement' | 'Participation';
  link?: string;
}


export const newsData: NewsItem[] = [
  {
    id: 'n1',
    title: 'LIPAI receives national funding award for Digital Pathology development',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor. Ut eget imperdiet neque. In sit amet imperdiet ante. Curabitur convallis felis ac sodales tristique. Proin porta est eu ex facilisis vulputate.',
    date: 'May 10, 2026',
    type: 'Announcement',
  },
  {
    id: 'n2',
    title: 'Professor Jane Doe elected board member of National Computer Vision Association',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor. Ut eget imperdiet neque. In sit amet imperdiet ante. Curabitur convallis felis ac sodales tristique.',
    date: 'April 22, 2026',
    type: 'Announcement',
  },
  {
    id: 'n3',
    title: 'LIPAI researchers present 3 papers at IEEE Medical Imaging Symposium',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor. Ut eget imperdiet neque. In sit amet imperdiet ante. Curabitur convallis felis ac sodales tristique. Proin porta est eu ex facilisis vulputate.',
    date: 'March 15, 2026',
    type: 'Participation',
  },
  {
    id: 'n4',
    title: 'Graduate students participate in Clinical AI Hackathon in Hospital Albert Einstein',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor. Ut eget imperdiet neque. In sit amet imperdiet ante.',
    date: 'February 10, 2026',
    type: 'Participation',
  },
];

