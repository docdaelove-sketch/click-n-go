import React from 'react';
import type { RoutePath } from '../../pages/data';

export const btnPrimary =
  'inline-flex items-center justify-center gap-2 rounded-full bg-pandan px-6 py-3.5 text-base font-bold text-white transition-colors hover:bg-pandan-dark';
export const btnSecondary =
  'inline-flex items-center justify-center gap-2 rounded-full border-2 border-ink px-6 py-3 text-base font-bold text-ink transition-colors hover:bg-ink hover:text-white';

export function NavLink({
  to,
  navigate,
  className,
  children,
}: {
  to: RoutePath;
  navigate: (p: RoutePath) => void;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={to === '/' ? '/' : `${to}/`}
      className={className}
      onClick={(e) => {
        e.preventDefault();
        navigate(to);
      }}
    >
      {children}
    </a>
  );
}

export function PageIntro({ title, lead }: { title: string; lead?: string }) {
  return (
    <section className="border-b border-line bg-white">
      <div className="mx-auto max-w-6xl px-5 pb-12 pt-14 lg:pb-16 lg:pt-20">
        <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.1] tracking-[-0.03em] sm:text-5xl">{title}</h1>
        {lead && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">{lead}</p>}
      </div>
    </section>
  );
}
