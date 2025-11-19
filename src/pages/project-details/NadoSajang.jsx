import React from 'react';
import SectionTitle from '../../components/SectionTitle.jsx';
import BackButton from '../../components/BackButton.jsx';

const stacks = ['Python', 'Django', 'Docker', 'Gunicorn', 'Nginx', 'MariaDB', 'Ubuntu'];

const featureDetails = [
  {
    title: '업종별 멀티 테넌트 커뮤니티',
    background: '소상공인 업종마다 커뮤니티를 분리해 관리자의 운영 부담이 컸습니다.',
    approach: 'Django 멀티 테넌시와 서브도메인 라우팅을 구성해 테넌트별 DB 스키마와 설정을 분리했습니다.',
    result: '업종 추가 시 코드 변경 없이 서브 도메인과 테넌트를 등록해 손쉽게 확장.',
  },
  {
    title: '광고/쪽지/게시판 통합 모듈',
    background: '관리 기능이 분절돼 운영 효율이 낮았습니다.',
    approach: '광고 배너, 쪽지, 게시판을 공통 모델과 관리자 페이지로 통합했습니다.',
    result: '운영자가 단일 관리자 화면에서 콘텐츠/광고/유저 메시지를 일괄 관리.',
  },
  {
    title: 'Gunicorn + Nginx 배포 최적화',
    background: '단일 서버에서 정적/미디어 파일 제공과 WSGI 성능을 동시에 확보해야 했습니다.',
    approach: 'Nginx Reverse Proxy + Gunicorn 다중 워커 구성, 정적/미디어 파일을 볼륨으로 분리.',
    result: 'CPU/메모리 사용량 안정화, 응답 지연 감소, 무중단 롤링 재시작 용이.',
  },
  {
    title: '배포 자동화 및 환경 템플릿',
    background: '서버 설정 수동 반복으로 인프라 변경 시 오류가 발생했습니다.',
    approach: 'Docker Compose 템플릿화, .env 관리, healthcheck 기반 배포 스크립트 작성.',
    result: '재배포 속도 단축, 설정 누락 감소, 장애 대응 시간 단축.',
  },
];

