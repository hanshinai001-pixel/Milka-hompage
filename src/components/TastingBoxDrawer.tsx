import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, Gift, CheckCircle2, ArrowRight } from 'lucide-react';
import { Product } from '../data/milkaData';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface TastingBoxDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export const TastingBoxDrawer: React.FC<TastingBoxDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}) => {
  const [orderSuccess, setOrderSuccess] = useState(false);

  if (!isOpen) return null;

  const totalItemsCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const targetCount = 4;
  const progressPercent = Math.min(100, (totalItemsCount / targetCount) * 100);
  const isBoxCompleted = totalItemsCount >= targetCount;

  const handleCheckout = () => {
    setOrderSuccess(true);
  };

  const handleResetAndClose = () => {
    onClearCart();
    setOrderSuccess(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        onClick={onClose} 
        className="absolute inset-0 bg-black/40 backdrop-blur-xs transition-opacity" 
      />

      <div className="fixed inset-y-0 right-0 w-full flex justify-end pl-4 sm:pl-10">
        <div className="w-full max-w-md bg-white shadow-2xl flex flex-col justify-between overflow-hidden">
          
          {/* Header */}
          <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Gift className="w-5 h-5 text-[#73589B]" />
              <h2 className="text-lg font-heading font-bold text-[#2F1D45]">
                알프스 테이스팅 박스
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Body */}
          <div className="p-6 overflow-y-auto flex-1 space-y-6">
            
            {/* Box Progress Banner */}
            <div className="bg-[#FAF7FD] border border-[#73589B]/20 rounded-2xl p-4 space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#73589B]">
                  {isBoxCompleted ? '🎉 4-Pack 테이스팅 박스 완성!' : `4개 채우기 챌린지 (${totalItemsCount}/${targetCount})`}
                </span>
                <span className="font-mono text-slate-500">{Math.round(progressPercent)}%</span>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-[#73589B] h-full transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <p className="text-xs text-slate-500">
                {isBoxCompleted 
                  ? '밀카 한정판 알프스 틴케이스 패키지와 무료 배송 혜택이 적용됩니다. (과제용 가상 혜택)' 
                  : `앞으로 ${targetCount - totalItemsCount}개 더 담으면 밀카 시그니처 틴케이스 무료 증정!`}
              </p>
            </div>

            {/* Cart Items List */}
            {cartItems.length === 0 ? (
              <div className="text-center py-12 space-y-3">
                <div className="w-12 h-12 rounded-full bg-[#FAF7FD] text-[#73589B] flex items-center justify-center mx-auto">
                  <Gift className="w-6 h-6" />
                </div>
                <div className="text-sm font-semibold text-slate-700">
                  아직 담긴 초콜릿이 없습니다
                </div>
                <p className="text-xs text-slate-500 max-w-xs mx-auto">
                  시그니처 컬렉션에서 마음에 드는 밀카 초콜릿을 테이스팅 박스에 담아보세요.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {cartItems.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex items-center gap-3.5 p-3 rounded-xl border border-slate-100 bg-white hover:border-[#73589B]/20 transition-all"
                  >
                    <div className="w-16 h-16 rounded-xl bg-[#FAF7FD] border border-[#73589B]/15 flex items-center justify-center p-1 shadow-2xs shrink-0 overflow-hidden">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-full h-full object-contain"
                      />
                    </div>

                    <div className="flex-1 min-w-0 space-y-1">
                      <h4 className="text-xs font-heading font-bold text-slate-900 truncate">
                        {item.product.name}
                      </h4>
                      <div className="text-xs font-mono font-semibold text-[#73589B]">
                        ₩{(item.product.price * item.quantity).toLocaleString()}
                      </div>
                      <div className="text-xs text-slate-500">
                        {item.product.weight}
                      </div>
                    </div>

                    {/* Stepper Controls */}
                    <div className="flex items-center gap-2 shrink-0">
                      <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden bg-slate-50">
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, -1)}
                          className="p-1 hover:bg-slate-200 text-slate-600 transition-colors cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-mono font-bold text-slate-800">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, 1)}
                          className="p-1 hover:bg-slate-200 text-slate-600 transition-colors cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        onClick={() => onRemoveItem(item.product.id)}
                        className="p-1.5 text-slate-300 hover:text-red-500 transition-colors cursor-pointer"
                        title="삭제"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>

          {/* Footer & Checkout Action */}
          {cartItems.length > 0 && (
            <div className="p-6 border-t border-slate-100 bg-[#FAF7FD] space-y-4">
              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-slate-500">
                  <span>상품 합계</span>
                  <span className="font-mono tabular-nums">₩{totalPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>배송비</span>
                  <span className="font-mono tabular-nums">
                    {isBoxCompleted ? '무료 (알프스 박스 혜택)' : '₩3,000'}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-bold text-slate-900 pt-2 border-t border-slate-200">
                  <span>최종 결제 금액</span>
                  <span className="font-mono text-[#73589B] text-base">
                    ₩{(totalPrice + (isBoxCompleted ? 0 : 3000)).toLocaleString()}
                  </span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full py-3.5 text-xs font-semibold text-white bg-[#73589B] hover:bg-[#5E4484] active:scale-98 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>테이스팅 기프트 박스 주문하기</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>
      </div>

      {/* Order Success Simulation Modal */}
      {orderSuccess && (
        <div className="fixed inset-0 z-60 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 text-center space-y-4 shadow-2xl">
            <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            
            <h3 className="text-xl font-heading font-bold text-[#2F1D45]">
              가상 주문 체험이 완료되었습니다!
            </h3>

            <p className="text-xs text-slate-600 leading-relaxed">
              본 페이지는 과제용 가상 리뉴얼 사이트로, 실제 결제나 배송이 이루어지지 않는 UX 시뮬레이션입니다.
            </p>

            <div className="bg-[#FAF7FD] p-3 rounded-xl text-xs font-mono text-slate-700">
              가상 체험 번호: MLK-{Math.floor(100000 + Math.random() * 900000)}
            </div>

            <button
              onClick={handleResetAndClose}
              className="w-full py-2.5 bg-[#73589B] hover:bg-[#5E4484] text-white text-xs font-semibold rounded-xl transition-colors cursor-pointer"
            >
              확인 및 탐색 계속하기
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
