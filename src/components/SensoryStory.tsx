import React, { useState } from 'react';
import { Thermometer, Mountain, Leaf, Sparkles, HeartHandshake } from 'lucide-react';
import { MILKA_IMAGES } from '../assets/images';

export const SensoryStory: React.FC = () => {
  const [temperature, setTemperature] = useState(32);

  const getMeltingState = (temp: number) => {
    if (temp < 25) {
      return {
        stage: '실온 보존 (Firm & Crisp)',
        desc: '단단하고 경쾌하게 조각나며 풍부한 코코아 아로마를 가두고 있는 상태입니다.',
        progress: 15,
        sensoryWord: '오독한 스냅감 (Crisp Snap)',
        color: '#64748B'
      };
    } else if (temp < 30) {
      return {
        stage: '미세 이완 (Aroma Bloom)',
        desc: '입술에 닿으며 체온을 머금기 시작해 섬세한 바닐라와 우유 향이 피어오릅니다.',
        progress: 45,
        sensoryWord: '부드러운 예열 (Warming)',
        color: '#9333EA'
      };
    } else if (temp <= 34) {
      return {
        stage: '32°C 골든 멜트 (Golden Melt Point)',
        desc: '밀카의 정수! 혀의 온도와 정확히 일치하여 힘주어 씹지 않아도 벨벳처럼 사르르 녹아내립니다.',
        progress: 90,
        sensoryWord: '절정의 벨벳 멜팅 (Silky Velvet)',
        color: '#73589B'
      };
    } else {
      return {
        stage: '완전 용해 (Silk Liquid Finish)',
        desc: '우유 본연의 고소함과 달콤함이 입안 가득 감돌며 텁텁한 잔여감 없이 깔끔하게 사라집니다.',
        progress: 100,
        sensoryWord: '깔끔한 밀크 여운 (Clean Milk Finish)',
        color: '#4F46E5'
      };
    }
  };

  const currentState = getMeltingState(temperature);

  return (
    <section id="secret" className="py-20 bg-[#73589B] border-b border-white/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14 space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#F7E5B4] tracking-wider uppercase">
            <span>Science of Tenderness</span>
            <span aria-hidden="true" className="text-white/40">·</span>
            <span>01. The Secret</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-white tracking-tight text-balance">
            왜 밀카의 부드러움은 <br className="hidden sm:inline" />
            <span className="font-editorial italic font-normal text-[#F7E5B4]">다른 초콜릿과 다를까요?</span>
          </h2>
          <p className="text-white/85 text-sm sm:text-base leading-relaxed">
            단순히 달기만 한 초콜릿이 아닌, 120년간 전 세계인의 마음을 녹여온 
            밀카만의 독보적인 3가지 정수를 공개합니다.
          </p>
        </div>

        {/* 3 Pillars Bento-inspired layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Pillar 1: Alpine Meadow Cows (7 cols) */}
          <div className="lg:col-span-7 bg-[#FAF7FD] border border-white/25 rounded-3xl overflow-hidden flex flex-col justify-between group shadow-lg">
            <div className="relative aspect-16/9 overflow-hidden">
              <img
                src={MILKA_IMAGES.storyAlpinePastureCows}
                alt="알프스 청정 초원과 젖소"
                className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <div className="text-xs uppercase tracking-widest text-[#E7DCF8] font-semibold mb-1">
                  Pillar 01 · 100% Alpine Milk
                </div>
                <h3 className="text-xl sm:text-2xl font-heading font-bold text-white">
                  알프스 청정 야생화 초원에서 자란 젖소의 원유
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <p className="text-slate-600 text-sm leading-relaxed">
                밀카는 일반 분유를 섞지 않고 오직 스위스와 오스트리아 알프스 계곡의 소규모 가족 농장에서 생산된 
                100% 순수 알프스 원유만을 사용합니다. 신선한 알프스 건초와 맑은 빙하수를 먹고 자란 젖소의 우유는 
                지방산 구조가 부드러워 독보적인 고소함과 크리미한 밀도를 완성합니다.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-[#73589B]/15 text-xs">
                <div>
                  <span className="font-semibold text-slate-900 block">해발 1,000m+</span>
                  <span className="text-slate-500">알프스 고지대 방목</span>
                </div>
                <div>
                  <span className="font-semibold text-slate-900 block">소규모 농가 직송</span>
                  <span className="text-slate-500">엄격한 원유 품질 관리</span>
                </div>
                <div>
                  <span className="font-semibold text-slate-900 block">Non-GMO 사료</span>
                  <span className="text-slate-500">자연 생태계 순환 농업</span>
                </div>
              </div>
            </div>
          </div>

          {/* Pillar 2: Interactive 32°C Melting Chamber (5 cols) */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#3F295B] to-[#25133B] text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative shadow-lg">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#D4C3EE]">
                  Pillar 02 · Thermal Conching
                </span>
                <span className="flex items-center gap-1.5 text-xs text-[#E1D4F7] bg-white/10 px-2.5 py-1 rounded-full font-mono">
                  <Thermometer className="w-3.5 h-3.5" />
                  <span>실시간 멜팅 시뮬레이션</span>
                </span>
              </div>

              <h3 className="text-2xl font-heading font-bold text-white mb-2">
                사람의 체온 32°C에서 <br />
                완벽하게 녹아내리는 공학
              </h3>
              <p className="text-xs text-white/70 leading-relaxed mb-6">
                초콜릿의 코코아 버터 결정을 정밀하게 제어하는 '콘칭(Conching)' 기술을 통해, 
                입안에 넣는 순간 사르르 풀리도록 멜팅 포인트를 32°C로 맞추었습니다.
              </p>

              {/* Interactive Temperature Controller */}
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/15 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-white/80 font-medium">현재 온도 조절하기:</span>
                  <span className="text-2xl font-mono font-extrabold text-[#DFB25A]">
                    {temperature}°C
                  </span>
                </div>

                <input
                  type="range"
                  min="18"
                  max="38"
                  value={temperature}
                  onChange={(e) => setTemperature(Number(e.target.value))}
                  className="w-full accent-[#DFB25A] bg-white/20 h-2 rounded-lg cursor-pointer"
                />

                {/* Preset quick buttons */}
                <div className="flex flex-wrap justify-between gap-2 text-xs font-mono text-white/75">
                  <button 
                    onClick={() => setTemperature(20)} 
                    className={`hover:text-white transition-colors cursor-pointer ${temperature === 20 ? 'text-[#DFB25A] font-bold' : ''}`}
                  >
                    20°C (실온)
                  </button>
                  <button 
                    onClick={() => setTemperature(28)} 
                    className={`hover:text-white transition-colors cursor-pointer ${temperature === 28 ? 'text-[#DFB25A] font-bold' : ''}`}
                  >
                    28°C (예열)
                  </button>
                  <button 
                    onClick={() => setTemperature(32)} 
                    className={`hover:text-white transition-colors cursor-pointer ${temperature === 32 ? 'text-[#DFB25A] font-bold' : ''}`}
                  >
                    32°C (골든)
                  </button>
                  <button 
                    onClick={() => setTemperature(36)} 
                    className={`hover:text-white transition-colors cursor-pointer ${temperature === 36 ? 'text-[#DFB25A] font-bold' : ''}`}
                  >
                    36°C (용해)
                  </button>
                </div>

                {/* Live State Output */}
                <div className="pt-3 border-t border-white/10 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#DFB25A]" />
                    <span className="text-xs font-bold text-white">{currentState.stage}</span>
                  </div>
                  <p className="text-xs text-white/80 leading-relaxed">
                    {currentState.desc}
                  </p>
                  <div className="text-xs text-[#D4C3EE] italic pt-1">
                    느껴지는 감각: {currentState.sensoryWord}
                  </div>
                </div>
              </div>
            </div>

            {/* Micro Quote */}
            <div className="pt-6 border-t border-white/10 mt-6 text-xs text-white/70 flex flex-wrap items-center justify-between gap-2">
              <span>스위스 정통 콘칭 기법</span>
              <span className="font-mono text-white/85">Texture Viscosity: Optimized</span>
            </div>
          </div>

          {/* Pillar 3: Cocoa Life Sustainability (Full 12 cols span) */}
          <div className="lg:col-span-12 bg-white border border-[#73589B]/15 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xs">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 uppercase tracking-wider">
                <Leaf className="w-4 h-4 text-emerald-600" />
                <span>Pillar 03 · Cocoa Life Sustainability</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-heading font-bold text-[#2F1D45]">
                카카오 농가와의 상생, 달콤함 뒤에 숨은 책임감
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                밀카는 몬델리즈(Mondelez)의 글로벌 지속 가능 카카오 소싱 프로그램인 <strong>Cocoa Life</strong>를 통해
                열대우림 보호, 아동 노동 근절, 여성 농업인 경제적 자립을 지원하며 100% 검증된 농장에서 수확한 원두만을 사용합니다.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 sm:gap-6 shrink-0 w-full md:w-auto border-t md:border-t-0 md:border-l border-slate-200 pt-4 md:pt-0 md:pl-8">
              <div className="text-center">
                <span className="text-xl sm:text-2xl font-heading font-extrabold text-[#73589B] font-mono block">200K+</span>
                <span className="text-xs text-slate-500">후원 카카오 농부</span>
              </div>
              <div className="text-center">
                <span className="text-xl sm:text-2xl font-heading font-extrabold text-[#73589B] font-mono block">100%</span>
                <span className="text-xs text-slate-500">지속가능 원두 전환</span>
              </div>
              <div className="text-center">
                <span className="text-xl sm:text-2xl font-heading font-extrabold text-[#73589B] font-mono block">Zero</span>
                <span className="text-xs text-slate-500">산림 파괴 서약</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
