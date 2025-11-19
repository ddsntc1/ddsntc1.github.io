import React from 'react';
import SectionTitle from '../../components/SectionTitle.jsx';
import BackButton from '../../components/BackButton.jsx';

const stacks = ['Python', 'FastAPI', 'vLLM', 'QLoRA', 'Unsloth', 'Llama3', 'Zephyr', 'Docker', 'Ubuntu'];
const featureDetails = [
  {
    title: 'QLoRA/4bit 파인튜닝 파이프라인',
    background: '소형 GPU에서도 학습 가능한 경량 파인튜닝이 필요했습니다.',
    approach: 'QLoRA + 4bit quantization으로 학습 자원 요구를 줄이고 Unsloth로 학습 시간을 단축했습니다.',
    result: '훈련 비용 절감과 스케줄 단축으로 신속한 모델 실험 가능.',
  },
  {
    title: 'vLLM 실시간 서빙',
    background: '추론 지연을 최소화하고 동시 요청을 처리해야 했습니다.',
    approach: 'vLLM 기반 FastAPI 서빙을 구성해 KV 캐싱과 배치 추론을 활용했습니다.',
    result: '지연 시간 안정화, 사용자 응답 품질 개선.',
  },
  {
    title: '“풋풋이” 풋살 챗봇',
    background: '풋살 전략/매칭 도우미 챗봇을 제공하기 위해 도메인 지식이 필요했습니다.',
    approach: '풋살 전술 QA 데이터와 규칙 기반 필터를 결합해 대화 품질을 개선했습니다.',
    result: '사용자 맞춤 답변 품질 향상, 도메인 특화 챗봇 제공.',
  },
  {
    title: '“Bull’s AI Insight” 예측 보조 모델',
    background: '거래 지표 보조를 위해 텍스트 기반 인사이트가 필요했습니다.',
    approach: '시세·지표 데이터를 텍스트로 변환해 LLM 입력에 넣고, 프롬프트 엔지니어링으로 일관성 확보.',
    result: '사용자에게 설명 가능한 인사이트 제공, 예측 의사결정 보조.',
  },
];

function LLMProjects() {
  return (
    <section className="py-12">
      <div className="mx-auto max-w-5xl px-4 space-y-8">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <SectionTitle>LLM Fine-Tuning Projects: Llama3, Zephyr 기반 AI 개발</SectionTitle>
            <p className="text-sm text-[var(--muted)] leading-relaxed">
              QLoRA/Unsloth로 파인튜닝한 Llama3·Zephyr 모델을 vLLM + FastAPI로 서빙하여, 풋살 챗봇 “풋풋이”와 거래
              인사이트 모델 “Bull’s AI Insight”를 구축했습니다.
            </p>
          </div>
          <BackButton />
        </div>

        <div className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm">
          <h3 className="text-base font-semibold text-[var(--text)]">프로젝트 요약</h3>
          <div className="mt-3 grid grid-cols-1 gap-2 text-sm text-[var(--muted)] md:grid-cols-2">
            <div>
              <p>기간: 2024.05 ~ 2024.09 (사이드 프로젝트)</p>
              <p>인원: 개인</p>
              <p>역할: 모델 파인튜닝, 데이터 파이프라인, Serving/API</p>
              <p>성과: 도메인 특화 챗봇/인사이트 모델 2종 배포</p>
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
            {['GitHub', 'HuggingFace', 'Notion'].map((label) => (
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
              <li>• 기간: 2024.05 ~ 2024.09 / 인원: 개인</li>
              <li>• 역할: 모델 튜닝, 데이터 파이프라인, 서빙/배포</li>
              <li>• 기술: QLoRA, Unsloth, FastAPI, vLLM, Docker, Ubuntu</li>
              <li>• 성과: 도메인 특화 챗봇·거래 인사이트 모델 배포</li>
            </ul>
          </div>
          <div className="space-y-3 rounded-lg border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm">
            <h3 className="text-base font-semibold text-[var(--text)]">2. 문제 정의</h3>
            <ul className="space-y-1 text-sm text-[var(--muted)]">
              <li>• 제한된 GPU 자원에서 빠른 실험 필요</li>
              <li>• 도메인 지식이 반영된 답변/인사이트 요구</li>
              <li>• 실시간 응답 품질과 일관성 확보 필요</li>
            </ul>
          </div>
        </div>

        <div className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm">
          <h3 className="text-base font-semibold text-[var(--text)]">3. 기술 아키텍처</h3>
          <ul className="mt-2 grid grid-cols-1 gap-2 text-sm text-[var(--muted)] md:grid-cols-2">
            <li>• 데이터 전처리 → QLoRA/Unsloth 파인튜닝 → 체크포인트 관리</li>
            <li>• FastAPI + vLLM 서빙, KV 캐싱/배치 추론</li>
            <li>• Docker 기반 배포, GPU(L4) 활용</li>
            <li>• 프로파일링으로 latency 최적화</li>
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
            <li>• GPU 메모리 부족 → QLoRA/4bit와 gradient checkpointing으로 해결.</li>
            <li>• 응답 지연 불안정 → vLLM 배치 설정 튜닝, 프롬프트 캐싱으로 안정화.</li>
            <li>• 도메인 일관성 부족 → 규칙 기반 필터와 예시 주입으로 응답 품질 개선.</li>
          </ul>
        </div>

        <div className="space-y-2 rounded-lg border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm">
          <h3 className="text-base font-semibold text-[var(--text)]">6. 결과 및 배운 점</h3>
          <ul className="space-y-1 text-sm text-[var(--muted)]">
            <li>• 제한 자원에서도 실험-배포 사이클을 빠르게 돌릴 수 있는 파이프라인 확보.</li>
            <li>• vLLM 기반 서빙으로 latency 관리와 동시성 확보 경험.</li>
            <li>• 도메인 특화 LLM 설계 시 데이터 품질·프롬프트 엔지니어링의 중요성 재확인.</li>
          </ul>
        </div>

        <div className="space-y-2 rounded-lg border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm">
          <h3 className="text-base font-semibold text-[var(--text)]">7. 코드/배포 링크</h3>
          <div className="flex flex-wrap gap-2">
            {['GitHub', 'HuggingFace', 'Notion'].map((label) => (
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

export default LLMProjects;
