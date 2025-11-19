import React from 'react';
import SectionTitle from '../components/SectionTitle.jsx';

export const resumeData = {
  education: [
    {
      title: '불암고등학교',
      period: '2014.03 ~ 2017.02',
      location: '서울',
      description: '',
    },
    {
      title: '숭실대학교',
      period: '2017.03 ~ 2024.02',
      location: '서울',
      major: '산업정보시스템공학과',
      gpa: '3.75 / 4.5',
      thesis: 'LCA를 이용한 전기자동차 탄소배출량 분석 및 평가',
    },
  ],

  military: {
    title: 'KATUSA (카투사)',
    period: '2019.04 ~ 2020.11',
    unit: '한국군지원단 단본부 (Camp Humphreys)',
    role: '수송병',
    details: ['대형차량 운전병으로 인원 수송 담당', '코로나 시기 동두천, 계룡, 평택 일대 마스크 보급 임무 수행'],
  },

  training: [
    {
      title: '플레이데이터 데이터 애널리시스 34기',
      period: '2024.01 ~ 2024.07',
      description: [
        'Django + HTML/CSS/JavaScript 기반 풀스택 웹 개발 학습',
        'Oracle SQL 실습을 통한 SQL 실전 경험',
        'AWS 배포 실습 및 머신러닝 기반 데이터 분석 프로젝트 참여',
      ],
    },
  ],

  experience: [
    {
      company: '투비유니콘',
      department: '기업부설 연구소',
      position: '연구원 (백엔드 & AI 개발자)',
      period: '2025.04 ~ 2025.11',
      tasks: [
        '자사 서비스 ‘똑똑 노크’ 풀스택 개발 및 쿠버네티스 배포환경 운영',
        'AI 기반 SQL 생성 프로젝트 백엔드 개발',
        '사내 GPU 서버 설치·운영 및 보안관리 담당',
        '디지털서비스 이용지원시스템 내 SaaS 서비스 등록',
        'K-PaaS 호환성 인증 신청 및 취득 수행',
      ],
    },
  ],
};

function InfoCard({ title, subtitle, children }) {
  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-4 space-y-2 shadow-sm">
      <div className="flex flex-col gap-1">
        <p className="text-lg font-semibold text-[var(--text)]">{title}</p>
        {subtitle && <p className="text-sm text-[var(--muted)]">{subtitle}</p>}
      </div>
      <div className="text-sm text-[var(--text)] leading-relaxed">{children}</div>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="py-12">
      <div className="mx-auto max-w-5xl px-4">
        <SectionTitle>About Me</SectionTitle>
        <p className="text-sm text-[var(--muted)] leading-relaxed">
          백엔드, DevOps, AI 기반 서비스 개발 경험을 바탕으로 실제 운영환경에서 문제를 해결하는 엔지니어입니다.
          안정적인 배포, 운영 자동화, 데이터 파이프라인 설계를 통해 서비스 품질을 높이는 데 집중합니다.
        </p>

        <div className="mt-10 space-y-10">
          <div>
            <h3 className="mb-3 text-lg font-semibold text-[var(--text)]">Education</h3>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {resumeData.education.map((edu) => (
                <InfoCard
                  key={edu.title}
                  title={edu.title}
                  subtitle={[edu.period, edu.location].filter(Boolean).join(' · ')}
                >
                  {edu.major && <p>전공: {edu.major}</p>}
                  {edu.gpa && <p>GPA: {edu.gpa}</p>}
                  {edu.thesis && <p>졸업논문: {edu.thesis}</p>}
                </InfoCard>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-3 text-lg font-semibold text-[var(--text)]">Military Service</h3>
            <InfoCard title={resumeData.military.title} subtitle={`${resumeData.military.period} · ${resumeData.military.unit}`}>
              <p className="text-sm text-[var(--text)]">역할: {resumeData.military.role}</p>
              <ul className="mt-2 space-y-1 text-sm text-[var(--muted)]">
                {resumeData.military.details.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </InfoCard>
          </div>

          <div>
            <h3 className="mb-3 text-lg font-semibold text-[var(--text)]">Training &amp; Certifications</h3>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {resumeData.training.map((item) => (
                <InfoCard key={item.title} title={item.title} subtitle={item.period}>
                  <ul className="space-y-1 text-sm text-[var(--muted)]">
                    {item.description.map((desc) => (
                      <li key={desc}>• {desc}</li>
                    ))}
                  </ul>
                </InfoCard>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-3 text-lg font-semibold text-[var(--text)]">Work Experience</h3>
            <div className="space-y-3">
              {resumeData.experience.map((exp) => (
                <InfoCard
                  key={exp.company}
                  title={`${exp.company} · ${exp.department}`}
                  subtitle={`${exp.position} · ${exp.period}`}
                >
                  <ul className="space-y-1 text-sm text-[var(--muted)]">
                    {exp.tasks.map((task) => (
                      <li key={task}>• {task}</li>
                    ))}
                  </ul>
                </InfoCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
