import React from 'react';
import { ShoppingBag, FileText, Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenAudit: () => void;
  onOpenCart: () => void;
  cartCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenAudit,
  onOpenCart,
  cartCount
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#6A4F92]/95 backdrop-blur-md border-b border-white/15 transition-colors w-full">
      {/* Top unofficial disclaimer & course project banner (wraps cleanly on mobile) */}
      <div className="bg-[#3F295B] text-white py-2 px-3 sm:px-4 text-center text-xs tracking-wide font-medium flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 leading-snug">
        <span className="font-bold text-[#F7E5B4]">과제용 가상 리뉴얼 · 밀카 공식 사이트 아님</span>
        <span aria-hidden="true" className="opacity-40 hidden sm:inline">·</span>
        <a
          href="#credits"
          className="text-xs text-[#E7DCF8] hover:text-white underline underline-offset-2 transition-colors"
        >
          내가 한 일 · AI가 한 일 · 출처
        </a>
        <span aria-hidden="true" className="opacity-40 hidden sm:inline">·</span>
        <button
          onClick={onOpenAudit}
          className="text-xs text-[#DFB25A] hover:text-white underline underline-offset-2 transition-colors cursor-pointer"
        >
          리뉴얼 기획서 보기
        </button>
      </div>

      {/* Main Top Bar: Strict 3-zone contract, zero mobile overflow */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-18 flex items-center justify-between gap-2 sm:gap-6">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#"
          className="text-2xl sm:text-3xl font-heading font-black tracking-tight text-white hover:text-[#EFE6FD] transition-colors whitespace-nowrap shrink-0 flex items-baseline gap-1.5"
        >
          <span className="font-editorial italic font-bold text-3xl sm:text-4xl text-white drop-shadow-xs">
            Milka
          </span>
          <span className="hidden xs:inline sm:inline text-xs font-sans font-semibold tracking-wider text-white/80 uppercase">
            Est. 1901
          </span>
        </a>

        {/* Zone 2: Single-line clean navigation links */}
        <nav className="hidden xl:flex items-center gap-6 text-sm font-medium text-white/90">
          <a href="#heritage" className="hover:text-white hover:underline underline-offset-8 transition-colors whitespace-nowrap shrink-0">
            어원 &amp; 콜라보
          </a>
          <a href="#secret" className="hover:text-white hover:underline underline-offset-8 transition-colors whitespace-nowrap shrink-0">
            알프스 밀크
          </a>
          <a href="#collection" className="hover:text-white hover:underline underline-offset-8 transition-colors whitespace-nowrap shrink-0">
            전 상품 라인업
          </a>
          <a href="#finder" className="hover:text-white hover:underline underline-offset-8 transition-colors whitespace-nowrap shrink-0">
            취향 파인더
          </a>
          <a href="#story" className="hover:text-white hover:underline underline-offset-8 transition-colors whitespace-nowrap shrink-0">
            지속가능 코코아
          </a>
          <a href="#tenderness" className="hover:text-white hover:underline underline-offset-8 transition-colors whitespace-nowrap shrink-0">
            다정함 엽서
          </a>
          <a href="#credits" className="hover:text-white hover:underline underline-offset-8 transition-colors whitespace-nowrap shrink-0 text-[#F7E5B4]">
            과제 안내 · 출처
          </a>
        </nav>

        {/* Zone 3: Actions zone */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            onClick={onOpenAudit}
            className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-white/15 hover:bg-white/25 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer border border-white/25"
            title="리뉴얼 분석 및 UX/UI 기획서"
          >
            <FileText className="w-3.5 h-3.5 text-[#DFB25A]" />
            <span>디자이너 기획서</span>
          </button>

          <button
            onClick={onOpenCart}
            className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 text-xs font-semibold text-[#2F1D45] bg-white hover:bg-[#FAF7FD] active:scale-98 rounded-lg shadow-sm transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 text-[#73589B] shrink-0" />
            <span>테이스팅 박스</span>
            <span className="min-w-5 h-5 px-1 flex items-center justify-center rounded-full bg-[#73589B] text-white text-xs font-bold tabular-nums">
              {cartCount}
            </span>
          </button>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 text-white hover:text-white rounded-lg hover:bg-white/15 transition-colors shrink-0 cursor-pointer"
            aria-label="메뉴 열기"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#5D4483] border-b border-white/15 px-4 sm:px-6 py-4 space-y-2 text-white">
          <a
            href="#heritage"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-medium text-white/90 hover:text-white"
          >
            어원 &amp; 글로벌 콜라보
          </a>
          <a
            href="#secret"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-medium text-white/90 hover:text-white"
          >
            알프스 밀크 비밀
          </a>
          <a
            href="#collection"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-medium text-white/90 hover:text-white"
          >
            전 상품 컬렉션 (초콜릿·쿠키·아이스크림·우유)
          </a>
          <a
            href="#finder"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-medium text-white/90 hover:text-white"
          >
            취향 매칭 파인더
          </a>
          <a
            href="#story"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-medium text-white/90 hover:text-white"
          >
            지속가능 코코아
          </a>
          <a
            href="#tenderness"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-medium text-white/90 hover:text-white"
          >
            다정함 엽서
          </a>
          <a
            href="#credits"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-semibold text-[#F7E5B4] hover:text-white"
          >
            과제용 가상 리뉴얼 안내 · 역할 분담 · 출처
          </a>
          <div className="pt-2 border-t border-white/15">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAudit();
              }}
              className="w-full text-left py-2 text-sm font-semibold text-[#DFB25A] flex items-center gap-2 cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              리뉴얼 기획서 보기 (과제용)
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
