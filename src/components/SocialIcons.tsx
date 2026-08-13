type IconProps = {
  className?: string;
};

export function InstagramIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" />
    </svg>
  );
}

export function FacebookIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M14.5 8.5h2V5.2c-.35-.05-1.55-.16-2.95-.16-2.92 0-4.92 1.79-4.92 5.08v2.7H6.3v3.68h2.33V21h3.68v-8.5h2.53l.4-3.68h-2.93V10.5c0-1.06.29-1.79 1.19-1.79Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function XIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 4l16 16M20 4 4 20"
        stroke="currentColor"
        strokeWidth="0"
      />
      <path
        d="M4.5 4.5h4.2l4 5.4 4.6-5.4h2.2l-5.8 6.8L20.4 19.5h-4.2l-4.3-5.8-5 5.8H4.7l6.2-7.2L4.5 4.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function socialIconFor(name: string) {
  const key = name.toLowerCase();
  if (key.includes("insta")) return InstagramIcon;
  if (key.includes("face")) return FacebookIcon;
  return XIcon;
}
