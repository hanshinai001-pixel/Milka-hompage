import React, { useState } from 'react';
import { ArrowRight, Sparkles, Plus, Check, ShieldCheck } from 'lucide-react';
import { HERO_SLIDES, MILKA_PRODUCTS, Product } from '../data/milkaData';
import { HeroChocolateVideo } from './HeroChocolateVideo';

interface HeroProps {
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onOpenMeltingModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onSelectProduct,
  onAddToCart,
  onOpenMeltingModal
}) => {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [addedAnimation, setAddedAnimation] = useState(false);

  const activeSlide = HERO_SLIDES[activeSlideIndex];
  const activeProduct =
    MILKA_PRODUCTS.find((p) => p.id === activeSlide.productId) || MILKA_PRODUCTS[0];

  const handleQuickAdd = () => {
    onAddToCart(activeProduct);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1600);
  };

  const handleVideoFlavorChange = (productId: string) => {
    const idx = HERO_SLIDES.findIndex((s) => s.productId === productId);
    if (idx !== -1) {
      setActiveSlideIndex(idx);
    }
  };

  return (
    <section className="relative border-b border-white/15 bg-[#73589B] text-white overflow-x-clip">
      {/* Full-Bleed Chocolate Breaking Video Hero Stage */}
      <div className="relative min-h-[680px] lg:min-h-[700px] flex items-center overflow-hidden bg-[#523B75]">
        {/* Layer 0: Full-bleed Breaking Chocolate Video Background */}
        <div className="absolute inset-0 z-0">
          <HeroChocolateVideo
            activeProductId={activeSlide.productId}
            onFlavorChange={handleVideoFlavorChange}
          />
        </div>

        {/* Layer 1: Measured Milka Lilac Contrast Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-r from-[#3D285C]/92 via-[#583E7F]/60 to-[#73589B]/10"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-t from-[#73589B] via-transparent to-[#3D285C]/25 lg:from-[#73589B]/85 lg:via-transparent lg:to-[#3D285C]/20"
        />

        {/* Layer 2: Foreground Editorial Copy, CTAs & Active Flavor Card (Left Column) */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-48 sm:pb-36 lg:py-16 w-full pointer-events-none">
          <div className="max-w-xl lg:max-w-[490px] space-y-5 pointer-events-auto">
            {/* Clean editorial kicker (Zero-pill discipline) */}
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold tracking-wider text-[#EFE4FF] uppercase">
              <span>Alpine Heritage</span>
              <span aria-hidden="true" className="text-white/40">/</span>
              <span>100% Pure Alpine Milk</span>
              <span aria-hidden="true" className="text-white/40">/</span>
              <span>과제용 가상 리뉴얼</span>
            </div>

            {/* Display Headline with break-keep so Korean words never split mid-word */}
            <h1 className="text-[26px] sm:text-4xl lg:text-5xl font-heading font-extrabold text-white tracking-tight leading-[1.24] sm:leading-[1.16] break-keep drop-shadow-sm">
              가장 순수한 알프스의 부드러움,
              <br />
              <span className="font-editorial italic font-normal text-[#F7E5B4]">
                반으로 갈라지는 다정함
              </span>
            </h1>

            {/* Subtext */}
            <p className="text-sm sm:text-base text-white/90 leading-relaxed max-w-md break-keep">
              1901년부터 스위스 알프스 청정 고지대 원유만을 고집해온 밀카. 한 조각이 자연스럽게
              반으로 쪼개지며 드러나는 32°C 벨벳 멜트와 순수한 속재료를 배경 영상과 함께 경험해보세요.
            </p>

            {/* Primary Action Row */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
              <a
                href="#collection"
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-3 text-sm font-semibold text-[#2F1D45] bg-white hover:bg-[#FAF7FD] rounded-xl shadow-lg shadow-[#24133B]/30 active:scale-98 transition-all cursor-pointer whitespace-nowrap"
              >
                <span>전체 컬렉션 탐색하기</span>
                <ArrowRight className="w-4 h-4 text-[#73589B]" />
              </a>

              <button
                onClick={onOpenMeltingModal}
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-white bg-[#73589B]/75 hover:bg-[#73589B]/95 border border-white/30 backdrop-blur-md rounded-xl transition-colors cursor-pointer whitespace-nowrap"
              >
                <Sparkles className="w-4 h-4 text-[#DFB25A]" />
                <span>32°C 멜팅 비밀</span>
              </button>
            </div>

            {/* Active Film Product Quick Card (Frosted Milka Lilac Glass) */}
            <div className="bg-[#382356]/85 backdrop-blur-md border border-white/20 rounded-2xl p-4 shadow-xl space-y-3 text-white">
              <div className="flex items-baseline justify-between gap-2">
                <div className="min-w-0">
                  <span className="text-xs font-medium text-[#E7DCF8] block">
                    배경 영상 상영 중 · {activeSlide.cacao}
                  </span>
                  <h3 className="text-base font-heading font-bold text-white truncate">
                    {activeProduct.name}
                  </h3>
                </div>
                <span className="text-sm font-bold text-[#DFB25A] font-mono tabular-nums shrink-0">
                  ₩{activeProduct.price.toLocaleString()}
                </span>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-white/85">
                <span className="font-medium text-white shrink-0">풍미 노트:</span>
                <span className="truncate">{activeSlide.notes}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-white/15">
                <button
                  onClick={() => onSelectProduct(activeProduct)}
                  className="py-2.5 px-3 text-xs font-semibold text-white bg-white/12 hover:bg-white/22 border border-white/20 rounded-lg transition-colors cursor-pointer text-center whitespace-nowrap"
                >
                  상세 테이스팅 노트
                </button>

                <button
                  onClick={handleQuickAdd}
                  className={`py-2.5 px-3 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap ${
                    addedAnimation
                      ? 'bg-emerald-600 text-white'
                      : 'bg-[#73589B] hover:bg-[#8669B1] text-white shadow-xs border border-white/15'
                  }`}
                >
                  {addedAnimation ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>박스에 담김</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-3.5 h-3.5" />
                      <span>테이스팅 박스 담기</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Micro Trust Quote */}
            <div className="text-xs text-white/85 flex items-center gap-2 break-keep">
              <ShieldCheck className="w-4 h-4 text-[#DFB25A] shrink-0" />
              <span>100% 지속 가능한 농업 협약 (Cocoa Life) 인증 카카오 원두 사용 · 과제용 가상 시안</span>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width Metric & Heritage Strip directly on Milka Lilac #73589B */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-9">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6">
          <div className="space-y-1">
            <span className="text-2xl sm:text-3xl font-heading font-bold text-white font-mono tabular-nums">
              100%
            </span>
            <div className="text-xs font-semibold text-[#F7E5B4] uppercase tracking-wide">
              Alpine Milk
            </div>
            <p className="text-xs text-white/85 break-keep">
              스위스 알프스 청정 고지대 젖소의 신선한 원유
            </p>
          </div>

          <div className="space-y-1">
            <span className="text-2xl sm:text-3xl font-heading font-bold text-white font-mono tabular-nums">
              1901
            </span>
            <div className="text-xs font-semibold text-[#F7E5B4] uppercase tracking-wide">
              Heritage Year
            </div>
            <p className="text-xs text-white/85 break-keep">
              120년이 넘는 스위스 장인 초콜릿 템퍼링 전통
            </p>
          </div>

          <div className="space-y-1">
            <span className="text-2xl sm:text-3xl font-heading font-bold text-white font-mono tabular-nums">
              32°C
            </span>
            <div className="text-xs font-semibold text-[#F7E5B4] uppercase tracking-wide">
              Melting Point
            </div>
            <p className="text-xs text-white/85 break-keep">
              사람의 체온에서 가장 매끄럽게 녹아드는 황금점
            </p>
          </div>

          <div className="space-y-1">
            <span className="text-2xl sm:text-3xl font-heading font-bold text-white font-mono tabular-nums">
              Cocoa Life
            </span>
            <div className="text-xs font-semibold text-[#F7E5B4] uppercase tracking-wide">
              Sustainability
            </div>
            <p className="text-xs text-white/85 break-keep">
              100% 지속 가능한 카카오 농가와의 공존 프로그램
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