function NadoSajang() {
  return (
    <section className="py-12">
      <div className="mx-auto max-w-5xl px-4 space-y-8">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <SectionTitle>나도사장: 업종별 소상공인 커뮤니티 플랫폼</SectionTitle>
            <p className="text-sm text-[var(--muted)] leading-relaxed">
              1인 개발로 Django + Nginx + Gunicorn + MariaDB 기반의 실서비스를 구축했습니다. 사용자/관리자를 분리하고
              광고·쪽지·게시판·가입 프로세스 등 상용 수준 기능을 제공하는 커뮤니티 플랫폼입니다.
            </p>
          </div>
          <BackButton />
        </div>

        <div className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm">
          <h3 className="text-base font-semibold text-[var(--text)]">프로젝트 요약</h3>
          <div className="mt-3 grid grid-cols-1 gap-2 text-sm text-[var(--muted)] md:grid-cols-2">
            <div>
              <p>기간: 2024.11 ~ 2025.01</p>
              <p>인원: 개인 프로젝트</p>
              <p>역할: Backend · Frontend · Infra · 배포</p>
              <p>성과: 실제 도메인 서비스 운영, 관리자/광고 모듈 구성</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {stacks.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[var(--border)] bg-[var(--panel)] px-3 py-1 text-xs font-medium text-[var(--text)]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {['GitHub', '서비스', 'Notion'].map((label) => (
              <button
                key={label}
                type="button"
                className="rounded-md border border-[var(--border)] px-3 py-2 text-xs font-medium text-[var(--text)] hover:bg-[var(--panel)]"
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="space-y-3 rounded-lg border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm">
            <h3 className="text-base font-semibold text-[var(--text)]">1. 프로젝트 개요</h3>
            <ul className="space-y-1 text-sm text-[var(--muted)]">
              <li>• 기간: 2024.11 ~ 2025.01</li>
              <li>• 인원: 개인 프로젝트</li>
              <li>• 역할: Backend, Frontend, Infra, 배포 전부</li>
              <li>• 기여도: 100%</li>
              <li>• 스택: Django, Nginx, Gunicorn, MariaDB, Docker, Ubuntu 22.04</li>
              <li>• 성과: 실서비스 운영, 관리자/광고 모듈 구현</li>
            </ul>
          </div>
          <div className="space-y-3 rounded-lg border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm">
            <h3 className="text-base font-semibold text-[var(--text)]">2. 문제 정의</h3>
            <ul className="space-y-1 text-sm text-[var(--muted)]">
              <li>• 소상공인 간 정보 교환 채널 부재</li>
              <li>• 업종별 커뮤니티가 없어 맞춤형 소통 어려움</li>
              <li>• 광고비 부담이 큰 기존 구조 개선 필요</li>
            </ul>
          </div>
        </div>

        <div className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm">
          <h3 className="text-base font-semibold text-[var(--text)]">3. 기술 아키텍처</h3>
          <ul className="mt-2 grid grid-cols-1 gap-2 text-sm text-[var(--muted)] md:grid-cols-2">
            <li>• Django MVC + Gunicorn WSGI</li>
            <li>• Nginx Reverse Proxy, 정적/미디어 분리</li>
            <li>• MariaDB + 테넌트별 스키마</li>
            <li>• Docker 기반 배포 (Ubuntu 22.04)</li>
            <li>• 도메인/서브도메인 라우팅으로 업종 분리</li>
          </ul>
          <div className="mt-3 h-36 rounded-lg border border-[var(--border)] bg-[var(--panel)]/50 text-center text-xs text-[var(--muted)] flex items-center justify-center">
            아키텍처/ERD 이미지 Placeholder
          </div>
        </div>

        <div className="space-y-3 rounded-lg border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm">
          <h3 className="text-base font-semibold text-[var(--text)]">4. 세부 구현 내용</h3>
          <div className="mt-2 grid grid-cols-1 gap-3">
            {featureDetails.map((feat) => (
              <div key={feat.title} className="rounded-lg border border-[var(--border)] bg-[var(--panel)]/60 p-3 space-y-1">
                <p className="text-sm font-semibold text-[var(--text)]">{feat.title}</p>
                <p className="text-sm text-[var(--muted)]">배경: {feat.background}</p>
                <p className="text-sm text-[var(--muted)]">구현: {feat.approach}</p>
                <p className="text-sm text-[var(--muted)]">결과: {feat.result}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3 rounded-lg border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm">
          <h3 className="text-base font-semibold text-[var(--text)]">5. 트러블슈팅 & 문제 해결</h3>
          <ul className="space-y-2 text-sm text-[var(--muted)]">
            <li>
              • 멀티 테넌트 마이그레이션 충돌 → 테넌트별 스키마 분리와 마이그레이션 순서 자동화 스크립트 작성.
            </li>
            <li>• 정적/미디어 경로 권한 오류 → Nginx 퍼미션 및 볼륨 마운트 재구성으로 해결.</li>
            <li>• Gunicorn 워커 타임아웃 → 워커 수/timeout 조정과 healthcheck로 안정화.</li>
          </ul>
        </div>

        <div className="space-y-2 rounded-lg border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm">
          <h3 className="text-base font-semibold text-[var(--text)]">6. 결과 및 배운 점</h3>
          <ul className="space-y-1 text-sm text-[var(--muted)]">
            <li>• 실서비스 운영 경험을 통해 운영/관리 기능을 초기 설계에 포함하는 중요성을 학습.</li>
            <li>• 테넌트 구조와 배포 자동화로 신규 업종 확장이 용이한 구조 확보.</li>
            <li>• 인프라-백엔드-운영을 1인이 모두 담당하며 전체 흐름을 최적화하는 경험 축적.</li>
          </ul>
        </div>

        <div className="space-y-2 rounded-lg border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm">
          <h3 className="text-base font-semibold text-[var(--text)]">7. 코드/배포 링크</h3>
          <div className="flex flex-wrap gap-2">
            {['GitHub', '서비스 바로가기', 'Notion'].map((label) => (
              <button
                key={label}
                className="rounded-md border border-[var(--border)] px-3 py-2 text-xs font-medium text-[var(--text)] hover:bg-[var(--panel)]"
                type="button"
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <BackButton />
      </div>
    </section>
  );
}

export default NadoSajang;
