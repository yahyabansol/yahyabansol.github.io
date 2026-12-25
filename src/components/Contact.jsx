import { useState } from 'react';
import { contact, contactCopy, profile } from '../data';
import { useDrip } from '../dripContext';
import { SolSprite } from './Characters';
import { MagneticButton, SplitHeading } from './Primitives';

export default function Contact() {
  const { say, resetDrip } = useDrip();
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const onType = (field, val) => {
    if (field === 'name') setName(val);
    if (field === 'message') setMessage(val);
    say('', val.length > 0 ? 'shocked' : 'happy');
  };

  const formatted = `Hi Yahya,\n\nFrom: ${name}\n\n${message}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(`Project — ${name}`)}&body=${encodeURIComponent(formatted)}`;
  };

  const whatsappDeepLink =
    name || message
      ? `${contact.whatsappUrl}?text=${encodeURIComponent(formatted)}`
      : contact.whatsappUrl;

  return (
    <section
      id="contact"
      className="relative bg-[#050505] text-white pt-16 sm:pt-22 pb-14 overflow-hidden"
    >
      <div className="relative z-20 mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex items-center gap-3 mb-2">
          <SplitHeading
            as="h2"
            text={contactCopy.title}
            className="font-serif font-semibold tracking-tight text-[clamp(2rem,5vw,3.4rem)] leading-[1.04] text-white"
          />
          <SolSprite active={true} />
        </div>

        <p className="text-sm sm:text-base text-zinc-400 mb-8">
          {contactCopy.intro}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={handleSubmit}
            onMouseLeave={resetDrip}
            className="lg:col-span-7 rounded-3xl bg-[#0B0B0E] border border-white/15 p-5 sm:p-6 space-y-4"
          >
            <div>
              <label htmlFor="visitor-name" className="block font-mono text-xs text-zinc-400 mb-1.5">
                Name
              </label>
              <input
                id="visitor-name"
                type="text"
                required
                value={name}
                onFocus={() => say('', 'shocked')}
                onChange={(e) => onType('name', e.target.value)}
                placeholder="Your name"
                className="w-full rounded-2xl bg-[#050505] border border-white/18 focus:border-white px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="visitor-problem" className="block font-mono text-xs text-zinc-400 mb-1.5">
                Problem to solve
              </label>
              <textarea
                id="visitor-problem"
                rows={3}
                required
                value={message}
                onFocus={() => say('', 'shocked')}
                onChange={(e) => onType('message', e.target.value)}
                placeholder="What needs building or fixing?"
                className="w-full rounded-2xl bg-[#050505] border border-white/18 focus:border-white px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none resize-y"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <MagneticButton
                type="submit"
                className="rounded-full bg-white hover:bg-zinc-200 text-black px-6 py-2.5 text-sm font-semibold cursor-pointer"
              >
                Send via Email
              </MagneticButton>
              <a
                href={whatsappDeepLink}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/25 hover:border-white px-5 py-2.5 text-sm font-semibold text-white transition-colors"
              >
                Send on WhatsApp ↗
              </a>
            </div>
          </form>

          <div className="lg:col-span-5 space-y-2.5">
            <a
              href={contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 rounded-2xl bg-white hover:bg-zinc-200 text-black px-5 py-3.5 text-sm font-semibold transition-colors"
            >
              <span>WhatsApp · {contact.whatsappDisplay}</span>
              <span aria-hidden="true">↗</span>
            </a>

            <a
              href={`mailto:${contact.email}`}
              className="flex items-center justify-between gap-3 rounded-2xl bg-[#0B0B0E] hover:bg-[#141418] border border-white/16 px-5 py-3.5 text-sm font-medium text-white transition-colors"
            >
              <span className="truncate">{contact.email}</span>
              <span className="font-mono text-xs text-zinc-400 shrink-0">↗</span>
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-2xl bg-[#0B0B0E] hover:bg-[#141418] border border-white/16 px-5 py-3.5 text-sm font-medium text-white transition-colors"
            >
              <span>LinkedIn</span>
              <span className="font-mono text-xs text-zinc-400">↗</span>
            </a>

            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-2xl bg-[#0B0B0E] hover:bg-[#141418] border border-white/16 px-5 py-3.5 text-sm font-medium text-white transition-colors"
            >
              <span>GitHub</span>
              <span className="font-mono text-xs text-zinc-400">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
