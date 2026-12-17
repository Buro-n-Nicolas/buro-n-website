import {useEffect, useRef, useState} from 'react';

// Het grondplan van project 1, opgetrokken uit zijn eigen lijnen: elke muur als punten,
// de nieuwe muren (variant 2 tegenover de bestaande toestand) in het Buro-N-blauw.
// Bestand: x, y, z (x10, int16) en een vlag per punt: 0 bestaand, 1 nieuw, 2 plan op de vloer.

const VS = `
attribute vec3 aPos; attribute float aFlag;
uniform float uAngle; uniform float uTilt; uniform float uAspect; uniform float uSweep; uniform float uScale;
uniform float uBuild; uniform float uBuildNew; uniform float uFloorIn;
varying vec3 vColor; varying float vAlpha;
uniform vec3 uLo; uniform vec3 uHi; uniform vec3 uNew; uniform vec3 uFloor;
void main() {
  float delay = (aPos.x + aPos.y * 0.6 + 0.8) * 0.32;
  float g = aFlag > 0.5 && aFlag < 1.5 ? uBuildNew : uBuild;
  float e = clamp((g - delay) / 0.45, 0.0, 1.0);
  e = 1.0 - pow(1.0 - e, 3.0);
  float zz = aFlag > 1.5 ? 0.0 : aPos.z * e;
  float c = cos(uAngle), s = sin(uAngle);
  vec3 p = vec3(aPos.x * c - aPos.y * s, aPos.x * s + aPos.y * c, zz);
  float ct = cos(uTilt), st = sin(uTilt);
  float sy = p.y * ct + p.z * st;
  float d = p.y * st - p.z * ct;
  float depth = 2.2 + d;
  vec2 xy = vec2(p.x, sy) / depth * uScale;
  gl_Position = vec4(xy.x / uAspect, xy.y - 0.12, 0.0, 1.0);
  float h = clamp(zz / 0.14, 0.0, 1.0);
  vec3 col = mix(uLo, uHi, h);
  float band = (1.0 - smoothstep(0.0, 0.08, abs(aPos.x - uSweep))) * step(0.999, uBuildNew);
  if (aFlag > 1.5) { col = uFloor; }
  if (aFlag > 0.5 && aFlag < 1.5) { col = uNew; }
  col = mix(col, vec3(0.1, 0.09, 0.08), band * 0.35);
  vColor = col;
  vAlpha = clamp(1.05 - (depth - 2.0) * 0.8, 0.35, 0.95);
  if (aFlag > 1.5) { vAlpha *= uFloorIn; } else { vAlpha *= smoothstep(0.0, 0.25, e); }
  gl_PointSize = (aFlag > 1.5 ? 1.4 : 1.9) * (2.4 / depth) * DPRV;
}`;

const FS = `
precision mediump float; varying vec3 vColor; varying float vAlpha;
void main() { vec2 d = gl_PointCoord - 0.5; if (dot(d, d) > 0.25) discard; gl_FragColor = vec4(vColor, vAlpha); }`;

// OKLCH-tokens als lineaire RGB voor de shader (bij de tokens in tokens.css).
const LO = [0.62, 0.58, 0.55];
const HI = [0.16, 0.14, 0.13];
const NEW = [0.74, 0.25, 0.18];
const FLOOR = [0.72, 0.69, 0.66];

