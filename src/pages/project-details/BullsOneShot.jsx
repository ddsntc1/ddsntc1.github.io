import React from 'react';
import SectionTitle from '../../components/SectionTitle.jsx';
import BackButton from '../../components/BackButton.jsx';

const stacks = ['FastAPI', 'Redis Stream', 'TradingView', 'MariaDB', 'LLM TP/SL 예측'];
const features = [
  'Bitstamp WebSocket 실시간 가격 수집기 구현',
  'Redis Stream 기반 스트림 파이프라인 설계',
  'MariaDB 분봉 캔들 저장',
  '예측 모델 결과에 따른 TP/SL 업데이트',
  '실시간 업데이트 시 시각적 알림 처리',
];

function BullsOneShot() {
  return (
    <section className="py-12">
      <div className="mx-auto max-w-5xl px-4 space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <SectionTitle>BullsOneShot: 실시간 가격 수집 & AI 기반 TP/SL 예측 시스템</SectionTitle>
            <p className="text-sm text-[var(--muted)] leading-relaxed">
              비트코인/ETH 등 실시간 시세 수집기 구축, Redis Stream 기반 데이터 파이프라인 설계, FastAPI 기반 백엔드,
              LLM 모델을 통한 TP/SL 예측, 실시간 TradingView 차트 연동을 수행했습니다.
            </p>
          </div>
          <BackButton />
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm">
            <h3 className="text-lg font-medium text-[var(--text)]">프로젝트 개요</h3>
            <p className="mt-2 text-sm text-[var(--muted)] leading-relaxed">
              실시간 가격 수집부터 예측 모델 반영, 시각화까지 전 구간을 하나의 파이프라인으로 설계하고 운영했습니다.
              TradingView 차트와 연계하여 사용자에게 즉각적인 알림과 변화를 전달합니다.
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
            Bitstamp WebSocket → Redis Stream → FastAPI 서비스 → MariaDB → TradingView UI 로 이어지는 구조로,
            AI 예측 결과를 TP/SL에 반영하고 실시간 알림을 제공하는 흐름으로 설계했습니다.
          </p>
        </div>

        <BackButton />
      </div>
    </section>
  );
}

export default BullsOneShot;
