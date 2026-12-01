import React from 'react';
import { X, CheckCircle, ArrowRight, Palette, Layers, Sparkles, Compass } from 'lucide-react';
import { RENEWAL_AUDIT_DATA } from '../data/milkaData';

interface RenewalAuditModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RenewalAuditModal: React.FC<RenewalAuditModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#73589B]/20 relative">
        
        {/* Header */}
        <div className="sticky top-0 bg-white/95 backdrop-blur-md px-6 sm:px-8 py-5 border-b border-slate-100 flex items-center justify-between z-10">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#73589B] uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Unofficial Concept Renewal Audit · 과제용</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-heading font-extrabold text-[#2F1D45]">
              밀카(Milka) 가상 웹사이트 리뉴얼 기획서 (공식 사이트 아님)
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-10 text-slate-700 text-sm">
          
          {/* Executive Summary */}
          <div className="bg-[#FAF7FD] border border-[#73589B]/15 rounded-2xl p-5 sm:p-6 space-y-3">
            <h3 className="text-base font-heading font-bold text-[#2F1D45] flex items-center gap-2">
              <Compass className="w-4 h-4 text-[#73589B]" />
              <span>10년차 디자이너의 핵심 리뉴얼 과제 정의</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              기존 밀카 웹사이트는 120년 전통의 <strong>'100% 알프스 밀크'</strong>라는 독보적인 원재료 헤리티지와 
              <strong> '다정함(Tenderness)'</strong>이라는 감성적 브랜드 가치를 보유하고 있음에도, 
              정적이고 파편화된 홍보 배너 위주로 구성되어 방문자에게 초콜릿이 입안에서 녹아드는 미각적 쾌감과 탐색의 재미를 제공하지 못했습니다. 
              이번 리뉴얼은 <strong>'브랜드 자산의 현대적 재해석'</strong>과 <strong>'오감 만족 인터랙티브 UX'</strong>를 결합하여 
              감성 브랜딩과 이커머스 전환력을 동시에 극대화하는 것을 목표로 설계되었습니다.
            </p>
          </div>

          {/* AS-IS vs TO-BE Detailed Comparison */}
          <div className="space-y-4">
            <h3 className="text-lg font-heading font-bold text-[#2F1D45] flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#73589B]" />
              <span>기존 사이트의 단점 보완 및 장점 강화 (AS-IS vs TO-BE)</span>
            </h3>

            <div className="space-y-4">
              {RENEWAL_AUDIT_DATA.map((item, idx) => (
                <div
                  key={idx}
                  className="border border-slate-200 rounded-2xl p-5 hover:border-[#73589B]/30 transition-all bg-white"
                >
                  <div className="font-heading font-bold text-[#2F1D45] text-sm mb-3">
                    {idx + 1}. {item.category}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs mb-3">
                    <div className="bg-red-50/70 border border-red-100 p-3 rounded-xl">
                      <span className="font-bold text-red-700 block mb-1">AS-IS (기존 한계점)</span>
                      <p className="text-red-900/80 leading-relaxed">{item.asIs}</p>
                    </div>

                    <div className="bg-emerald-50/70 border border-emerald-100 p-3 rounded-xl">
                      <span className="font-bold text-emerald-700 block mb-1">TO-BE (리뉴얼 개선안)</span>
                      <p className="text-emerald-900/80 leading-relaxed">{item.toBe}</p>
                    </div>
                  </div>

                  <div className="text-xs bg-[#FAF7FD] p-3 rounded-xl text-slate-600 leading-relaxed">
                    <strong className="text-[#73589B]">디자이너 의도:</strong> {item.designerRationale}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Design System & Visual Tokens */}
          <div className="space-y-4">
            <h3 className="text-lg font-heading font-bold text-[#2F1D45] flex items-center gap-2">
              <Palette className="w-4 h-4 text-[#73589B]" />
              <span>디자인 시스템 토큰 & 타이포그래피 규격</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              <div className="p-3.5 rounded-xl border border-slate-100 bg-[#73589B] text-white space-y-1">
                <span className="font-bold block">Signature Lilac</span>
                <span className="font-mono text-xs block opacity-90">#73589B (Brand Primary)</span>
                <p className="text-xs opacity-85">밀카의 아이코닉 라일락 퍼플 현대화</p>
              </div>

              <div className="p-3.5 rounded-xl border border-slate-100 bg-[#3F295B] text-white space-y-1">
                <span className="font-bold block">Alpine Deep Plum</span>
                <span className="font-mono text-xs block opacity-90">#3F295B (Structural)</span>
                <p className="text-xs opacity-85">가독성과 묵직한 신뢰감을 주는 딥 톤</p>
              </div>

              <div className="p-3.5 rounded-xl border border-slate-200 bg-[#FAF7FD] text-slate-800 space-y-1">
                <span className="font-bold block">Pure Cream Canvas</span>
                <span className="font-mono text-xs block text-slate-500">#FAF7FD (Card Surface)</span>
                <p className="text-xs text-slate-600">알프스 우유빛 오프화이트 카드 베이스</p>
              </div>

              <div className="p-3.5 rounded-xl border border-slate-200 bg-[#DFB25A] text-slate-900 space-y-1">
                <span className="font-bold block">Edelweiss Gold</span>
                <span className="font-mono text-xs block opacity-90">#DFB25A (Highlight)</span>
                <p className="text-xs opacity-85">32°C 멜팅 및 장인정신 포인트 컬러</p>
              </div>
            </div>

            <div className="p-4 bg-white border border-slate-200 rounded-2xl text-xs space-y-2">
              <div className="font-bold text-slate-900">타이포그래피 페어링 (The 2+1 Font System)</div>
              <ul className="space-y-1.5 text-slate-600 list-disc list-inside">
                <li><strong className="text-slate-800">Display Face (Outfit):</strong> 직관적이고 현대적인 기하학적 산세리프로 제목의 균형감 확보</li>
                <li><strong className="text-slate-800">Brand Editorial (Playfair Display):</strong> 1901년 스위스 알프스 장인 전통을 상징하는 클래식 세리프 워드마크</li>
                <li><strong className="text-slate-800">Body & UI (Plus Jakarta Sans):</strong> 장시간 읽어도 편안하고 한국어 폰트와 매끄럽게 조화되는 최적의 본문 서체</li>
              </ul>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="px-6 sm:px-8 py-4 bg-slate-50 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-slate-500">
            과제용 가상 리뉴얼 프로젝트 · Milka(Mondelēz International) 공식 사이트가 아닙니다.
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#73589B] hover:bg-[#5E4484] text-white text-xs font-semibold rounded-xl transition-colors cursor-pointer"
          >
            기획서 닫기
          </button>
        </div>

      </div>
    </div>
  );
};
