import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight, Bike, Compass, MapPin, Maximize2, Minimize2, Navigation } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PADERU_JOURNEY_FRAMES } from '../data/journeyFrames';

gsap.registerPlugin(ScrollTrigger);

const STORY_SCENES = [
  {
    range: [0.06, 0.17],
    align: 'left',
    label: 'ACT 01 • THE ARRIVAL • 0.0 KM',
    title: 'He Walks Out Into the Mist',
    text: 'Early dawn in Paderu. Carrying his helmet, the rider approaches the parked bike along silent wet asphalt.',
    villageId: 'v-1',
    villageName: 'Paderu Bus Stand',
  },
  {
    range: [0.18, 0.29],
    align: 'right',
    label: 'ACT 02 • MOUNT & HELMET • 0.0 KM',
    title: 'Takes His Seat & Locks Helmet',
    text: 'Swings smoothly onto the seat, pulls on the matte-black helmet, and grips the handlebars.',
    villageId: 'v-1',
    villageName: 'Paderu Bus Stand',
  },
  {
    range: [0.3, 0.42],
    align: 'left',
    label: 'ACT 03 • IGNITION & LAUNCH • 0.6 KM',
    title: 'Amber Beam Cuts the Fog',
    text: 'Seated & ready — engine fires up, headlight blazes through Paderu morning mist, and the ride launches forward.',
    villageId: 'v-2',
    villageName: 'ITDA & Coffee Valley',
  },
  {
    range: [0.43, 0.63],
    align: 'right',
    label: 'ACT 04 • SUNDRUPUTTU & WATERFALLS • 3.2 – 4.6 KM',
    title: 'Carving Ghat Curves & Cascades',
    text: 'Gliding through coffee plantations, Sundruputtu hairpins, and green valleys past Kothapalli Waterfalls.',
    villageId: 'v-12',
    villageName: 'Sundruputtu',
  },
  {
    range: [0.64, 0.82],
    align: 'left',
    label: 'ACT 05 • GOLDEN HOUR & SHARE • 5.8 KM',
    title: 'Shared & Round-Trip Journeys',
    text: 'Picking up fellow Paderu passengers safely across Modapalli, Kumarputtu, and Nakkalaputtu toward sunset.',
    villageId: 'v-3',
    villageName: 'Modapalli',
  },
  {
    range: [0.83, 1.0],
    align: 'right',
    label: 'ACT 06 • VANJANGI STARRY PEAKS • 7.5 KM',
    title: 'Arrival Above the Clouds',
    text: 'Cruise above the sea of clouds under starry skies and arrive safely at Vanjangi viewpoint for ₹68.',
    villageId: 'v-4',
    villageName: 'Vanjangi Hills',
    cta: true,
  },
];

function smoothstep(t) {
  const x = Math.max(0, Math.min(1, t));
  return x * x * (3 - 2 * x);
}

function drawCoverImage(ctx, img, w, h, zoom = 1, panX = 0, panY = 0, alpha = 1) {
  if (!img || !img.complete || img.naturalWidth === 0) return;
  const imgRatio = img.naturalWidth / img.naturalHeight;
  const canvasRatio = w / h;

  let drawW;
  let drawH;
  if (canvasRatio > imgRatio) {
    drawW = w * zoom;
    drawH = (w / imgRatio) * zoom;
  } else {
    drawH = h * zoom;
    drawW = h * imgRatio * zoom;
  }

  const dx = (w - drawW) / 2 + panX;
  const dy = (h - drawH) / 2 + panY;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.drawImage(img, dx, dy, drawW, drawH);
  ctx.restore();
}

