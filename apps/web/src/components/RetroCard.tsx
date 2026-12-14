import type { ComponentPropsWithoutRef } from 'react';
export default function RetroCard({
  className = '',
  ...props
}: ComponentPropsWithoutRef<'article'>) {
  return <article className={`nes-container retro-card ${className}`} {...props} />;
}
