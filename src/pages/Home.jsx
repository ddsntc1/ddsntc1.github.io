import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <section id="home" className="py-12">
      <div className="mx-auto flex min-h-[65vh] max-w-5xl flex-col justify-center px-4">
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
              Backend & Infra Engineer
            </p>
            <h1 className="mt-4 text-3xl font-semibold text-[var(--text)] md:text-4xl">
              안녕하세요? 강동욱입니다.
              <br /> Backend Engineer & Infra Engineer
            </h1>
            <p className="mt-4 max-w-2xl text-sm text-[var(--muted)] leading-relaxed">
              확장 가능한 서비스를 고민하고, 인프라부터 백엔드까지 전 영역을 다루며 문제를 해결합니다.
              실시간 데이터 처리와 MLOps 경험을 토대로 사용자 가치에 집중합니다.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/about"
                className="inline-flex items-center rounded-lg border border-[var(--border)] px-4 py-2 text-sm font-medium text-[var(--text)] transition-colors hover:bg-[var(--card)]"
              >
                About Me
              </Link>
              <Link
                to="/projects"
                className="inline-flex items-center rounded-lg bg-[var(--primary)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--primary)]/90"
              >
                View Projects
              </Link>
            </div>
          </div>
          <div className="flex justify-center md:justify-end">
            <div className="relative h-48 w-40 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] shadow-sm md:h-60 md:w-48">
              <img
                src="/dongwook_profile.jpg"
                alt="강동욱 프로필 사진"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 rounded-2xl ring-1 ring-[var(--border)]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
