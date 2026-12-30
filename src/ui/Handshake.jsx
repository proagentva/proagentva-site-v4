// Saif's handshake kit: two photographic poses, cut out and moved with the
// scroll. `poseHandshake(svg, p)` sets the picture for progress p, 0 to 1:
// the hands come in, meet in a flash of light at 0.53, shake and settle.
const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };

export function poseHandshake(svg, p) {
  const el = (k) => svg.querySelector(`[data-h=${k}]`);
  const move = (k, v) => el(k).setAttribute("transform", v), alpha = (k, v) => el(k).setAttribute("opacity", v);
  const reach = ease(p / 0.57), close = ease((p - 0.4) / 0.17), lift = 34 * Math.sin(Math.PI * reach);
  move("robot", `translate(${-315 + 378 * reach + 170 * close} ${-lift + 18 * close}) rotate(${6 * (1 - reach) + 3 * close} 240 490)`);
  const human = `translate(${345 - 287 * reach - 219 * close} ${lift - 5 * close}) rotate(${-5 * (1 - reach) - 4 * close} 1240 490)`;
  move("human", human); move("thumb", human);
  const met = p >= 0.531 ? 1 : 0;
  alpha("open", 1 - met); alpha("closed", met);
  const t = clamp((p - 0.56) / 0.4), shake = -Math.sin(t * 3 * Math.PI) * Math.sin(Math.PI * t) * 63;
  move("closed", `translate(768 ${512 + shake}) rotate(${-shake * 0.032}) scale(${0.86 + 0.105 * ease((p - 0.56) / 0.44)}) translate(-768 -512)`);
  const flash = Math.exp(-(((p - 0.531) / 0.029) ** 2));
  alpha("light", flash); move("light", `translate(763 477) scale(${0.65 + 0.35 * flash})`);
}

export default function Handshake() {
  const pose = <image width="1536" height="1024" href="/hands/reach.webp" />;
  return (
    <svg className="shake" viewBox="0 182 1536 660" aria-hidden="true">
      <defs>
        <clipPath id="hc-hand"><path d="M686 0H1536V1024H686Z" /></clipPath>
        <clipPath id="hc-metal"><path d="M0 600L167 575 196 567 252 571 265 590 414 626 431 624 511 671Q550 687 560 646L552 626 580 642Q611 653 623 620L618 598 599 576 636 597Q681 594 666 555L648 527 618 495 657 514Q696 510 665 465L619 427 566 406 500 390 415 376 469 349Q531 327 522 278L508 270 456 291 412 305 360 336 293 377 264 409 223 408 202 388 0 330Z" /></clipPath>
        <clipPath id="hc-tip"><path d="M997 364Q977 343 944 337C903 327 874 280 889 260Q900 242 921 261L950 278 990 291 1059 319 1120 373 1080 429Z" /></clipPath>
        <radialGradient id="hc-glow"><stop stopColor="#fff" /><stop offset=".28" stopColor="#ccf4ff" stopOpacity=".94" /><stop offset=".6" stopColor="#40a4ff" stopOpacity=".55" /><stop offset="1" stopColor="#0072df" stopOpacity="0" /></radialGradient>
      </defs>
      <g data-h="open" opacity="0">
        <g data-h="human" clipPath="url(#hc-hand)">{pose}</g>
        <g data-h="robot" clipPath="url(#hc-metal)">{pose}</g>
        <g data-h="thumb" clipPath="url(#hc-tip)">{pose}</g>
      </g>
      <image data-h="closed" width="1536" height="1024" href="/hands/grip.webp" transform="translate(768 512) scale(.965) translate(-768 -512)" />
      <g data-h="light" opacity="0" fill="url(#hc-glow)"><ellipse rx="470" ry="360" /><ellipse rx="620" ry="14" /><ellipse rx="220" ry="76" /></g>
    </svg>
  );
}
