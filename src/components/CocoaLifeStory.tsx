import React, { useState } from 'react';
import { Leaf, Users, GraduationCap, HeartHandshake, CheckCircle2, ArrowRight, ShieldCheck, TreePine, Droplets } from 'lucide-react';

export const CocoaLifeStory: React.FC = () => {
  const [activePillar, setActivePillar] = useState<'forest' | 'farmer' | 'child' | 'women'>('forest');

  const pillars = [
    {
      id: 'forest' as const,
      icon: TreePine,
      title: '산림 보존 & 생태 농업',
      sub: 'Forest & Agroforestry',
      badge: 'Zero Deforestation',
      desc: '울창한 열대우림을 훼손하지 않고, 키 큰 그늘나무 아래에서 카카오를 함께 가꾸는 전통 농림업(Agroforestry) 기법을 통해 숲의 탄소 흡수 능력을 보존합니다.',
      metrics: [
        { label: '식재된 그늘나무', value: '140만+ 그루' },
        { label: '산림 보호 협약 농장', value: '100% 서약' },
        { label: '토양 유기물 함량 증대', value: '+35% 개선' }
      ],
      points: [
        '위성 GPS 매핑을 통한 무단 삼림 벌채 실시간 감시',
        '토양 침식을 방지하는 유기질 퇴비 및 빗물 집수 시스템 보급',
        '야생 동식물의 생태 통로 보존을 위한 생태 보호림 구역 설정'
      ]
    },
    {
      id: 'farmer' as const,
      icon: Users,
      title: '농가 자립 & 지속가능 소득',
      sub: 'Farmer Prosperity',
      badge: 'Fair Premium',
      desc: '기후 변화에 취약한 소규모 카카오 농가가 자립할 수 있도록 고품질 수확 기술을 전수하고, 시장 가격 이상의 공정한 품질 프리미엄 장려금을 지급합니다.',
      metrics: [
        { label: '파트너 카카오 농부', value: '200,000+ 명' },
        { label: '농업 생산성 향상률', value: '+22% 증대' },
        { label: '부가 소득 지원 프로그램', value: '350+ 커뮤니티' }
      ],
      points: [
        '가뭄과 병충해에 강한 우량 카카오 묘목 무상 보급',
        '과학적 가지치기 및 자연 수정 기법 전문 영농 교육',
        '양봉, 양계 등 농한기 부가 수입 창출을 위한 다각화 지원'
      ]
    },
    {
      id: 'child' as const,
      icon: GraduationCap,
      title: '아동 보호 & 교육 인프라',
      sub: 'Child Protection & Schools',
      badge: '100% Monitored',
      desc: '카카오 농장의 미래인 아이들이 일터가 아닌 학교에서 꿈을 키울 수 있도록, 몬델리즈 공인 아동 노동 모니터링 시스템(CLMRS)을 전면 가동합니다.',
      metrics: [
        { label: 'CLMRS 모니터링 적용률', value: '100%' },
        { label: '건립 지원 학교 수', value: '240+ 개교' },
        { label: '교육 혜택 수혜 아동', value: '65,000+ 명' }
      ],
      points: [
        '지역 사회 주도 아동 노동 예방 및 정기 현장 실사',
        '농촌 오지 마을 학교 신축, 교과서 및 자전거 통학 지원',
        '위생적인 학교 급수대 및 화장실 등 기초 보건 시설 확충'
      ]
    },
    {
      id: 'women' as const,
      icon: HeartHandshake,
      title: '여성 농업인 리더십 육성',
      sub: 'Women Empowerment',
      badge: 'Community Leadership',
      desc: '여성이 가계와 농장의 중심에서 목소리를 낼 수 있도록 마을 자치 대출 저축 조합(VSLA)을 조직하고, 농장 소유권과 경영 훈련을 지원합니다.',
      metrics: [
        { label: '마을 저축 조합 참여 여성', value: '95,000+ 명' },
        { label: '여성 리더 비율', value: '38% 달성' },
        { label: '가계 교육비 지출 증가', value: '+40% 상승' }
      ],
      points: [
        '소액 금융 대출을 통한 여성 자립 비즈니스 창업 지원',
        '카카오 협동조합 주요 의사결정 기구 내 여성 할당제 정착',
        '가계 재정 관리 및 영양·위생 전문 교육 세미나 상시 운영'
      ]
    }
  ];

  const currentPillar = pillars.find(p => p.id === activePillar) || pillars[0];

  return (
    <section id="story" className="py-20 bg-[#6A4F92] border-b border-white/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-200 tracking-wider uppercase">
              <Leaf className="w-3.5 h-3.5 text-emerald-300" />
              <span>Sustainability Commitment</span>
              <span aria-hidden="true" className="text-white/40">·</span>
              <span>04. Cocoa Life</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-white tracking-tight">
              달콤함 그 이상의 가치, <br />
              <span className="font-editorial italic font-normal text-emerald-200">지속 가능한 코코아 라이프(Cocoa Life)</span>
            </h2>

            <p className="text-white/85 text-sm sm:text-base leading-relaxed">
              밀카 초콜릿의 모든 원두는 100% 지속 가능 농업 파트너십을 통해 수확됩니다. 
              스위스 알프스의 순수한 원유와 열대우림 카카오 농가의 상생이 만들어내는 다정한 약속을 만나보세요.
            </p>
          </div>

          {/* Cocoa Life Official Seal Box */}
          <div className="p-4 bg-white/15 backdrop-blur-md border border-white/25 rounded-2xl flex items-center gap-4 shrink-0 text-white">
            <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-heading font-black text-xs leading-tight text-center p-1 shadow-xs">
              COCOA LIFE
            </div>
            <div className="text-xs">
              <span className="font-bold text-white block">Mondelēz Verified</span>
              <span className="text-emerald-200">100% 지속 가능 소싱 인증</span>
            </div>
          </div>
        </div>

        {/* 4 Interactive Pillars Switcher */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          {pillars.map((pillar) => {
            const isActive = activePillar === pillar.id;
            const Icon = pillar.icon;
            return (
              <button
                key={pillar.id}
                onClick={() => setActivePillar(pillar.id)}
                className={`p-4 rounded-2xl text-left border transition-all cursor-pointer flex flex-col justify-between min-h-[112px] ${
                  isActive
                    ? 'bg-[#2F1D45] text-white border-white/30 shadow-lg'
                    : 'bg-white/12 text-white border-white/20 hover:border-white/40 hover:bg-white/20'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 w-full">
                  <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-emerald-400' : 'text-[#F7E5B4]'}`} />
                  <span className={`text-xs font-mono px-2 py-0.5 rounded-md ${
                    isActive ? 'bg-white/15 text-emerald-300' : 'bg-white/15 text-white/85'
                  }`}>
                    {pillar.badge}
                  </span>
                </div>
                
                <div className="mt-2.5">
                  <span className="font-heading font-bold text-sm block">
                    {pillar.title}
                  </span>
                  <span className="text-xs block text-white/75 mt-0.5">
                    {pillar.sub}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Pillar Detailed Showcase Card */}
        <div className="bg-[#FAF7FD] border border-white/25 rounded-3xl p-6 sm:p-10 mb-14 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Content (7 cols) */}
            <div className="lg:col-span-7 space-y-5">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700 block mb-1">
                  Core Strategy
                </span>
                <h3 className="text-2xl font-heading font-bold text-[#2F1D45]">
                  {currentPillar.title}
                </h3>
              </div>

              <p className="text-slate-600 text-sm leading-relaxed">
                {currentPillar.desc}
              </p>

              {/* Action check points */}
              <div className="space-y-2.5 pt-2">
                {currentPillar.points.map((pt, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Metric Highlights (5 cols) */}
            <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-4">
              <span className="text-xs font-semibold text-slate-500 block uppercase tracking-wider">
                실시간 임팩트 데이터
              </span>

              <div className="space-y-4 divide-y divide-slate-100">
                {currentPillar.metrics.map((m, idx) => (
                  <div key={idx} className={idx > 0 ? 'pt-3' : ''}>
                    <span className="text-2xl sm:text-3xl font-heading font-extrabold text-[#73589B] font-mono block">
                      {m.value}
                    </span>
                    <span className="text-xs text-slate-600 font-medium">
                      {m.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* 4-Step Farm-to-Bar Transparency Journey */}
        <div className="space-y-6">
          <div className="text-center max-w-lg mx-auto">
            <h4 className="text-xl font-heading font-bold text-white">
              카카오 농장에서 알프스 밀카 초콜릿까지의 여정
            </h4>
            <p className="text-xs text-white/80 mt-1">
              투명하고 공정한 4단계 서플라이 체인
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-2 relative">
              <span className="text-xs font-mono font-bold text-[#73589B]">STEP 01</span>
              <h5 className="font-heading font-bold text-sm text-slate-900">지속 가능 수확</h5>
              <p className="text-xs text-slate-500 leading-relaxed">
                서아프리카 및 중남미 Cocoa Life 협약 농장에서 그늘나무 아래 잘 익은 카카오 포드를 선별 수확합니다.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-2 relative">
              <span className="text-xs font-mono font-bold text-[#73589B]">STEP 02</span>
              <h5 className="font-heading font-bold text-sm text-slate-900">공정 프리미엄 지급</h5>
              <p className="text-xs text-slate-500 leading-relaxed">
                수확된 카카오에 대해 공정한 품질 장려금을 지급하고 발효·건조하여 최상급 카카오 매스를 추출합니다.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-2 relative">
              <span className="text-xs font-mono font-bold text-[#73589B]">STEP 03</span>
              <h5 className="font-heading font-bold text-sm text-slate-900">100% 알프스 밀크 배합</h5>
              <p className="text-xs text-slate-500 leading-relaxed">
                스위스 알프스 청정 초원에서 직송된 신선한 방목 원유와 카카오 버터를 독자적인 황금비율로 블렌딩합니다.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-[#73589B]/30 bg-gradient-to-br from-white to-[#F5EFFC] space-y-2 relative">
              <span className="text-xs font-mono font-bold text-emerald-700">STEP 04</span>
              <h5 className="font-heading font-bold text-sm text-[#3F295B]">32°C 부드러움의 완성</h5>
              <p className="text-xs text-slate-600 leading-relaxed">
                밀카 고유의 콘칭(Conching) 기법을 거쳐 체온에서 완벽하게 녹아드는 상생의 초콜릿으로 탄생합니다.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
