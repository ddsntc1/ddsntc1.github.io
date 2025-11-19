import React from 'react';

function Input({ label, as = 'input', className = '', ...props }) {
  const Component = as === 'textarea' ? 'textarea' : 'input';
  return (
    <label className="flex flex-col gap-2 text-sm text-[var(--text)]">
      {label && <span className="text-sm font-medium text-[var(--text)]">{label}</span>}
      <Component
        className={`w-full rounded-md border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:border-[var(--primary)] focus:outline-none ${className}`}
        {...props}
      />
    </label>
  );
}

export default Input;