export function GsapScrollRide() {
  const navigate = useNavigate();
  const { updateBookingDraft } = useApp();

  const containerRef = useRef(null);
  const stickyRef = useRef(null);
  const canvasRef = useRef(null);
  const heroOverlayRef = useRef(null);

  const [storyIdx, setStoryIdx] = useState(-1);
  const [progressPct, setProgressPct] = useState(0);
  const [activeFrameIdx, setActiveFrameIdx] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore if fullscreen blocked by browser gesture rules
    }
  };

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const images = PADERU_JOURNEY_FRAMES.map((frame) => {
      const img = new Image();
      img.src = frame.src;
      return img;
    });

    const syncCanvasSize = () => {
      const target = stickyRef.current;
      const cw = target ? target.clientWidth : window.innerWidth;
      const ch = target ? target.clientHeight : window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(cw * dpr));
      canvas.height = Math.max(1, Math.floor(ch * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    syncCanvasSize();

    const streaks = Array.from({ length: 32 }, (_, i) => ({
      x: ((i * 73) % 100) / 100,
      y: 0.42 + ((i * 41) % 58) / 100,
      len: 20 + (i % 5) * 14,
    }));

    const scrollState = { progress: 0 };
    let smoothedProgress = 0;
    let velocityBoost = 0;
    let lastStoryIdx = -1;
    let lastPct = -1;
    let lastFrameIdx = 0;
    let rafId = 0;

    const trigger = ScrollTrigger.create({
      trigger: container,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.45,
      onUpdate: (self) => {
        scrollState.progress = self.progress;

        const pct = Math.round(self.progress * 100);
        if (pct !== lastPct) {
          lastPct = pct;
          setProgressPct(pct);
        }

        const fIdx = Math.min(
          PADERU_JOURNEY_FRAMES.length - 1,
          Math.floor(self.progress * PADERU_JOURNEY_FRAMES.length)
        );
        if (fIdx !== lastFrameIdx) {
          lastFrameIdx = fIdx;
          setActiveFrameIdx(fIdx);
        }

        const sIdx = STORY_SCENES.findIndex(
          (s) => self.progress >= s.range[0] && self.progress <= s.range[1]
        );
        if (sIdx !== lastStoryIdx) {
          lastStoryIdx = sIdx;
          setStoryIdx(sIdx);
        }
      },
    });

    if (heroOverlayRef.current) {
      gsap.to(heroOverlayRef.current, {
        opacity: 0,
        y: -44,
        ease: 'power2.in',
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: '9% top',
          scrub: true,
        },
      });
    }

    let time = 0;
    const render = () => {
      rafId = requestAnimationFrame(render);
      time += 0.016;

      const delta = scrollState.progress - smoothedProgress;
      smoothedProgress += delta * 0.13;
      velocityBoost = Math.min(1, Math.abs(delta) * 50);

      const target = stickyRef.current;
      const w = target ? target.clientWidth : window.innerWidth;
      const h = target ? target.clientHeight : window.innerHeight;
      const totalSegments = PADERU_JOURNEY_FRAMES.length - 1;
      const exactIdx = Math.max(0, Math.min(totalSegments, smoothedProgress * totalSegments));
      const idxA = Math.floor(exactIdx);
      const idxB = Math.min(idxA + 1, totalSegments);
      const rawT = exactIdx - idxA;
      const blend = smoothstep(rawT);

      ctx.fillStyle = '#060d1f';
      ctx.fillRect(0, 0, w, h);

      // Slow cinematic push-in on early walk/mount beats, faster speed dolly on riding beats
      const isRiding = exactIdx >= 2.2;
      const zoomA = 1.01 + rawT * (isRiding ? 0.09 : 0.055) + Math.sin(time * 0.45) * 0.003;
      const panXA = (PADERU_JOURNEY_FRAMES[idxA].panX || 0) * rawT;
      const panYA = isRiding ? -rawT * 7 : -rawT * 3;

      drawCoverImage(ctx, images[idxA], w, h, zoomA, panXA, panYA, 1);

      if (idxB !== idxA && blend > 0.002) {
        const zoomB = 1.07 - blend * 0.06;
        const panXB = -(PADERU_JOURNEY_FRAMES[idxB].panX || 0) * (1 - blend);
        const panYB = (1 - blend) * 5;
        drawCoverImage(ctx, images[idxB], w, h, zoomB, panXB, panYB, blend);
      }

      // Warm headlight ignition glow swell right as the rider sits & starts engine (~22% - 35% scroll)
      if (smoothedProgress > 0.2 && smoothedProgress < 0.38) {
        const igniteIntensity = Math.sin(((smoothedProgress - 0.2) / 0.18) * Math.PI);
        const grad = ctx.createRadialGradient(w * 0.5, h * 0.62, 10, w * 0.5, h * 0.62, w * 0.45);
        grad.addColorStop(0, `rgba(251, 191, 36, ${0.22 * igniteIntensity})`);
        grad.addColorStop(1, 'rgba(251, 191, 36, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      }

      // Speed streaks only once the motorcycle launches onto the highway
      if (isRiding && velocityBoost > 0.04) {
        ctx.save();
        ctx.lineCap = 'round';
        for (let i = 0; i < streaks.length; i++) {
          const st = streaks[i];
          const sx = (st.x * w + (st.x - 0.5) * velocityBoost * 95) % w;
          const sy = st.y * h;
          ctx.strokeStyle = `rgba(251, 191, 36, ${0.24 * velocityBoost})`;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(
            sx + (st.x - 0.5) * st.len * velocityBoost * 2.2,
            sy + st.len * 0.35 * velocityBoost
          );
          ctx.stroke();
        }
        ctx.restore();
      }
    };
    render();

    window.addEventListener('resize', syncCanvasSize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', syncCanvasSize);
      trigger.kill();
    };
  }, []);

  const currentFrame = PADERU_JOURNEY_FRAMES[activeFrameIdx] || PADERU_JOURNEY_FRAMES[0];
  const currentScene = storyIdx >= 0 ? STORY_SCENES[storyIdx] : null;
  const currentKm = currentFrame.km;

  const handleBookFromChapter = (villageId, villageName) => {
    updateBookingDraft({
      pickupVillageId: 'v-1',
      pickupLocation: 'Paderu Town Bus Stand',
      dropVillageId: villageId,
      dropLocation: villageName,
      rideType: 'bike',
    });
    navigate('/book');
  };

  const scrollToFrameFraction = (idx) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetY = sectionTop + (idx / (PADERU_JOURNEY_FRAMES.length - 1)) * scrollable;

    if (window.__manaLenis) {
      window.__manaLenis.scrollTo(targetY, { duration: 1.15 });
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={containerRef}
      aria-label="MANA RIDE Cinematic Scroll Movie"
      className="relative w-full"
      style={{ height: '460vh' }}
    >
      <div
        ref={stickyRef}
        className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-[#060d1f]"
      >
        <canvas ref={canvasRef} className="block w-full h-full" />

        {/* Subtle Cinema Vignette Gradients */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(to right, rgba(6,13,31,0.72) 0%, rgba(6,13,31,0.16) 44%, rgba(6,13,31,0.12) 100%)',
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(to top, rgba(6,13,31,0.72) 0%, transparent 28%, rgba(6,13,31,0.38) 100%)',
          }}
        />

        {/* Top Telemetry Bar — responsive clearance below single-row fixed Home navbar */}
        <div className="absolute top-[74px] sm:top-[84px] left-3 right-3 sm:left-8 sm:right-8 z-20 flex flex-wrap items-center justify-between gap-2 sm:gap-3 pointer-events-none">
          <div className="pointer-events-auto inline-flex items-center gap-2 px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-full bg-[#0F172A]/75 backdrop-blur-md border border-white/15 text-[11px] sm:text-xs text-white shadow-lg max-w-[60%] sm:max-w-none">
            <span className="w-2 h-2 rounded-full bg-[#F97316] animate-ping shrink-0" />
            <Compass className="w-3.5 h-3.5 text-[#FBBF24] shrink-0 hidden xs:inline" />
            <span className="font-bold tracking-wider uppercase text-[10px] sm:text-[11px] text-[#FBBF24] truncate">
              {currentFrame.tag}
            </span>
            <span className="text-sky-200/60 hidden md:inline">•</span>
            <span className="text-sky-100/95 hidden md:inline font-semibold truncate">
              {currentFrame.location}
            </span>
          </div>

          <div className="pointer-events-auto inline-flex items-center gap-1.5 sm:gap-2 px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-[#0F172A]/75 backdrop-blur-md border border-white/15 text-[11px] sm:text-xs font-bold text-white shadow-lg">
            <Navigation className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
            <span className="whitespace-nowrap">{currentKm} / 7.5 km</span>
            <span className="px-1.5 sm:px-2 py-0.5 rounded-full bg-[#F97316] text-white text-[10px] sm:text-[11px]">
              {progressPct}%
            </span>
            <button
              type="button"
              onClick={toggleFullscreen}
              title={isFullscreen ? 'Exit Full Screen' : 'Enter Full Screen'}
              className="ml-0.5 sm:ml-1 inline-flex items-center gap-1 px-1.5 sm:px-2 py-1 rounded-full bg-white/10 hover:bg-white/20 text-sky-200 hover:text-white text-[10px] font-bold transition cursor-pointer"
            >
              {isFullscreen ? (
                <>
                  <Minimize2 className="w-3 h-3" />
                  <span className="hidden sm:inline">Exit</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-3 h-3" />
                  <span className="hidden sm:inline">Full Screen</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Opening Movie Hero Overlay — fluid responsive typography and spacing across mobile/tablet/desktop */}
        <div
          ref={heroOverlayRef}
          className="absolute inset-0 z-10 flex flex-col justify-center px-5 sm:px-12 lg:px-20 max-w-2xl pointer-events-none pt-20 pb-14 sm:pt-24 sm:pb-20"
        >
          <div className="pointer-events-auto space-y-3.5 sm:space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-[#0F172A]/75 border border-sky-400/30 backdrop-blur-md text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#7DD3FC]">
              <Bike className="w-3.5 h-3.5 text-[#FBBF24] shrink-0" />
              Mana Ooru • Mana Ride • Paderu Story
            </div>

            <h1 className="font-display text-[clamp(2rem,6.5vw,3.75rem)] font-extrabold text-white leading-[1.04] tracking-tight drop-shadow-[0_6px_30px_rgba(0,0,0,0.65)]">
              Walk Up.
              <br />
              <span className="font-editorial italic font-normal text-[#FBBF24]">
                Take Your Seat.
              </span>
              <br />
              Own the Hills.
            </h1>

            <p className="text-xs sm:text-base text-sky-100/90 max-w-md leading-relaxed">
              Scroll down like a film reel — watch the rider walk up at misty Paderu dawn, mount the bike, fire the headlight, and ride all the way to Vanjangi Peaks.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
              <Link
                to="/book"
                className="px-4 py-2.5 sm:px-6 sm:py-3 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white text-xs sm:text-sm font-extrabold uppercase tracking-wider inline-flex items-center gap-2 shadow-[0_6px_28px_rgba(249,115,22,0.5)] transition"
              >
                Book Your Ride
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/driver/dashboard"
                className="px-4 py-2.5 sm:px-6 sm:py-3 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white text-xs sm:text-sm font-bold uppercase tracking-wider inline-flex items-center gap-2 transition"
              >
                Become a Rider
              </Link>
            </div>

            <div className="pt-2 sm:pt-4 inline-flex items-center gap-2.5 text-[11px] sm:text-xs font-semibold text-sky-200/90">
              <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full border border-sky-300/45 flex items-center justify-center animate-bounce shrink-0">
                <ArrowDown className="w-3.5 h-3.5 text-[#FBBF24]" />
              </span>
              <span>Scroll down slowly to play the ride film</span>
            </div>
          </div>
        </div>

        {/* Floating Act Story Cards — edge-safe full-width on mobile, alternating left/right on tablet+ */}
        {currentScene && (
          <div
            key={storyIdx}
            className={`story-panel-animate absolute bottom-14 sm:bottom-20 lg:bottom-24 z-20 left-3 right-3 sm:max-w-sm pointer-events-none ${
              currentScene.align === 'right'
                ? 'sm:left-auto sm:right-[5vw] sm:text-right'
                : 'sm:right-auto sm:left-[5vw] sm:text-left'
            }`}
          >
            <div className="pointer-events-auto rounded-2xl sm:rounded-3xl bg-[#0F172A]/82 backdrop-blur-xl border border-white/15 p-4 sm:p-6 shadow-2xl">
              <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.2em] text-[#7DD3FC] mb-1.5 sm:mb-2">
                {currentScene.label}
              </p>
              <div
                className={`w-8 h-[2px] bg-[#F97316] mb-2.5 sm:mb-3 ${
                  currentScene.align === 'right' ? 'sm:ml-auto' : ''
                }`}
              />
              <h2 className="font-display text-lg sm:text-2xl font-extrabold text-white mb-1">
                {currentScene.title}
              </h2>
              <p className="text-xs sm:text-sm text-sky-100/85 leading-relaxed">
                {currentScene.text}
              </p>

              <div
                className={`mt-3 sm:mt-4 flex flex-wrap gap-2 ${
                  currentScene.align === 'right' ? 'sm:justify-end' : 'justify-start'
                }`}
              >
                <button
                  onClick={() =>
                    handleBookFromChapter(currentScene.villageId, currentScene.villageName)
                  }
                  className="px-3.5 py-2 sm:px-4 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow-lg cursor-pointer transition"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  Book {currentScene.villageName}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Interactive 10-Chapter Filmstrip Timeline (desktop thumbnails + mobile/tablet interactive dots) */}
        <div className="absolute bottom-3 left-3 right-3 sm:left-8 sm:right-8 z-20 space-y-2">
          <div className="flex lg:hidden items-center justify-center gap-1.5">
            {PADERU_JOURNEY_FRAMES.map((frame, i) => {
              const isActive = i === activeFrameIdx;
              return (
                <button
                  key={frame.chapter}
                  onClick={() => scrollToFrameFraction(i)}
                  aria-label={`Jump to ${frame.location}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    isActive ? 'w-7 bg-[#F97316]' : 'w-2 bg-white/35 hover:bg-white/60'
                  }`}
                />
              );
            })}
          </div>

          <div className="hidden lg:flex items-center justify-between gap-1.5">
            {PADERU_JOURNEY_FRAMES.map((frame, i) => {
              const isActive = i === activeFrameIdx;
              return (
                <button
                  key={frame.chapter}
                  onClick={() => scrollToFrameFraction(i)}
                  className={`flex-1 flex items-center gap-1.5 px-1.5 py-1 rounded-xl border backdrop-blur-md transition cursor-pointer ${
                    isActive
                      ? 'bg-[#0F172A]/95 border-[#F97316] text-white shadow-lg scale-[1.03]'
                      : 'bg-[#0F172A]/50 border-white/10 text-sky-100/70 hover:bg-[#0F172A]/75 hover:text-white'
                  }`}
                >
                  <img
                    src={frame.src}
                    alt={frame.location}
                    className="w-8 h-5 rounded object-cover shrink-0 border border-white/15"
                  />
                  <div className="min-w-0 text-left">
                    <p className="text-[8px] font-bold uppercase tracking-wider text-[#FBBF24] leading-none">
                      {frame.chapter}
                    </p>
                    <p className="text-[9px] font-semibold truncate mt-0.5">{frame.location}</p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="w-full h-1.5 rounded-full bg-white/15 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#38BDF8] via-[#FBBF24] to-[#F97316] transition-[width] duration-75"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
