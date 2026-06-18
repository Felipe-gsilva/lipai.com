export interface ActiveProject {
  id: string;
  title: string;
  agency: string;
  duration: string;
  desc: string;
}


export const activeProjectsData: ActiveProject[] = [
  {
    id: 'ap1',
    title: 'Computational Diagnosis in Whole Slide Histopathology',
    agency: 'FAPESP (São Paulo Research Foundation)',
    duration: '2024 - 2027',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor. Ut eget imperdiet neque. In sit amet imperdiet ante. Curabitur convallis felis ac sodales tristique.',
  },
  {
    id: 'ap2',
    title: 'Privacy-Preserving Federated Deep Learning for Multisite Medical Imaging',
    agency: 'CNPq (National Council for Scientific and Technological Development)',
    duration: '2025 - 2028',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor. Ut eget imperdiet neque. In sit amet imperdiet ante. Curabitur convallis felis ac sodales tristique.',
  },
  {
    id: 'ap3',
    title: 'Synthetic Medical Data Augmentation for Underrepresented Demographics',
    agency: 'CAPES (Coordination for the Improvement of Higher Education Personnel)',
    duration: '2025 - 2027',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor. Ut eget imperdiet neque. In sit amet imperdiet ante.',
  },
];

