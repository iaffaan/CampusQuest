import type { ComponentPropsWithoutRef } from 'react';
export default function RetroButton({
  variant = 'primary',
  className = '',
  type = 'button',
  ...props
}: ComponentPropsWithoutRef<'button'> & {
  variant?: 'primary' | 'success' | 'warning' | 'error' | 'normal';
}) {
  return <button type={type} className={`nes-btn is-${variant} pixel ${className}`} {...props} />;
}
