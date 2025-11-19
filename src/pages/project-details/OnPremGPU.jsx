import React from 'react';
import SectionTitle from '../../components/SectionTitle.jsx';
import BackButton from '../../components/BackButton.jsx';

const stacks = ['NVIDIA L4', 'Rootless Docker', 'Jenkins CI/CD', 'IPMI', '보안 강화'];
const features = [
  'NVIDIA L4 GPU 3장 설치 및 드라이버 구성',
  'Rootless Docker 기반 개발 계정 분리',
  'Jenkins 기반 CI/CD',
  '실 운영 중 IPMI를 통한 불법 root 접속 탐지',
  '보안 개선 (PAM, 방화벽 차단 등)',
];

function OnPremGPU() {
  return (
    <section className="py-12">
      <div className="mx-auto max-w-5xl px-4 space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <SectionTitle>온프레미스 GPU 서버 구축 및 DevOps 자동화</SectionTitle>
            <p className="text-sm text-[var(--muted)] leading-relaxed">
              온프레미스 환경에서 GPU 서버를 구축하고, Rootless Docker와 Jenkins로 멀티 사용자 및 배포 자동화를
              구현했습니다. 보안 사고 대응까지 포함된 엔드투엔드 운영 경험입니다.
            </p>
          </div>
          <BackButton />
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm">
            <h3 className="text-lg font-medium text-[var(--text)]">프로젝트 개요</h3>
            <p className="mt-2 text-sm text-[var(--muted)] leading-relaxed">
              GPU 드라이버 설치부터 컨테이너 기반 개발 환경을 제공하고, Jenkins로 CI/CD 파이프라인을 구축했습니다.
              IPMI를 통한 이상 징후를 탐지해 보안 강화를 추진했습니다.
            </p>
          </div>
          <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm">
            <h3 className="text-lg font-medium text-[var(--text)]">기술 스택</h3>
            <ul className="mt-2 flex flex-wrap gap-2">
              {stacks.map((item) => (
                <li key={item} className="rounded-full border border-[var(--border)] px-3 py-1 text-xs text-[var(--text)]">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm">
          <h3 className="text-lg font-medium text-[var(--text)]">주요 기능 요약</h3>
          <ul className="mt-3 grid grid-cols-1 gap-2 text-sm text-[var(--muted)] md:grid-cols-2">
            {features.map((item) => (
              <li key={item} className="rounded-lg border border-[var(--border)] px-3 py-2 text-[var(--text)]">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm">
          <h3 className="text-lg font-medium text-[var(--text)]">구현 아키텍처 요약</h3>
          <p className="mt-2 text-sm text-[var(--muted)] leading-relaxed">
            물리 서버 → Rootless Docker 개발용 클러스터 → Jenkins 파이프라인 → 배포 대상 서버 로 이어지는 구성으로,
            접근 제어와 모니터링을 강화한 안정적 운영 구조를 마련했습니다.
          </p>
        </div>

        <BackButton />
      </div>
    </section>
  );
}

export default OnPremGPU;
