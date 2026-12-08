import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { PageLayout } from '../templates/PageLayout';
import { TeamCard } from '../molecules/TeamCard';
import { ScrollReveal } from '../atoms/ScrollReveal';
import { Icon } from '../atoms/Icon';
import { teamData, type TeamMember } from '../../data/database';

const MemberGrid: React.FC<{ title?: string; members: TeamMember[] }> = ({ title, members }) => {
  if (members.length === 0) return null;

  return (
    <div className="flex flex-col gap-5">
      {title && (
        <div className="flex items-center gap-2.5">
          <Icon name="graduation-cap" size={18} className="text-primary dark:text-primary-bright" />
          <h3 className="text-base font-semibold uppercase tracking-wider text-zinc-950 dark:text-zinc-50">
            {title}
          </h3>
          <span className="text-xs font-mono font-semibold text-zinc-600 dark:text-zinc-400 bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark px-2 py-0.5 rounded-none">
            {members.length}
          </span>
        </div>
      )}
      <div className="p-5 sm:p-6 border border-border-light-strong dark:border-border-dark-strong bg-prism-grid">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
          {members.map((member) => (
            <TeamCard key={member.id} {...member} />
          ))}
        </div>
      </div>
    </div>
  );
};

export const PeoplePage: React.FC = () => {
  const { section } = useParams<{ section: string }>();

  if (!section) {
    return <Navigate to="/people/professors" replace />;
  }

  const professors = teamData.filter((m) => m.category === 'Leadership');
  const phdStudents = teamData.filter((m) => m.category === 'PhD Students');
  const mscStudents = teamData.filter((m) => m.category === 'MSc Students');
  const undergradStudents = teamData.filter((m) => m.category === 'Undergraduate Students');
  const allStudents = [...phdStudents, ...mscStudents, ...undergradStudents];
  const partnerships = teamData.filter((m) => m.category === 'Collaborators');

  const subTabs = [
    { name: `Professors (${professors.length})`, path: '/people/professors' },
    { name: `Students & Postdocs (${allStudents.length})`, path: '/people/students' },
    { name: `Partnerships (${partnerships.length})`, path: '/people/partnerships' },
  ];

  const renderContent = () => {
    switch (section) {
      case 'professors':
        return (
          <ScrollReveal className="flex flex-col gap-8 text-left">
            <MemberGrid members={professors} />
          </ScrollReveal>
        );

      case 'students':
        return (
          <ScrollReveal className="flex flex-col gap-8 text-left">
            <MemberGrid members={allStudents} />
          </ScrollReveal>
        );

      case 'partnerships':
        return (
          <ScrollReveal className="flex flex-col gap-8 text-left">
            <MemberGrid title="International Partnerships" members={partnerships} />
          </ScrollReveal>
        );

      default:
        return <Navigate to="/people/professors" replace />;
    }
  };

  return (
    <PageLayout
      title="People"
      desc="The professors, students, and international partners behind LIPAI."
      subTabs={subTabs}
    >
      {renderContent()}
    </PageLayout>
  );
};
