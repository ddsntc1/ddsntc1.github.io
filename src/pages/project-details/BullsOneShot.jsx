import React from 'react';
import SectionTitle from '../../components/SectionTitle.jsx';
import BackButton from '../../components/BackButton.jsx';

const stacks = ['Python', 'FastAPI', 'Redis Stream', 'MariaDB', 'TradingView', 'LLM TP/SL'];
const featureDetails = [
  {
    title: '실시간 시세 수집 파이프라인',
    background: '비트코인/ETH 시세를 초 단위로 수집해 예측 모델에 공급해야 했습니다.',
    approach: 'Bitstamp WebSocket → Redis Stream 으로 스트리밍 수집 후 FastAPI 워커가 소비하도록 설계.',
    result: '지연 최소화, 유실 없는 스트림 처리 확보.',
  },
  {
    title: 'MariaDB 캔들 저장 및 지표 계산',
    background: '분봉 캔들 및 지표 계산을 저장/조회 가능한 형태로 관리해야 했습니다.',
    approach: 'Redis 소비 후 캔들 집계하여 MariaDB에 저장, 지표 계산 결과를 캐싱.',
    result: '분석/시각화에 필요한 데이터 일관성 확보.',
  },
  {
    title: 'LLM 기반 TP/SL 예측',
    background: '타겟/손절을 자동 제안해 의사결정을 돕고자 했습니다.',
    approach: '과거 캔들과 지표를 텍스트 시퀀스로 변환해 LLM에 입력, 예측 결과를 Redis/MariaDB에 반영.',
    result: 'TP/SL 자동 추천으로 트레이딩 전략 실험 속도 향상.',
  },
  {
    title: 'TradingView 연동 시각화',
    background: '실시간 변화를 사용자에게 직관적으로 보여줘야 했습니다.',
    approach: 'TradingView 차트와 알림 웹훅을 구성하고, 예측 반영 시 시각적 하이라이트를 제공.',
    result: '실시간 알림과 차트 동기화로 사용자 경험 개선.',
  },
];

function BullsOneShot() {
  return (
    <section className="py-12">
      <div className="mx-auto max-w-5xl px-4 space-y-8">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <SectionTitle>BullsOneShot: 실시간 가격 수집 & AI 기반 TP/SL 예측 시스템</SectionTitle>
            <p className="text-sm text-[var(--muted)] leading-relaxed">
              실시간 시세 수집, Redis Stream 파이프라인, FastAPI 백엔드, LLM 기반 TP/SL 예측, TradingView 시각화를 통합한
              자동화 트레이딩 보조 시스템입니다.
            </p>
          </div>
          <BackButton />
        </div>

        <div className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm">
          <h3 className="text-base font-semibold text-[var(--text)]">프로젝트 요약</h3>
          <div className="mt-3 grid grid-cols-1 gap-2 text-sm text-[var(--muted)] md:grid-cols-2">
            <div>
              <p>기간: 2024.02 ~ 2024.06</p>
              <p>인원: 개인</p>
              <p>역할: 데이터 파이프라인, 백엔드, 모델 연동, 시각화</p>
              <p>성과: 실시간 TP/SL 자동 반영과 알림 시스템 운영</p>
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
              <li>• 기간: 2024.02 ~ 2024.06 / 인원: 개인</li>
              <li>• 역할: 파이프라인 설계, 백엔드, 모델 연동, 시각화</li>
              <li>• 스택: FastAPI, Redis Stream, MariaDB, TradingView, LLM</li>
              <li>• 성과: 실시간 TP/SL 예측 및 알림 자동화</li>
            </ul>
          </div>
          <div className="space-y-3 rounded-lg border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm">
            <h3 className="text-base font-semibold text-[var(--text)]">2. 문제 정의</h3>
            <ul className="space-y-1 text-sm text-[var(--muted)]">
              <li>• 실시간 시세 수집 및 지표 반영 자동화 필요</li>
              <li>• 예측 결과를 즉시 TP/SL에 반영하고 사용자에게 알림 제공 필요</li>
              <li>• 데이터 유실 없이 스트림 처리할 안정적 아키텍처 요구</li>
            </ul>
          </div>
        </div>

        <div className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm">
          <h3 className="text-base font-semibold text-[var(--text)]">3. 기술 아키텍처</h3>
          <ul className="mt-2 grid grid-cols-1 gap-2 text-sm text-[var(--muted)] md:grid-cols-2">
            <li>• Bitstamp WebSocket → Redis Stream → FastAPI 서비스</li>
            <li>• MariaDB 캔들/지표 저장, 캐시와 병행</li>
            <li>• LLM 예측 결과를 TP/SL에 반영</li>
            <li>• TradingView 차트/웹훅으로 알림 제공</li>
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
            <li>• Redis Stream 소비 지연 → 컨슈머 그룹과 백프레셔 설정으로 안정화.</li>
            <li>• TradingView 웹훅 누락 → 재시도 로직과 서명 검증 추가.</li>
            <li>• LLM 예측 품질 편차 → 프롬프트 튜닝과 데이터 정규화로 개선.</li>
          </ul>
        </div>

        <div className="space-y-2 rounded-lg border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm">
          <h3 className="text-base font-semibold text-[var(--text)]">6. 결과 및 배운 점</h3>
          <ul className="space-y-1 text-sm text-[var(--muted)]">
            <li>• 실시간 스트림 처리와 예측 반영을 통합해 엔드투엔드 흐름을 확보.</li>
            <li>• 지표/예측/알림을 단일 파이프라인으로 관리하며 운영 편의성을 높임.</li>
            <li>• 실시간성 시스템에서 관측성과 재시도 정책의 중요성을 학습.</li>
          </ul>
        </div>

        <div className="space-y-2 rounded-lg border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm">
          <h3 className="text-base font-semibold text-[var(--text)]">7. 코드/배포 링크</h3>
          <div className="flex flex-wrap gap-2">
            {['GitHub', '서비스', 'Notion'].map((label) => (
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

export default BullsOneShot;
