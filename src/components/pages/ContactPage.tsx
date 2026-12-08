import React, { useState } from 'react';
import { PageLayout } from '../templates/PageLayout';
import { Button } from '../atoms/Button';
import { Icon } from '../atoms/Icon';
import { ScrollReveal } from '../atoms/ScrollReveal';
import { teamData, labInfo } from '../../data/database';

export const ContactPage: React.FC = () => {
  const professors = teamData.filter((m) => m.category === 'Leadership');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'student',
    subject: 'collaboration',
    message: '',
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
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

  return (
    <PageLayout
      title="Contact"
      desc="Get in touch with LIPAI or write directly to one of our professors regarding undergraduate research, MSc/PhD supervision, postdocs, or collaborations."
    >
      <div className="flex flex-col gap-14 text-left max-w-4xl">
        {/* Direct Lab Contact & Channels */}
        <ScrollReveal className="flex flex-col gap-5">
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            Interested in a <strong className="text-slate-900 dark:text-slate-100">master&apos;s or PhD</strong>, an{' '}
            <strong className="text-slate-900 dark:text-slate-100">undergraduate research project (IC)</strong>, a{' '}
            <strong className="text-slate-900 dark:text-slate-100">postdoc</strong>, or a{' '}
            <strong className="text-slate-900 dark:text-slate-100">collaboration</strong>? Write to{' '}
            <a
              href={`mailto:${labInfo.contact.email}`}
              className="font-bold text-primary hover:underline"
            >
              {labInfo.contact.email}
            </a>{' '}
            or contact one of our professors directly below.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <a
              href={`mailto:${labInfo.contact.email}`}
              className="p-4 rounded-2xl border border-slate-200/70 dark:border-border-dark bg-white dark:bg-card-dark flex items-center gap-3 hover:border-primary/40 transition-colors"
            >
              <Icon name="mail" size={18} className="text-primary shrink-0" />
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-900 dark:text-slate-50">Lab Email</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                  {labInfo.contact.email}
                </p>
              </div>
            </a>

            <a
              href={labInfo.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl border border-slate-200/70 dark:border-border-dark bg-white dark:bg-card-dark flex items-center gap-3 hover:border-primary/40 transition-colors"
            >
              <Icon name="github" size={18} className="text-slate-700 dark:text-slate-200 shrink-0" />
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-900 dark:text-slate-50">GitHub</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">LIPAI-Org</p>
              </div>
            </a>

            <a
              href={labInfo.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl border border-slate-200/70 dark:border-border-dark bg-white dark:bg-card-dark flex items-center gap-3 hover:border-primary/40 transition-colors"
            >
              <Icon name="linkedin" size={18} className="text-blue-600 dark:text-blue-400 shrink-0" />
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-900 dark:text-slate-50">LinkedIn</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">LIPAI Group</p>
              </div>
            </a>

            <a
              href={labInfo.contact.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl border border-slate-200/70 dark:border-border-dark bg-white dark:bg-card-dark flex items-center gap-3 hover:border-primary/40 transition-colors"
            >
              <Icon name="external-link" size={18} className="text-rose-500 shrink-0" />
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-900 dark:text-slate-50">Instagram</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">@lipai.group</p>
              </div>
            </a>
          </div>
        </ScrollReveal>

        {/* Professors / Advisors Contact Cards (LIDIA Coordinators layout) */}
        <ScrollReveal delay={80} className="flex flex-col gap-5">
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-slate-50 font-sans tracking-tight">
            Professors &amp; Advisors
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {professors.map((prof) => (
              <div
                key={prof.id}
                className="p-5 rounded-2xl border border-slate-200/70 dark:border-border-dark bg-white dark:bg-card-dark flex flex-col gap-2 hover:shadow-sm transition-all"
              >
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  {prof.role}
                </span>
                <h3 className="font-bold text-base text-slate-900 dark:text-slate-50">
                  {prof.name}
                </h3>
                {prof.affiliation && (
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {prof.affiliation}
                  </p>
                )}
                <div className="flex items-center justify-between gap-3 pt-3 mt-auto border-t border-slate-100 dark:border-slate-800/60">
                  {prof.email ? (
                    <a
                      href={`mailto:${prof.email}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-primary truncate"
                    >
                      <Icon name="mail" size={14} />
                      <span className="truncate">{prof.email}</span>
                    </a>
                  ) : (
                    <span />
                  )}
                  <div className="flex items-center gap-2.5 shrink-0">
                    {prof.lattes && (
                      <a
                        href={prof.lattes}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-bold text-primary hover:underline"
                      >
                        Lattes
                      </a>
                    )}
                    {prof.scholar && (
                      <a
                        href={prof.scholar}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-bold text-secondary hover:underline"
                      >
                        Scholar
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Quick Inquiry Form */}
        <ScrollReveal delay={140} className="flex flex-col gap-5 max-w-2xl">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-slate-50 mb-1 font-sans tracking-tight">
              Send a Message
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Prefer writing directly? Email{' '}
              <a href={`mailto:${labInfo.contact.email}`} className="font-semibold text-primary hover:underline">
                {labInfo.contact.email}
              </a>
              .
            </p>
          </div>

          {formSubmitted ? (
            <div className="p-8 border border-emerald-200/80 dark:border-emerald-900/40 rounded-3xl bg-emerald-50/30 dark:bg-emerald-950/10 text-center flex flex-col items-center gap-4">
              <h3 className="font-bold text-lg text-slate-900 dark:text-slate-50">
                Message Recorded
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-md leading-relaxed">
                Thank you for contacting LIPAI. For a faster reply, you can also send your message directly to{' '}
                <a href={`mailto:${labInfo.contact.email}`} className="font-bold text-primary hover:underline">
                  {labInfo.contact.email}
                </a>
                .
              </p>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setFormData({
                    name: '',
                    email: '',
                    role: 'student',
                    subject: 'collaboration',
                    message: '',
                  });
                  setFormSubmitted(false);
                }}
              >
                Send another message
              </Button>
            </div>
          ) : (
            <form
              onSubmit={handleFormSubmit}
              className="p-6 sm:p-8 rounded-3xl border border-slate-200/60 dark:border-border-dark bg-white dark:bg-card-dark shadow-sm flex flex-col gap-4"
            >
              {formError && (
                <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 text-xs font-bold">
                  {formError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label htmlFor="name" className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-border-dark bg-slate-50/50 dark:bg-bg-dark/40 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-primary/50"
                    placeholder="Enter your name"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="email" className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-border-dark bg-slate-50/50 dark:bg-bg-dark/40 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-primary/50"
                    placeholder="name@university.edu"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label htmlFor="role" className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Academic Role
                  </label>
                  <select
                    id="role"
                    name="role"
                    value={formData.role}
                    onChange={handleInputChange}
                    className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-border-dark bg-slate-50/50 dark:bg-bg-dark/40 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-primary/50"
                  >
                    <option value="student">Undergrad / Graduate Student</option>
                    <option value="researcher">Postdoc / Researcher</option>
                    <option value="clinician">Clinician / Pathologist</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="subject" className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Subject
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-border-dark bg-slate-50/50 dark:bg-bg-dark/40 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-primary/50"
                  >
                    <option value="collaboration">Research Collaboration</option>
                    <option value="application">Joining LIPAI (IC / MSc / PhD / Postdoc)</option>
                    <option value="dataset">Datasets &amp; Code Inquiry</option>
                    <option value="inquiry">General Inquiry</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="message" className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleInputChange}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-border-dark bg-slate-50/50 dark:bg-bg-dark/40 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-primary/50 resize-none"
                  placeholder="Tell us about your research interests, background, or proposal..."
                />
              </div>

              <Button
                type="submit"
                variant="primary"
                size="md"
                className="w-full font-bold mt-1"
                icon={<Icon name="chevron-right" size={14} />}
              >
                Send Message
              </Button>
            </form>
          )}
        </ScrollReveal>
      </div>
    </PageLayout>
  );
};
