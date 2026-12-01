import { useEffect, useRef, type ReactNode } from 'react';

const SPEED = 40; // px/s

function Items({ hidden }: { hidden: boolean }) {
  const a = hidden ? { 'aria-hidden': true as const } : {};
  const img = (src: string, alt: string, h: number, extra?: React.CSSProperties) => (
    <img
      src={src}
      alt={hidden ? '' : alt}
      {...a}
      style={{ height: `${h}px`, objectFit: 'contain', flexShrink: 0, filter: 'brightness(0) invert(1)', ...extra }}
    />
  );
  return (
    <>
      {img('/images/partners/multimedia.png', 'Multi Media LLC', 24)}
      {img('/images/partners/imaginelive.png', 'Imagine Live', 18)}
      {img('/images/partners/zf.png', 'ZF', 26)}
      <div {...a} style={{ position: 'relative', display: 'inline-flex', flexShrink: 0, height: '26px' }}>
        <img src="/images/partners/gs-neotek.png" alt={hidden ? '' : 'GS Neotek'} {...a} style={{ height: '26px', objectFit: 'contain', filter: 'brightness(0) invert(1)' }} />
        <img src="/images/partners/gs-neotek.png" alt="" aria-hidden style={{ position: 'absolute', top: 0, left: 0, height: '26px', filter: 'saturate(0)', clipPath: 'inset(0 calc(100% - 27px) 0 0)', opacity: 0.7 }} />
      </div>
      {img('/images/partners/gs-shop.png', 'GS Shop', 15)}
      {img('/images/partners/kbs.png', 'KBS', 20)}
      <div {...a} style={{ position: 'relative', display: 'inline-flex', flexShrink: 0, height: '28px' }}>
        <img src="/images/partners/sbs.png" alt={hidden ? '' : 'SBS'} {...a} style={{ height: '28px', objectFit: 'contain', filter: 'brightness(0) invert(1)' }} />
        <img src="/images/partners/sbs.png" alt="" aria-hidden style={{ position: 'absolute', top: 0, left: 0, height: '28px', filter: 'saturate(0)', clipPath: 'inset(0 calc(100% - 32px) 0 0)', opacity: 0.7 }} />
      </div>
      {img('/images/partners/spotv.png', 'SPOTV', 17)}
    </>
  );
}

export default function PartnerMarquee(): ReactNode {
  const trackRef = useRef<HTMLDivElement>(null);
  const posRef = useRef(0);
  const rafRef = useRef<number>(0);
  const lastTimeRef = useRef<number | null>(null);
  const pausedRef = useRef(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const tick = (time: number) => {
      if (lastTimeRef.current !== null && !pausedRef.current) {
        const half = track.scrollWidth / 2;
        if (half > 0) {
          posRef.current += (SPEED * (time - lastTimeRef.current)) / 1000;
          if (posRef.current >= half) posRef.current -= half;
          track.style.transform = `translateX(${-posRef.current}px)`;
        }
      }
      lastTimeRef.current = time;
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    const onVisibility = () => {
      if (document.hidden) {
        pausedRef.current = true;
      } else {
        pausedRef.current = false;
        lastTimeRef.current = null;
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      cancelAnimationFrame(rafRef.current);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <div
      className="logo-marquee"
      style={{ opacity: 0.45 }}
      onMouseEnter={() => { pausedRef.current = true; }}
      onMouseLeave={() => { pausedRef.current = false; lastTimeRef.current = null; }}
    >
      <div
        ref={trackRef}
        className="logo-marquee-track gap-2 gap-lg-5"
        style={{ animation: 'none', willChange: 'transform' }}
      >
        <Items hidden={false} />
        <Items hidden={true} />
      </div>
    </div>
  );
}
