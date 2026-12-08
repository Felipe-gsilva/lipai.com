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
      <div className="flex flex-col gap-12 text-left max-w-6xl">
        {/* Direct Lab Contact & Channels */}
        <ScrollReveal className="flex flex-col gap-5">
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Interested in a <strong className="text-zinc-950 dark:text-zinc-100">master&apos;s or PhD</strong>, an{' '}
            <strong className="text-zinc-950 dark:text-zinc-100">undergraduate research project (IC)</strong>, a{' '}
            <strong className="text-zinc-950 dark:text-zinc-100">postdoc</strong>, or a{' '}
            <strong className="text-zinc-950 dark:text-zinc-100">collaboration</strong>? Write to{' '}
            <a
              href={`mailto:${labInfo.contact.email}`}
              className="font-bold text-primary dark:text-primary-bright hover:underline"
            >
              {labInfo.contact.email}
            </a>{' '}
            or contact one of our professors directly below.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <a
              href={`mailto:${labInfo.contact.email}`}
              className="p-4 rounded-none border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark flex items-center gap-3 hover:border-primary/50 dark:hover:border-primary-bright/50 transition-colors"
            >
              <Icon name="mail" size={18} className="text-primary dark:text-primary-bright shrink-0" />
              <div className="min-w-0">
                <p className="text-xs font-bold text-zinc-950 dark:text-zinc-50">Lab Email</p>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
                  {labInfo.contact.email}
                </p>
              </div>
            </a>

            <a
              href={labInfo.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-none border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark flex items-center gap-3 hover:border-primary/50 dark:hover:border-primary-bright/50 transition-colors"
            >
              <Icon name="github" size={18} className="text-zinc-700 dark:text-zinc-200 shrink-0" />
              <div className="min-w-0">
                <p className="text-xs font-bold text-zinc-950 dark:text-zinc-50">GitHub</p>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">LIPAI-Org</p>
              </div>
            </a>

            <a
              href={labInfo.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-none border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark flex items-center gap-3 hover:border-primary/50 dark:hover:border-primary-bright/50 transition-colors"
            >
              <Icon name="linkedin" size={18} className="text-blue-600 dark:text-blue-400 shrink-0" />
              <div className="min-w-0">
                <p className="text-xs font-bold text-zinc-950 dark:text-zinc-50">LinkedIn</p>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">LIPAI Group</p>
              </div>
            </a>

            <a
              href={labInfo.contact.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-none border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark flex items-center gap-3 hover:border-primary/50 dark:hover:border-primary-bright/50 transition-colors"
            >
              <Icon name="external-link" size={18} className="text-rose-500 dark:text-rose-400 shrink-0" />
              <div className="min-w-0">
                <p className="text-xs font-bold text-zinc-950 dark:text-zinc-50">Instagram</p>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">@lipai.group</p>
              </div>
            </a>
          </div>
        </ScrollReveal>

        {/* Professors / Advisors Contact Cards (LIDIA Coordinators layout) */}
        <ScrollReveal delay={80} className="flex flex-col gap-5 border-t border-border-light dark:border-border-dark pt-10">
          <h2 className="text-2xl font-semibold text-zinc-950 dark:text-zinc-50 font-sans tracking-tight">
            Professors &amp; Advisors
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {professors.map((prof) => (
              <div
                key={prof.id}
                className="p-5 rounded-none border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark flex flex-col gap-2 hover:border-primary/45 dark:hover:border-primary-bright/45 transition-all"
              >
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {prof.role}
                </span>
                <h3 className="font-bold text-base text-zinc-950 dark:text-zinc-50">
                  {prof.name}
                </h3>
                {prof.affiliation && (
                  <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                    {prof.affiliation}
                  </p>
                )}
                <div className="flex items-center justify-between gap-3 pt-3 mt-auto border-t border-border-light dark:border-border-dark">
                  {prof.email ? (
                    <a
                      href={`mailto:${prof.email}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:text-primary dark:hover:text-primary-bright truncate"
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
                        className="text-xs font-bold text-primary dark:text-primary-bright hover:underline"
                      >
                        Lattes
                      </a>
                    )}
                    {prof.scholar && (
                      <a
                        href={prof.scholar}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-bold text-secondary dark:text-secondary-bright hover:underline"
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
        <ScrollReveal delay={140} className="flex flex-col gap-5 border-t border-border-light dark:border-border-dark pt-10">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold text-zinc-950 dark:text-zinc-50 mb-1 font-sans tracking-tight">
              Send a Message
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Prefer writing directly? Email{' '}
              <a href={`mailto:${labInfo.contact.email}`} className="font-semibold text-primary dark:text-primary-bright hover:underline">
                {labInfo.contact.email}
              </a>
              .
            </p>
          </div>

          {formSubmitted ? (
            <div className="max-w-2xl p-8 border border-emerald-500/30 rounded-none bg-emerald-50/40 dark:bg-emerald-950/20 text-center flex flex-col items-center gap-4">
              <h3 className="font-bold text-lg text-zinc-950 dark:text-zinc-50">
                Message Recorded
              </h3>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 max-w-md leading-relaxed">
                Thank you for contacting LIPAI. For a faster reply, you can also send your message directly to{' '}
                <a href={`mailto:${labInfo.contact.email}`} className="font-bold text-primary dark:text-primary-bright hover:underline">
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
              className="max-w-2xl p-6 sm:p-8 rounded-none border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark flex flex-col gap-4"
            >
              {formError && (
                <div className="p-3 rounded-none bg-red-50 dark:bg-red-950/30 border border-red-500/30 text-red-600 dark:text-red-400 text-xs font-bold">
                  {formError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label htmlFor="name" className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="px-4 py-2.5 rounded-none border border-border-light dark:border-border-dark bg-bg-light dark:bg-bg-dark text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 text-sm focus:outline-none focus:border-primary/60 dark:focus:border-primary-bright/60"
                    placeholder="Enter your name"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="email" className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="px-4 py-2.5 rounded-none border border-border-light dark:border-border-dark bg-bg-light dark:bg-bg-dark text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 text-sm focus:outline-none focus:border-primary/60 dark:focus:border-primary-bright/60"
                    placeholder="name@university.edu"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label htmlFor="role" className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                    Academic Role
                  </label>
                  <select
                    id="role"
                    name="role"
                    value={formData.role}
                    onChange={handleInputChange}
                    className="px-4 py-2.5 rounded-none border border-border-light dark:border-border-dark bg-bg-light dark:bg-bg-dark text-zinc-900 dark:text-zinc-100 text-sm focus:outline-none focus:border-primary/60 dark:focus:border-primary-bright/60"
                  >
                    <option value="student">Undergrad / Graduate Student</option>
                    <option value="researcher">Postdoc / Researcher</option>
                    <option value="clinician">Clinician / Pathologist</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="subject" className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                    Subject
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="px-4 py-2.5 rounded-none border border-border-light dark:border-border-dark bg-bg-light dark:bg-bg-dark text-zinc-900 dark:text-zinc-100 text-sm focus:outline-none focus:border-primary/60 dark:focus:border-primary-bright/60"
                  >
                    <option value="collaboration">Research Collaboration</option>
                    <option value="application">Joining LIPAI (IC / MSc / PhD / Postdoc)</option>
                    <option value="dataset">Datasets &amp; Code Inquiry</option>
                    <option value="inquiry">General Inquiry</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="message" className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                  Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleInputChange}
                  className="px-4 py-2.5 rounded-none border border-border-light dark:border-border-dark bg-bg-light dark:bg-bg-dark text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 text-sm focus:outline-none focus:border-primary/60 dark:focus:border-primary-bright/60 resize-none"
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
