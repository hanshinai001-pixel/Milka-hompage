import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { MILKA_IMAGES } from '../assets/images';

export interface VideoFlavorOption {
  id: string;
  label: string;
  stage1Image: string;
  stage2Image?: string;
  stage3Image: string;
  particleColors: string[];
  snapCaption: string;
}

export const VIDEO_FLAVORS: VideoFlavorOption[] = [
  {
    id: 'alpine-milk',
    label: '알프스 밀크 오리지널',
    stage1Image: MILKA_IMAGES.heroVideoStage1Intact,
    stage2Image: MILKA_IMAGES.heroVideoStage2Cracking,
    stage3Image: MILKA_IMAGES.heroAlpineSplit,
    particleColors: ['#5C331C', '#7B4628', '#DFB25A', '#F5E6D3'],
    snapCaption: '32°C 벨벳 밀크 초콜릿 스냅'
  },
  {
    id: 'oreo-bar',
    label: '밀카 × 오레오 크런치',
    stage1Image: MILKA_IMAGES.heroVideoOreoIntact,
    stage3Image: MILKA_IMAGES.videoFrameOreoBreak,
    particleColors: ['#1C1C1C', '#FFFFFF', '#5C331C', '#E7DCF8'],
    snapCaption: '오레오 블랙 쿠키 & 우유 크림 레이어'
  },
  {
    id: 'hazelnut-bar',
    label: '밀카 홀 하젤넛',
    stage1Image: MILKA_IMAGES.videoFrameWhole,
    stage3Image: MILKA_IMAGES.videoFrameHazelnutBreak,
    particleColors: ['#C69249', '#8C5828', '#5C331C', '#F3D6A4'],
    snapCaption: '로스팅 통 헤이즐넛 오독 스냅'
  }
];

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vRot: number;
  color: string;
  shape: 'shard' | 'crumb';
  alpha: number;
}

interface HeroChocolateVideoProps {
  activeProductId: string;
  onFlavorChange?: (productId: string) => void;
  className?: string;
}

const DURATION_SEC = 6.8;
const SNAP_PROGRESS = 0.28;

