import { Icon, type IconType } from '../atoms/Icon';

export interface MissionCardProps {
  title: string;
  desc: string;
  icon: 'graduation-cap' | 'microscope' | 'users';
}

export const MissionCard: React.FC<MissionCardProps> = ({ title, desc, icon }) => {
  return (
    <div className="group bg-white dark:bg-card-dark border border-slate-200 dark:border-border-dark rounded-2xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-primary/20 dark:hover:border-primary/20 transition-all duration-300 flex flex-col items-start text-left">
      <div className="inline-flex p-3.5 rounded-xl bg-primary/8 dark:bg-primary/15 text-primary mb-6 group-hover:scale-110 transition-transform duration-300 shrink-0">
        <Icon name={icon as IconType} size={28} />
      </div>
      <h3 className="text-xl font-bold font-sans mb-3 text-slate-900 dark:text-slate-50">
        {title}
      </h3>
      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
        {desc}
      </p>
    </div>
  );
};
