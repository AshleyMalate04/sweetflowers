import { useEffect, useRef, useState } from 'react';
import { links, moments, photo } from '../content.js';
import { Icon } from './Icons.jsx';

const pixelsPerSecond = 30;

export function Moments({ choose }) {
  const strip = useRef(null);
  const repeat = useRef(null);
  const drag = useRef(null);
  const dragged = useRef(false);
  const interruption = useRef({ hover: false, touch: false, focus: false, until: 0 });
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const gallery = strip.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let visible = false;
    let lastTime = 0;
    let nextPosition = gallery.scrollLeft;
    let cycleWidth = repeat.current.offsetLeft;
    const sizes = new ResizeObserver(() => { cycleWidth = repeat.current.offsetLeft; });
    sizes.observe(repeat.current);

    function animate(now) {
      const position = gallery.scrollLeft;
      const wait = interruption.current;
      if (Math.abs(nextPosition - position) > 1) nextPosition = position;

      if (lastTime && cycleWidth && !wait.hover && !wait.touch && !wait.focus && now >= wait.until) {
        nextPosition += Math.min(now - lastTime, 40) * pixelsPerSecond / 1000;
        if (nextPosition >= cycleWidth) nextPosition %= cycleWidth;
        if (Math.abs(nextPosition - position) >= 1) gallery.scrollLeft = nextPosition;
      }

      lastTime = now;
      frame = window.requestAnimationFrame(animate);
    }

    function sync() {
      if (visible && !paused && !motion.matches) {
        if (!frame) {
          lastTime = 0;
          nextPosition = gallery.scrollLeft;
          frame = window.requestAnimationFrame(animate);
        }
      } else {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(gallery);
    motion.addEventListener('change', sync);

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      sizes.disconnect();
      motion.removeEventListener('change', sync);
    };
  }, [paused]);

  function waitAfterInteraction() {
    interruption.current.until = performance.now() + 1400;
  }

  function endTouch() {
    interruption.current.touch = false;
    waitAfterInteraction();
  }

  function startDrag(event) {
    dragged.current = false;
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    drag.current = { id: event.pointerId, x: event.clientX, left: event.currentTarget.scrollLeft };
  }

  function moveDrag(event) {
    if (drag.current?.id !== event.pointerId) return;
    const distance = event.clientX - drag.current.x;
    if (!dragged.current && Math.abs(distance) < 7) return;
    if (!dragged.current) {
      dragged.current = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      event.currentTarget.dataset.dragging = '';
    }
    event.currentTarget.scrollLeft = drag.current.left - distance;
  }

  function endDrag(event) {
    if (drag.current?.id !== event.pointerId) return;
    drag.current = null;
    delete event.currentTarget.dataset.dragging;
    if (dragged.current) waitAfterInteraction();
  }

  function preventDragClick(event) {
    if (!dragged.current || !event.detail) return;
    dragged.current = false;
    event.preventDefault();
    event.stopPropagation();
  }

  function cards(isCopy = false) {
    return moments.map((moment) => (
      <a
        className="moment"
        key={moment.image}
        href="#encomendar"
        tabIndex={isCopy ? -1 : undefined}
        onPointerDown={isCopy ? (event) => { if (event.pointerType === 'mouse') event.preventDefault(); } : undefined}
        onClick={(event) => choose(event, 'order', moment.type)}
      >
        <img src={photo(moment.image)} alt={isCopy ? '' : moment.alt} width="258" height="330" loading="lazy" decoding="async" draggable={false} />
        <span>{moment.title}</span>
      </a>
    ));
  }

  return (
    <section className="section wrap moments" id="momentos" aria-labelledby="moments-title">
      <div className="section-heading moments-heading" data-reveal="heading">
        <div><span className="eyebrow">Momentos & inspirações</span><h2 id="moments-title">Cada ocasião, <em>uma história.</em></h2></div>
        <div className="moment-links">
          <a className="text-link" href={links.instagram} target="_blank" rel="noopener noreferrer"><Icon name="instagram" size={18} /> Ver no Instagram</a>
          <button className="marquee-toggle" type="button" aria-controls="moment-gallery" onClick={() => setPaused(!paused)}>
            {paused ? 'Retomar movimento' : 'Pausar movimento'}
          </button>
        </div>
      </div>
      <div
        className="moment-strip"
        id="moment-gallery"
        ref={strip}
        role="region"
        aria-label="Galeria de momentos"
        tabIndex={0}
        data-reveal="image"
        onPointerEnter={(event) => { interruption.current.hover = event.pointerType === 'mouse'; }}
        onPointerLeave={(event) => {
          interruption.current.hover = false;
          if (!dragged.current) endDrag(event);
        }}
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
        onClickCapture={preventDragClick}
        onDragStart={(event) => event.preventDefault()}
        onTouchStart={() => { interruption.current.touch = true; }}
        onTouchEnd={endTouch}
        onTouchCancel={endTouch}
        onWheel={waitAfterInteraction}
        onFocusCapture={() => { interruption.current.focus = true; }}
        onBlurCapture={(event) => { interruption.current.focus = event.currentTarget.contains(event.relatedTarget); }}
      >
        <div className="moment-track">
          <div className="moment-group">{cards()}</div>
          <div className="moment-group moment-repeat" ref={repeat} aria-hidden="true">{cards(true)}</div>
        </div>
      </div>
    </section>
  );
}