export const HeroChocolateVideo: React.FC<HeroChocolateVideoProps> = ({
  activeProductId,
  onFlavorChange,
  className = ''
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<Record<string, HTMLImageElement>>({});
  const particlesRef = useRef<Particle[]>([]);
  const lastSnapStageRef = useRef<number>(0);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const [isPlaying, setIsPlaying] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return true;
  });
  const [progress, setProgress] = useState<number>(0.10);
  const progressRef = useRef<number>(0.10);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [imagesReady, setImagesReady] = useState<boolean>(false);

  const activeFlavor =
    VIDEO_FLAVORS.find((f) => f.id === activeProductId) || VIDEO_FLAVORS[0];

  const playSnapSound = useCallback(() => {
    if (isMuted) return;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const now = ctx.currentTime;
      const bufferSize = Math.floor(ctx.sampleRate * 0.085);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.014));
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1450, now);
      filter.Q.setValueAtTime(1.6, now);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.42, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.085);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start(now);
    } catch {
      // Ignore audio errors
    }
  }, [isMuted]);

  const spawnSnapParticles = useCallback(
    (colors: string[], w: number, h: number, count: number, centerXRatio = 0.56) => {
      const cx = w * centerXRatio;
      const cy = h * 0.52;
      const next: Particle[] = [];
      for (let i = 0; i < count; i++) {
        const angle = (Math.random() - 0.5) * Math.PI * 1.25 - Math.PI * 0.5;
        const speed = 2.0 + Math.random() * 6.0;
        next.push({
          x: cx + (Math.random() - 0.5) * 24,
          y: cy + (Math.random() - 0.5) * 38,
          vx: Math.cos(angle) * speed * (Math.random() > 0.5 ? 1 : -1) * 0.85,
          vy: Math.sin(angle) * speed - 1.1,
          size: 2.5 + Math.random() * 5.0,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.16,
          color: colors[i % colors.length],
          shape: i % 2 === 0 ? 'shard' : 'crumb',
          alpha: 0.9
        });
      }
      particlesRef.current = [...particlesRef.current, ...next].slice(-60);
    },
    []
  );

  // Preload all sequential film frames
  useEffect(() => {
    const urls = Array.from(
      new Set(
        VIDEO_FLAVORS.flatMap((f) =>
          [f.stage1Image, f.stage2Image, f.stage3Image].filter(Boolean) as string[]
        )
      )
    );
    let loaded = 0;
    urls.forEach((url) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        imagesRef.current[url] = img;
        loaded += 1;
        if (loaded >= urls.length) {
          setImagesReady(true);
        }
      };
      img.onerror = () => {
        loaded += 1;
        if (loaded >= urls.length) {
          setImagesReady(true);
        }
      };
      img.src = url;
    });
  }, []);

  // Reset timeline smoothly when flavor changes
  useEffect(() => {
    progressRef.current = 0.08;
    setProgress(0.08);
    lastSnapStageRef.current = 0;
    particlesRef.current = [];
  }, [activeFlavor.id]);

  // Smooth 60fps Canvas Loop
  useEffect(() => {
    let rafId: number;
    let lastTimestamp = performance.now();

    const easeInOutCubic = (x: number) =>
      x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;

    const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);

    // Compute cover image rectangle with guaranteed full-bleed overscan & edge clamping
    const getCoverRect = (
      img: HTMLImageElement,
      w: number,
      h: number,
      scale: number,
      offsetX = 0,
      offsetY = 0
    ) => {
      const imgRatio = img.naturalWidth / img.naturalHeight;
      const canvasRatio = w / h;
      let drawW = w;
      let drawH = h;
      if (imgRatio > canvasRatio) {
        drawH = h;
        drawW = h * imgRatio;
      } else {
        drawW = w;
        drawH = w / imgRatio;
      }
      // Guarantee enough overscan so right-ward subject framing never exposes a canvas edge
      const effectiveScale = Math.max(scale, w > 1100 ? 1.15 : 1.03);
      drawW *= effectiveScale;
      drawH *= effectiveScale;

      const subjectShiftX = w > 1100 ? w * 0.065 : 0;
      const rawX = (w - drawW) / 2 + offsetX + subjectShiftX;
      const rawY = (h - drawH) / 2 + offsetY;

      // Clamp strictly within image bounds so zero purple gaps ever appear
      const x = Math.min(0, Math.max(w - drawW, rawX));
      const y = Math.min(0, Math.max(h - drawH, rawY));
      return { x, y, drawW, drawH };
    };

    const drawCoverImage = (
      ctx: CanvasRenderingContext2D,
      img: HTMLImageElement | undefined,
      w: number,
      h: number,
      scale: number,
      offsetX = 0,
      offsetY = 0,
      alpha = 1
    ) => {
      if (!img || !img.complete || img.naturalWidth === 0 || alpha <= 0.005) return null;
      const rect = getCoverRect(img, w, h, scale, offsetX, offsetY);
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
      ctx.drawImage(img, rect.x, rect.y, rect.drawW, rect.drawH);
      ctx.restore();
      return rect;
    };

    // Localized natural center-bar parting clip: keeps sky/Alps horizon rock-steady while only the bar halves part slightly
    const drawLocalizedBarSplit = (
      ctx: CanvasRenderingContext2D,
      img: HTMLImageElement | undefined,
      w: number,
      h: number,
      scale: number,
      splitAmount: number,
      alpha: number
    ) => {
      if (!img || !img.complete || img.naturalWidth === 0 || alpha <= 0.005) return;
      // First draw rock-steady base frame so Alps mountains & wooden table never tilt or tear
      const rect = drawCoverImage(ctx, img, w, h, scale, 0, 0, alpha);
      if (!rect || splitAmount <= 0.005) return;

      const barCenterX = rect.x + rect.drawW * 0.5;
      const barCenterY = rect.y + rect.drawH * 0.53;
      const barHalfW = rect.drawW * 0.28;
      const barHalfH = rect.drawH * 0.24;

      // Subtle parting of the left chocolate segment (constrained strictly to bar region)
      ctx.save();
      ctx.globalAlpha = alpha * 0.92;
      ctx.beginPath();
      ctx.rect(
        barCenterX - barHalfW,
        barCenterY - barHalfH,
        barHalfW,
        barHalfH * 2
      );
      ctx.clip();
      ctx.translate(barCenterX, barCenterY);
      ctx.rotate(-splitAmount * 0.045);
      ctx.translate(-barCenterX - splitAmount * 9, -barCenterY + splitAmount * 2);
      ctx.drawImage(img, rect.x, rect.y, rect.drawW, rect.drawH);
      ctx.restore();

      // Subtle parting of the right chocolate segment
      ctx.save();
      ctx.globalAlpha = alpha * 0.92;
      ctx.beginPath();
      ctx.rect(
        barCenterX,
        barCenterY - barHalfH,
        barHalfW,
        barHalfH * 2
      );
      ctx.clip();
      ctx.translate(barCenterX, barCenterY);
      ctx.rotate(splitAmount * 0.045);
      ctx.translate(-barCenterX + splitAmount * 9, -barCenterY + splitAmount * 2);
      ctx.drawImage(img, rect.x, rect.y, rect.drawW, rect.drawH);
      ctx.restore();
    };

    const renderFrame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTimestamp) / 1000);
      lastTimestamp = now;

      if (isPlaying) {
        progressRef.current += dt / DURATION_SEC;
        if (progressRef.current >= 1) {
          progressRef.current = 0;
          lastSnapStageRef.current = 0;
        }
        setProgress(progressRef.current);
      }

      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const w = canvas.width;
          const h = canvas.height;
          const p = progressRef.current;

          ctx.clearRect(0, 0, w, h);

          const img1 = imagesRef.current[activeFlavor.stage1Image];
          const img2 = activeFlavor.stage2Image
            ? imagesRef.current[activeFlavor.stage2Image]
            : undefined;
          const img3 = imagesRef.current[activeFlavor.stage3Image];

          // Trigger particles & sound right at fracture onset
          if (p >= SNAP_PROGRESS && p < SNAP_PROGRESS + 0.05 && lastSnapStageRef.current < 1) {
            lastSnapStageRef.current = 1;
            spawnSnapParticles(activeFlavor.particleColors, w, h, 26, w > 1100 ? 0.565 : 0.5);
            playSnapSound();
          }
          if (p < SNAP_PROGRESS) {
            lastSnapStageRef.current = 0;
          }

          if (img2) {
            // =================================================================
            // 3-STAGE PIXEL-MATCHED SEQUENCE (Alpine Milk: Intact -> Crack -> Split)
            // =================================================================
            if (p < SNAP_PROGRESS) {
              // Stage 1: Smooth camera push-in on intact chocolate bar
              const t = p / SNAP_PROGRESS;
              const scale = 1.15 + easeInOutCubic(t) * 0.045;
              const floatY = Math.sin(t * Math.PI) * -2.5;
              const microFlex =
                t > 0.80 ? Math.sin(t * 64) * ((t - 0.80) / 0.20) * 1.4 : 0;
              drawCoverImage(ctx, img1, w, h, scale, microFlex, floatY, 1);
            } else if (p < 0.49) {
              // Stage 1 -> Stage 2: Smooth fracture opening down the center
              const localT = (p - SNAP_PROGRESS) / (0.49 - SNAP_PROGRESS);
              const morphT = easeOutCubic(Math.min(1, localT * 1.35));
              const scale = 1.195 + localT * 0.02;

              drawLocalizedBarSplit(ctx, img1, w, h, scale, morphT * 0.55, 1);
              drawCoverImage(ctx, img2, w, h, scale, 0, -1.5 * morphT, morphT);
            } else if (p < 0.89) {
              // Stage 2 -> Stage 3: Full split halves with velvety cocoa splash
              const localT = (p - 0.49) / (0.89 - 0.49);
              const blendT = easeInOutCubic(Math.min(1, localT * 2.2));
              const settleScale = 1.215 - easeOutCubic(localT) * 0.055;
              const driftY = Math.sin(localT * Math.PI) * -3;

              drawCoverImage(ctx, img2, w, h, settleScale, 0, driftY, 1 - blendT);
              drawCoverImage(ctx, img3, w, h, settleScale, 0, driftY, blendT);
            } else {
              // Seamless loop cross-dissolve Stage 3 -> Stage 1
              const loopT = easeInOutCubic((p - 0.89) / 0.11);
              drawCoverImage(ctx, img3, w, h, 1.16 - loopT * 0.01, 0, 0, 1);
              drawCoverImage(ctx, img1, w, h, 1.15, 0, 0, loopT);
            }
          } else {
            // =================================================================
            // 2-STAGE SEQUENCE (OREO / Hazelnut: Localized Split Morph -> Break)
            // =================================================================
            if (p < SNAP_PROGRESS) {
              const t = p / SNAP_PROGRESS;
              const scale = 1.15 + easeInOutCubic(t) * 0.045;
              const floatY = Math.sin(t * Math.PI) * -2.5;
              drawCoverImage(ctx, img1, w, h, scale, 0, floatY, 1);
            } else if (p < 0.89) {
              const localT = (p - SNAP_PROGRESS) / (0.89 - SNAP_PROGRESS);
              const morphT = easeOutCubic(Math.min(1, localT * 2.3));
              const scale = 1.195 - easeOutCubic(localT) * 0.035;
              const floatY = Math.sin(localT * Math.PI) * -3;

              drawLocalizedBarSplit(ctx, img1, w, h, scale, morphT * 0.85, 1);
              drawCoverImage(ctx, img3, w, h, scale, 0, floatY, morphT);
            } else {
              const loopT = easeInOutCubic((p - 0.89) / 0.11);
              drawCoverImage(ctx, img3, w, h, 1.16 - loopT * 0.01, 0, 0, 1);
              drawCoverImage(ctx, img1, w, h, 1.15, 0, 0, loopT);
            }
          }

          // Update & draw gentle crumbs/particles
          if (particlesRef.current.length > 0) {
            particlesRef.current = particlesRef.current.filter((pt) => pt.alpha > 0.03);
            particlesRef.current.forEach((pt) => {
              if (isPlaying) {
                pt.x += pt.vx;
                pt.y += pt.vy;
                pt.vy += 0.18;
                pt.rotation += pt.vRot;
                pt.alpha *= 0.968;
              }
              ctx.save();
              ctx.globalAlpha = pt.alpha;
              ctx.translate(pt.x, pt.y);
              ctx.rotate(pt.rotation);
              ctx.fillStyle = pt.color;
              if (pt.shape === 'shard') {
                ctx.beginPath();
                ctx.moveTo(-pt.size, -pt.size * 0.45);
                ctx.lineTo(pt.size, 0);
                ctx.lineTo(-pt.size * 0.35, pt.size);
                ctx.closePath();
                ctx.fill();
              } else {
                ctx.beginPath();
                ctx.arc(0, 0, pt.size * 0.5, 0, Math.PI * 2);
                ctx.fill();
              }
              ctx.restore();
            });
          }
        }
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, activeFlavor, spawnSnapParticles, playSnapSound]);

  const handleReplaySnap = () => {
    progressRef.current = Math.max(0, SNAP_PROGRESS - 0.06);
    setProgress(progressRef.current);
    lastSnapStageRef.current = 0;
    setIsPlaying(true);
  };

  const handleScrub = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    progressRef.current = val;
    setProgress(val);
    if (val >= SNAP_PROGRESS && val < SNAP_PROGRESS + 0.04) {
      const canvas = canvasRef.current;
      if (canvas) {
        spawnSnapParticles(activeFlavor.particleColors, canvas.width, canvas.height, 18);
      }
    }
  };

  const currentSec = (progress * DURATION_SEC).toFixed(1);

  return (
    <div className={`relative w-full h-full overflow-hidden bg-[#1A0D29] ${className}`}>
      {/* Fallback Poster Before Preload Completes */}
      {!imagesReady && (
        <img
          src={activeFlavor.stage3Image}
          alt={activeFlavor.label}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}

      {/* Full-bleed Canvas Video Background */}
      <canvas
        ref={canvasRef}
        width={1600}
        height={900}
        className="w-full h-full object-cover block"
      />

      {/* Bottom Right Floating Video Controls Bar (Minimal, High Contrast, Mobile-Safe) */}
      <div className="absolute bottom-4 left-3 right-3 sm:bottom-5 sm:left-6 sm:right-6 lg:left-auto z-30 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 bg-[#1B0D2B]/80 backdrop-blur-md border border-white/15 rounded-2xl px-3.5 py-2.5 text-white shadow-xl max-w-full">
        {/* Playback Buttons */}
        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
          <button
            onClick={() => setIsPlaying((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#73589B] hover:bg-[#8669B1] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            aria-label={isPlaying ? '배경 영상 일시정지' : '배경 영상 재생'}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? '정지' : '재생'}</span>
          </button>

          <button
            onClick={handleReplaySnap}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
            title="초콜릿이 반으로 갈라지는 순간 다시보기"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#DFB25A]" />
            <span>다시 쪼개기</span>
          </button>

          <button
            onClick={() => setIsMuted((prev) => !prev)}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white/85 hover:text-white transition-colors cursor-pointer shrink-0"
            title={isMuted ? '스냅 사운드 켜기' : '음소거'}
            aria-label={isMuted ? '스냅 사운드 켜기' : '음소거'}
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4" />
            ) : (
              <Volume2 className="w-4 h-4 text-[#DFB25A]" />
            )}
          </button>
        </div>

        {/* Scrubber */}
        <div className="flex items-center gap-2 min-w-0 sm:w-36">
          <div className="relative flex-1 flex items-center">
            <div
              className="absolute top-1/2 -translate-y-1/2 w-1 h-2.5 bg-[#DFB25A] rounded-full pointer-events-none z-10"
              style={{ left: `${SNAP_PROGRESS * 100}%` }}
            />
            <input
              type="range"
              min={0}
              max={1}
              step={0.005}
              value={progress}
              onChange={handleScrub}
              aria-label="배경 영상 재생 위치"
              className="w-full h-1 bg-white/25 rounded-full appearance-none cursor-pointer accent-[#DFB25A]"
            />
          </div>
          <span className="text-xs font-mono tabular-nums text-white/80 w-9 text-right shrink-0">
            {currentSec}s
          </span>
        </div>

        {/* Flavor Film Switcher */}
        {onFlavorChange && (
          <div className="flex items-center gap-1 bg-white/10 p-0.5 rounded-lg overflow-x-auto max-w-full">
            {VIDEO_FLAVORS.map((flavor) => {
              const active = flavor.id === activeFlavor.id;
              return (
                <button
                  key={flavor.id}
                  onClick={() => onFlavorChange(flavor.id)}
                  className={`px-2 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-[#2F1D45] font-semibold'
                      : 'text-white/85 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {flavor.label.replace('밀카 ', '').replace(' 오리지널', '')}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
