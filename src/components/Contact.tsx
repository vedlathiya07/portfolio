import { useEffect, useRef, useState } from 'react';
import { m } from 'motion/react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  FileDown,
  Mail,
} from 'lucide-react';
import { SITE_META } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './Icons';
import { BTN_PRIMARY_CLASS, BTN_SECONDARY_CLASS, Container } from './ui';

type CopyState = 'idle' | 'copied' | 'error';

export function Contact() {
  const [copyState, setCopyState] = useState<CopyState>('idle');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const scheduleReset = (delayMs: number) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setCopyState('idle');
      timerRef.current = null;
    }, delayMs);
  };

  const handleCopyEmail = async () => {
    let succeeded = false;

    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(SITE_META.email);
        succeeded = true;
      } catch {
        succeeded = false;
      }
    }

    if (!succeeded) {
      let input: HTMLInputElement | null = null;
      try {
        input = document.createElement('input');
        input.value = SITE_META.email;
        input.setAttribute('readonly', '');
        input.style.position = 'fixed';
        input.style.opacity = '0';
        document.body.appendChild(input);
        input.select();
        succeeded = document.execCommand('copy');
      } catch {
        succeeded = false;
      } finally {
        if (input && input.parentNode) {
          input.parentNode.removeChild(input);
        }
      }
    }

    if (succeeded) {
      setCopyState('copied');
      scheduleReset(2500);
    } else {
      setCopyState('error');
      scheduleReset(5000);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24">
      <Container>
        <m.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end"
        >
          {/* Closing Statement */}
          <div className="lg:col-span-7">
            <h2 className="contact-display text-[var(--text-primary)]">
              Let&apos;s talk.
            </h2>
            <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-[var(--text-secondary)] sm:text-[1.0625rem]">
              I&apos;m open to opportunities in full-stack and React Native
              development.
            </p>

            <p className="mt-6">
              <a
                href={`mailto:${SITE_META.email}`}
                className="link-underline text-xl font-medium tracking-tight text-[var(--text-primary)] hover:text-[var(--accent-text)] sm:text-2xl"
              >
                {SITE_META.email}
              </a>
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href={`mailto:${SITE_META.email}`} className={BTN_PRIMARY_CLASS}>
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Send email</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className={BTN_SECONDARY_CLASS}
              >
                {copyState === 'copied' ? (
                  <>
                    <Check className="h-4 w-4 text-[var(--accent-text)]" aria-hidden="true" />
                    <span>Email copied</span>
                  </>
                ) : copyState === 'error' ? (
                  <>
                    <AlertCircle className="h-4 w-4 text-[var(--accent-text)]" aria-hidden="true" />
                    <span>Copy failed</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copy email</span>
                  </>
                )}
              </button>

              {SITE_META.resumeUrl && (
                <a
                  href={SITE_META.resumeUrl}
                  download="Ved_Lathiya_Resume.pdf"
                  className={BTN_SECONDARY_CLASS}
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  <span>Resume</span>
                </a>
              )}
            </div>

            {/* Accessible feedback for both success and failure */}
            <div className="mt-3 min-h-[20px]" role="status" aria-live="polite">
              {copyState === 'copied' && (
                <p className="text-xs text-[var(--accent-text)]">
                  Copied {SITE_META.email} to clipboard.
                </p>
              )}
              {copyState === 'error' && (
                <p className="text-xs text-[var(--accent-text)]">
                  Clipboard access is unavailable — please select and copy{' '}
                  <span className="font-mono-tech underline select-all">
                    {SITE_META.email}
                  </span>
                  .
                </p>
              )}
            </div>
          </div>

          {/* Direct Links */}
          <div className="border-t border-[var(--border)] pt-6 lg:col-span-5 lg:border-t-0 lg:pt-0">
            <ul className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
              <li>
                <a
                  href={SITE_META.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[56px] items-center justify-between py-3 transition-colors hover:text-[var(--accent-text)]"
                >
                  <span className="flex items-center gap-3">
                    <GitHubIcon className="h-4 w-4 text-[var(--text-tertiary)] group-hover:text-[var(--accent-text)]" />
                    <span className="text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-text)]">
                      GitHub
                    </span>
                  </span>
                  <span className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                    <span className="hidden sm:inline">{SITE_META.githubHandle}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </span>
                </a>
              </li>

              <li>
                <a
                  href={SITE_META.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[56px] items-center justify-between py-3 transition-colors hover:text-[var(--accent-text)]"
                >
                  <span className="flex items-center gap-3">
                    <LinkedInIcon className="h-4 w-4 text-[var(--text-tertiary)] group-hover:text-[var(--accent-text)]" />
                    <span className="text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-text)]">
                      LinkedIn
                    </span>
                  </span>
                  <span className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                    <span className="hidden sm:inline">{SITE_META.linkedinHandle}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </m.div>
      </Container>
    </section>
  );
}
