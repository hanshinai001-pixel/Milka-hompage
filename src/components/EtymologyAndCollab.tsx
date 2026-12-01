import React, { useState } from 'react';
import { Milk, Sparkles, Plus, Equal, Heart, ArrowRight, ExternalLink, Check } from 'lucide-react';
import { MILKA_ETYMOLOGY, MILKA_COLLABORATIONS, MILKA_PRODUCTS, Product } from '../data/milkaData';
import { MilkaBarVisual } from './MilkaBarVisual';

interface EtymologyAndCollabProps {
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const EtymologyAndCollab: React.FC<EtymologyAndCollabProps> = ({
  onSelectProduct,
  onAddToCart
}) => {
  const [selectedCollabId, setSelectedCollabId] = useState<string>('collab-oreo');
  const [addedId, setAddedId] = useState<string | null>(null);

  const activeCollab = MILKA_COLLABORATIONS.find(c => c.id === selectedCollabId) || MILKA_COLLABORATIONS[0];

  // Find products associated with this collab
  const collabProducts = MILKA_PRODUCTS.filter(p => {
    if (activeCollab.id === 'collab-oreo') return p.collabPartner === 'OREO';
    if (activeCollab.id === 'collab-daim') return p.collabPartner === 'DAIM';
    if (activeCollab.id === 'collab-tuc') return p.collabPartner === 'TUC';
    if (activeCollab.id === 'collab-lu') return p.collabPartner === 'LU';
    if (activeCollab.id === 'collab-philly') return p.collabPartner === 'PHILADELPHIA';
    return false;
  });

  const handleQuickAdd = (product: Product) => {
    onAddToCart(product);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1500);
  };

