import React from 'react';
import { ShieldAlert, UserCheck, Cpu, BookOpen, CheckCircle2, Info } from 'lucide-react';

export const ProjectCreditsSection: React.FC = () => {
  const humanTasks = [
    '기존 밀카(Milka) 브랜드 웹사이트 분석 및 과제용 가상 리뉴얼 콘셉트·정보 구조(IA) 기획',
    '밀카 시그니처 라일락 컬러 테마 통일, 어원(Milch+Kakao)·글로벌 콜라보·Cocoa Life 스토리 구성 디렉팅',
    '초콜릿 바·쿠키·초코 웨이퍼·아이스크림·크리스마스 에디션·초코 잼·초콜릿 우유 등 39종 제품 카테고리 확장 지시',
    '첫 화면 초콜릿 반으로 갈라지는 영상 연출 및 포장지·단면 조각 이미지 방향성 설정',
    '모바일 화면 깨짐(가로 밀림·어절 줄바꿈·12px 미만 글자), 이미지 404 오류, 상표·AI 윤리 고지 누락 등 최종 품질 검수 및 수정 요청'
  ];

  const aiTasks = [
    '기획 요구사항을 바탕으로 React · TypeScript · Tailwind CSS 기반 반응형 웹 애플리케이션 코드 구현',
    '32°C 멜팅 시뮬레이터, 취향 매칭 파인더, 다정함 엽서 제작기, 가상 테이스팅 박스 장바구니 등 인터랙션 로직 개발',
    '실제 상업용 사진이 아닌 과제 시연용 가상 콘셉트 제품 패키지·단면 이미지 및 영상 프레임 에셋 생성',
    'Vite 정적 이미지 번들링(404 해결), 모바일 뷰포트 오버플로우 제거, 한국어 keep-all 줄바꿈 및 최소 12px 타이포그래피 규격 디버깅'
  ];

  const sources = [
    {
      label: '브랜드 역사 · 어원 · 제품군 참고',
      detail: 'Milka 글로벌 공식 브랜드 소개 (milka.com) 및 공개된 제품 카테고리 정보(알프스 밀크, 오레오·다임·투크·LU 콜라보, 쿠키, 초코 웨이퍼, 아이스크림, 시즌 에디션 등)'
    },
    {
      label: '지속가능성(Cocoa Life) 정보 참고',
      detail: 'Mondelēz International Cocoa Life 공개 지속가능성 프로그램 자료 (cocoalife.org)'
    },
    {
      label: '상표권 및 공식 여부 고지',
      detail: 'Milka, OREO, Daim, TUC, LU, Philadelphia, Cocoa Life의 명칭과 상표권은 Mondelēz International 및 각 원저작권자에게 있으며, 본 사이트는 공식 웹사이트가 아닌 학습·과제용 비영리 가상 리뉴얼입니다.'
    },
    {
      label: '이미지 · 아이콘 · 서체 출처',
      detail: '제품 패키지 및 배경 시퀀스 이미지는 본 과제 시연을 위해 생성된 AI 가상 콘셉트 이미지이며, UI 아이콘은 Lucide Icons(ISC License), 웹폰트는 Google Fonts(Noto Sans KR, Outfit, Playfair Display, Plus Jakarta Sans)를 사용했습니다.'
    }
  ];

  return (
    <section id="credits" className="py-20 bg-[#5C4182] border-b border-white/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">

        {/* Section Header */}
        <div className="max-w-3xl space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#F7E5B4] tracking-wider uppercase">
            <Info className="w-4 h-4 shrink-0" />
            <span>Transparency & AI Ethics</span>
            <span aria-hidden="true" className="text-white/40">·</span>
            <span>06. Project Notice</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-white tracking-tight break-keep">
            과제 안내 · 역할 분담 및{' '}
            <span className="font-editorial italic font-normal text-[#F7E5B4]">출처 고지</span>
          </h2>
          <p className="text-white/85 text-sm sm:text-base leading-relaxed">
            실제 브랜드를 주제로 제작한 비영리 학습 과제임을 명확히 밝히며, 사람과 AI의 작업 범위 및 참고 출처를 투명하게 공개합니다.
          </p>
        </div>

        {/* Unofficial Brand Disclaimer Banner */}
        <div className="bg-[#3B2559] border border-[#F7E5B4]/40 rounded-3xl p-5 sm:p-7 flex flex-col sm:flex-row items-start gap-4 shadow-lg">
          <div className="w-11 h-11 rounded-2xl bg-[#F7E5B4]/15 text-[#F7E5B4] flex items-center justify-center shrink-0">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-block px-2.5 py-0.5 rounded-md bg-[#F7E5B4] text-[#2F1D45] text-xs font-extrabold">
                공식 사이트 아님
              </span>
              <h3 className="text-base sm:text-lg font-heading font-bold text-white">
                과제용 가상 리뉴얼 프로젝트입니다
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
              본 웹사이트는 대학 수업 과제를 위해 실제 초콜릿 브랜드 <strong>밀카(Milka)</strong>를 주제로 기획·제작한 <strong>가상 웹사이트 리뉴얼(비공식)</strong>입니다.
              Mondelēz International 및 밀카 공식 브랜드와 무관하며, 페이지 내 제품 가격·장바구니 주문·뉴스레터 구독은 모두 학습 시연용 가상 시뮬레이션으로 실제 결제나 판매가 이루어지지 않습니다.
            </p>
          </div>
        </div>

        {/* Human vs AI Role Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* 내가 한 일 (Human Contribution) */}
          <div className="bg-[#FAF7FD] text-slate-800 rounded-3xl p-6 sm:p-8 border border-white/25 shadow-lg space-y-5">
            <div className="flex items-center gap-3 pb-4 border-b border-[#73589B]/15">
              <div className="w-10 h-10 rounded-xl bg-[#73589B] text-white flex items-center justify-center shrink-0">
                <UserCheck className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-semibold text-[#73589B] uppercase tracking-wider block">
                  Human Direction & QA
                </span>
                <h3 className="text-xl font-heading font-extrabold text-[#2F1D45]">
                  내가 한 일
                </h3>
              </div>
            </div>

            <ul className="space-y-3">
              {humanTasks.map((task, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-[#73589B] shrink-0 mt-0.5" />
                  <span>{task}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* AI가 한 일 (AI Contribution) */}
          <div className="bg-[#FAF7FD] text-slate-800 rounded-3xl p-6 sm:p-8 border border-white/25 shadow-lg space-y-5">
            <div className="flex items-center gap-3 pb-4 border-b border-[#73589B]/15">
              <div className="w-10 h-10 rounded-xl bg-[#3F295B] text-[#F7E5B4] flex items-center justify-center shrink-0">
                <Cpu className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-semibold text-[#73589B] uppercase tracking-wider block">
                  AI Assisted Implementation
                </span>
                <h3 className="text-xl font-heading font-extrabold text-[#2F1D45]">
                  AI가 한 일
                </h3>
              </div>
            </div>

            <ul className="space-y-3">
              {aiTasks.map((task, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{task}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Sources & Attribution */}
        <div className="bg-white text-slate-800 rounded-3xl p-6 sm:p-8 border border-white/25 shadow-lg space-y-5">
          <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
            <div className="w-10 h-10 rounded-xl bg-[#EFE9F9] text-[#73589B] flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-semibold text-[#73589B] uppercase tracking-wider block">
                References & Licensing
              </span>
              <h3 className="text-xl font-heading font-extrabold text-[#2F1D45]">
                출처 및 저작권 안내
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {sources.map((src, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-[#FAF7FD] border border-[#73589B]/15 space-y-1.5"
              >
                <h4 className="text-sm font-heading font-bold text-[#2F1D45]">
                  {src.label}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {src.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
