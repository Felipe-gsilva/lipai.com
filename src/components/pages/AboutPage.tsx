import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { PageLayout } from '../templates/PageLayout';

import { TeamCarousel } from '../molecules/TeamCarousel';
import { teamData, coursesData, awardsData } from '../../data/database';
import { Icon } from '../atoms/Icon';
import { ScrollReveal } from '../atoms/ScrollReveal';

export const AboutPage: React.FC = () => {
  const { section } = useParams<{ section: string }>();

  // If no section specified, default to history redirect
  if (!section) {
    return <Navigate to="/about-us/history" replace />;
  }

  // Available sub-tabs
  const subTabs = [
    { name: 'History of the Lab', path: '/about-us/history' },
    { name: 'Research Team', path: '/about-us/team' },
    { name: 'Teaching & Seminars', path: '/about-us/teaching' },
    { name: 'Awards & Honors', path: '/about-us/awards' },
  ];

  // Group members into categories
  const leadership = teamData.filter(m => m.category === 'Leadership');
  const collaborators = teamData.filter(m => m.category === 'Collaborators');
  const graduates = teamData.filter(m => m.category === 'PhD Students' || m.category === 'MSc Students');
  const undergraduates = teamData.filter(m => m.category === 'Undergraduate Students');

  const renderContent = () => {
    switch (section) {
      case 'history':
        return (
          <ScrollReveal className="flex flex-col gap-8 text-left max-w-4xl">
            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-slate-50 font-sans tracking-tight">
              Founding & Scientific Journey
            </h3>
            <div className="prose dark:prose-invert text-slate-600 dark:text-slate-400 leading-relaxed text-sm flex flex-col gap-6 font-sans">
              <p>
                The Interdisciplinary Laboratory of Image Processing and Analysis (in Portuguese, Laboratório Interdisciplinar de Processamento e Análise de Imagens) is an interdisciplinary research group working at the intersection of computer vision, medical image computing, artificial intelligence, and machine learning, with projects mostly applied to histopathology images, white blood cell images, and magnetic resonance imaging (MRI).
              </p>
              <p>
                Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Aliquam at erat 
                porttitor, lobortis leo id, finibus ex. Sed vel feugiat erat, et scelerisque dui. Cras tempor dolor leo, 
                non laoreet ante dictum vitae. Nunc vestibulum sapien non interdum pretium. Suspendisse non elementum nisl.
              </p>
              <p>
                Aenean eleifend, dolor ac aliquam tincidunt, sem lacus volutpat ante, sit amet tincidunt odio lacus in diam. 
                Nullam convallis turpis erat, nec euismod arcu egestas et. Duis finibus, turpis imperdiet luctus hendrerit, 
                leo libero accumsan lectus, congue imperdiet dui erat non augue.
              </p>
            </div>
            {/* Laboratory Milestone Highlight */}
            <ScrollReveal delay={200} className="mt-6 p-6 rounded-2xl bg-primary/5 dark:bg-primary/10 border border-primary/10 dark:border-primary/20 flex items-start gap-4">
              <div className="p-3 bg-primary/10 dark:bg-primary/20 rounded-xl text-primary shrink-0">
                <Icon name="microscope" size={24} />
              </div>
              <div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-slate-50 mb-1">
                  Clinical Integration Focus
                </h4>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor. Ut eget imperdiet neque. 
                  In sit amet imperdiet ante. Curabitur convallis felis ac sodales tristique.
                </p>
              </div>
            </ScrollReveal>
          </ScrollReveal>
        );

      case 'team':
        return (
          <div className="flex flex-col gap-0 text-left">
            <ScrollReveal delay={0}>
              <TeamCarousel 
                title="Laboratory Directors" 
                icon="users" 
                iconColorClass="text-primary" 
                members={leadership} 
              />
            </ScrollReveal>
            
            <ScrollReveal delay={100}>
              <TeamCarousel 
                title="Inter-Institutional Collaborators" 
                icon="users" 
                iconColorClass="text-secondary" 
                members={collaborators} 
              />
            </ScrollReveal>
            
            <ScrollReveal delay={200}>
              <TeamCarousel 
                title="PhD & MSc Candidates" 
                icon="graduation-cap" 
                iconColorClass="text-tertiary" 
                members={graduates} 
              />
            </ScrollReveal>
            
            <ScrollReveal delay={300}>
              <TeamCarousel 
                title="Scientific Initiation (IC) Students" 
                icon="graduation-cap" 
                iconColorClass="text-emerald-500" 
                members={undergraduates} 
              />
            </ScrollReveal>
          </div>
        );

      case 'teaching':
        return (
          <div className="flex flex-col gap-8 text-left max-w-4xl">
            <ScrollReveal>
              <h3 className="text-2xl font-extrabold text-slate-900 dark:text-slate-50 mb-2 font-sans tracking-tight">
                Academic Courses & Seminars
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-sans mb-4">
                LIPAI professors are active in computer science and engineering programs, teaching key subjects in computer vision and medicine.
              </p>
            </ScrollReveal>
            <div className="flex flex-col gap-6">
              {coursesData.map((course, idx) => (
                <ScrollReveal key={course.id} delay={idx * 100}>
                  <div className="p-6 rounded-2xl border border-slate-200/60 dark:border-border-dark bg-white dark:bg-card-dark flex flex-col sm:flex-row sm:items-start gap-4 hover:shadow-sm transition-all duration-200">
                    <div className="shrink-0 flex items-center justify-center p-3 rounded-xl bg-secondary/8 text-secondary dark:bg-secondary/15">
                      <Icon name="book" size={24} />
                    </div>
                    <div className="flex-grow flex flex-col gap-1.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-mono text-xs font-bold text-slate-400 dark:text-slate-500 tracking-wider uppercase">
                          {course.code}
                        </span>
                        <span className="inline-flex px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-sans font-semibold text-[10px] uppercase">
                          {course.level}
                        </span>
                      </div>
                      <h4 className="font-bold text-base text-slate-900 dark:text-slate-50">
                        {course.name}
                      </h4>
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        Instructor: <span className="text-slate-700 dark:text-slate-300">{course.instructor}</span>
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                        {course.desc}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        );

      case 'awards':
        return (
          <div className="flex flex-col gap-8 text-left max-w-4xl">
            <ScrollReveal>
              <h3 className="text-2xl font-extrabold text-slate-900 dark:text-slate-50 mb-2 font-sans tracking-tight">
                Academic Recognition & Awards
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-sans mb-4">
                LIPAI team members are frequently honored with awards for their impactful healthcare innovations and academic achievements.
              </p>
            </ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {awardsData.map((award, idx) => (
                <ScrollReveal key={award.id} delay={idx * 100}>
                  <div className="p-6 rounded-2xl border border-slate-200/60 dark:border-border-dark bg-white dark:bg-card-dark flex flex-col gap-4 hover:shadow-sm transition-all duration-200 h-full">
                    <div className="flex items-start justify-between gap-4">
                      <div className="p-3 bg-accent/8 text-accent dark:bg-accent/15 rounded-xl shrink-0">
                        <Icon name="trophy" size={24} />
                      </div>
                      <span className="font-mono text-xs font-bold text-accent px-2 py-0.5 bg-accent/5 rounded-md">
                        {award.year}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-bold text-base text-slate-900 dark:text-slate-50 mb-1">
                        {award.title}
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold mb-3">
                        Recipient: <span className="text-slate-700 dark:text-slate-300 font-bold">{award.recepient}</span>
                      </p>
                      <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {award.desc}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        );

      default:
        return <Navigate to="/about-us/history" replace />;
    }
  };

  return (
    <PageLayout
      title="About the Laboratory"
      desc="Learn about our foundational history, coordinate members, graduate research pipelines, and academic achievements."
      subTabs={subTabs}
    >
      {renderContent()}
    </PageLayout>
  );
};
