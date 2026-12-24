import { useEffect, useRef, useState } from 'react';

const leafShapes = [
  'M0 0C6-8 16-12 28-9C24 0 12 5 0 0Z',
  'M0 0C7-10 14-11 23-12C23-4 15 3 0 0Z',
  'M0 0C8-5 17-11 27-6C20 3 10 7 0 0Z',
];
const petalShapes = [
  'M0 0C-8-2-15-11-10-17C-7-21-2-20 0-16C4-21 9-20 12-16C16-9 8-2 0 0Z',
  'M0 0C-8-5-10-12-6-17C-2-22 6-19 8-14C12-7 6-2 0 0Z',
];
const flowerTints = ['branch-rose', 'branch-gold', 'branch-red', 'branch-white'];

function traceRoute(width, [heroEnd, collections, atelier, moments, order, footer]) {
  const compact = width <= 760;
  const inset = compact ? 8 : Math.max(23, (width - 1320) / 2 - 27);
  const left = inset;
  const right = width - inset;
  const reach = compact ? 15 : 51;
  const center = width / 2;
  const start = heroEnd - (compact ? 41 : 123);
  const firstTurn = collections + (compact ? 22 : 38);
  const atelierTurn = atelier - (compact ? 25 : 38);
  const galleryTurn = moments + (compact ? 25 : 43);
  const orderTurn = order + (compact ? 22 : 32);
  const end = footer - (compact ? 20 : 30);

  return [
    `M ${right - reach * .6} ${start}`,
    `C ${right + 7} ${start + 42} ${right - reach} ${firstTurn - 58} ${right - 3} ${firstTurn - 26}`,
    `C ${right + 7} ${firstTurn + 7} ${center + reach} ${firstTurn - 1} ${center - reach} ${firstTurn + 14}`,
    `S ${left - 5} ${firstTurn + 27} ${left + 2} ${firstTurn + 47}`,
    `C ${left + reach} ${firstTurn + 174} ${left - reach} ${atelierTurn - 106} ${left + 9} ${atelierTurn - 18}`,
    `C ${left + reach * 1.6} ${atelierTurn + 3} ${center - reach} ${atelierTurn - 4} ${center + reach} ${atelierTurn + 12}`,
    `S ${right + 1} ${atelierTurn + 25} ${right - 6} ${atelierTurn + 52}`,
    `C ${right - reach} ${atelierTurn + 196} ${right + reach / 2} ${galleryTurn - 126} ${right - 7} ${galleryTurn - 23}`,
    `C ${right - reach * 1.4} ${galleryTurn + 5} ${center + reach} ${galleryTurn - 2} ${center - reach * 1.15} ${galleryTurn + 14}`,
    `S ${left + 5} ${galleryTurn + 25} ${left + 3} ${galleryTurn + 48}`,
    `C ${left - reach * .48} ${galleryTurn + 202} ${left + reach} ${orderTurn - 175} ${left + 7} ${orderTurn - 26}`,
    `C ${left - 5} ${orderTurn + 4} ${center - reach} ${orderTurn - 4} ${center + reach} ${orderTurn + 15}`,
    `S ${right} ${orderTurn + 30} ${right - 6} ${orderTurn + 58}`,
    `C ${right - reach * 1.12} ${orderTurn + 224} ${right + reach * .82} ${end - 142} ${right - reach * .51} ${end - 43}`,
    `Q ${right - reach * .85} ${end + 6} ${right - reach * 2.3} ${end}`,
  ].join(' ');
}

function placeSprigs(stem, length, width) {
  const compact = width <= 760;
  const spacing = compact ? 78 : 91;
  const margin = compact ? 40 : Math.max(69, (width - 1320) / 2 + 19);
  const variation = [0, 13, -12, 6, -7, 17];
  const sprigs = [];

  for (let index = 0, at = 36; at < length - 11; index += 1, at += spacing + variation[index % variation.length]) {
    const { x, y } = stem.getPointAtLength(at);
    const ahead = stem.getPointAtLength(Math.min(length, at + 10));
    const angle = Math.atan2(ahead.y - y, ahead.x - x) * 180 / Math.PI;
    const nearEdge = x < margin || x > width - margin;
    const side = nearEdge ? (x < width / 2 ? 1 : -1) : (index % 2 ? -1 : 1);
    const size = compact ? (nearEdge ? .43 : .65) : (nearEdge ? .74 : .91);
    const scale = size + variation[index % variation.length] / 170;
    const blossom = index % 5 === 1 || index % 5 === 3;
    sprigs.push({ at: at / length, x, y, angle, side, scale, blossom, variety: index % 3, tint: flowerTints[index % flowerTints.length] });
  }
  return sprigs;
}

