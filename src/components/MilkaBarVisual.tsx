import React, { useState } from 'react';
import { Sparkles, Layers, Eye } from 'lucide-react';
import { Product } from '../data/milkaData';

interface MilkaBarVisualProps {
  product: Product;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  forceCrossSection?: boolean;
}

export const MilkaBarVisual: React.FC<MilkaBarVisualProps> = ({
  product,
  className = '',
  size = 'md',
  forceCrossSection = false
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const showCross = forceCrossSection || isHovered;

  const id = product.id;
  const isOreo = id === 'oreo-bar' || id === 'oreo-sandwich' || id === 'oreo-white';
  const isDaim = id === 'daim-bar';
  const isTuc = id === 'tuc-sandwich';
  const isLu = id === 'lu-sandwich';
  const isHazelnut = id === 'hazelnut-bar' || id === 'noisette-bar';
  const isCaramel = id === 'caramel-bar';
  const isCowSpots = id === 'cow-spots';
  const isWhite = id === 'white-chocolate';
  const isDark = id === 'dark-alpine';
  const isBubbly = id === 'bubbly-bar' || id === 'bubbly-white';
  const isWafer = id === 'choco-wafer' || id === 'choco-wafer-hazelnut' || id === 'choco-wafer-white';
  const isSensations = id === 'sensations-cookie' || id === 'sensations-oreo-cookie';
  const isChocoBiscuit = id === 'choco-biscuit' || id === 'choco-moo' || id === 'cookie-loop';
  const isIceTub = id === 'icecream-alpine-tub' || id === 'icecream-swirl-tub';

  // Cross-section layer description
  const getCrossSectionHighlight = () => {
    if (id === 'milk-hot-cocoa') {
      return {
        title: '알프스 핫초코 코코아 블렌드',
        layers: ['벨벳 스팀 밀크 폼', '지속가능 코코아 20%', '스위스 알프스 원유 파우더']
      };
    }
    if (id === 'milk-oreo-shake') {
      return {
        title: '오레오 초코우유 쉐이크 레이어',
        layers: ['다크 코코아 쿠키 에센스', '바닐라 밀크 크림', '100% 알프스 신선 원유']
      };
    }
    if (id === 'milk-white-vanilla') {
      return {
        title: '화이트 바닐라 밀크 블렌드',
        layers: ['알프스 화이트 코코아버터', '천연 바닐라빈 향', '생크림처럼 부드러운 우유 폼']
      };
    }
    if (id === 'milk-hazelnut') {
      return {
        title: '헤이즐넛 초코우유 블렌드',
        layers: ['로스팅 헤이즐넛 페이스트', '밀카 알프스 밀크 초콜릿', '신선한 알프스 원유']
      };
    }
    if (id === 'milk-alpine-original' || id === 'milk-alpine-family') {
      return {
        title: '알프스 밀크 초코우유 블렌드',
        layers: ['부드러운 밀크 마이크로 폼', '진짜 밀카 초콜릿 스월', '알프스 신선 원유 80%']
      };
    }
    if (id === 'christmas-santa') {
      return {
        title: '크리스마스 산타 몰드 단면',
        layers: ['겨울 눈꽃 호일 래핑', '32°C 알프스 밀크 초콜릿 쉘', '스노우 밀크 크림 노트']
      };
    }
    if (id === 'christmas-snowballs') {
      return {
        title: '스노우볼 밀크 무스 단면',
        layers: ['톡 깨지는 알프스 밀크 쉘', '첫눈처럼 폭신한 휘핑 밀크 무스 코어']
      };
    }
    if (id === 'christmas-gift-box') {
      return {
        title: '크리스마스 크림 스월 단면',
        layers: ['알프스 밀크 초콜릿', '스노우 화이트 밀크 크림 마블링', '연말 기프트 에디션']
      };
    }
    if (id === 'spread-philadelphia') {
      return {
        title: '초코 크림치즈 잼 텍스처',
        layers: ['신선한 필라델피아 크림치즈', '알프스 밀크 초콜릿 22%', '실키 브런치 스프레드']
      };
    }
    if (id === 'spread-duo') {
      return {
        title: '밀크 & 화이트 듀오 잼 텍스처',
        layers: ['진한 헤이즐넛 코코아 크림', '순백의 알프스 우유 크림', '투톤 스월 마블링']
      };
    }
    if (id === 'spread-hazelnut') {
      return {
        title: '헤이즐넛 초코 잼 텍스처',
        layers: ['로스팅 헤이즐넛 페이스트', '해바라기유 실키 블렌딩', '알프스 밀크 코코아']
      };
    }
    if (id === 'icecream-alpine-stick') {
      return {
        title: '스틱 아이스크림 코어 단면',
        layers: ['크런치 밀크 초코 쉘', '알프스 바닐라 아이스크림', '진한 리퀴드 초콜릿 코어']
      };
    }
    if (id === 'icecream-hazelnut-stick') {
      return {
        title: '헤이즐넛 아이스 바 단면',
        layers: ['구운 헤이즐넛 초코 쉘', '실키 프랄린 아이스크림', '바삭한 견과류 크런치']
      };
    }
    if (isIceTub) {
      return {
        title: '아이스크림 파인트 스월 단면',
        layers: ['알프스 바닐라 & 코코아 스월', '톡 부서지는 밀카 초코 청크', '고소한 헤이즐넛 토핑']
      };
    }
    if (id === 'sensations-oreo-cookie') {
      return {
        title: '오레오 크림 소프트 쿠키 단면',
        layers: ['다크 코코아 쿠키 도우', '폭신한 바닐라 크림 필링', '밀크 초콜릿 칩']
      };
    }
    if (isSensations) {
      return {
        title: '소프트 초코 크림 코어 단면',
        layers: ['초코칩 오븐 쿠키 쉘', '따뜻하게 녹아 흘러나오는 알프스 밀크 초코 크림']
      };
    }
    if (isChocoBiscuit) {
      return {
        title: '골든 버터 비스킷 × 초콜릿 단면',
        layers: ['도톰한 알프스 밀크 초콜릿 블록', '노릇하게 구운 바삭한 버터 비스킷']
      };
    }
    if (isOreo) {
      return {
        title: '오레오 더블 레이어 단면',
        layers: ['밀크 초콜릿 쉘', '부드러운 알프스 우유 크림', '바삭한 블랙 코코아 쿠키 분태']
      };
    }
    if (isDaim) {
      return {
        title: '다임 카라멜 아몬드 토피 단면',
        layers: ['알프스 밀크 초콜릿', '황금빛 바삭한 아몬드 버터 토피', '달콤한 카라멜 층']
      };
    }
    if (isHazelnut) {
      return {
        title: '통 헤이즐넛 로스팅 단면',
        layers: ['알프스 밀크 초콜릿', '노릇하게 구운 최상급 통 헤이즐넛', '고소한 너트 오일감']
      };
    }
    if (isCaramel) {
      return {
        title: '리퀴드 카라멜 코어 단면',
        layers: ['밀크 초콜릿 쉘', '주르륵 흘러나오는 알프스 버터 골든 카라멜']
      };
    }
    if (isTuc) {
      return {
        title: 'TUC 솔티드 크래커 샌드 단면',
        layers: ['소금 알갱이 뿌린 골든 크래커', '알프스 밀크 초콜릿', '단짠 크리스피 샌드']
      };
    }
    if (isLu) {
      return {
        title: 'LU 쁘띠 뵈르 버터 비스킷 단면',
        layers: ['프랑스 정통 버터 비스킷', '알프스 밀크 초콜릿', '우아한 티푸드 레이어']
      };
    }
    if (isCowSpots) {
      return {
        title: '밀크 & 화이트 마블링 단면',
        layers: ['화이트 초콜릿 결', '알프스 밀크 초콜릿 결', '젖소 무늬 듀얼 블렌딩']
      };
    }
    if (isBubbly) {
      return {
        title: '에어레이션 버블 기포 단면',
        layers: ['특수 에어레이션 기포층', '입안에서 톡톡 부서지는 미세 공기방울']
      };
    }
    if (id === 'choco-wafer-hazelnut') {
      return {
        title: '3단 헤이즐넛 웨이퍼 단면',
        layers: ['3겹 바삭한 골든 웨이퍼', '2단 로스팅 헤이즐넛 프랄린 크림', '알프스 밀크 초콜릿 코팅']
      };
    }
    if (id === 'choco-wafer-white') {
      return {
        title: '화이트 초코 웨이퍼 단면',
        layers: ['알프스 화이트 초콜릿 쉘', '3겹 바삭한 웨이퍼', '진한 다크 코코아 크림']
      };
    }
    if (isWafer) {
      return {
        title: '3단 크리스피 웨이퍼 단면',
        layers: ['3겹 바삭한 웨이퍼', '2단 진한 코코아 크림', '도톰한 밀크 초콜릿 코팅']
      };
    }
    if (isWhite) {
      return {
        title: '100% 알프스 원유 화이트 단면',
        layers: ['풍부한 코코아버터', '순수 알프스 우유 생크림 결']
      };
    }
    if (isDark) {
      return {
        title: '45% 딥 카카오 다크 밀크 단면',
        layers: ['진한 카카오 매스 층', '알프스 우유의 부드러운 중화']
      };
    }
    return {
      title: '32°C 오리지널 알프스 밀크 단면',
      layers: ['스위스 전통 콘칭 초미세 입자', '체온 32°C에서 사르르 녹아내리는 벨벳 결']
    };
  };

  const highlight = getCrossSectionHighlight();

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative w-full h-full flex items-center justify-center select-none overflow-hidden group cursor-pointer ${className}`}
    >
      {/* Background Soft Studio Lavender Floor */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#FAF7FD] via-[#F4EFFB] to-[#EDE5F8]" />

      {/* Main Image: Authentic Commercial Retail Packshot with Broken Cross-Section Chunk */}
      <div className="relative w-full h-full flex items-center justify-center p-2">
        <img
          src={product.image}
          alt={`${product.name} 포장지 및 초콜릿 단면 조각`}
          referrerPolicy="no-referrer"
          className={`w-full h-full object-contain transition-all duration-500 ease-out ${
            showCross ? 'scale-106 -translate-y-1' : 'scale-100'
          }`}
        />
      </div>

      {/* Cross-section highlight badge (Bottom right when not hovered) */}
      {!showCross && (
        <div className="absolute bottom-2.5 right-2.5 z-10 flex items-center gap-1.5 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-full text-xs font-semibold text-[#523A73] shadow-xs border border-[#73589B]/20 transition-all duration-200">
          <Layers className="w-3.5 h-3.5 text-[#73589B]" />
          <span>단면 조각 보기</span>
        </div>
      )}

      {/* Interactive Floating Layer Callout Box on Hover */}
      <div
        className={`absolute bottom-2 inset-x-2 z-20 transition-all duration-300 transform ${
          showCross ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0 pointer-events-none'
        }`}
      >
        <div className="bg-[#2A140A]/92 backdrop-blur-md text-white p-2.5 rounded-xl border border-white/20 shadow-xl space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-1">
            <span className="text-xs font-heading font-black text-[#DFB25A] flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-[#DFB25A] shrink-0" />
              {highlight.title}
            </span>
            <span className="text-xs font-mono text-white/75">단면 구조</span>
          </div>

          <div className="flex flex-wrap gap-1 pt-0.5">
            {highlight.layers.map((layer, idx) => (
              <span
                key={idx}
                className="text-xs bg-white/15 px-2 py-0.5 rounded-md text-[#E7DCF8] font-medium"
              >
                {layer}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Indicator Ring on Hover */}
      {showCross && (
        <div className="absolute inset-0 border-2 border-[#73589B]/40 rounded-2xl pointer-events-none animate-in fade-in duration-200" />
      )}
    </div>
  );
};
