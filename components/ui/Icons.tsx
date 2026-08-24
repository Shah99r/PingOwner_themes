export function PingLogo({ large = false }: { large?: boolean }) {
  return (
    <div className={large ? "logo-mark logo-mark-large" : "logo-mark"} aria-label="PingOwner logo">
      <svg viewBox="0 0 48 56" role="img" aria-hidden="true">
        <path
          d="M26.8 3.5c10.7 1.7 17.7 9.9 17.7 20.2 0 9.2-5.6 16.7-13.5 19.5l-1.9-8.1c4.1-1.9 6.9-6 6.9-10.9 0-6.1-4.1-10.8-10.1-12.1z"
          fill="currentColor"
        />
        <path
          d="M17.9 7.8c-5.7 3.4-9.3 9.7-9.3 16.5 0 6.5 3.2 12.1 8.1 15.5l-4.8 7.5C4.6 42.3.7 34 .7 24.6.7 13.2 7.1 3.4 16.7.1z"
          fill="currentColor"
        />
        <path d="M20.8 35.2l9.4 17.7 6.7-11.7-11.8-6z" fill="currentColor" />
      </svg>
    </div>
  );
}

export function BriefcaseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2" />
    </svg>
  );
}

export function CodeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14" />
    </svg>
  );
}

export function LocationIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export function CheckIcon() {
  return (
    <span className="verified-check" aria-label="Verified">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m7 12 3.2 3.2L17.5 8" />
      </svg>
    </span>
  );
}

export function GlobeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.5 3.5 5.5 3.5 9S14.5 19.5 12 21c-2.5-1.5-3.5-5.5-3.5-9S9.5 5.5 12 3Z" />
    </svg>
  );
}

export function ArrowUpRight() {
  return <span className="external-arrow">↗</span>;
}

export function ChevronRight() {
  return (
    <svg className="chevron" viewBox="0 0 24 24" aria-hidden="true">
      <path d="m9 5 7 7-7 7" />
    </svg>
  );
}

export function ShareIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="18" cy="5" r="2.5" />
      <circle cx="6" cy="12" r="2.5" />
      <circle cx="18" cy="19" r="2.5" />
      <path d="m8.3 10.8 7.4-4.3M8.3 13.2l7.4 4.3" />
    </svg>
  );
}

export function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}
