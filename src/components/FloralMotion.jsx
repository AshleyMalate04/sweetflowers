import { useEffect } from 'react';
import { Botanical } from './Icons.jsx';

export function Opening({ unveil, dismiss }) {
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const timeout = window.setTimeout(dismiss, 2100);

    function respectMotion(event) {
      if (event.matches) dismiss();
    }

    function escape(event) {
      if (event.key === 'Escape') dismiss();
    }

    window.addEventListener('keydown', escape);
    motion.addEventListener('change', respectMotion);
    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener('keydown', escape);
      motion.removeEventListener('change', respectMotion);
    };
  }, [dismiss]);

  function finish(event) {
    if (event.target === event.currentTarget && event.animationName === 'opening-lift') dismiss();
  }

  return (
    <div className="site-opening" onAnimationEnd={finish} onAnimationStart={(event) => {
      if (event.target === event.currentTarget && event.animationName === 'opening-lift') unveil();
    }}>
      <div className="opening-mark">
        <Botanical className="opening-botanical" />
        <div className="opening-name">Sweet Flowers</div>
        <span className="opening-location eyebrow">Maputo · Est. 2014</span>
      </div>
      <button type="button" className="opening-skip" onClick={dismiss}>Saltar abertura</button>
    </div>
  );
}
