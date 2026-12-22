import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { PageLayout } from '../templates/PageLayout';
import { TeamCard } from '../molecules/TeamCard';
import { ScrollReveal } from '../atoms/ScrollReveal';
import { teamData, type TeamMember } from '../../data/database';

const MemberGrid: React.FC<{ title?: string; members: TeamMember[] }> = ({ title, members }) => {
  if (members.length === 0) return null;

  return (
    <div className="flex flex-col gap-4">
      {title && (
        <div className="flex items-center gap-3">
          <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 shrink-0">
            {title}
          </h3>
          <span className="text-xs font-mono font-semibold text-zinc-500 dark:text-zinc-400 shrink-0">
            ({members.length})
          </span>
          <span aria-hidden="true" className="flex-grow h-px bg-border-light-strong dark:bg-border-dark-strong" />
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {members.map((member) => (
          <TeamCard key={member.id} member={member} />
        ))}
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
  const totalStudents = phdStudents.length + mscStudents.length + undergradStudents.length;
  const partnerships = teamData.filter((m) => m.category === 'Collaborators');

  const subTabs = [
    { name: `Professors (${professors.length})`, path: '/people/professors' },
    { name: `Students & Postdocs (${totalStudents})`, path: '/people/students' },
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
          <ScrollReveal className="flex flex-col gap-10 text-left">
            <MemberGrid title="PhD Students" members={phdStudents} />
            <MemberGrid title="MSc Students" members={mscStudents} />
            <MemberGrid title="Undergraduate Students" members={undergradStudents} />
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
      textured
    >
      {renderContent()}
    </PageLayout>
  );
};
