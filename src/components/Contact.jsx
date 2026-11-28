import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Loader2, Mail } from 'lucide-react';
import { profile } from '../data';
import { Magnetic, Reveal, SectionIndex } from './MotionPrimitives';

const LinkedInIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
  </svg>
);

const GitHubIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.2.8.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1.1.9 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3" />
  </svg>
);

const inputCls =
  'w-full border-0 border-b border-white/18 bg-transparent px-0 py-3.5 text-[15px] text-white placeholder:text-white/30 transition-colors focus:border-mint focus:outline-none focus:ring-0';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' });
  const [state, setState] = useState('idle');

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setState('sending');
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          company: form.company || '—',
          message: form.message,
          _subject: `New project enquiry — ${form.name}`,
          _replyto: form.email,
          _template: 'table',
          _captcha: 'false',
        }),
      });
      if (!res.ok) throw new Error('Request failed');
      setState('sent');
      setForm({ name: '', email: '', company: '', message: '' });
    } catch {
      setState('error');
    }
  };

  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent('Project enquiry — Bansol')}`;

  return (
    <section id="contact" className="relative overflow-hidden bg-ink text-paper">
      <div className="arch-grid-dark pointer-events-none absolute inset-0 opacity-55" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1440px] px-4 py-20 sm:px-8 sm:py-28 lg:px-14 lg:py-36">
        <Reveal>
          <SectionIndex
            index="07"
            label="Start a Conversation"
            rightMeta="Direct Founder Desk"
            dark
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-14 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          {/* Left Executive Pitch & Direct Channels */}
          <div className="lg:col-span-5">
            <Reveal>
              <h2 className="text-[clamp(2.4rem,5.4vw,4.6rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-white">
                Ready to build
                <br />
                <span className="font-serif font-normal italic text-mint-soft">
                  something enduring?
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="mt-6 max-w-md text-[15.5px] leading-[1.68] text-white/65">
                Share what you are planning — a new web platform, brand system, or custom software build. Every enquiry comes directly to me.
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <ul className="mt-10 divide-y divide-white/12 border-y border-white/12">
                <li>
                  <a
                    href={mailto}
                    data-cursor="EMAIL ↗"
                    className="group flex items-center justify-between gap-3 py-4.5 sm:py-5"
                  >
                    <span className="flex min-w-0 items-center gap-3.5">
                      <Mail className="h-4 w-4 shrink-0 text-mint" />
                      <span className="truncate text-[14.5px] text-white sm:text-[15.5px]">
                        {profile.email}
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-white/45 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-mint" />
                  </a>
                </li>

                <li>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="LINKEDIN ↗"
                    className="group flex items-center justify-between gap-3 py-4.5 sm:py-5"
                  >
                    <span className="flex min-w-0 items-center gap-3.5">
                      <LinkedInIcon className="h-4 w-4 shrink-0 text-mint" />
                      <span className="truncate text-[14.5px] text-white sm:text-[15.5px]">
                        LinkedIn — Muhammad Yahya
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-white/45 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-mint" />
                  </a>
                </li>

                {profile.github && (
                  <li>
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-3 py-4.5 sm:py-5"
                    >
                      <span className="flex min-w-0 items-center gap-3.5">
                        <GitHubIcon className="h-4 w-4 shrink-0 text-mint" />
                        <span className="truncate text-[14.5px] text-white sm:text-[15.5px]">
                          GitHub
                        </span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-white/45 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-mint" />
                    </a>
                  </li>
                )}
              </ul>
            </Reveal>
          </div>

          {/* Right Direct Enquiry Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1} className="rounded-2xl border border-white/12 bg-forest/80 p-5 sm:p-10">
              <AnimatePresence mode="wait">
                {state === 'sent' ? (
                  <motion.div
                    key="sent"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex min-h-[360px] flex-col items-start justify-center"
                    role="status"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-mint text-ink">
                      <Check className="h-5 w-5" strokeWidth={2.5} />
                    </span>
                    <h3 className="mt-6 text-[28px] font-semibold tracking-[-0.03em] text-white">
                      Enquiry received.
                    </h3>
                    <p className="mt-3 max-w-md text-[15px] leading-relaxed text-white/65">
                      Thank you for reaching out. Your message has been routed directly to{' '}
                      <span className="font-mono text-mint-soft">{profile.email}</span>.
                    </p>
                    <button
                      type="button"
                      onClick={() => setState('idle')}
                      className="mt-8 border-b border-white/30 pb-1 text-[14px] text-white/85 transition-colors hover:border-mint hover:text-white"
                    >
                      Send another enquiry
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={onSubmit}
                    className="flex flex-col gap-7"
                  >
                    <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                      <label className="block">
                        <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/50">
                          Your Name
                        </span>
                        <input
                          required
                          name="name"
                          autoComplete="name"
                          value={form.name}
                          onChange={update('name')}
                          placeholder="Full name"
                          className={inputCls}
                        />
                      </label>
                      <label className="block">
                        <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/50">
                          Email Address
                        </span>
                        <input
                          required
                          type="email"
                          name="email"
                          autoComplete="email"
                          value={form.email}
                          onChange={update('email')}
                          placeholder="you@company.com"
                          className={inputCls}
                        />
                      </label>
                    </div>

                    <label className="block">
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/50">
                        Company / Venture{' '}
                        <span className="normal-case tracking-normal text-white/30">(optional)</span>
                      </span>
                      <input
                        name="company"
                        autoComplete="organization"
                        value={form.company}
                        onChange={update('company')}
                        placeholder="Organization or project name"
                        className={inputCls}
                      />
                    </label>

                    <label className="block">
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/50">
                        Project Brief
                      </span>
                      <textarea
                        required
                        name="message"
                        rows={4}
                        value={form.message}
                        onChange={update('message')}
                        placeholder="Scope, goals, and target timeline..."
                        className={`${inputCls} resize-none`}
                      />
                    </label>

                    {state === 'error' && (
                      <p role="alert" className="text-[14px] text-white/75">
                        Unable to submit right now. Please email directly at{' '}
                        <a href={mailto} className="text-mint-soft underline underline-offset-4">
                          {profile.email}
                        </a>
                        .
                      </p>
                    )}

                    <div className="flex flex-col-reverse items-start gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                      <p className="font-mono text-[10.5px] text-white/40">
                        Direct delivery → {profile.email}
                      </p>
                      <Magnetic className="w-full sm:w-auto">
                        <button
                          type="submit"
                          disabled={state === 'sending'}
                          className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-mint px-7 py-3.5 text-[14px] font-semibold text-ink transition-colors hover:bg-mint-soft disabled:opacity-60 sm:w-auto"
                        >
                          {state === 'sending' ? (
                            <>
                              <Loader2 className="h-4 w-4 animate-spin" />
                              <span>Sending</span>
                            </>
                          ) : (
                            <>
                              <span>Send Enquiry</span>
                              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                            </>
                          )}
                        </button>
                      </Magnetic>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
