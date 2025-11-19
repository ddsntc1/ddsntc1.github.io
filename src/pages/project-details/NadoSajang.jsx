import React from 'react';
import SectionTitle from '../../components/SectionTitle.jsx';
import BackButton from '../../components/BackButton.jsx';

const stacks = ['Django', 'Docker', 'Gunicorn', 'Nginx', '멀티 테넌트'];
const features = [
  'Django 기반 멀티 테넌트 구조',
  'Gunicorn + Nginx 서빙 최적화',
  '정적/미디어 파일 Docker 볼륨 구성',
  '업종별 서브도메인 라우팅 설계',
  '유저 권한 그룹 구조 설계',
];

function NadoSajang() {
  return (
    <section className="py-12">
      <div className="mx-auto max-w-5xl px-4 space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <SectionTitle>나도사장: 업종별 소상공인 커뮤니티 플랫폼</SectionTitle>
            <p className="text-sm text-[var(--muted)] leading-relaxed">
              업종별 서브도메인과 멀티 테넌트 구조로 확장성을 확보한 커뮤니티 플랫폼을 구축했습니다.
              운영 효율성을 위해 Docker 기반 배포와 서빙 최적화에 집중했습니다.
            </p>
          </div>
          <BackButton />
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm">
            <h3 className="text-lg font-medium text-[var(--text)]">프로젝트 개요</h3>
            <p className="mt-2 text-sm text-[var(--muted)] leading-relaxed">
              Django를 중심으로 멀티 테넌시와 권한 구조를 설계하고, Gunicorn과 Nginx로 트래픽을 효율적으로 처리했습니다.
              정적/미디어 파일을 Docker 볼륨으로 분리해 배포 파이프라인을 안정적으로 운영했습니다.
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
            사용자는 업종별 서브도메인으로 접근하고, Django 앱은 테넌트별 라우팅과 권한을 처리합니다.
            Gunicorn-Nginx 조합과 Docker 기반 컨테이너링으로 배포와 로깅을 표준화했습니다.
          </p>
        </div>

        <BackButton />
      </div>
    </section>
  );
}

export default NadoSajang;
