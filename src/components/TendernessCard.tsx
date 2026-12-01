import React, { useState } from 'react';
import { Heart, Send, Copy, Check, Sparkles } from 'lucide-react';

export const TendernessCard: React.FC = () => {
  const [recipient, setRecipient] = useState('소중한 친구에게');
  const [sender, setSender] = useState('너를 응원하는 마음');
  const [message, setMessage] = useState('오늘 하루도 정말 고생 많았어. 입안에서 사르르 녹아내리는 밀카 초콜릿처럼, 네 마음의 긴장도 부드럽게 풀리는 따스한 저녁이 되기를 바라!');
  const [selectedTheme, setSelectedTheme] = useState<'lilac' | 'cream' | 'gold'>('lilac');
  const [copied, setCopied] = useState(false);

  const presets = [
    '지치고 힘든 하루 끝에 네게 가장 부드러운 다정함이 닿기를 응원해.',
    '너의 노력은 이미 충분히 빛나고 있어. 달콤한 휴식이 함께하길!',
    '밀카 초콜릿처럼 언제나 내 곁을 따뜻하게 지켜줘서 고마워.'
  ];

  const handleCopy = () => {
    const textToCopy = `[Milka Tenderness Card]\nTo. ${recipient}\n\n"${message}"\n\nFrom. ${sender}\n100% Alpine Milk Chocolate · Milka`;
    navigator.clipboard?.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="tenderness" className="py-20 bg-[#73589B] border-b border-white/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-14 space-y-3">
          <div className="flex items-center justify-center gap-2 text-xs font-semibold text-[#F7E5B4] tracking-wider uppercase">
            <Heart className="w-3.5 h-3.5 text-[#F7E5B4]" />
            <span>Brand Movement</span>
            <span aria-hidden="true" className="text-white/40">·</span>
            <span>05. Tenderness</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-white tracking-tight">
            마음은 안에서부터 부드러워진다 <br />
            <span className="font-editorial italic font-normal text-[#F7E5B4]">다정함 엽서 보내기</span>
          </h2>
          <p className="text-white/85 text-sm">
            바쁜 일상 속, 잊고 지냈던 다정한 온기를 초콜릿의 부드러움과 함께 전해보세요.
          </p>
        </div>

        {/* 2-Column: Left (Form & Controls), Right (Live Visual Postcard) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Form (5 cols) */}
          <div className="lg:col-span-5 bg-white border border-white/25 rounded-3xl p-6 sm:p-8 space-y-5 shadow-lg">
            <h3 className="text-lg font-heading font-bold text-[#2F1D45]">
              메시지 작성하기
            </h3>

            {/* Recipient */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">받는 분</label>
              <input
                type="text"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                maxLength={20}
                className="w-full px-3.5 py-2.5 text-xs bg-[#FAF7FD] border border-slate-200 rounded-xl focus:outline-none focus:border-[#73589B] text-slate-800"
                placeholder="받는 사람 이름을 입력하세요"
              />
            </div>

            {/* Sender */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">보내는 분</label>
              <input
                type="text"
                value={sender}
                onChange={(e) => setSender(e.target.value)}
                maxLength={20}
                className="w-full px-3.5 py-2.5 text-xs bg-[#FAF7FD] border border-slate-200 rounded-xl focus:outline-none focus:border-[#73589B] text-slate-800"
                placeholder="보내는 사람 이름을 입력하세요"
              />
            </div>

            {/* Message */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-xs font-semibold text-slate-700">전하고 싶은 다정한 마음</label>
                <span className="text-xs font-mono text-slate-400">{message.length}/150자</span>
              </div>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                maxLength={150}
                rows={4}
                className="w-full px-3.5 py-2.5 text-xs bg-[#FAF7FD] border border-slate-200 rounded-xl focus:outline-none focus:border-[#73589B] text-slate-800 leading-relaxed resize-none"
                placeholder="부드러운 한마디를 적어보세요"
              />
            </div>

            {/* Quick Preset Buttons */}
            <div className="space-y-2">
              <span className="text-xs font-medium text-slate-500 block">추천 문구 바로 적용</span>
              <div className="flex flex-col gap-1.5">
                {presets.map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setMessage(preset)}
                    className="text-left text-xs text-slate-600 hover:text-[#73589B] bg-slate-50 hover:bg-[#F4EFFB] p-2.5 rounded-lg transition-colors truncate cursor-pointer"
                  >
                    "{preset}"
                  </button>
                ))}
              </div>
            </div>

            {/* Theme switcher */}
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-700">엽서 테마</span>
              <div className="flex gap-2">
                <button
                  onClick={() => setSelectedTheme('lilac')}
                  className={`w-6 h-6 rounded-full bg-[#73589B] border-2 transition-transform cursor-pointer ${
                    selectedTheme === 'lilac' ? 'scale-115 border-white shadow-xs' : 'border-transparent opacity-60'
                  }`}
                  title="시그니처 라일락"
                />
                <button
                  onClick={() => setSelectedTheme('cream')}
                  className={`w-6 h-6 rounded-full bg-[#FAF5E8] border-2 border-amber-300 transition-transform cursor-pointer ${
                    selectedTheme === 'cream' ? 'scale-115 border-slate-800 shadow-xs' : 'opacity-60'
                  }`}
                  title="알프스 크림"
                />
                <button
                  onClick={() => setSelectedTheme('gold')}
                  className={`w-6 h-6 rounded-full bg-[#3F295B] border-2 transition-transform cursor-pointer ${
                    selectedTheme === 'gold' ? 'scale-115 border-amber-400 shadow-xs' : 'border-transparent opacity-60'
                  }`}
                  title="나이트 알파인"
                />
              </div>
            </div>
          </div>

          {/* Right Live Visual Postcard (7 cols) */}
          <div className="lg:col-span-7">
            <div
              className={`rounded-3xl p-6 sm:p-12 shadow-2xl border relative transition-all duration-500 flex flex-col justify-between min-h-[380px] ${
                selectedTheme === 'lilac'
                  ? 'bg-gradient-to-br from-[#5B4184] via-[#4C3470] to-[#3B2559] text-white border-white/30'
                  : selectedTheme === 'cream'
                  ? 'bg-[#FAF6EC] text-[#2F1D45] border-white/40'
                  : 'bg-gradient-to-br from-[#2D1B43] via-[#1F1230] to-[#140A20] text-[#F3EDFB] border-white/25'
              }`}
            >
              {/* Inner delicate border frame */}
              <div className="absolute inset-3 sm:inset-6 border border-white/20 rounded-2xl pointer-events-none" />

              {/* Card Header */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-current/15 pb-4">
                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="text-3xl font-editorial italic font-bold tracking-tight">Milka</span>
                  <span className="text-xs tracking-wider uppercase opacity-80 font-sans font-semibold">
                    Tenderness Postcard
                  </span>
                </div>
                <div className="text-xs font-mono opacity-75">
                  Est. 1901 · Swiss Alps
                </div>
              </div>

              {/* Card Body */}
              <div className="relative z-10 py-8 space-y-4">
                <div className="text-sm font-semibold opacity-85">
                  To. {recipient || '소중한 분께'}
                </div>
                <p className="text-base sm:text-lg font-editorial italic leading-relaxed tracking-wide min-h-[70px]">
                  "{message || '전하고 싶은 따뜻한 말을 적어주세요.'}"
                </p>
                <div className="text-right text-sm font-semibold opacity-85">
                  From. {sender || '다정한 누군가'}
                </div>
              </div>

              {/* Card Footer */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-current/15 pt-4 text-xs">
                <div className="flex items-center gap-2 opacity-85">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span className="text-xs">Tenderness is on the inside</span>
                </div>
                
                <button
                  onClick={handleCopy}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
                    copied
                      ? 'bg-emerald-500 text-white'
                      : selectedTheme === 'cream'
                      ? 'bg-[#73589B] text-white hover:bg-[#5E4484]'
                      : 'bg-white/20 hover:bg-white/30 text-white backdrop-blur-md'
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>복사 완료!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>메시지 복사하기</span>
                    </>
                  )}
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
