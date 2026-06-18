import React, { useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { PageLayout } from '../templates/PageLayout';
import { Button } from '../atoms/Button';
import { Badge } from '../atoms/Badge';
import { Icon } from '../atoms/Icon';
import { ScrollReveal } from '../atoms/ScrollReveal';
import { openingsData } from '../../data/database';

export const JoinUsPage: React.FC = () => {
  const { section } = useParams<{ section: string }>();

  // State variables for contact form
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'student',
    subject: 'collaboration',
    message: '',
  });

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  if (!section) {
    return <Navigate to="/join-us/information" replace />;
  }

  const subTabs = [
    { name: 'Application Guidelines', path: '/join-us/information' },
    { name: 'Open Positions', path: '/join-us/openings' },
    { name: 'Contact Form', path: '/join-us/contact' },
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setFormError('Please fill in all required fields (Name, Email, and Message).');
      return;
    }
    setFormError(null);
    setFormSubmitted(true);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      role: 'student',
      subject: 'collaboration',
      message: '',
    });
    setFormSubmitted(false);
  };

  const renderContent = () => {
    switch (section) {
      case 'information':
        return (
          <ScrollReveal className="flex flex-col gap-8 text-left max-w-4xl">
            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-slate-50 mb-2 font-sans tracking-tight">
              Application & Collaboration Guidelines
            </h3>
            <div className="prose dark:prose-invert text-slate-600 dark:text-slate-400 leading-relaxed text-sm flex flex-col gap-6 font-sans">
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor. Ut eget imperdiet neque. 
                In sit amet imperdiet ante. Curabitur convallis felis ac sodales tristique. Proin porta est eu ex facilisis 
                vulputate. Proin molestie, erat eget facilisis rhoncus, massa quam dictum tellus, vel pretium libero leo ut leo.
              </p>
              
              {/* Informative Cards grid for specific candidate profiles */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-4 not-prose">
                <ScrollReveal delay={100}>
                  <div className="p-5 rounded-2xl border border-slate-200/60 dark:border-border-dark bg-white dark:bg-card-dark flex flex-col gap-3 h-full">
                    <div className="p-2.5 bg-primary/8 text-primary dark:bg-primary/15 rounded-xl w-fit">
                      <Icon name="graduation-cap" size={20} />
                    </div>
                    <h4 className="font-bold text-sm text-slate-900 dark:text-slate-50">
                      For Students
                    </h4>
                    <p className="text-xxs leading-relaxed text-slate-500 dark:text-slate-400">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor. Ut eget imperdiet neque.
                    </p>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={200}>
                  <div className="p-5 rounded-2xl border border-slate-200/60 dark:border-border-dark bg-white dark:bg-card-dark flex flex-col gap-3 h-full">
                    <div className="p-2.5 bg-secondary/8 text-secondary dark:bg-secondary/15 rounded-xl w-fit">
                      <Icon name="code" size={20} />
                    </div>
                    <h4 className="font-bold text-sm text-slate-900 dark:text-slate-50">
                      For Software Engineers
                    </h4>
                    <p className="text-xxs leading-relaxed text-slate-500 dark:text-slate-400">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor. Ut eget imperdiet neque.
                    </p>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={300}>
                  <div className="p-5 rounded-2xl border border-slate-200/60 dark:border-border-dark bg-white dark:bg-card-dark flex flex-col gap-3 h-full">
                    <div className="p-2.5 bg-tertiary/8 text-tertiary dark:bg-tertiary/15 rounded-xl w-fit">
                      <Icon name="microscope" size={20} />
                    </div>
                    <h4 className="font-bold text-sm text-slate-900 dark:text-slate-50">
                      For Postdocs & Scholars
                    </h4>
                    <p className="text-xxs leading-relaxed text-slate-500 dark:text-slate-400">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut pretium pretium tempor. Ut eget imperdiet neque.
                    </p>
                  </div>
                </ScrollReveal>
              </div>

              <p>
                Aenean eleifend, dolor ac aliquam tincidunt, sem lacus volutpat ante, sit amet tincidunt odio lacus in diam. 
                Nullam convallis turpis erat, nec euismod arcu egestas et. Duis finibus, turpis imperdiet luctus hendrerit.
              </p>
            </div>
          </ScrollReveal>
        );

      case 'openings':
        return (
          <ScrollReveal className="flex flex-col gap-8 text-left max-w-4xl">
            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-slate-50 mb-2 font-sans tracking-tight">
              Open Research Positions
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-sans mb-4">
              Explore available scientific initiation fellowships, Ph.D. scholarships, and postdoc positions below.
            </p>
            
            <div className="flex flex-col gap-6">
              {openingsData.map((opening, idx) => (
                <ScrollReveal key={opening.id} delay={idx * 100}>
                  <div
                    className="p-6 sm:p-8 border border-slate-200/60 dark:border-border-dark rounded-2xl bg-white dark:bg-card-dark shadow-sm hover:shadow-md transition-all duration-200 flex flex-col gap-4"
                  >
                    <div className="flex items-start justify-between gap-4 flex-wrap">
                      <div>
                        <h4 className="font-bold text-base text-slate-900 dark:text-slate-50 mb-1 leading-snug">
                          {opening.title}
                        </h4>
                        <span className="font-mono text-xxs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide">
                          {opening.type}
                        </span>
                      </div>
                      <Badge category="Opportunity">
                        {opening.stipend.includes('FAPESP') ? 'FAPESP Funded' : 'CNPq Funded'}
                      </Badge>
                    </div>

                    <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {opening.desc}
                    </p>

                    <div className="border-t border-slate-100 dark:border-slate-800/80 pt-4 flex flex-col gap-2">
                      <p className="text-xs font-sans text-slate-700 dark:text-slate-300">
                        <span className="font-bold">Requirements:</span> {opening.requirements}
                      </p>
                      <p className="text-xs font-sans text-slate-700 dark:text-slate-300">
                        <span className="font-bold">Stipend details:</span> {opening.stipend}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </ScrollReveal>
        );

      case 'contact':
        return (
          <ScrollReveal className="flex flex-col gap-8 text-left max-w-2xl mx-auto w-full">
            <div className="text-center sm:text-left">
              <h3 className="text-2xl font-extrabold text-slate-900 dark:text-slate-50 mb-2 font-sans tracking-tight">
                Collaboration & Application Form
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-sans">
                Fill in the form below to apply for positions, inquire about custom dataset packages, or propose collaborative medical deep learning research.
              </p>
            </div>

            {formSubmitted ? (
              /* High-fidelity Success State */
              <div className="p-8 sm:p-12 border border-emerald-200/80 dark:border-emerald-900/40 rounded-3xl bg-emerald-50/30 dark:bg-emerald-950/10 text-center flex flex-col items-center gap-5 shadow-sm animate-fade-in">
                <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shadow-inner">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-lg text-slate-900 dark:text-slate-50 mb-1">
                    Form Submitted Successfully!
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
                    Thank you for reaching out to LIPAI. Your collaboration details have been recorded. Our research directors will review your inquiry and respond shortly.
                  </p>
                </div>
                <Button variant="secondary" size="sm" onClick={resetForm} className="mt-2">
                  Submit another response
                </Button>
              </div>
            ) : (
              /* Contact Form Layout */
              <form onSubmit={handleFormSubmit} className="p-6 sm:p-8 rounded-3xl border border-slate-200/60 dark:border-border-dark bg-white dark:bg-card-dark shadow-sm flex flex-col gap-5">
                
                {formError && (
                  <div className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 text-xs font-bold font-sans">
                    {formError}
                  </div>
                )}

                <div className="flex flex-col gap-1">
                  <label htmlFor="name" className="text-xs font-bold font-sans text-slate-700 dark:text-slate-300">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-border-dark bg-slate-50/50 dark:bg-bg-dark/40 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all font-sans"
                    placeholder="Enter your name"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="email" className="text-xs font-bold font-sans text-slate-700 dark:text-slate-300">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-border-dark bg-slate-50/50 dark:bg-bg-dark/40 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all font-sans"
                    placeholder="name@university.edu"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label htmlFor="role" className="text-xs font-bold font-sans text-slate-700 dark:text-slate-300">
                      Your Academic Role
                    </label>
                    <select
                      id="role"
                      name="role"
                      value={formData.role}
                      onChange={handleInputChange}
                      className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-border-dark bg-slate-50/50 dark:bg-bg-dark/40 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all font-sans"
                    >
                      <option value="student">Graduate/Undergrad Student</option>
                      <option value="engineer">Software Engineer / Dev</option>
                      <option value="researcher">Postdoctoral Scholar</option>
                      <option value="clinician">Clinical Doctor / Pathologist</option>
                      <option value="other">Other Affiliate</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label htmlFor="subject" className="text-xs font-bold font-sans text-slate-700 dark:text-slate-300">
                      Purpose of Contact
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-border-dark bg-slate-50/50 dark:bg-bg-dark/40 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all font-sans"
                    >
                      <option value="collaboration">Research Collaboration</option>
                      <option value="application">Fellowship Position Application</option>
                      <option value="dataset">Request Dataset Download Access</option>
                      <option value="inquiry">General Lab Inquiry</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="message" className="text-xs font-bold font-sans text-slate-700 dark:text-slate-300">
                    Your Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={handleInputChange}
                    className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-border-dark bg-slate-50/50 dark:bg-bg-dark/40 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all font-sans resize-none"
                    placeholder="Describe your research background, program, and motivation to join LIPAI..."
                  />
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  className="w-full font-bold mt-2"
                  icon={<Icon name="chevron-right" size={14} />}
                >
                  Send Inquiry
                </Button>
              </form>
            )}
          </ScrollReveal>
        );

      default:
        return <Navigate to="/join-us/information" replace />;
    }
  };

  return (
    <PageLayout
      title="Join the Laboratory"
      desc="Information for prospective students, open research fellowships, and channels to propose computational healthcare partnerships."
      subTabs={subTabs}
    >
      {renderContent()}
    </PageLayout>
  );
};