  return (
    <section id="heritage" className="py-20 bg-[#6A4F92] border-b border-white/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-24">
        
        {/* ========================================================
            PART 1: 밀카의 어원 (Etymology of Milka)
        ======================================================== */}
        <div>
          {/* Section Header */}
          <div className="max-w-3xl mb-12 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#F7E5B4] tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Brand Origin & Heritage</span>
              <span aria-hidden="true" className="text-white/40">·</span>
              <span>Since 1901</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-white tracking-tight">
              밀카(Milka) 이름의 어원: <br className="hidden sm:inline" />
              <span className="font-editorial italic font-normal text-[#F7E5B4]">우유(Milch)와 카카오(Kakao)의 완벽한 결합</span>
            </h2>
            <p className="text-white/85 text-sm sm:text-base leading-relaxed">
              밀카라는 이름은 단순한 고유명사가 아닙니다. 120여 년 전 스위스 쇼콜라티에가 탄생시킨 
              밀크 초콜릿의 가장 본질적인 두 원재료, <strong className="text-white">우유</strong>와 <strong className="text-white">카카오</strong>가 하나로 융합된 이름입니다.
            </p>
          </div>

          {/* Interactive Formula Equation Display */}
          <div className="bg-[#FAF7FD] border border-white/25 rounded-3xl p-6 sm:p-10 shadow-lg mb-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              
              {/* Box 1: MIL (Milch) */}
              <div className="md:col-span-4 bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs space-y-3 relative overflow-hidden group hover:border-[#73589B]/40 transition-colors">
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#FAF7FD] rounded-full -mr-8 -mt-8 pointer-events-none" />
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-slate-400">PART 01</span>
                  <div className="w-8 h-8 rounded-full bg-[#FAF7FD] flex items-center justify-center text-[#73589B]">
                    <Milk className="w-4 h-4" />
                  </div>
                </div>
                <div>
                  <div className="text-3xl sm:text-4xl font-heading font-black text-[#73589B] tracking-tight">
                    MIL<span className="text-slate-400 font-light text-2xl">ch</span>
                  </div>
                  <div className="text-xs font-semibold text-slate-800 mt-0.5">
                    독일어 우유 (Milk) · 100% 알프스 밀크
                  </div>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  스위스와 오스트리아 알프스 청정 고지대 소규모 가족 농가에서 방목된 젖소의 신선하고 고소한 100% 순수 원유.
                </p>
              </div>

              {/* Plus Sign */}
              <div className="md:col-span-1 flex items-center justify-center">
                <div className="w-10 h-10 rounded-full bg-[#EFE9F9] text-[#73589B] flex items-center justify-center shadow-2xs">
                  <Plus className="w-5 h-5 stroke-[2.5]" />
                </div>
              </div>

              {/* Box 2: KA (Kakao) */}
              <div className="md:col-span-3 bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs space-y-3 relative overflow-hidden group hover:border-[#73589B]/40 transition-colors">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-slate-400">PART 02</span>
                  <span className="text-xs font-semibold text-[#DFB25A] bg-[#FAF5E8] px-2 py-0.5 rounded-md">Cocoa Life</span>
                </div>
                <div>
                  <div className="text-3xl sm:text-4xl font-heading font-black text-[#5A3825] tracking-tight">
                    KA<span className="text-slate-400 font-light text-2xl">kao</span>
                  </div>
                  <div className="text-xs font-semibold text-slate-800 mt-0.5">
                    독일어 카카오 (Cocoa) · 최상급 원두
                  </div>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  산림을 보존하며 지속 가능한 농업 협약으로 공정하게 수확된 엄선된 고순도 코코아 버터와 매스.
                </p>
              </div>

              {/* Equals Sign */}
              <div className="md:col-span-1 flex items-center justify-center">
                <div className="w-10 h-10 rounded-full bg-[#EFE9F9] text-[#73589B] flex items-center justify-center shadow-2xs">
                  <Equal className="w-5 h-5 stroke-[2.5]" />
                </div>
              </div>

              {/* Result Box: MILKA */}
              <div className="md:col-span-3 bg-gradient-to-br from-[#73589B] via-[#634889] to-[#4F3671] text-white rounded-2xl p-6 shadow-md space-y-3 relative overflow-hidden">
                <div className="flex items-center justify-between text-xs text-[#E7DCF8]">
                  <span className="font-mono font-bold">EST. 1901</span>
                  <span>스위스 뇌샤텔 등록</span>
                </div>
                <div>
                  <div className="font-editorial italic font-bold text-4xl sm:text-5xl tracking-tight text-white drop-shadow-xs">
                    Milka
                  </div>
                  <div className="text-xs font-heading font-semibold text-[#DFB25A] mt-1 tracking-wider uppercase">
                    100% Alpine Milk Chocolate
                  </div>
                </div>
                <p className="text-xs text-[#E1D4F7] leading-relaxed">
                  우유와 카카오의 황금비율 콘칭으로 완성된 사르르 녹아내리는 부드러움의 고유명사.
                </p>
              </div>

            </div>

            {/* Historical Narrative & Quote */}
            <div className="mt-8 pt-6 border-t border-[#73589B]/15 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-8 text-xs text-slate-600 leading-relaxed space-y-2">
                <p>
                  {MILKA_ETYMOLOGY.narrative}
                </p>
                <div className="text-xs text-slate-500 font-mono">
                  창립자: {MILKA_ETYMOLOGY.founder} · 등록지: {MILKA_ETYMOLOGY.location}
                </div>
              </div>

              <div className="md:col-span-4 bg-white p-4 rounded-xl border border-[#73589B]/20 text-xs italic text-[#3F295B] font-editorial leading-relaxed shadow-2xs">
                {MILKA_ETYMOLOGY.quote}
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================
            PART 2: 밀카와 콜라보한 글로벌 상품들 (Collaborations)
        ======================================================== */}
        <div id="collab">
          {/* Section Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#F7E5B4] tracking-wider uppercase">
                <Heart className="w-3.5 h-3.5 text-[#F7E5B4]" />
                <span>Global Synergy</span>
                <span aria-hidden="true" className="text-white/40">·</span>
                <span>Iconic Collaborations</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-white tracking-tight">
                세계가 사랑하는 비스킷 명가들과의 만남, <br className="hidden sm:inline" />
                <span className="font-editorial italic font-normal text-[#F7E5B4]">밀카 시그니처 콜라보레이션</span>
              </h2>
              <p className="text-white/85 text-sm">
                글로벌 No.1 쿠키 오레오(OREO)부터 스웨덴 카라멜 다임(Daim), 벨기에 솔티드 크래커 투크(TUC), 
                프랑스 전통 버터 비스킷 루(LU)까지 밀카가 완성한 특별한 조화를 경험해보세요.
              </p>
            </div>

            {/* Collab count tag */}
            <div className="text-xs text-white bg-white/15 backdrop-blur-md border border-white/25 px-3.5 py-2 rounded-xl shrink-0">
              글로벌 파트너십 <strong>5대 콜라보레이션</strong> 아카이브
            </div>
          </div>

