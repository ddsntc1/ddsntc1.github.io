import React from 'react';
import SectionTitle from '../../components/SectionTitle.jsx';
import BackButton from '../../components/BackButton.jsx';

const stacks = ['Ubuntu', 'Rootless Docker', 'Harbor', 'NVIDIA L4', 'Jenkins', 'Docker', 'Security'];
const featureDetails = [
  {
    title: 'Rootless Docker 환경 구축',
    background: '여러 개발팀이 root 계정으로 작업하며 충돌과 보안 리스크가 발생했습니다.',
    approach: 'Rootless Docker로 사용자별 권한과 네임스페이스를 분리하고 socket/volume 접근 정책을 정의했습니다.',
    result: '권한 충돌 감소, 개별 환경 격리, 운영 보안성 향상.',
  },
  {
    title: 'Harbor Registry 구축',
    background: '이미지 관리와 접근 통제가 필요했습니다.',
    approach: 'Harbor를 내부 Registry로 설치해 RBAC와 SSL 인증을 적용하고 CI/CD에서 프라이빗 이미지를 관리했습니다.',
    result: '이미지 무결성 확보, 배포 파이프라인 안정화.',
  },
  {
    title: 'GPU 서버(L4) 설치 및 설정',
    background: '모델 훈련과 서빙을 위해 GPU 자원을 안전하게 제공해야 했습니다.',
    approach: 'NVIDIA L4 3장 설치, 드라이버/쿠다 세팅, Docker GPU 런타임 설정, 모듈 검증을 진행했습니다.',
    result: 'GPU 활용 서비스 안정화, 자원 모니터링 기준 확립.',
  },
  {
    title: '침해사고 대응(xmrig)',
    background: 'IPMI 로그에서 비인가 root 접속 시도가 탐지되었습니다.',
    approach: '로그 분석으로 xmrig 채굴 프로세스를 식별하고 백도어 제거, 계정/키 회수, PAM/방화벽 정책 강화.',
    result: '침해 확산 차단, 재발 방지 정책 수립, 모니터링 룰 추가.',
  },
];

function OnPremGPU() {
  return (
    <section className="py-12">
      <div className="mx-auto max-w-5xl px-4 space-y-8">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <SectionTitle>온프레미스 GPU 서버 구축 및 DevOps 자동화</SectionTitle>
            <p className="text-sm text-[var(--muted)] leading-relaxed">
              Rootless Docker, Harbor Registry, L4 GPU 서버를 기반으로 다중 팀 개발환경을 재구축하고, 실제 침해사고(xmrig)에
              대응한 경험을 정리했습니다.
            </p>
          </div>
          <BackButton />
        </div>

        <div className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm">
          <h3 className="text-base font-semibold text-[var(--text)]">프로젝트 요약</h3>
          <div className="mt-3 grid grid-cols-1 gap-2 text-sm text-[var(--muted)] md:grid-cols-2">
            <div>
              <p>기간: 2025.04 ~ 2025.10 (회사 근무)</p>
              <p>인원: 사내 다수 팀 / 역할: 인프라 운영, DevOps, 보안</p>
              <p>기여: 서버 재구축, 표준화, 침해사고 대응</p>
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
            {['GitHub', '문서', '서비스'].map((label) => (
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
              <li>• 기간: 2025.04 ~ 2025.10 / 인원: 다수 팀</li>
              <li>• 역할: 인프라 운영, DevOps, 보안 담당</li>
              <li>• 기여: 팀 개발환경 개선, 서버 재구축, 보안 사고 대응</li>
              <li>• 스택: Rootless Docker, Harbor, L4 GPU, Jenkins, Ubuntu</li>
            </ul>
          </div>
          <div className="space-y-3 rounded-lg border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm">
            <h3 className="text-base font-semibold text-[var(--text)]">2. 문제 정의</h3>
            <ul className="space-y-1 text-sm text-[var(--muted)]">
              <li>• 여러 팀이 동일 서버에서 root로 작업하며 충돌 발생</li>
              <li>• 보안 취약점 및 실제 xmrig 공격 발생</li>
              <li>• 이미지/배포 관리 표준 부재</li>
            </ul>
          </div>
        </div>

        <div className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm">
          <h3 className="text-base font-semibold text-[var(--text)]">3. 기술 아키텍처</h3>
          <ul className="mt-2 grid grid-cols-1 gap-2 text-sm text-[var(--muted)] md:grid-cols-2">
            <li>• Rootless Docker 기반 사용자 권한 분리</li>
            <li>• Harbor Registry + RBAC로 이미지 관리</li>
            <li>• Jenkins/CI로 빌드 → Harbor → 배포 서버</li>
            <li>• GPU(L4) 서버 설정 + Docker GPU 런타임</li>
            <li>• IPMI/로그 모니터링으로 보안 이벤트 감시</li>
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
            <li>• Rootless Docker 권한 이슈 → systemd 설정 및 cgroup 조정으로 해결.</li>
            <li>• GPU 드라이버 오류 → 커널/드라이버 버전 호환성 점검 및 재설치.</li>
            <li>• Harbor 인증 문제 → SSL 재구성 및 토큰 만료 정책 조정.</li>
            <li>• 침해사고 추적 → IPMI/시스템 로그 분석으로 xmrig 프로세스 식별 후 제거, 키 회수, 방화벽 강화.</li>
          </ul>
        </div>

        <div className="space-y-2 rounded-lg border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm">
          <h3 className="text-base font-semibold text-[var(--text)]">6. 결과 및 배운 점</h3>
          <ul className="space-y-1 text-sm text-[var(--muted)]">
            <li>• DevOps 관점에서 사용자/권한 설계가 보안과 운영 모두에 핵심임을 확인.</li>
            <li>• 실전 침해사고 대응을 통해 모니터링/차단 정책의 중요성을 체득.</li>
            <li>• 표준화된 레지스트리/배포 파이프라인이 협업 품질을 높임.</li>
          </ul>
        </div>

        <div className="space-y-2 rounded-lg border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm">
          <h3 className="text-base font-semibold text-[var(--text)]">7. 코드/배포 링크</h3>
          <div className="flex flex-wrap gap-2">
            {['GitHub', '문서', '서비스'].map((label) => (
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

export default OnPremGPU;
