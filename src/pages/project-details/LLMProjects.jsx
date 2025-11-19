import React from 'react';
import SectionTitle from '../../components/SectionTitle.jsx';
import BackButton from '../../components/BackButton.jsx';

const stacks = ['Llama3', 'Zephyr', 'QLoRA / 4bit', 'Unsloth', 'vLLM'];
const features = [
  'QLoRA / 4bit 기반 Fine-tuning',
  'Unsloth로 훈련 시간 단축',
  'vLLM로 실시간 inference API 구현',
  '“풋풋이” 풋살 챗봇',
  '“Bull’s AI Insight” 거래 예측 보조 모델',
];

function LLMProjects() {
  return (
    <section className="py-12">
      <div className="mx-auto max-w-5xl px-4 space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <SectionTitle>LLM Fine-Tuning Projects: Llama3, Zephyr 기반 AI 개발</SectionTitle>
            <p className="text-sm text-[var(--muted)] leading-relaxed">
              Llama3, Zephyr 모델을 대상으로 QLoRA/Unsloth를 활용해 파인튜닝하고,
              vLLM로 실시간 inference API를 제공하는 프로젝트를 수행했습니다.
            </p>
          </div>
          <BackButton />
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm">
            <h3 className="text-lg font-medium text-[var(--text)]">프로젝트 개요</h3>
            <p className="mt-2 text-sm text-[var(--muted)] leading-relaxed">
              “풋풋이” 풋살 챗봇과 “Bull’s AI Insight” 거래 예측 보조 모델을 구축하며,
              파인튜닝 데이터 파이프라인과 추론 서버를 전반적으로 설계했습니다.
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
            데이터 전처리 → QLoRA/Unsloth 파인튜닝 → vLLM 서빙 파이프라인으로 구성해 모델 학습과 추론을 일원화하고,
            latency 최적화에 집중했습니다.
          </p>
        </div>

        <BackButton />
      </div>
    </section>
  );
}

export default LLMProjects;
