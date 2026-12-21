import React from 'react';

export function LogoMark({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect width="40" height="40" rx="10" fill="#15233F" />
      <path
        d="M11 10.5h18a3.5 3.5 0 0 1 3.5 3.5v10.5a3.5 3.5 0 0 1-3.5 3.5h-9.5L13 33v-5h-2a3.5 3.5 0 0 1-3.5-3.5V14a3.5 3.5 0 0 1 3.5-3.5z"
        fill="#F4C542"
      />
      <path
        d="M14.5 19.5l3.8 3.8 7.4-7.6"
        stroke="#15233F"
        strokeWidth="3.2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark />
      <span className={`whitespace-nowrap text-[1.2rem] font-extrabold tracking-[-0.02em] ${dark ? 'text-white' : 'text-ink'}`}>
        Click 'n GO
      </span>
    </span>
  );
}
