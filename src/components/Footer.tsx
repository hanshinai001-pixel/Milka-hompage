import React, { useState } from 'react';
import { Heart, Send, Check } from 'lucide-react';

interface FooterProps {
  onOpenAudit: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAudit }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    setSubscribed(true);
    setTimeout(() => {
      setEmail('');
      setSubscribed(false);
    }, 3000);
  };

  return (
    <footer className="bg-[#3B2559] text-white/85 text-xs border-t border-white/15">
      {/* Upper Footer: Newsletter & Brand summary */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
        
        {/* Brand Info (5 cols) */}
        <div className="md:col-span-5 space-y-4">
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="text-3xl font-editorial italic font-bold text-[#E7DCF8]">Milka</span>
            <span className="text-xs uppercase tracking-widest text-[#F7E5B4] font-semibold">과제용 가상 리뉴얼 · 공식 아님</span>
          </div>
          
          <p className="text-xs text-white/75 leading-relaxed max-w-sm">
            1901년 스위스에서 탄생한 밀카(Milka) 브랜드를 주제로 기획·제작한 비영리 학습용 가상 웹사이트 리뉴얼 프로젝트입니다.
          </p>

          <div className="pt-2">
            <button
              onClick={onOpenAudit}
              className="text-xs text-[#E1D4F7] hover:text-white underline underline-offset-4 transition-colors cursor-pointer"
            >
              디자이너 리뉴얼 기획서 & 디자인 시스템 보기 →
            </button>
          </div>
        </div>

        {/* Quick Nav (3 cols) */}
        <div className="md:col-span-3 space-y-3">
          <div className="font-semibold text-white uppercase tracking-wider text-xs">
            바로가기
          </div>
          <ul className="space-y-2 text-white/75 text-xs">
            <li><a href="#heritage" className="hover:text-white transition-colors">밀카 어원 & 글로벌 콜라보</a></li>
            <li><a href="#secret" className="hover:text-white transition-colors">알프스 밀크의 비밀 (32°C)</a></li>
            <li><a href="#collection" className="hover:text-white transition-colors">전 상품 컬렉션 (39종)</a></li>
            <li><a href="#finder" className="hover:text-white transition-colors">취향 매칭 파인더</a></li>
            <li><a href="#story" className="hover:text-white transition-colors">지속가능 코코아 라이프</a></li>
            <li><a href="#tenderness" className="hover:text-white transition-colors">다정함 엽서 보내기</a></li>
            <li><a href="#credits" className="text-[#F7E5B4] hover:text-white font-semibold transition-colors">과제 안내 · 내가 한 일 · AI가 한 일 · 출처</a></li>
          </ul>
        </div>

        {/* Newsletter (4 cols) */}
        <div className="md:col-span-4 space-y-3">
          <div className="font-semibold text-white uppercase tracking-wider text-xs">
            밀카 다정함 클럽 뉴스레터 (가상 체험)
          </div>
          <p className="text-xs text-white/75 leading-relaxed">
            과제용 가상 구독 시뮬레이션입니다. 입력한 이메일은 외부로 전송되거나 저장되지 않습니다.
          </p>

          <form onSubmit={handleSubscribe} className="flex gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="이메일 주소 입력"
              className="flex-1 px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 text-xs focus:outline-none focus:border-[#DFB25A]"
            />
            <button
              type="submit"
              className="px-4 py-2.5 bg-[#73589B] hover:bg-[#8567B1] text-white font-semibold rounded-xl transition-colors shrink-0 flex items-center gap-1.5 cursor-pointer"
            >
              {subscribed ? <Check className="w-4 h-4 text-emerald-300" /> : <Send className="w-3.5 h-3.5" />}
              <span>{subscribed ? '구독완료' : '구독'}</span>
            </button>
          </form>
        </div>

      </div>

      {/* Bottom Bar: Unofficial Notice & Attribution */}
      <div className="border-t border-white/10 py-6 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-white/75 text-xs">
          <div>
            과제용 가상 리뉴얼 프로젝트 · Milka(Mondelēz International) 공식 사이트가 아닙니다. 상표권은 각 원저작권자에게 있습니다.
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a href="#credits" className="text-[#F7E5B4] hover:text-white underline underline-offset-4">
              내가 한 일 · AI가 한 일 · 출처
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