          {/* Collab Brand Switcher Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8">
            {MILKA_COLLABORATIONS.map((collab) => {
              const active = selectedCollabId === collab.id;
              return (
                <button
                  key={collab.id}
                  onClick={() => setSelectedCollabId(collab.id)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-2 border ${
                    active
                      ? 'bg-white text-[#2F1D45] border-white shadow-md'
                      : 'bg-white/12 text-white border-white/20 hover:border-white/40 hover:bg-white/20'
                  }`}
                >
                  <span className="font-heading font-extrabold">{collab.logoText}</span>
                  <span className="text-xs opacity-80">· {collab.partnerName}</span>
                </button>
              );
            })}
          </div>

          {/* Selected Collab Detailed Showcase Card */}
          <div className="bg-[#FAF7FD] border border-white/25 rounded-3xl p-6 sm:p-10 shadow-lg mb-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Left Details (7 cols) */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-white px-2.5 py-0.5 rounded-md" style={{ backgroundColor: activeCollab.accentColor }}>
                    MILKA × {activeCollab.logoText}
                  </span>
                  <span className="text-xs text-slate-500 font-medium">
                    {activeCollab.partnerOrigin}
                  </span>
                </div>

                <h3 className="text-2xl font-heading font-bold text-[#2F1D45]">
                  {activeCollab.tagline}
                </h3>

                <p className="text-slate-600 text-sm leading-relaxed">
                  {activeCollab.concept}
                </p>

                {/* Pairing Magic Tip */}
                <div className="bg-white p-3.5 rounded-xl border border-slate-200/80 text-xs text-slate-700 flex items-start gap-2">
                  <span className="font-bold text-[#73589B] shrink-0">추천 페어링:</span>
                  <span>{activeCollab.pairingMagic}</span>
                </div>

                {/* Highlight Product List */}
                <div className="pt-2">
                  <span className="text-xs font-semibold text-slate-800 block mb-2">
                    대표 콜라보 제품군:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activeCollab.highlightProducts.map((name, i) => (
                      <span key={i} className="text-xs bg-white border border-[#73589B]/15 px-2.5 py-1 rounded-lg text-slate-700 font-medium">
                        {name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Visual Products Preview (5 cols) */}
              <div className="lg:col-span-5 space-y-3">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">
                  콜라보 제품 바로보기 & 담기
                </span>

                {collabProducts.length > 0 ? (
                  <div className="space-y-3">
                    {collabProducts.map((prod) => {
                      const isAdded = addedId === prod.id;
                      return (
                        <div
                          key={prod.id}
                          className="bg-white rounded-2xl p-3 border border-slate-200 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-[#73589B]/30 transition-all"
                        >
                          <div className="flex items-center gap-3 flex-1 min-w-0">
                            <div className="w-20 h-16 rounded-xl overflow-hidden bg-[#FAF7FD] shrink-0 flex items-center justify-center p-1 border border-slate-100">
                              <img
                                src={prod.image}
                                alt={prod.name}
                                className="w-full h-full object-contain"
                              />
                            </div>

                            <div className="flex-1 min-w-0">
                              <h4 className="text-xs font-heading font-bold text-slate-900 truncate">
                                {prod.name}
                              </h4>
                              <div className="text-xs font-mono text-[#73589B] font-bold">
                                ₩{prod.price.toLocaleString()} · <span className="text-slate-400 font-normal">{prod.weight}</span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center justify-end gap-1.5 shrink-0">
                            <button
                              onClick={() => onSelectProduct(prod)}
                              className="px-2.5 py-1.5 text-xs font-medium text-slate-600 bg-slate-50 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                            >
                              상세
                            </button>
                            <button
                              onClick={() => handleQuickAdd(prod)}
                              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center gap-1 cursor-pointer ${
                                isAdded ? 'bg-emerald-600 text-white' : 'bg-[#73589B] hover:bg-[#5E4484] text-white shadow-2xs'
                              }`}
                            >
                              {isAdded ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                              <span>{isAdded ? '담김' : '담기'}</span>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="bg-white rounded-2xl p-6 text-center border border-slate-200 text-xs text-slate-500">
                    {activeCollab.partnerName}와의 스페셜 한정 콜라보 제품은 베이커리 및 글로벌 시즌 컬렉션으로 전개됩니다.
                  </div>
                )}
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
