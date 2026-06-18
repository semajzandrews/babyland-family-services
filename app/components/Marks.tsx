// Custom inline marks for Babyland. Hand-tuned per brand, not an icon library.

export function Seed({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 21c0-5 0-9 0-13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M12 11c-3.3 0-6-2.4-6-5.4 3.3 0 6 2.4 6 5.4Z" fill="currentColor" />
      <path d="M12 13c3 0 5.5-2.2 5.5-5C14.5 8 12 10.2 12 13Z" fill="currentColor" opacity="0.6" />
    </svg>
  );
}

export function IconLearn({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path d="M6 11c5-2 9-2 14 1 5-3 9-3 14-1v19c-5-2-9-2-14 1-5-3-9-3-14-1V11Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M20 13v17" stroke="currentColor" strokeWidth="1.6" />
      <path d="M9 17c2-.6 4-.6 6 .2M9 22c2-.6 4-.6 6 .2M25 17.2c2-.8 4-.8 6-.2M25 22.2c2-.8 4-.8 6-.2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function IconFamily({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <circle cx="13" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="27" cy="13" r="3.4" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="20.5" cy="22" r="2.6" stroke="currentColor" strokeWidth="1.6" />
      <path d="M6 33c0-5 3.4-8 7-8s7 3 7 8M22 33c0-3.6 2.6-6.4 5.5-6.4S33 29.4 33 33M17.5 33c0-2.6 1.4-4.4 3-4.4s3 1.8 3 4.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function IconHome({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path d="M7 19 20 8l13 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 17v15h20V17" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M20 32v-7c0-1.7-1.3-3-3-3s-3 1.3-3 3v7" stroke="currentColor" strokeWidth="1.6" />
      <path d="M20 19.5c1.6-1.7 4.4-1.4 5.2.6.7 1.7-.5 3.3-5.2 6-4.7-2.7-5.9-4.3-5.2-6 .8-2 3.6-2.3 5.2-.6Z" fill="currentColor" opacity="0.5" />
    </svg>
  );
}

export function IconHealth({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path d="M5 21h6l3-7 5 13 4-9 2 3h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="29" cy="11" r="2" fill="currentColor" />
    </svg>
  );
}

export function IconPhone({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6.5 4h3l1.5 4-2 1.5a11 11 0 0 0 5 5l1.5-2 4 1.5v3c0 1-.8 1.8-1.8 1.7C12 23.5 4.5 16 4.8 6.8 4.8 5.8 5.6 4 6.5 4Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}
