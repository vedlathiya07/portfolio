import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileDown,
  Mail,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './Icons';
import { SITE_META } from '../data/portfolio';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_META.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for restricted clipboard contexts
      const input = document.createElement('input');
      input.value = SITE_META.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end"
        >
          {/* Left: Closing Headline */}
          <div className="lg:col-span-7">
            <p className="font-mono-tech text-xs font-medium tracking-[0.14em] text-[var(--accent)] uppercase">
              04 / Contact
            </p>
            <h2 className="contact-display mt-3 text-[var(--text-primary)]">
              Open to Full Stack &amp; React Native roles.
            </h2>
            <p className="mt-4 max-w-[50ch] text-base leading-relaxed text-[var(--text-secondary)]">
              Available for internships and developer opportunities in React Native,
              React.js, Node.js, and MERN stack engineering.
            </p>

            {/* Primary Email + Copy Action */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${SITE_META.email}`}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[var(--text-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--bg)] transition-colors duration-150 hover:bg-[var(--accent)] hover:text-white"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Send Email</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address to clipboard"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copy {SITE_META.email}</span>
                  </>
                )}
              </button>

              {SITE_META.resumeUrl && (
                <a
                  href={SITE_META.resumeUrl}
                  download
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  <span>Resume</span>
                </a>
              )}

              {/* Accessible live confirmation for screen readers */}
              <span className="sr-only" role="status" aria-live="polite">
                {copied ? `Email ${SITE_META.email} copied to clipboard.` : ''}
              </span>
            </div>
          </div>

          {/* Right: Direct Links Directory */}
          <div className="lg:col-span-5">
            <div className="divide-y divide-[var(--border)] rounded-xl border border-[var(--border)] bg-[var(--surface)]">
              <a
                href={`mailto:${SITE_META.email}`}
                className="group flex min-h-[60px] items-center justify-between px-5 py-3.5 transition-colors hover:bg-[var(--surface-muted)]"
              >
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-[var(--text-tertiary)] group-hover:text-[var(--accent)]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium text-[var(--text-tertiary)] uppercase">
                      Email
                    </p>
                    <p className="text-sm font-medium text-[var(--text-primary)]">
                      {SITE_META.email}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[var(--text-tertiary)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" aria-hidden="true" />
              </a>

              <a
                href={SITE_META.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[60px] items-center justify-between px-5 py-3.5 transition-colors hover:bg-[var(--surface-muted)]"
              >
                <div className="flex items-center gap-3">
                  <GitHubIcon className="h-4 w-4 text-[var(--text-tertiary)] group-hover:text-[var(--accent)]" />
                  <div>
                    <p className="text-xs font-medium text-[var(--text-tertiary)] uppercase">
                      GitHub
                    </p>
                    <p className="text-sm font-medium text-[var(--text-primary)]">
                      {SITE_META.githubHandle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[var(--text-tertiary)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" aria-hidden="true" />
              </a>

              <a
                href={SITE_META.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[60px] items-center justify-between px-5 py-3.5 transition-colors hover:bg-[var(--surface-muted)]"
              >
                <div className="flex items-center gap-3">
                  <LinkedInIcon className="h-4 w-4 text-[var(--text-tertiary)] group-hover:text-[var(--accent)]" />
                  <div>
                    <p className="text-xs font-medium text-[var(--text-tertiary)] uppercase">
                      LinkedIn
                    </p>
                    <p className="text-sm font-medium text-[var(--text-primary)]">
                      {SITE_META.linkedinHandle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[var(--text-tertiary)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