function Sprig({ at, x, y, angle, side, scale, blossom, variety, tint }) {
  const open = { '--sprig-at': at };
  const shape = leafShapes[variety];
  const petal = petalShapes[variety % 2];

  return (
    <g className="vine-sprig" data-flower={blossom ? tint : undefined} style={open} transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale} ${scale * side})`}>
      <path className="vine-twig" pathLength="1" d={blossom ? 'M0 0Q13-3 22-25M11-10Q21-13 33-11' : 'M0 0Q12-10 23-17'} />
      <g transform={blossom ? 'translate(10 -8) rotate(22) scale(.72)' : 'translate(22 -17) rotate(-31)'}>
        <path className="vine-leaf" pathLength="1" d={shape} fill="url(#vine-green)" />
        <path className="vine-vein" pathLength="1" d="M1 0Q10-3 20-7" />
      </g>
      <g transform="translate(7 -5) rotate(-65) scale(.7)">
        <path className="vine-leaf" pathLength="1" d={leafShapes[(variety + 1) % leafShapes.length]} fill="url(#vine-green)" />
      </g>
      {blossom && (
        <>
          <g transform={`translate(22 -25) rotate(${variety * 18})`} fill={`url(#${tint})`}>
            {[0, 72, 144, 216, 288].map((turn) => (
              <path key={turn} className="vine-petal" pathLength="1" transform={`rotate(${turn})`} d={petal} />
            ))}
            <circle className="vine-center" r="4" fill="#f1c395" />
            <circle className="vine-center" r="1.35" fill="#a96940" />
          </g>
          <path className="vine-petal vine-bud" pathLength="1" d="M32-11c-6-5 0-13 6-12 3 5 0 11-6 12Z" fill={`url(#${tint})`} />
        </>
      )}
    </g>
  );
}

export function GrowingBranch() {
  const artwork = useRef(null);
  const stem = useRef(null);
  const [sprigs, setSprigs] = useState([]);

  useEffect(() => {
    const svg = artwork.current;
    const path = stem.current;
    const site = svg.closest('#inicio');
    const elements = ['.hero', '#colecoes', '#atelier', '#momentos', '#encomendar', '.site-footer'].map((selector) => site.querySelector(selector));
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let metrics = [];
    let origin = 0;
    let frame = 0;

    function update() {
      frame = 0;
      if (!metrics.length || motion.matches) return;
      const scroll = window.scrollY - origin;
      const head = scroll + window.innerHeight * .72;
      const limit = document.documentElement.scrollHeight - window.innerHeight - 1;
      let progress = 0;

      if (head >= metrics.at(-1).y || window.scrollY >= limit) {
        progress = 1;
      } else if (scroll > 4 && head > metrics[0].y) {
        const next = metrics.findIndex(({ y }) => y >= head);
        const before = metrics[next - 1];
        const after = metrics[next];
        const ratio = (head - before.y) / (after.y - before.y);
        progress = before.at + (after.at - before.at) * ratio;
      }
      svg.style.setProperty('--vine-growth', progress.toFixed(5));
    }

    function queue() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    function measure() {
      if (motion.matches) return;
      const height = site.clientHeight;
      const width = site.clientWidth;
      const { top } = site.getBoundingClientRect();
      origin = top + window.scrollY;
      const anchors = elements.map((element, index) => {
        const rect = element.getBoundingClientRect();
        return (index === 0 ? rect.bottom : rect.top) - top;
      });
      svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
      path.setAttribute('d', traceRoute(width, anchors));
      const length = path.getTotalLength();
      if (!length) return;
      const samples = Math.ceil(length / 26);
      const minimumScrollStep = (length / samples) * (width <= 760 ? .34 : .20);
      let revealY = -Infinity;
      metrics = Array.from({ length: samples + 1 }, (_, index) => {
        const at = index / samples;
        // Even a level stretch needs its own scroll distance.
        revealY = Math.max(path.getPointAtLength(at * length).y, revealY + minimumScrollStep);
        return { at, y: revealY };
      });
      setSprigs(placeSprigs(path, length, width));
      queue();
    }

    const resize = new ResizeObserver(measure);
    resize.observe(site);
    elements.forEach((element) => resize.observe(element));
    measure();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', measure);
    motion.addEventListener('change', measure);
    return () => {
      window.cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', measure);
      motion.removeEventListener('change', measure);
    };
  }, []);

  return (
    <svg ref={artwork} className="growing-branch" fill="none" aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <linearGradient id="vine-green" x2="1" y2="1"><stop stopColor="#becb91" /><stop offset=".55" stopColor="#71915f" /><stop offset="1" stopColor="#355b43" /></linearGradient>
        <radialGradient id="branch-rose"><stop stopColor="#f4c0c6" /><stop offset=".67" stopColor="#da879d" /><stop offset="1" stopColor="#a74968" /></radialGradient>
        <radialGradient id="branch-gold"><stop stopColor="#fff2b5" /><stop offset=".61" stopColor="#f1c65a" /><stop offset="1" stopColor="#c38a2b" /></radialGradient>
        <radialGradient id="branch-red"><stop stopColor="#f5a49d" /><stop offset=".59" stopColor="#c94c54" /><stop offset="1" stopColor="#952838" /></radialGradient>
        <radialGradient id="branch-white"><stop stopColor="#fffef9" /><stop offset=".70" stopColor="#f8efdf" /><stop offset="1" stopColor="#d8c2aa" /></radialGradient>
      </defs>
      <path ref={stem} className="vine-stem" pathLength="1" />
      {sprigs.map((sprig) => <Sprig key={sprig.at} {...sprig} />)}
    </svg>
  );
}
