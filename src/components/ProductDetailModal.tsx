import React, { useState } from 'react';
import { X, Plus, Check, ShieldAlert, Award, Coffee, Sparkles, Layers } from 'lucide-react';
import { Product } from '../data/milkaData';
import { MilkaBarVisual } from './MilkaBarVisual';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart
}) => {
  const [added, setAdded] = React.useState(false);

  if (!product) return null;

  const handleAdd = () => {
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div 
        className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden border border-[#73589B]/15 relative animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/80 hover:bg-white text-slate-500 hover:text-slate-900 shadow-xs transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left: Clean Visual with Interactive Hover Cross-Section */}
          <div className="relative aspect-4/3 md:aspect-auto bg-[#FAF7FD] overflow-hidden flex flex-col items-center justify-center p-4 border-b md:border-b-0 md:border-r border-slate-100">
            <MilkaBarVisual product={product} />

            {/* Hover inspection hint */}
            <div className="absolute bottom-3 left-3 z-10 hidden sm:block">
              <div className="px-2.5 py-1 bg-white/95 text-slate-600 text-xs font-medium rounded-lg shadow-2xs border border-[#73589B]/20 flex items-center gap-1">
                <Layers className="w-3.5 h-3.5 text-[#73589B]" />
                <span>단면 확인</span>
              </div>
            </div>

            {product.badge && (
              <span className="absolute top-4 left-4 bg-[#3F295B] text-white text-xs font-semibold px-2.5 py-1 rounded-md">
                {product.badge}
              </span>
            )}
          </div>

          {/* Right: Detailed Content */}
          <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                <span>{product.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{product.weight}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-[#73589B] font-semibold">{product.cacaoContent}</span>
              </div>

              <h3 className="text-2xl font-heading font-bold text-[#2F1D45]">
                {product.name}
              </h3>

              <div className="text-xl font-bold font-mono text-[#73589B] tabular-nums">
                ₩{product.price.toLocaleString()}
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {product.description}
              </p>

              {/* Tasting Notes */}
              <div className="pt-2">
                <span className="text-xs font-semibold text-slate-800 block mb-2">
                  테이스팅 프로파일:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {product.tastingNotes.map((note, idx) => (
                    <span
                      key={idx}
                      className="text-xs text-slate-600 bg-[#FAF7FD] border border-[#73589B]/15 px-2.5 py-1 rounded-md"
                    >
                      {note}
                    </span>
                  ))}
                </div>
              </div>

              {/* Sensory bars */}
              <div className="space-y-2 pt-2 text-xs">
                <div className="flex items-center justify-between text-slate-600">
                  <span>달콤함 (Sweetness)</span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((lvl) => (
                      <div
                        key={lvl}
                        className={`w-4 h-1.5 rounded-full ${
                          lvl <= product.sweetness ? 'bg-[#73589B]' : 'bg-slate-200'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between text-slate-600">
                  <span>부드러움 (Creaminess)</span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((lvl) => (
                      <div
                        key={lvl}
                        className={`w-4 h-1.5 rounded-full ${
                          lvl <= product.creaminess ? 'bg-[#73589B]' : 'bg-slate-200'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between text-slate-600">
                  <span>바삭함 (Crunch)</span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((lvl) => (
                      <div
                        key={lvl}
                        className={`w-4 h-1.5 rounded-full ${
                          lvl <= product.crunchiness ? 'bg-[#DFB25A]' : 'bg-slate-200'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Pairing Tip */}
              <div className="bg-[#FAF7FD] p-3 rounded-xl border border-[#73589B]/10 flex items-start gap-2.5 text-xs text-slate-600">
                <Coffee className="w-4 h-4 text-[#73589B] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-800 block">추천 페어링</span>
                  <span>{product.pairing}</span>
                </div>
              </div>

              {/* Allergens Notice */}
              <div className="text-xs text-slate-500 flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                <span>알레르기 정보: {product.allergens.join(', ')}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 border-t border-slate-100 flex gap-3">
              <button
                onClick={handleAdd}
                className={`w-full py-3 text-xs font-semibold rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  added
                    ? 'bg-emerald-600 text-white'
                    : 'bg-[#73589B] hover:bg-[#5E4484] text-white shadow-md'
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>테이스팅 박스에 담겼습니다!</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" />
                    <span>테이스팅 박스에 담기</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
