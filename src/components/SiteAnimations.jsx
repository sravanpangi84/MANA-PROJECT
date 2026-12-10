import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export function SiteAnimations() {
  const { pathname } = useLocation();

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Expose lenis globally so ScrollToTop can reset smoothly
    window.__manaLenis = lenis;

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      if (window.__manaLenis === lenis) {
        delete window.__manaLenis;
      }
    };
  }, []);

  useEffect(() => {
    const tiltCleanup = [];

    const ctx = gsap.context(() => {
      // 3D depth reveal for headings and sections
      gsap.utils.toArray('.reveal-3d').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 72, rotateX: 14, transformPerspective: 1000 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 1.05,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          }
        );
      });

      // Staggered 3D card group reveals
      gsap.utils.toArray('.cards-3d-group').forEach((group) => {
        const cards = group.querySelectorAll('.card-3d-item');
        if (!cards.length) return;
        gsap.fromTo(
          cards,
          { opacity: 0, y: 56, rotateY: -12, scale: 0.94, transformPerspective: 900 },
          {
            opacity: 1,
            y: 0,
            rotateY: 0,
            scale: 1,
            duration: 0.85,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: { trigger: group, start: 'top 86%', once: true },
          }
        );
      });

      // Subtle parallax images
      gsap.utils.toArray('.parallax-img').forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
          }
        );
      });

      // Interactive 3D tilt hover on cards
      gsap.utils.toArray('.tilt-card').forEach((card) => {
        const onMove = (e) => {
          const rect = card.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width - 0.5;
          const y = (e.clientY - rect.top) / rect.height - 0.5;
          gsap.to(card, {
            rotateY: x * 12,
            rotateX: -y * 12,
            scale: 1.025,
            transformPerspective: 850,
            duration: 0.35,
            ease: 'power2.out',
          });
        };
        const onLeave = () => {
          gsap.to(card, {
            rotateY: 0,
            rotateX: 0,
            scale: 1,
            duration: 0.65,
            ease: 'elastic.out(1, 0.75)',
          });
        };
        card.addEventListener('mousemove', onMove);
        card.addEventListener('mouseleave', onLeave);
        tiltCleanup.push(() => {
          card.removeEventListener('mousemove', onMove);
          card.removeEventListener('mouseleave', onLeave);
        });
      });

      ScrollTrigger.refresh();
    });

    return () => {
      tiltCleanup.forEach((fn) => fn());
      ctx.revert();
    };
  }, [pathname]);

  return null;
}
