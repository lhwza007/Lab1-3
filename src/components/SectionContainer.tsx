import type { ReactNode } from 'react';

interface SectionContainerProps {
  children: ReactNode;
  className?: string;
}

/** Reusable wrapper that constrains content width and adds horizontal padding */
export function SectionContainer({ children, className = '' }: SectionContainerProps) {
  return (
    <div
      className={`mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-16 ${className}`}
    >
      {children}
    </div>
  );
}
