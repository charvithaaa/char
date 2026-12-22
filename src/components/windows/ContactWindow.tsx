import { useState } from 'react';
import { Check, Copy, ExternalLink, Send, Trash2 } from 'lucide-react';
import { ASSETS } from '../../data/defaultPortfolio';
import { ProfileData, VoicemailMessage } from '../../types/portfolio';

interface ContactWindowProps {
  profile: ProfileData;
  voicemails: VoicemailMessage[];
  onAddVoicemail: (msg: VoicemailMessage) => void;
  onDeleteVoicemail: (id: string) => void;
}

function playSoftRing() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    [0, 0.42].forEach((offset) => {
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();
      osc1.type = 'sine';
      osc2.type = 'sine';
      osc1.frequency.value = 440;
      osc2.frequency.value = 480;
      gain.gain.setValueAtTime(0.0001, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.08, now + offset + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.34);
      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(ctx.destination);
      osc1.start(now + offset);
      osc2.start(now + offset);
      osc1.stop(now + offset + 0.36);
      osc2.stop(now + offset + 0.36);
    });
    window.setTimeout(() => ctx.close().catch(() => {}), 1000);
  } catch {
    // Ignore audio errors if blocked
  }
}

export function ContactWindow({
  profile,
  voicemails,
  onAddVoicemail,
  onDeleteVoicemail,
}: ContactWindowProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [ringing, setRinging] = useState(false);
  const [from, setFrom] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sentNotice, setSentNotice] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(profile.phone);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  const handleRing = () => {
    setRinging(true);
    playSoftRing();
    window.setTimeout(() => setRinging(false), 600);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    const entry: VoicemailMessage = {
      id: `vm-${Date.now()}`,
      from: from.trim() || 'a friendly visitor',
      email: email.trim(),
      message: message.trim(),
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      }),
      durationSec: Math.max(4, Math.min(58, Math.round(message.trim().length / 4))),
    };
    onAddVoicemail(entry);
    setFrom('');
    setEmail('');
    setMessage('');
    setSentNotice(true);
    window.setTimeout(() => setSentNotice(false), 2600);
  };

  const socials = [
    { label: 'GitHub', href: profile.githubUrl },
    { label: 'LinkedIn', href: profile.linkedinUrl },
    { label: 'Instagram', href: profile.instagramUrl },
  ].filter((s) => Boolean(s.href));

  return (
    <div className="p-5 sm:p-6">
      <div className="flex flex-col items-center gap-4 border-b border-[var(--color-line)] pb-6 text-center sm:flex-row sm:text-left">
        <button
          type="button"
          onClick={handleRing}
          title="click to ring the phone"
          className={`h-24 w-24 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--color-crimson)] ${
            ringing ? 'animate-ring' : ''
          }`}
        >
          <img
            src={ASSETS.contactIcon}
            alt="Vintage crimson rotary telephone — click to ring"
            referrerPolicy="no-referrer"
            className="h-full w-full object-contain icon-blend"
          />
        </button>

        <div className="min-w-0 flex-1">
          <h3 className="font-display text-2xl font-medium tracking-[-0.015em] text-[var(--color-ink)]">
            let’s build something great.
          </h3>
          <p className="mt-1 text-sm text-[var(--color-ink-soft)]">
            ring ring… you’ve reached {profile.fullName.toLowerCase()}.
          </p>

          <div className="mt-3 space-y-2">
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:justify-start">
              <a
                href={`mailto:${profile.email}`}
                className="text-sm font-medium text-[var(--color-crimson)] underline decoration-[var(--color-crimson)]/40 underline-offset-4 hover:decoration-[var(--color-crimson)]"
              >
                {profile.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1 rounded-md border border-[var(--color-line)] bg-[var(--color-paper)] px-2 py-0.5 text-[11px] text-[var(--color-ink-soft)] transition-colors hover:bg-[var(--color-desk-deep)] hover:text-[var(--color-ink)]"
              >
                {copiedEmail ? <Check className="h-3 w-3 text-[var(--color-sage)]" /> : <Copy className="h-3 w-3" />}
                <span>{copiedEmail ? 'copied' : 'copy'}</span>
              </button>
            </div>

            {profile.phone && (
              <div className="flex flex-wrap items-center justify-center gap-2.5 sm:justify-start">
                <a
                  href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                  className="font-mono text-xs text-[var(--color-ink)] underline decoration-[var(--color-line-strong)] underline-offset-4 hover:decoration-[var(--color-ink)] tabular-nums"
                >
                  {profile.phone}
                </a>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="inline-flex items-center gap-1 rounded-md border border-[var(--color-line)] bg-[var(--color-paper)] px-2 py-0.5 text-[11px] text-[var(--color-ink-soft)] transition-colors hover:bg-[var(--color-desk-deep)] hover:text-[var(--color-ink)]"
                >
                  {copiedPhone ? <Check className="h-3 w-3 text-[var(--color-sage)]" /> : <Copy className="h-3 w-3" />}
                  <span>{copiedPhone ? 'copied' : 'copy'}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Social links row */}
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-[var(--color-line)] pb-4 text-xs">
        <span className="text-[var(--color-ink-muted)]">elsewhere on the web</span>
        {socials.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[var(--color-ink)] underline decoration-[var(--color-line-strong)] underline-offset-4 hover:decoration-[var(--color-ink)]"
          >
            <span>{s.label}</span>
            <ExternalLink className="h-3 w-3 text-[var(--color-ink-muted)]" />
          </a>
        ))}
      </div>

      {/* Leave a voicemail form */}
      <form onSubmit={handleSubmit} className="mt-5 space-y-3">
        <p className="font-display text-lg font-medium text-[var(--color-ink)]">
          leave a voicemail note
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <input
            type="text"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            placeholder="your name"
            className="rounded-lg border border-[var(--color-line)] bg-[#faf7f0] px-3 py-2 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] focus:border-[var(--color-sage)] focus:outline-none"
          />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your email (optional)"
            className="rounded-lg border border-[var(--color-line)] bg-[#faf7f0] px-3 py-2 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] focus:border-[var(--color-sage)] focus:outline-none"
          />
        </div>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="hi charvitha, i wanted to reach out about..."
          rows={3}
          required
          className="w-full resize-none rounded-lg border border-[var(--color-line)] bg-[#faf7f0] px-3 py-2.5 text-sm leading-relaxed text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] focus:border-[var(--color-sage)] focus:outline-none"
        />
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs text-[var(--color-sage)]">
            {sentNotice ? 'saved on the desk answering machine.' : ''}
          </span>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--color-crimson)] px-4 py-2 text-xs font-medium text-[#fcfaf5] transition-opacity hover:opacity-90 whitespace-nowrap shrink-0"
          >
            <Send className="h-3.5 w-3.5" />
            <span>leave note</span>
          </button>
        </div>
      </form>

      {voicemails.length > 0 && (
        <div className="mt-6 border-t border-[var(--color-line)] pt-4">
          <p className="text-xs text-[var(--color-ink-muted)]">
            recent messages ({voicemails.length})
          </p>
          <div className="mt-3 divide-y divide-[var(--color-line)]/70">
            {voicemails.map((vm) => (
              <div key={vm.id} className="flex items-start justify-between gap-3 py-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5 text-xs">
                    <span className="font-medium text-[var(--color-ink)]">{vm.from}</span>
                    {vm.email && (
                      <>
                        <span aria-hidden="true" className="text-[var(--color-ink-muted)]">·</span>
                        <span className="text-[var(--color-ink-muted)]">{vm.email}</span>
                      </>
                    )}
                    <span aria-hidden="true" className="text-[var(--color-ink-muted)]">·</span>
                    <span className="font-mono text-[11px] text-[var(--color-ink-muted)] tabular-nums">
                      {vm.createdAt} · 0:{String(vm.durationSec).padStart(2, '0')}
                    </span>
                  </div>
                  <p className="mt-1 text-[13px] leading-relaxed text-[var(--color-ink-soft)]">
                    {vm.message}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onDeleteVoicemail(vm.id)}
                  aria-label="delete voicemail"
                  className="shrink-0 rounded-md p-1.5 text-[var(--color-ink-muted)] hover:bg-[var(--color-desk-deep)] hover:text-[var(--color-crimson)]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
