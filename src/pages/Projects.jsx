import React from 'react';
import SectionTitle from '../components/SectionTitle.jsx';
import ProjectCard from '../components/ProjectCard.jsx';

const projects = [
  {
    title: 'BullsOneShot',
    stack: 'FastAPI · Redis Stream · TradingView · AI TP/SL 예측',
    description:
      '실시간 가격 수집과 Redis Stream 기반 데이터 파이프라인을 구축하고, FastAPI 백엔드와 TradingView 차트 연동으로 거래 지표를 시각화했습니다. AI를 활용해 TP/SL을 예측하는 시스템을 설계했습니다.',
    link: '/projects/bullsone',
  },
  {
    title: '나도사장 서비스',
    stack: 'Django · Docker · Nginx · Gunicorn · 멀티 도메인',
    description:
      'Django 기반 멀티 도메인 커뮤니티를 설계하고 Docker, Nginx, Gunicorn으로 배포 파이프라인을 구성했습니다. 트래픽 분배와 멀티 테넌시 구조를 고려해 인프라를 세팅했습니다.',
    link: '/projects/nadosajang',
  },
  {
    title: 'On-prem GPU 서버 구축',
    stack: 'NVIDIA L4 3장 · Rootless Docker · Jenkins CI/CD · IPMI 보안 대응',
    description:
      '온프레미스 환경에서 GPU 서버(L4 3장)를 구축하고, Rootless Docker로 멀티 사용자 환경을 조성했습니다. Jenkins 기반 CI/CD와 IPMI 보안 사고 대응을 통해 운영 신뢰성을 높였습니다.',
    link: '/projects/gpu-server',
  },
  {
    title: 'LLM Fine-Tuning Projects',
    stack: 'Llama3 · Zephyr · QLoRA · Unsloth · Django/FastAPI inference',
    description:
      '풋풋이 챗봇을 포함해 Llama3, Zephyr 모델을 QLoRA/Unsloth로 파인튜닝하고, Django/FastAPI 기반 추론 서버와 MLOps 파이프라인을 구축했습니다.',
    link: '/projects/llm',
  },
];

function Projects() {
  return (
    <section id="projects" className="py-12">
      <div className="mx-auto max-w-5xl px-4">
        <SectionTitle>Projects</SectionTitle>
        <p className="mb-6 text-sm text-[var(--muted)]">
          다양한 도메인에서 설계·구현한 프로젝트를 모았습니다. 각 카드를 클릭하면 상세 내용을 확인할 수 있습니다.
        </p>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
