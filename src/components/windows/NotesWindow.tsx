import { ArrowUpRight } from 'lucide-react';
import { ProfileData } from '../../types/portfolio';
import { ASSETS } from '../../data/defaultPortfolio';

interface NotesWindowProps {
  profile: ProfileData;
  onOpenContact: () => void;
}

export function NotesWindow({ profile, onOpenContact }: NotesWindowProps) {
  return (
    <div className="p-5 sm:p-6">
      <div className="flex flex-col gap-5 border-b border-[var(--color-line)] pb-6 sm:flex-row sm:items-start">
        <div className="h-32 w-24 shrink-0 overflow-hidden rounded-xl border border-[var(--color-line)] bg-[#dbe6dc] shadow-xs">
          <img
            src={ASSETS.portrait}
            alt="Minimalist impressionistic painted portrait with tiny dot eyes and rosy cheeks"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="flex flex-col justify-center self-center">
          <h3 className="font-display text-2xl font-medium tracking-[-0.015em] text-[var(--color-ink)]">
            {profile.fullName}
          </h3>
          {(profile.tagline || profile.location) && (
            <p className="mt-1 text-sm text-[var(--color-ink-soft)]">
              {[profile.tagline, profile.location].filter(Boolean).join(' · ')}
            </p>
          )}
          {profile.availability && (
            <p className="mt-1.5 text-xs text-[var(--color-sage)]">{profile.availability}</p>
          )}
        </div>
      </div>

      {/* About Me */}
      <div className="mt-6">
        <h4 className="font-display text-xl font-medium text-[var(--color-ink)]">
          {profile.aboutHeading}
        </h4>
        <div className="mt-3 space-y-3 text-[14.5px] leading-[1.72] text-[var(--color-ink-soft)]">
          {profile.aboutParagraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      </div>

      {/* Skills */}
      <div className="mt-7 border-t border-[var(--color-line)] pt-5">
        <h4 className="font-display text-lg font-medium text-[var(--color-ink)]">
          skills
        </h4>
        <div className="mt-3 divide-y divide-[var(--color-line)]/70">
          {profile.skillGroups.map((group) => (
            <div
              key={group.index}
              className="grid grid-cols-[36px_1fr] items-baseline gap-2 py-2.5 text-sm"
            >
              <span className="font-mono text-xs text-[var(--color-ink-muted)] tabular-nums">
                {group.index}
              </span>
              <span className="text-[var(--color-ink)]">{group.items}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Certifications & Internships */}
      <div className="mt-7 border-t border-[var(--color-line)] pt-5">
        <h4 className="font-display text-lg font-medium text-[var(--color-ink)]">
          certifications &amp; internships
        </h4>
        <div className="mt-3 divide-y divide-[var(--color-line)]/70">
          {profile.certifications.map((cert) => (
            <a
              key={cert.number}
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 py-3 transition-colors hover:bg-[var(--color-paper-muted)]/60 -mx-2 px-2 rounded-lg"
            >
              <div className="flex min-w-0 items-baseline gap-3">
                <span className="font-mono text-xs text-[var(--color-ink-muted)] tabular-nums shrink-0">
                  {cert.number}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-[var(--color-ink)] group-hover:text-[var(--color-sage)]">
                    {cert.title}
                  </p>
                  <p className="text-xs text-[var(--color-ink-muted)]">
                    {cert.issuer} · {cert.date}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--color-ink-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--color-ink)]" />
            </a>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4 border-t border-[var(--color-line)] pt-5">
        <span className="text-xs text-[var(--color-ink-muted)]">
          let’s build something great.
        </span>
        <button
          type="button"
          onClick={onOpenContact}
          className="rounded-lg bg-[var(--color-ink)] px-4 py-2 text-xs font-medium text-[var(--color-paper)] transition-colors hover:bg-[var(--color-sage)] whitespace-nowrap shrink-0"
        >
          work with me
        </button>
      </div>
    </div>
  );
}
