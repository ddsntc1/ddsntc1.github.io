import React from 'react';

function Button({ children, variant = 'primary', className = '', ...props }) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-150';
  const styles =
    variant === 'ghost'
      ? 'border border-[var(--border)] text-[var(--text)] hover:bg-[var(--panel)]'
      : 'border border-transparent bg-[var(--primary)] text-white hover:bg-[var(--primary)]/90';

  return (
    <button type="button" className={`${base} ${styles} ${className}`} {...props}>
      {children}
    </button>
  );
}

export default Button;
