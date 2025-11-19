import React from 'react';
import AppRouter from './router/Router.jsx';

function App() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <AppRouter />
      <footer className="border-t border-[var(--border)] bg-[var(--panel)]/70 py-8">
        <div className="mx-auto flex max-w-5xl flex-col gap-2 px-6 text-sm text-[var(--muted)]">
          <span>© {new Date().getFullYear()} Dongwook. All rights reserved.</span>
          <span>Built with React, Vite, Tailwind CSS, and GitHub Pages.</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
