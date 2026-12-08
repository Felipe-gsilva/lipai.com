import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { PageLayout } from '../templates/PageLayout';
import { Button } from '../atoms/Button';
import { Icon } from '../atoms/Icon';
import { ScrollReveal } from '../atoms/ScrollReveal';
import { labInfo, openingsData } from '../../data/database';

const ROLE_LABELS: Record<string, string> = {
  student: 'Undergrad / Graduate Student',
  researcher: 'Postdoc / Researcher',
  clinician: 'Clinician / Pathologist',
  other: 'Other',
};

const SUBJECT_LABELS: Record<string, string> = {
  collaboration: 'Research Collaboration',
  application: 'Joining LIPAI (IC / MSc / PhD / Postdoc)',
  dataset: 'Datasets & Code Inquiry',
  inquiry: 'General Inquiry',
};

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'student',
    subject: 'collaboration',
    message: '',
  });
  const [submittedDraft, setSubmittedDraft] = useState<{
    mailtoHref: string;
    plainText: string;
  } | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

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

    const subjectLabel = SUBJECT_LABELS[formData.subject] || formData.subject;
    const roleLabel = ROLE_LABELS[formData.role] || formData.role;
    const emailSubject = `[LIPAI] ${subjectLabel} — ${formData.name.trim()}`;
    const emailBody = [
      `Name: ${formData.name.trim()}`,
      `Reply-To: ${formData.email.trim()}`,
      `Academic Role: ${roleLabel}`,
      `Topic: ${subjectLabel}`,
      '',
      formData.message.trim(),
    ].join('\n');

    const mailtoHref = `mailto:${labInfo.contact.email}?subject=${encodeURIComponent(
      emailSubject
    )}&body=${encodeURIComponent(emailBody)}`;

    setFormError(null);
    setSubmittedDraft({
      mailtoHref,
      plainText: `To: ${labInfo.contact.email}\nSubject: ${emailSubject}\n\n${emailBody}`,
    });

    window.location.href = mailtoHref;
  };

  const handleCopyDraft = async () => {
    if (!submittedDraft) return;
    try {
      await navigator.clipboard.writeText(submittedDraft.plainText);
      setCopiedDraft(true);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopiedDraft(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <PageLayout
      title="Contact & Join Us"
      desc="Explore open research tracks at LIPAI, review recommended background coursework, or write directly to the lab."
    >
      <div className="flex flex-col gap-12 text-left max-w-6xl">
        {/* Direct Lab Contact & Channels */}
        <ScrollReveal className="flex flex-col gap-5">
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-4xl">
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
            or check our research tracks below.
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

        {/* Open Positions & Join LIPAI */}
        <ScrollReveal delay={80} className="flex flex-col gap-5 border-t border-border-light dark:border-border-dark pt-10">
          <div className="flex items-baseline justify-between gap-4 flex-wrap">
            <div>
              <h2 className="text-2xl font-semibold text-zinc-950 dark:text-zinc-50 font-sans tracking-tight">
                Join LIPAI — Open Positions &amp; Tracks
              </h2>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                Opportunities for students, researchers, and peer reviewers across our partner institutions.
              </p>
            </div>
            <Link
              to="/people/professors"
              className="text-xs font-semibold text-primary dark:text-primary-bright hover:underline inline-flex items-center gap-1"
            >
              <span>Looking to reach a specific professor? View all advisors &amp; emails</span>
              <Icon name="chevron-right" size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {openingsData.map((opening) => {
              const isExternal = Boolean(opening.link && opening.link.startsWith('http'));
              return (
                <div
                  key={opening.id}
                  className="p-5 rounded-none border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark flex flex-col gap-2.5 hover:border-primary/50 dark:hover:border-primary-bright/50 transition-colors"
                >
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-primary dark:text-primary-bright">
                    {opening.type}
                  </span>
                  <h3 className="font-semibold text-base text-zinc-950 dark:text-zinc-50 leading-snug">
                    {opening.title}
                  </h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {opening.desc}
                  </p>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    <span className="font-semibold text-zinc-800 dark:text-zinc-200">Requirements:</span>{' '}
                    {opening.requirements}
                  </p>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    <span className="font-semibold text-zinc-800 dark:text-zinc-200">Support:</span>{' '}
                    {opening.stipend}
                  </p>

                  {opening.link && (
                    <div className="pt-3 mt-auto border-t border-border-light dark:border-border-dark">
                      <a
                        href={opening.link}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noopener noreferrer' : undefined}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-primary dark:text-primary-bright hover:underline"
                      >
                        <span>{isExternal ? 'Open reviewer form' : 'Apply via email'}</span>
                        <Icon name="external-link" size={13} />
                      </a>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Desirable Background / Coursework */}
          <div className="p-4 border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark flex flex-col gap-2.5">
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
              Desirable Background / Coursework
            </span>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {labInfo.joinUsPrerequisitesIntro}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {labInfo.recommendedCourses.map((course) => (
                <span
                  key={course}
                  className="inline-flex px-2.5 py-1 rounded-none bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark text-zinc-700 dark:text-zinc-300 font-mono text-[11px] font-medium"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Inquiry Composer Form (opens pre-filled mailto: + copy fallback) */}
        <ScrollReveal delay={140} className="flex flex-col gap-5 border-t border-border-light dark:border-border-dark pt-10">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold text-zinc-950 dark:text-zinc-50 mb-1 font-sans tracking-tight">
              Send a Message
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Submitting prepares a formatted email to{' '}
              <a href={`mailto:${labInfo.contact.email}`} className="font-semibold text-primary dark:text-primary-bright hover:underline">
                {labInfo.contact.email}
              </a>{' '}
              in your mail client (with a copy-to-clipboard option for webmail).
            </p>
          </div>

          {submittedDraft ? (
            <div className="max-w-2xl p-8 border border-emerald-500/30 rounded-none bg-emerald-50/40 dark:bg-emerald-950/20 text-left flex flex-col gap-4">
              <h3 className="font-semibold text-lg text-zinc-950 dark:text-zinc-50">
                Email Draft Ready
              </h3>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Your default email client was triggered with a pre-filled message to{' '}
                <a href={submittedDraft.mailtoHref} className="font-bold text-primary dark:text-primary-bright hover:underline">
                  {labInfo.contact.email}
                </a>
                . If you use webmail or the app did not open, copy the formatted text below or retry opening your client.
              </p>

              <pre className="p-3 bg-card-light dark:bg-bg-dark border border-border-light dark:border-border-dark font-mono text-[11px] text-zinc-700 dark:text-zinc-300 whitespace-pre-wrap overflow-x-auto">
                {submittedDraft.plainText}
              </pre>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a href={submittedDraft.mailtoHref}>
                  <Button variant="primary" size="sm" icon={<Icon name="mail" size={14} />}>
                    Open email client again
                  </Button>
                </a>
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={handleCopyDraft}
                  icon={<Icon name={copiedDraft ? 'check' : 'copy'} size={14} />}
                >
                  {copiedDraft ? 'Copied message text' : 'Copy message text'}
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setFormData({
                      name: '',
                      email: '',
                      role: 'student',
                      subject: 'collaboration',
                      message: '',
                    });
                    setSubmittedDraft(null);
                    setCopiedDraft(false);
                  }}
                >
                  Edit / New message
                </Button>
              </div>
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
                icon={<Icon name="mail" size={14} />}
              >
                Prepare Email Message
              </Button>
            </form>
          )}
        </ScrollReveal>
      </div>
    </PageLayout>
  );
};
