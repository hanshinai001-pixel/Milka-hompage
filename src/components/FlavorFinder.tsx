import React, { useState } from 'react';
import { Compass, RotateCcw, Plus, Check, ArrowRight, Sparkles, Layers } from 'lucide-react';
import { MILKA_PRODUCTS, Product } from '../data/milkaData';
import { MilkaBarVisual } from './MilkaBarVisual';

interface FlavorFinderProps {
  onAddToCart: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
}

export const FlavorFinder: React.FC<FlavorFinderProps> = ({
  onAddToCart,
  onSelectProduct
}) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [answers, setAnswers] = useState<{
    balance: string;
    texture: string;
    drink: string;
  }>({
    balance: '',
    texture: '',
    drink: ''
  });
  const [result, setResult] = useState<Product | null>(null);
  const [added, setAdded] = useState(false);

  const handleSelectAnswer = (key: 'balance' | 'texture' | 'drink', value: string) => {
    const updated = { ...answers, [key]: value };
    setAnswers(updated);

    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    } else {
      // Calculate matching product
      let matched: Product;
      if (updated.texture === 'crunch' || updated.balance === 'cookie') {
        matched = MILKA_PRODUCTS.find(p => p.id === 'oreo-bar') || MILKA_PRODUCTS[1];
      } else if (updated.balance === 'nut' || updated.drink === 'tea') {
        matched = MILKA_PRODUCTS.find(p => p.id === 'hazelnut-bar') || MILKA_PRODUCTS[2];
      } else if (updated.texture === 'bubbly') {
        matched = MILKA_PRODUCTS.find(p => p.id === 'bubbly-bar') || MILKA_PRODUCTS[0];
      } else {
        matched = MILKA_PRODUCTS.find(p => p.id === 'alpine-milk') || MILKA_PRODUCTS[0];
      }
      setResult(matched);
      setCurrentStep(4);
    }
  };

  const handleReset = () => {
    setAnswers({ balance: '', texture: '', drink: '' });
    setCurrentStep(1);
    setResult(null);
    setAdded(false);
  };

  const handleAddToCart = () => {
    if (result) {
      onAddToCart(result);
      setAdded(true);
      setTimeout(() => setAdded(false), 1600);
    }
  };

  return (
    <section id="finder" className="py-20 bg-[#73589B] border-b border-white/15">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-12 space-y-3">
          <div className="flex items-center justify-center gap-2 text-xs font-semibold text-[#F7E5B4] tracking-wider uppercase">
            <Compass className="w-3.5 h-3.5" />
            <span>Interactive Taste Match</span>
            <span aria-hidden="true" className="text-white/40">·</span>
            <span>03. Flavor Finder</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-white tracking-tight">
            오늘 나에게 가장 필요한 <br />
            <span className="font-editorial italic font-normal text-[#F7E5B4]">다정한 한 조각 찾기</span>
          </h2>
          <p className="text-white/85 text-sm">
            기분과 취향, 함께 마실 음료에 따라 3가지 질문으로 꼭 맞는 밀카 초콜릿을 추천해 드립니다.
          </p>
        </div>

        {/* Quiz Container Card */}
        <div className="bg-[#FAF7FD] border border-white/25 rounded-3xl p-6 sm:p-10 shadow-xl relative overflow-hidden">
          
          {/* Progress bar */}
          <div className="flex items-center justify-between text-xs font-mono text-slate-500 mb-6">
            <span>
              {currentStep <= 3 ? `STEP 0${currentStep} / 03` : 'MATCHING COMPLETE'}
            </span>
            <div className="flex gap-1.5">
              {[1, 2, 3].map((step) => (
                <div
                  key={step}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    step < currentStep
                      ? 'w-6 bg-[#73589B]'
                      : step === currentStep
                      ? 'w-8 bg-[#73589B]'
                      : 'w-4 bg-slate-200'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Step 1: Balance */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <h3 className="text-xl sm:text-2xl font-heading font-bold text-[#2F1D45]">
                Q1. 오늘 당신의 혀끝이 가장 갈망하는 달콤함의 결은 무엇인가요?
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <button
                  onClick={() => handleSelectAnswer('balance', 'classic')}
                  className="p-5 text-left bg-white border border-[#73589B]/15 hover:border-[#73589B] hover:shadow-md rounded-2xl transition-all cursor-pointer group"
                >
                  <span className="text-xs font-semibold text-[#73589B] block mb-1">Type A</span>
                  <div className="font-heading font-bold text-slate-900 group-hover:text-[#73589B] transition-colors mb-1.5">
                    순수한 알프스 밀크
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    군더더기 없는 신선한 우유의 풍미와 부드럽게 감싸는 클래식 코코아
                  </p>
                </button>

                <button
                  onClick={() => handleSelectAnswer('balance', 'cookie')}
                  className="p-5 text-left bg-white border border-[#73589B]/15 hover:border-[#73589B] hover:shadow-md rounded-2xl transition-all cursor-pointer group"
                >
                  <span className="text-xs font-semibold text-[#73589B] block mb-1">Type B</span>
                  <div className="font-heading font-bold text-slate-900 group-hover:text-[#73589B] transition-colors mb-1.5">
                    달콤 바삭한 쿠키 크런치
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    블랙 코코아 오레오 쿠키와 부드러운 우유 크림이 주는 뚜렷한 대비감
                  </p>
                </button>

                <button
                  onClick={() => handleSelectAnswer('balance', 'nut')}
                  className="p-5 text-left bg-white border border-[#73589B]/15 hover:border-[#73589B] hover:shadow-md rounded-2xl transition-all cursor-pointer group"
                >
                  <span className="text-xs font-semibold text-[#73589B] block mb-1">Type C</span>
                  <div className="font-heading font-bold text-slate-900 group-hover:text-[#73589B] transition-colors mb-1.5">
                    고소한 구운 견과류
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    노릇하게 로스팅된 통 헤이즐넛의 오독한 식감과 깊은 고소함
                  </p>
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Texture */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <h3 className="text-xl sm:text-2xl font-heading font-bold text-[#2F1D45]">
                Q2. 초콜릿을 입에 물었을 때 기대하는 첫 식감은?
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <button
                  onClick={() => handleSelectAnswer('texture', 'melt')}
                  className="p-5 text-left bg-white border border-[#73589B]/15 hover:border-[#73589B] hover:shadow-md rounded-2xl transition-all cursor-pointer group"
                >
                  <span className="text-xs font-semibold text-[#73589B] block mb-1">Texture 01</span>
                  <div className="font-heading font-bold text-slate-900 group-hover:text-[#73589B] transition-colors mb-1.5">
                    사르르 녹는 벨벳 멜트
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    씹지 않고 혀끝에서 천천히 온도로 녹여 먹는 부드러운 감촉
                  </p>
                </button>

                <button
                  onClick={() => handleSelectAnswer('texture', 'crunch')}
                  className="p-5 text-left bg-white border border-[#73589B]/15 hover:border-[#73589B] hover:shadow-md rounded-2xl transition-all cursor-pointer group"
                >
                  <span className="text-xs font-semibold text-[#73589B] block mb-1">Texture 02</span>
                  <div className="font-heading font-bold text-slate-900 group-hover:text-[#73589B] transition-colors mb-1.5">
                    경쾌하고 바삭한 크런치
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    입안에서 와작 부서지며 스트레스를 날려주는 유쾌한 크리스피
                  </p>
                </button>

                <button
                  onClick={() => handleSelectAnswer('texture', 'bubbly')}
                  className="p-5 text-left bg-white border border-[#73589B]/15 hover:border-[#73589B] hover:shadow-md rounded-2xl transition-all cursor-pointer group"
                >
                  <span className="text-xs font-semibold text-[#73589B] block mb-1">Texture 03</span>
                  <div className="font-heading font-bold text-slate-900 group-hover:text-[#73589B] transition-colors mb-1.5">
                    구름 같은 가벼운 에어레이션
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    공기 방울이 톡톡 터지며 부담 없이 흩어지는 산뜻한 무게감
                  </p>
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Drink */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <h3 className="text-xl sm:text-2xl font-heading font-bold text-[#2F1D45]">
                Q3. 지금 곁들여 마시고 싶은 음료 페어링은?
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <button
                  onClick={() => handleSelectAnswer('drink', 'coffee')}
                  className="p-5 text-left bg-white border border-[#73589B]/15 hover:border-[#73589B] hover:shadow-md rounded-2xl transition-all cursor-pointer group"
                >
                  <span className="text-xs font-semibold text-[#73589B] block mb-1">Pairing 01</span>
                  <div className="font-heading font-bold text-slate-900 group-hover:text-[#73589B] transition-colors mb-1.5">
                    따뜻한 블랙 커피 / 롱블랙
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    쌉싸름한 원두의 크레마와 달콤한 초콜릿의 정석적인 마리아주
                  </p>
                </button>

                <button
                  onClick={() => handleSelectAnswer('drink', 'milk')}
                  className="p-5 text-left bg-white border border-[#73589B]/15 hover:border-[#73589B] hover:shadow-md rounded-2xl transition-all cursor-pointer group"
                >
                  <span className="text-xs font-semibold text-[#73589B] block mb-1">Pairing 02</span>
                  <div className="font-heading font-bold text-slate-900 group-hover:text-[#73589B] transition-colors mb-1.5">
                    시원한 우유 / 오트 라떼
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    입안의 우유 풍미를 극대화해주는 포근하고 순수한 조합
                  </p>
                </button>

                <button
                  onClick={() => handleSelectAnswer('drink', 'tea')}
                  className="p-5 text-left bg-white border border-[#73589B]/15 hover:border-[#73589B] hover:shadow-md rounded-2xl transition-all cursor-pointer group"
                >
                  <span className="text-xs font-semibold text-[#73589B] block mb-1">Pairing 03</span>
                  <div className="font-heading font-bold text-slate-900 group-hover:text-[#73589B] transition-colors mb-1.5">
                    향긋한 얼그레이 홍차
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    은은한 베르가못 시트러스 향미가 초콜릿의 여운을 깔끔하게 정리
                  </p>
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Result Card */}
          {currentStep === 4 && result && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-[#73589B]/15 pb-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#73589B]">
                  <Sparkles className="w-4 h-4" />
                  <span>99% Taste Match Found</span>
                </div>
                <button
                  onClick={handleReset}
                  className="text-xs text-slate-500 hover:text-slate-800 flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>다시 테스트하기</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-5 aspect-4/3 rounded-2xl overflow-hidden bg-[#FAF7FD] border border-slate-200 flex items-center justify-center relative">
                  <MilkaBarVisual product={result} />
                </div>

                <div className="md:col-span-7 space-y-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#73589B]">
                    Recommended for your mood
                  </span>
                  <h4 className="text-2xl font-heading font-bold text-[#2F1D45]">
                    {result.name}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {result.description}
                  </p>

                  <div className="bg-white p-3.5 rounded-xl border border-slate-100 text-xs space-y-1">
                    <span className="font-semibold text-slate-900 block">바리스타 추천 페어링:</span>
                    <span className="text-slate-600">{result.pairing}</span>
                  </div>

                  <div className="pt-2 flex flex-wrap gap-3">
                    <button
                      onClick={handleAddToCart}
                      className={`px-5 py-2.5 text-xs font-semibold rounded-xl transition-all flex items-center gap-2 cursor-pointer ${
                        added
                          ? 'bg-emerald-600 text-white'
                          : 'bg-[#73589B] hover:bg-[#5E4484] text-white shadow-xs'
                      }`}
                    >
                      {added ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>박스에 담겼습니다!</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          <span>이 플레이버 테이스팅 박스에 담기</span>
                        </>
                      )}
                    </button>

                    <button
                      onClick={() => onSelectProduct(result)}
                      className="px-4 py-2.5 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl transition-colors cursor-pointer"
                    >
                      상세 노트 보기
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
