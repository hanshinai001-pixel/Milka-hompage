import React, { useState, useMemo } from 'react';
import { Plus, Check, Eye, Coffee, Search, X, Sparkles, Filter, Layers } from 'lucide-react';
import { MILKA_PRODUCTS, Product } from '../data/milkaData';
import { MilkaBarVisual } from './MilkaBarVisual';

interface ProductCollectionProps {
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  cartProductIds: string[];
}

export const ProductCollection: React.FC<ProductCollectionProps> = ({
  onSelectProduct,
  onAddToCart,
  cartProductIds
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'featured' | 'sweetness' | 'price-asc' | 'price-desc'>('featured');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: `전체 라인업 (${MILKA_PRODUCTS.length}종)` },
    { id: 'classic', label: '클래식 & 버블리' },
    { id: 'collab', label: '글로벌 콜라보' },
    { id: 'nut', label: '너트 & 카라멜' },
    { id: 'cookie', label: '쿠키 & 비스킷' },
    { id: 'wafer', label: '초코 웨이퍼' },
    { id: 'icecream', label: '아이스크림' },
    { id: 'christmas', label: '크리스마스 에디션' },
    { id: 'spread', label: '초코 잼 & 스프레드' },
    { id: 'milk', label: '초콜릿 우유' }
  ];

  const filteredProducts = useMemo(() => {
    let list = MILKA_PRODUCTS.filter(product => {
      // Category match
      const matchesCategory = selectedCategory === 'all' 
        || product.category === selectedCategory
        || (selectedCategory === 'collab' && (product.category === 'collab' || product.category === 'oreo' || Boolean(product.collabPartner)))
        || (selectedCategory === 'cookie' && (product.category === 'cookie' || product.category === 'biscuit'));

      // Search query match (normalize common Korean spacing/typos)
      const q = searchQuery
        .trim()
        .toLowerCase()
        .replace(/웨이커/g, '웨이퍼')
        .replace(/초코잼/g, '초코 잼')
        .replace(/초코 우유/g, '초코우유');
      const matchesSearch = !q 
        || product.name.toLowerCase().includes(q)
        || product.nameEn.toLowerCase().includes(q)
        || product.categoryLabel.toLowerCase().includes(q)
        || product.shortDesc.toLowerCase().includes(q)
        || product.tastingNotes.some(t => t.toLowerCase().includes(q))
        || (product.collabPartner && product.collabPartner.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });

    // Sorting
    if (sortBy === 'sweetness') {
      list = [...list].sort((a, b) => b.sweetness - a.sweetness);
    } else if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    }

    return list;
  }, [selectedCategory, searchQuery, sortBy]);

  const handleAdd = (product: Product) => {
    onAddToCart(product);
    setJustAddedId(product.id);
    setTimeout(() => {
      setJustAddedId(null);
    }, 1500);
  };

  return (
    <section id="collection" className="py-20 bg-[#6A4F92] border-b border-white/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        
        {/* Section Header & Subtitle */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#F7E5B4] tracking-wider uppercase">
              <span>Full Lineup Archive</span>
              <span aria-hidden="true" className="text-white/40">·</span>
              <span>02. All Products</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-white tracking-tight">
              취향을 물들이는 <br className="hidden sm:inline" />
              <span className="font-editorial italic font-normal text-[#F7E5B4]">밀카 전 상품 컬렉션 ({MILKA_PRODUCTS.length}종)</span>
            </h2>
            <p className="text-white/85 text-sm max-w-xl">
              100% 알프스 밀크 태블릿부터 오레오·다임·투크 콜라보, 쿠키·초코 웨이퍼, 아이스크림, 
              크리스마스 에디션, 초코 잼, 진한 초콜릿 우유까지 밀카의 전체 라인업을 탐색해보세요.
            </p>
          </div>

          {/* Interactive Hint: Hover Cross-Section */}
          <div className="flex items-center gap-2 text-xs text-white bg-white/15 backdrop-blur-md border border-white/25 px-3.5 py-2.5 rounded-xl shadow-xs self-start lg:self-auto">
            <Layers className="w-4 h-4 text-[#DFB25A]" />
            <span>카드에 마우스를 올리면 <strong>제품별 내부 단면 구조</strong>가 공개됩니다</span>
          </div>
        </div>

        {/* Filter Toolbar: Search Bar + Category Pills + Sort Selector */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-white/30 shadow-md space-y-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            
            {/* Realtime Instant Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="제품명, 플레이버(예: 초코우유, 크리스마스, 초코 잼, 초코 웨이퍼) 검색"
                className="w-full pl-9 pr-9 py-2 text-xs bg-[#FAF7FD] border border-slate-200 rounded-xl focus:outline-none focus:border-[#73589B] text-slate-800 placeholder:text-slate-400"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 self-end sm:self-auto">
              <span className="text-xs text-slate-500 whitespace-nowrap">정렬:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="text-xs bg-[#FAF7FD] border border-slate-200 rounded-xl px-3 py-2 text-slate-700 focus:outline-none focus:border-[#73589B] cursor-pointer"
              >
                <option value="featured">추천순</option>
                <option value="sweetness">당도 높은순</option>
                <option value="price-asc">가격 낮은순</option>
                <option value="price-desc">가격 높은순</option>
              </select>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pt-1 pb-0.5 border-t border-slate-100">
            {categories.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#3F295B] text-white shadow-xs font-semibold'
                      : 'text-slate-600 hover:text-slate-900 bg-[#FAF7FD] hover:bg-[#F4EFFB]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}

            <span className="ml-auto text-xs font-mono text-slate-400 whitespace-nowrap pl-3">
              {filteredProducts.length}개 상품 표시
            </span>
          </div>
        </div>

        {/* Product Cards Grid: 3-column desktop layout */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => {
              const isAdded = justAddedId === product.id;

              return (
                <div
                  key={product.id}
                  className="bg-white border border-[#73589B]/15 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
                >
                  {/* Visual Area with Interactive Hover Cross-Section */}
                  <div className="relative aspect-4/3 bg-[#FAF7FD] overflow-hidden border-b border-slate-100 flex items-center justify-center">
                    <MilkaBarVisual product={product} />
                    
                    {/* Collab Partner Tag or Badge */}
                    {product.collabPartner ? (
                      <div className="absolute top-3 left-3 bg-[#3F295B] text-[#DFB25A] text-xs font-black px-2.5 py-0.5 rounded-md tracking-wider shadow-xs uppercase">
                        MILKA × {product.collabPartner}
                      </div>
                    ) : product.badge ? (
                      <div className="absolute top-3 left-3 bg-[#3F295B]/85 backdrop-blur-md text-white text-xs font-semibold px-2.5 py-0.5 rounded-md tracking-wider">
                        {product.badge}
                      </div>
                    ) : null}

                    {/* Weight tag */}
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md text-slate-700 text-xs font-mono px-2.5 py-0.5 rounded-md border border-slate-200">
                      {product.weight}
                    </div>

                    {/* Quick View Floating Action */}
                    <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                      <button
                        onClick={() => onSelectProduct(product)}
                        className="px-4 py-2 bg-white text-slate-900 text-xs font-semibold rounded-lg shadow-md hover:bg-slate-100 transition-colors flex items-center gap-1.5 cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5 text-[#73589B]" />
                        <span>테이스팅 노트 보기</span>
                      </button>
                    </div>
                  </div>

                  {/* Content Area */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      {/* Clean unboxed metadata with separators */}
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span>{product.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono">{product.cacaoContent}</span>
                        {product.collabPartner && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#73589B] font-semibold">콜라보</span>
                          </>
                        )}
                      </div>

                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="text-lg font-heading font-bold text-[#2F1D45] group-hover:text-[#73589B] transition-colors">
                          {product.name}
                        </h3>
                        <span className="text-base font-bold text-slate-900 font-mono tabular-nums shrink-0">
                          ₩{product.price.toLocaleString()}
                        </span>
                      </div>

                      <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                        {product.shortDesc}
                      </p>
                    </div>

                    {/* Sensory Taste Index Bar */}
                    <div className="space-y-2 pt-2 border-t border-slate-100 text-xs">
                      <div className="flex items-center justify-between text-slate-500 text-xs">
                        <span>부드러움 (Creamy)</span>
                        <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map((level) => (
                            <div
                              key={level}
                              className={`w-3.5 h-1.5 rounded-full ${
                                level <= product.creaminess ? 'bg-[#73589B]' : 'bg-slate-200'
                              }`}
                            />
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-slate-500 text-xs">
                        <span>식감 (Crunch)</span>
                        <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map((level) => (
                            <div
                              key={level}
                              className={`w-3.5 h-1.5 rounded-full ${
                                level <= product.crunchiness ? 'bg-[#DFB25A]' : 'bg-slate-200'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Coffee/Tea Pairing Tip */}
                    <div className="flex items-center gap-2 text-xs text-slate-500 bg-[#FAF7FD] p-2 rounded-lg">
                      <Coffee className="w-3.5 h-3.5 text-[#73589B] shrink-0" />
                      <span className="truncate">{product.pairing}</span>
                    </div>

                    {/* Card Actions */}
                    <div className="pt-2 flex items-center gap-2">
                      <button
                        onClick={() => onSelectProduct(product)}
                        className="flex-1 py-2 text-xs font-semibold text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors cursor-pointer text-center"
                      >
                        상세 정보
                      </button>

                      <button
                        onClick={() => handleAdd(product)}
                        className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                          isAdded
                            ? 'bg-emerald-600 text-white'
                            : 'bg-[#73589B] hover:bg-[#5E4484] text-white shadow-xs'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>담김!</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" />
                            <span>박스에 담기</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 p-8 space-y-3">
            <div className="w-12 h-12 rounded-full bg-[#FAF7FD] text-[#73589B] flex items-center justify-center mx-auto">
              <Search className="w-6 h-6" />
            </div>
            <h4 className="text-sm font-bold text-slate-800">
              검색 조건에 맞는 밀카 초콜릿을 찾지 못했습니다.
            </h4>
            <p className="text-xs text-slate-500">
              다른 검색어를 입력하시거나 필터를 전체로 초기화해보세요.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="px-4 py-2 bg-[#73589B] text-white text-xs font-semibold rounded-xl hover:bg-[#5E4484] transition-colors cursor-pointer"
            >
              필터 초기화
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