export function PointCloud({src, label}: {src: string; label: string}) {
  const host = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [held, setHeld] = useState(false);
  const [ready, setReady] = useState(false);
  const heldRef = useRef(false);
  heldRef.current = held;

  useEffect(() => {
    const cv = canvas.current;
    const el = host.current;
    if (!cv || !el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) setHeld(true);
    const gl = cv.getContext('webgl', {antialias: true, premultipliedAlpha: false, alpha: true});
    if (!gl) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const mk = (type: number, code: string) => {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, code.replace('DPRV', dpr.toFixed(1)));
      gl.compileShader(sh);
      return sh;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, mk(gl.VERTEX_SHADER, VS));
    gl.attachShader(prog, mk(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    const u = (n: string) => gl.getUniformLocation(prog, n);
    gl.uniform3fv(u('uLo'), LO);
    gl.uniform3fv(u('uHi'), HI);
    gl.uniform3fv(u('uNew'), NEW);
    gl.uniform3fv(u('uFloor'), FLOOR);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    let count = 0;
    let raf = 0;
    let seen = false;
    let hover = false;
    let angle = -0.5;
    let tiltPointer = 0;
    let last = performance.now();
    let alive = true;
    let buildStart = -1;
    const BUILD_MS = 6000;

    const resize = () => {
      const r = cv.getBoundingClientRect();
      cv.width = Math.max(1, Math.round(r.width * dpr));
      cv.height = Math.max(1, Math.round(r.height * dpr));
      gl.viewport(0, 0, cv.width, cv.height);
      gl.uniform1f(u('uAspect'), cv.width / cv.height);
      gl.uniform1f(u('uScale'), 4.4 * Math.min(1, cv.width / cv.height / 1.5));
    };

    const setBuild = (ms: number) => {
      const k = Math.min(1, Math.max(0, ms / BUILD_MS));
      gl.uniform1f(u('uFloorIn'), Math.min(1, k / 0.12));
      gl.uniform1f(u('uBuild'), Math.min(1.6, (k / 0.6) * 1.6));
      gl.uniform1f(u('uBuildNew'), k < 0.55 ? 0 : Math.min(1.6, ((k - 0.55) / 0.45) * 1.6));
      if (k >= 1) { gl.uniform1f(u('uBuild'), 2.0); gl.uniform1f(u('uBuildNew'), 2.0); }
    };
    setBuild(reduce ? BUILD_MS : 0);

    const draw = (t: number) => {
      gl.uniform1f(u('uAngle'), angle);
      gl.uniform1f(u('uTilt'), 0.95 + tiltPointer);
      const sweep = ((t / 7000) % 1) * 1.4 - 0.7;
      gl.uniform1f(u('uSweep'), sweep);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.POINTS, 0, count);
    };

    const loop = (t: number) => {
      if (!alive) return;
      const dt = Math.min(64, t - last);
      last = t;
      const run = seen && !hover && !heldRef.current;
      if (!reduce && seen && buildStart < 0) buildStart = t;
      if (buildStart >= 0) setBuild(t - buildStart);
      if (run) angle += (dt / 120000) * Math.PI * 2;
      draw(run ? t : 2500);
      raf = requestAnimationFrame(loop);
    };

    fetch(src)
      .then((r) => r.arrayBuffer())
      .then((buf) => {
        if (!alive) return;
        const a = new Int16Array(buf);
        count = a.length / 4;
        const pos = new Float32Array(count * 3);
        const flag = new Float32Array(count);
        for (let i = 0; i < count; i++) {
          pos[i * 3] = a[i * 4] / 10000;
          pos[i * 3 + 1] = a[i * 4 + 1] / 10000;
          pos[i * 3 + 2] = a[i * 4 + 2] / 10000;
          flag[i] = a[i * 4 + 3];
        }
        const b1 = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, b1);
        gl.bufferData(gl.ARRAY_BUFFER, pos, gl.STATIC_DRAW);
        const lp = gl.getAttribLocation(prog, 'aPos');
        gl.enableVertexAttribArray(lp);
        gl.vertexAttribPointer(lp, 3, gl.FLOAT, false, 0, 0);
        const b2 = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, b2);
        gl.bufferData(gl.ARRAY_BUFFER, flag, gl.STATIC_DRAW);
        const lf = gl.getAttribLocation(prog, 'aFlag');
        gl.enableVertexAttribArray(lf);
        gl.vertexAttribPointer(lf, 1, gl.FLOAT, false, 0, 0);
        resize();
        setReady(true);
        raf = requestAnimationFrame(loop);
      })
      .catch(() => {});

    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
    });
    io.observe(el);
    const ro = new ResizeObserver(resize);
    ro.observe(cv);
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tiltPointer = ((e.clientY - r.top) / r.height - 0.5) * 0.08;
    };
    const enter = () => (hover = true);
    const leave = () => (hover = false);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerenter', enter);
    el.addEventListener('pointerleave', leave);
    el.addEventListener('focusin', enter);
    el.addEventListener('focusout', leave);
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerenter', enter);
      el.removeEventListener('pointerleave', leave);
      el.removeEventListener('focusin', enter);
      el.removeEventListener('focusout', leave);
    };
  }, [src]);

  return (
    <figure ref={host} className="hero__visual stock" data-loop>
      <section className="cloud">
        <canvas ref={canvas} role="img" aria-label={label} />
        {!ready && (
          <img className="cloud__fallback" src="/img/project-1-plan-nieuw.png" alt="" aria-hidden="true" width={2021} height={1698} />
        )}
      </section>
      <p className="callout callout--a" aria-hidden="true">
        <span>Verbouwing woonhuis, Aalter</span>
        <b>Grondplan variant 2</b>
      </p>
      <p className="callout callout--b callout--new" aria-hidden="true">
        <span>Nieuw tegenover bestaand</span>
        <b>Nieuwe muren in koraal</b>
      </p>
      <figcaption className="cloud__bar">
        <span>Opgetrokken uit het plan zelf, één draai per twee minuten</span>
        <button type="button" onClick={() => setHeld((v) => !v)} aria-pressed={held}>
          {held ? 'Afspelen' : 'Pauzeren'}
        </button>
      </figcaption>
    </figure>
  );
}
