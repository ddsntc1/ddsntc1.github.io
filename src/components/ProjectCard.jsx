import React from 'react';
import { Link } from 'react-router-dom';

function ProjectCard({ title, stack, description, link }) {
  return (
    <Link
      to={link}
      className="block rounded-xl border border-[var(--border)] bg-[var(--card)]/90 p-5 text-left shadow-sm transition-colors hover:bg-[var(--card)]"
    >
      <h3 className="text-lg font-medium text-[var(--text)]">{title}</h3>
      <p className="mt-2 text-xs font-medium text-[var(--muted)]">{stack}</p>
      <p className="mt-3 text-sm text-[var(--text)] leading-relaxed">{description}</p>
    </Link>
  );
}

export default ProjectCard;
