export interface MissionItem {
  id: string;
  title: string;
  desc: string;
  icon: 'graduation-cap' | 'microscope' | 'users';
}


export const missionData: MissionItem[] = [
  {
    id: 'm1',
    title: 'Teaching & Education',
    desc: 'To train and mentor the next generation of researchers and engineers, equipping them with deep expertise in artificial intelligence, computer vision, and medical image computing.',
    icon: 'graduation-cap',
  },
  {
    id: 'm2',
    title: 'Applied Research',
    desc: 'To pioneer state-of-the-art computational methods and machine learning models that address complex scientific challenges and drive impactful technological innovations.',
    icon: 'microscope',
  },
  {
    id: 'm3',
    title: 'Partnerships',
    desc: 'To foster interdisciplinary collaborations with academic institutions, clinical centers, and industry partners to translate theoretical research into real-world solutions.',
    icon: 'users',
  },
];

