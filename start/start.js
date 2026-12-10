/* Uni-Kon.net – Startbildschirm
   „Willkommen“ in einem Lichtring. Wischen kippt den Ring zur Bühne, über der die Bereiche der App
   als Bildschirmseiten schweben. Antippen/„Öffnen“ vergrößert die Seite und wechselt in den echten Bereich.
   three.js (vendor/three) wird nur geladen und gezeichnet, solange der Startbildschirm offen ist. */
(() => {
const host = document.getElementById('intro');
if (!host) return;
const root = document.documentElement;
// die App selbst (wird ggf. erst nach diesem Skript eingelesen)
const shellEl = () => document.querySelector('.shell');

const MODES = [
  { id: 'convert', name: 'Umwandeln', desc: 'Fotos, Word, Excel, Text und Markdown in eine PDF verwandeln.', icon: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>' },
  { id: 'edit', name: 'Bearbeiten', desc: 'Text in PDFs ändern, Seiten zusammenfügen, teilen, drehen und exportieren.', icon: '<path d="M4 7h10M4 12h7M4 17h10"/><circle cx="17" cy="7" r="2"/><circle cx="14" cy="12" r="2"/><circle cx="17" cy="17" r="2"/>' },
  { id: 'md', name: 'Markdown', desc: 'Markdown schreiben und als PDF, Word oder Webseite speichern.', icon: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 15V9l2.5 3L12 9v6M16 9v6M14 13l2 2 2-2"/>' },
  { id: 'scan', name: 'Scannen', desc: 'Dokumente abfotografieren und als durchsuchbare PDF sichern.', icon: '<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2"/><circle cx="12" cy="12" r="3"/>' },
  { id: 'video', name: 'Video', desc: 'Videos und Ton in MP3, MP4, MOV, WebM und mehr umwandeln.', icon: '<rect x="2.5" y="5" width="15" height="14" rx="2.5"/><path d="m17.5 10 4-2.5v9l-4-2.5"/><path d="M8.5 9.5v5l4-2.5z"/>' }
];
const ICON = {
  replay: '<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  left: '<path d="M15 18l-6-6 6-6"/>', right: '<path d="M9 18l6-6-6-6"/>', arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>'
};
const svg = (d, w = 1.8) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;

host.setAttribute('aria-label', 'Willkommen bei Uni-Kon.net');
host.innerHTML = `
<canvas id="ik-space" aria-hidden="true"></canvas>
<section id="ik-splash" class="ik-layer" aria-label="Willkommen">
  <div class="ik-hello">
    <img class="ik-logo" src="icons/icon-192.png" data-app-icon="icon-192.png" alt="">
    <h1 class="ik-welcome ik-display" aria-label="Willkommen"></h1>
    <p class="ik-sub">bei Uni-Kon.net</p>
  </div>
  <button class="ik-hint" type="button" aria-label="Weiter zur Auswahl">
    <span class="ik-hint-in">
      <span class="ik-trail" aria-hidden="true"></span>
      <b><span class="ik-touch">einfach wischen</span><span class="ik-mouse">einfach scrollen</span></b>
    </span>
  </button>
</section>
<div id="ik-picker" class="ik-layer" role="group" aria-label="Bereich wählen">
  <div class="ik-pill">
    <img src="icons/icon-192.png" data-app-icon="icon-192.png" alt="">
    <strong>Uni-Kon<span>.net</span></strong>
    <button class="ik-iconbtn" type="button" data-ik="replay" aria-label="Begrüßung noch einmal zeigen" title="Begrüßung noch einmal zeigen">${svg(ICON.replay)}</button>
    <button class="ik-iconbtn" type="button" data-ik="gear" aria-label="Einstellungen öffnen" title="Einstellungen">${svg(ICON.gear)}</button>
  </div>
  <div class="ik-ask">
    <h2 class="ik-display">Was möchtest du tun?</h2>
    <p>Wähle einen Bereich – per Klick, mit den Pfeiltasten oder dem Mausrad.</p>
  </div>
  <div class="ik-stage">
    <button class="ik-iconbtn ik-nav ik-prev" type="button" data-ik="prev" aria-label="Vorheriger Bereich">${svg(ICON.left, 2)}</button>
    <div class="ik-deck" role="list"></div>
    <div class="ik-rail" aria-hidden="true"></div>
    <button class="ik-iconbtn ik-nav ik-next" type="button" data-ik="next" aria-label="Nächster Bereich">${svg(ICON.right, 2)}</button>
  </div>
  <div class="ik-caption">
    <ul class="ik-modelist"></ul>
    <p class="ik-mode"></p>
    <p class="ik-desc"></p>
    <button class="ik-open" type="button" data-ik="open">Öffnen ${svg(ICON.arrow, 2.2)}</button>
    <div class="ik-dots"></div>
  </div>
</div>
<div id="ik-opened" hidden><div class="ik-zoom"><img alt=""></div></div>`;

if (window.AppIcon) AppIcon.apply(AppIcon.current());   // Logos im Startbildschirm = gewähltes App-Symbol
const q = sel => host.querySelector(sel);
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const darkMQ = matchMedia('(prefers-color-scheme: dark)');
const wideMQ = matchMedia('(min-width: 1000px) and (min-height: 560px)');
const appTheme = () => root.getAttribute('data-theme') || (darkMQ.matches ? 'dark' : 'light');
const shot = id => `start/shots/${id}-${appTheme()}.webp`;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const ease = t => 1 - Math.pow(1 - t, 3);
const CARD_RATIO = 390 / 700;   // Bildschirmfoto oben angeschnitten: größer und besser lesbar
const TILT = 1.34;              // so weit kippt der Ring nach hinten (Bogenmaß)
// Maße der Bühne, von Karussell und Partikeln gemeinsam genutzt
const geo = { cardW: 234, cardH: 420, ringR: 190, ringX: 0, ringY: 0, sel: 0, hover: 0 };

q('.ik-welcome').innerHTML = [...'Willkommen'].map((c, i) => `<span aria-hidden="true" style="animation-delay:${0.35 + i * 0.045}s">${c}</span>`).join('');

/* ---------- Partikel-Szene (WebGL): Ring -> Bühne ---------- */
let scene3d = null, sceneJob = null;
// pro Bild: zuerst das Karussell aus der Wischposition setzen, dann den Ring im selben Bild zeichnen
const hooks = { tick: null };
function makeScene(){
  if (!window.THREE) return null;
  let back;
  try { back = new THREE.WebGLRenderer({ canvas: q('#ik-space'), antialias: false, alpha: true, powerPreference: 'high-performance' }); } catch (e) { return null; }
  const small = Math.min(innerWidth, innerHeight) < 700;
  const PR = Math.min(devicePixelRatio || 1, small ? 1.5 : 2);   // weiche Lichtpunkte brauchen keine volle Auflösung
  back.setPixelRatio(PR);
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 120);
  const N = small ? 14000 : 24000;
  const a = new Float32Array(N * 3), kind = new Float32Array(N), rnd = new Float32Array(N);
  let seed = 7;
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const gauss = () => Math.sqrt(-2 * Math.log(rand() + 1e-9)) * Math.cos(2 * Math.PI * rand());
  for (let i = 0; i < N; i++) {
    // kind: 0 = Ringkante, 1 = äußere zweite Bahn auf der Bühne, 2 = Dunst / Funken
    const th = rand() * Math.PI * 2, k = rand();
    let r, z, kd;
    if (k < 0.62) { kd = 0; r = 2.1 + gauss() * 0.055 + (rand() < 0.22 ? Math.pow(rand(), 2.2) * 0.7 : 0); z = gauss() * 0.08; }
    else if (k < 0.8) { kd = 1; r = 2.1 + gauss() * 0.07 + (rand() < 0.2 ? Math.pow(rand(), 2) * 0.5 : 0); z = gauss() * 0.08; }
    else { kd = 2; r = 2.1 * Math.sqrt(rand()) * 0.95; z = gauss() * 0.4; }
    a[i * 3] = Math.cos(th) * r; a[i * 3 + 1] = Math.sin(th) * r; a[i * 3 + 2] = z;
    kind[i] = kd; rnd[i] = rand();
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(a, 3));
  g.setAttribute('aK', new THREE.BufferAttribute(kind, 1));
  g.setAttribute('aR', new THREE.BufferAttribute(rnd, 1));
  const uni = { uTime: { value: 0 }, uMix: { value: 0 }, uSpin: { value: 0 }, uSel: { value: 0 }, uScaleA: { value: 1 }, uScaleB: { value: 1.5 }, uPR: { value: PR }, uDrift: { value: 0 } };
  const vertexShader = `
    attribute float aK, aR;
    uniform float uTime, uMix, uSpin, uSel, uScaleA, uScaleB, uPR, uDrift;
    varying vec3 vCol; varying float vA;
    void main(){
      // jedes Teilchen startet etwas versetzt – so zieht der Ring beim Kippen Lichtschweife
      float t = smoothstep(0.0, 1.0, clamp(uMix * 1.35 - aR * 0.35, 0.0, 1.0));
      vec3 p = position;
      float th = atan(p.y, p.x);
      // auf der Bühne zieht sich das Band zusammen; die Welle steht still, der Ring dreht nur mit den Seiten
      float r0 = 2.1 + (length(p.xy) - 2.1) * mix(1.0, 0.42, t);
      float rr = r0 * (1.0 + mix(0.03, 0.01, t) * sin(th * 7.0 + uTime * 1.3 * (1.0 - t) + aR * 5.0));
      float th2 = th + uDrift + uSpin + (rr - 2.1) * 0.25 - uSel * t;
      float outer = step(0.5, aK) * step(aK, 1.5);
      th2 += outer * t * (-2.0 * uDrift - 2.0 * uSpin);
      rr *= mix(1.0, 1.09, outer * t);
      vec3 q = vec3(cos(th2) * rr, sin(th2) * rr, p.z * mix(1.0, 0.32, t));
      float spark = step(1.5, aK);
      float rise = mix(fract(uTime * (0.05 + aR * 0.06) + aR * 7.0), 0.5 + 0.5 * sin(uTime * (0.35 + aR * 0.4) + aR * 31.0), t);
      vec3 sp = vec3(cos(th2) * (1.2 + aR * 1.2), sin(th2) * (1.2 + aR * 1.2), 0.0);
      q = mix(q, mix(q, sp, t), spark);
      float tilt = mix(0.0, -${TILT.toFixed(2)}, t);
      float sc = mix(uScaleA, uScaleB, t);
      vec3 m = q * sc;
      m = vec3(m.x, m.y * cos(tilt) - m.z * sin(tilt), m.y * sin(tilt) + m.z * cos(tilt));
      float zn = m.z / (2.1 * sc);
      m.y += spark * t * rise * 0.6 * sc;
      // auf der Bühne: jedes Teilchen schwebt nur sanft auf und ab
      float bob = sin(uTime * (0.7 + aR * 0.9) + aR * 47.0) * (0.012 + aR * 0.02) + 0.012 * sin(uTime * 0.8 + th * 2.0) * sin(uTime * 0.53);
      m.y += bob * t * (1.0 - spark) * sc;
      vec4 mv = modelViewMatrix * vec4(m, 1.0);
      gl_Position = projectionMatrix * mv;
      float depth = -mv.z;
      gl_PointSize = (1.5 + aR * 2.4) * mix(1.0, 0.95, t) * uPR * (7.0 / max(depth, 0.5));
      vec3 blue = vec3(0.31, 0.49, 1.0), cyan = vec3(0.37, 0.83, 1.0), coral = vec3(1.0, 0.42, 0.29);
      vec3 c = mix(blue, cyan, 0.5 + 0.5 * sin(th2 + 1.2));
      c = mix(c, coral, smoothstep(0.45, 1.0, 0.5 + 0.5 * sin(th2 - 2.2)) * 0.9);
      vCol = mix(c, mix(cyan, vec3(1.0), 0.3), spark * t * 0.6);
      float a0 = 0.55 + 0.45 * aR;
      float aOuter = mix(1.0, 0.45, outer * t);
      float twinkle = 0.5 + 0.5 * sin(uTime * (0.9 + aR * 1.3) + aR * 19.0);
      float aSpark = mix(1.0, twinkle * (1.0 - rise * 0.6) * 0.6 * step(aR, 0.3), spark * t);
      float backDim = mix(1.0, 0.5 + 0.5 * smoothstep(-0.9, 0.4, zn), t * (1.0 - spark));
      vA = a0 * aOuter * aSpark * backDim;
    }`;
  const fragmentShader = `
    precision mediump float;
    varying vec3 vCol; varying float vA;
    void main(){
      float d = length(gl_PointCoord - 0.5);
      float a = smoothstep(0.5, 0.0, d);
      gl_FragColor = vec4(vCol * a, a * vA);
    }`;
  const scene = new THREE.Scene();
  scene.add(new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: uni, vertexShader, fragmentShader, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })));
  // ferne Sterne
  const SN = 1200, sp = new Float32Array(SN * 3);
  for (let i = 0; i < SN; i++) { sp[i * 3] = (rand() - 0.5) * 80; sp[i * 3 + 1] = (rand() - 0.5) * 60; sp[i * 3 + 2] = -30 - rand() * 40; }
  const sgeo = new THREE.BufferGeometry(); sgeo.setAttribute('position', new THREE.BufferAttribute(sp, 3));
  const stars = new THREE.Points(sgeo, new THREE.PointsMaterial({ color: 0xaab8ff, size: 0.12, transparent: true, opacity: 0.7, depthWrite: false }));
  scene.add(stars);

  let drift = 0, starRot = 0, mix = 0, prevMix = 0, spin = 0, ptrX = 0, ptrY = 0, running = false, last = 0, time = 0, raf = 0;
  let W = 1, H = 1, offAx = 0, offAy = 0, offBx = 0, offBy = 0;
  const DIST = 6.4;
  const pxPerUnit = () => H / (2 * Math.tan(25 * Math.PI / 180) * DIST);
  // Ring genau um „Willkommen“; Bühne dort, wo das Karussell sie braucht
  function fit(){
    const h1 = q('.ik-welcome');
    if (h1 && h1.offsetParent) {
      const hello = h1.closest('.ik-hello'), keep = hello.style.transform;
      hello.style.transform = 'none';
      const r = h1.getBoundingClientRect();
      hello.style.transform = keep;
      offAx = 0; offAy = H / 2 - (r.top + r.height / 2);
      const want = clamp(Math.max(r.width * 0.6, 120), 120, Math.min(W * 0.48, H * 0.4));
      uni.uScaleA.value = (want / pxPerUnit()) / 2.1;
    }
    offBx = W / 2 - geo.ringX; offBy = H / 2 - geo.ringY;
    uni.uScaleB.value = (geo.ringR / pxPerUnit()) / 2.1;
  }
  function resize(){
    W = innerWidth; H = innerHeight;
    back.setSize(W, H, false);
    camera.aspect = W / H;
    fit();
  }
  addEventListener('resize', resize); resize();
  addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; ptrX = e.clientX / innerWidth * 2 - 1; ptrY = e.clientY / innerHeight * 2 - 1; });
  function frame(now){
    raf = 0;
    if (!running) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (!reduce.matches) time += dt;
    if (hooks.tick) hooks.tick();
    const e = ease(mix), kick = Math.sin(Math.min(1, mix) * Math.PI);
    const dm = Math.abs(mix - prevMix) / Math.max(dt, 0.001); prevMix = mix;
    if (!reduce.matches) spin += dt * Math.min(dm, 3) * 0.9;
    // Startbild dreht langsam; auf der Bühne dreht der Ring nur genau mit den Seiten
    if (!reduce.matches) { drift += dt * 0.12 * (1 - e); starRot += dt * 0.004 * (1 - e); }
    uni.uDrift.value = drift; uni.uTime.value = time; uni.uMix.value = mix; uni.uSpin.value = spin; uni.uSel.value = geo.sel;
    camera.fov = 50 + kick * 6;
    camera.position.set(ptrX * 0.18 * (1 - e * 0.6), -ptrY * 0.12, DIST - kick * 0.8);
    camera.lookAt(ptrX * 0.18 * (1 - e * 0.6), 0, 0);
    camera.setViewOffset(W, H, offAx + (offBx - offAx) * e, offAy + (offBy - offAy) * e, W, H);
    camera.updateProjectionMatrix();
    stars.rotation.z = starRot;
    back.render(scene, camera);
    raf = requestAnimationFrame(frame);
  }
  function run(on){
    if (on === running) return;
    running = on;
    if (on) { last = performance.now(); raf = requestAnimationFrame(frame); }
    else if (raf) { cancelAnimationFrame(raf); raf = 0; }
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) run(false); else if (isOpen()) run(true); });
  // Wo liegt ein Punkt der Ringebene auf dem Bildschirm? (Endzustand, ohne Parallaxe; h = Höhe über der Ebene)
  const pcam = new THREE.PerspectiveCamera(50, 1, 0.1, 120), v3 = new THREE.Vector3();
  function projectPlane(px, py, h = 0){
    pcam.aspect = W / H; pcam.position.set(0, 0, DIST); pcam.lookAt(0, 0, 0);
    pcam.setViewOffset(W, H, offBx, offBy, W, H); pcam.updateProjectionMatrix();
    const sc = uni.uScaleB.value, qy = py * 2.1 * sc, qz = h * 2.1 * sc;
    v3.set(px * 2.1 * sc, qy * Math.cos(-TILT) - qz * Math.sin(-TILT), qy * Math.sin(-TILT) + qz * Math.cos(-TILT));
    const z = v3.z;
    v3.project(pcam);
    return { x: (v3.x + 1) / 2 * W, y: (1 - v3.y) / 2 * H, s: 1 / (DIST - z) };
  }
  return {
    setMix(v){ mix = clamp(v, 0, 1); },
    get mix(){ return mix; },
    get running(){ return running; },
    fit, projectPlane, run
  };
}
function loadThree(){
  if (window.THREE) return Promise.resolve();
  return new Promise(res => {
    const s = document.createElement('script');
    s.src = 'vendor/three/three.min.js';
    s.onload = s.onerror = () => res();
    document.head.appendChild(s);
  });
}
function ensureScene(){
  if (!sceneJob) sceneJob = loadThree().then(() => {
    scene3d = makeScene();
    if (!scene3d) { q('#ik-space').style.background = 'radial-gradient(90% 60% at 50% 35%,#16245a 0%,#04060c 70%)'; return; }
    scene3d.setMix(revealed ? 1 : 0);
    if (isOpen()) scene3d.run(true);
    sizeCards();
  });
  return sceneJob;
}

/* ---------- Übergänge ---------- */
let tween = 0;
function animateMix(to, ms, done){
  cancelAnimationFrame(tween);
  if (!scene3d) { done && done(); return; }
  const from = scene3d.mix, t0 = performance.now();
  const step = now => {
    const k = reduce.matches ? 1 : clamp((now - t0) / ms, 0, 1);
    scene3d.setMix(from + (to - from) * (to > from ? ease(k) : 1 - Math.pow(1 - k, 2)));
    if (k < 1) tween = requestAnimationFrame(step); else done && done();
  };
  tween = requestAnimationFrame(step);
}
const splash = q('#ik-splash'), hello = q('.ik-hello'), picker = q('#ik-picker'), hint = q('.ik-hint');
let revealed = false;
const isOpen = () => root.classList.contains('intro-open');
function setDrag(dy){
  const p = clamp(Math.abs(dy) / (innerHeight * 0.5), 0, 1);
  hello.style.transform = `perspective(700px) translateY(${dy * 0.3}px) rotateX(${p * 40}deg) scale(${1 - p * 0.12})`;
  hello.style.opacity = String(1 - p * 1.3);
  hint.style.opacity = String(1 - p * 2);
  if (scene3d) scene3d.setMix(p * 0.45);
}
function showPicker(animate){
  picker.style.opacity = '';
  picker.classList.add('ik-on');
  picker.classList.toggle('ik-enter', !!animate);
  splash.hidden = true;
  sizeCards();
  q('.ik-open').focus({ preventScroll: true });
}
function reveal(){
  if (revealed) return;
  revealed = true;
  hello.style.transition = 'transform .8s cubic-bezier(.5,0,.2,1), opacity .5s ease';
  hello.style.transform = 'perspective(700px) translateY(-6vh) rotateX(70deg) scale(.8)';
  hello.style.opacity = '0';
  hint.style.transition = 'opacity .3s'; hint.style.opacity = '0';
  splash.style.pointerEvents = 'none';
  animateMix(1, 2000);
  setTimeout(() => showPicker(true), reduce.matches ? 0 : 1000);
}
function resetSplash(){
  revealed = false;
  picker.classList.remove('ik-on', 'ik-enter');
  splash.hidden = false; splash.style.pointerEvents = '';
  [hello, hint].forEach(el => { el.style.transition = 'none'; el.style.transform = ''; el.style.opacity = ''; });
  void hello.offsetWidth;
  splash.querySelectorAll('.ik-welcome span, .ik-logo, .ik-sub, .ik-hint-in, .ik-trail').forEach(el => { el.style.animation = 'none'; void el.offsetWidth; el.style.animation = ''; });
}
function replay(){
  resetSplash();
  animateMix(0, 1400);
  scene3d && scene3d.fit();
}
// Wischen: in beide Richtungen, mit Finger, Maus, Mausrad oder Tastatur
{
  let y0 = null, t0 = 0, dy = 0;
  // Tippen auf „einfach wischen“ öffnet direkt (Pointer-Capture würde den Klick sonst schlucken)
  splash.addEventListener('pointerdown', e => { if (revealed || e.target.closest('.ik-hint')) return; y0 = e.clientY; t0 = performance.now(); dy = 0; splash.setPointerCapture(e.pointerId); hello.style.transition = 'none'; hint.style.transition = 'none'; });
  splash.addEventListener('pointermove', e => { if (y0 === null) return; dy = e.clientY - y0; setDrag(dy); });
  const end = () => {
    if (y0 === null) return;
    const v = Math.abs(dy) / Math.max(1, performance.now() - t0);
    y0 = null;
    if (Math.abs(dy) > innerHeight * 0.12 || (Math.abs(dy) > 30 && v > 0.45)) reveal();
    else {
      hello.style.transition = 'transform .5s cubic-bezier(.2,.8,.2,1), opacity .4s'; hint.style.transition = 'opacity .4s';
      setDrag(0); hello.style.transform = ''; hello.style.opacity = ''; hint.style.opacity = '';
      animateMix(0, 500);
    }
  };
  splash.addEventListener('pointerup', end); splash.addEventListener('pointercancel', end);
  let wheel = 0;
  splash.addEventListener('wheel', e => { wheel += e.deltaY; if (Math.abs(wheel) > 60) { wheel = 0; reveal(); } }, { passive: true });
  hint.addEventListener('click', reveal);
}

/* ---------- Die App-Seiten über dem Ring ---------- */
const stage = q('.ik-stage'), rail = q('.ik-rail'), deck = q('.ik-deck');
const iconSvg = m => svg(m.icon);
rail.innerHTML = MODES.map(() => '<div class="ik-slide"></div>').join('');
deck.innerHTML = MODES.map((m, i) => `
  <div class="ik-card" role="listitem">
    <div class="ik-lift" style="animation-delay:${0.15 + i * 0.09}s">
      <div class="ik-unit">
        <span class="ik-halo" aria-hidden="true"></span>
        <div class="ik-bob" style="animation-delay:${-i * 1.3}s">
          <button class="ik-device" type="button" data-i="${i}" aria-label="${m.name} öffnen">
            <img data-shot="${m.id}" alt="" decoding="async">
            <span class="ik-shade"></span>
          </button>
        </div>
      </div>
    </div>
  </div>`).join('');
q('.ik-dots').innerHTML = MODES.map((m, i) => `<button type="button" data-i="${i}" aria-label="${m.name}"></button>`).join('');
q('.ik-modelist').innerHTML = MODES.map((m, i) => `<li><button type="button" data-i="${i}">${iconSvg(m)}<b>${m.name}</b></button></li>`).join('');
const devices = [...deck.querySelectorAll('.ik-device')], cards = [...deck.querySelectorAll('.ik-card')], slides = [...rail.querySelectorAll('.ik-slide')];
const shades = devices.map(d => d.querySelector('.ik-shade'));
const last = cards.map(() => ({ shade: -1, z: -1, tab: -2 }));
const dots = [...q('.ik-dots').children], listBtns = [...q('.ik-modelist').querySelectorAll('button')];
const prevBtn = q('[data-ik="prev"]'), nextBtn = q('[data-ik="next"]');
let box = { left: 0, top: 0 }, slideW = 1, lastScroll = -1;
let shotsSet = false;
function applyShots(){ shotsSet = true; deck.querySelectorAll('img[data-shot]').forEach(img => { img.src = shot(img.dataset.shot); }); }
darkMQ.addEventListener('change', () => { if (shotsSet) applyShots(); });
new MutationObserver(() => { if (shotsSet) applyShots(); }).observe(root, { attributes: true, attributeFilter: ['data-theme'] });

let active = -1;
// ohne WebGL: Ring als einfache Ellipse annähern
const projectPlane = (px, py, h = 0) => scene3d ? scene3d.projectPlane(px, py, h)
  : { x: geo.ringX + geo.ringR * px, y: geo.ringY - geo.ringR * (0.23 * py + 0.97 * h), s: 1 / (6.4 + 2 * py) };
const projectRing = theta => projectPlane(Math.cos(theta), Math.sin(theta));
// Bahn der Seiten: ein kleinerer Kreis innerhalb des Rings, angehoben um geo.hover – alle Seiten schweben
// knapp über dem Ring, der Lichtring liegt komplett darunter und läuft nie durch eine Seite.
const PATH = { wide: { c: 0.76, r: 0.7, step: Math.PI / 2 }, phone: { c: 0.89, r: 0.85, step: 1.2 } };
const pathPoint = (th, P) => projectPlane(P.r * Math.cos(th), P.c + P.r * Math.sin(th), geo.hover);
function sizeCards(){
  if (!isOpen()) return;     // die Auswahl ist auch unsichtbar schon ausgelegt – der Ring fliegt dorthin
  const r = stage.getBoundingClientRect(), wide = wideMQ.matches;
  if (!r.height) return;
  const P = wide ? PATH.wide : PATH.phone;
  const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  // Die vordere Seite schwebt so hoch, dass ihr Fuß knapp über dem hinteren Bogen liegt.
  const below = cH => {
    geo.ringR = wide ? clamp(r.width * 0.3, 220, 420) : Math.min(cH * CARD_RATIO * 0.9, innerWidth * 0.48);
    geo.ringX = cx; geo.ringY = cy;
    scene3d && scene3d.fit();
    const backArc = projectRing(Math.PI / 2).y - geo.ringR * 0.05 - (wide ? 22 : 12);
    const y0 = projectPlane(0, P.c - P.r, 0).y, y1 = projectPlane(0, P.c - P.r, 0.5).y;
    geo.hover = Math.max(0, 0.5 * (y0 - backArc) / (y0 - y1));
    const foot = projectPlane(0, P.c - P.r, geo.hover).y - cy, arc = projectRing(-Math.PI / 2).y - cy + geo.ringR * 0.07;
    return { foot, arc };
  };
  let cardH = wide ? clamp(r.height * 0.56, 300, 560) : clamp(Math.min(r.height * 0.95, innerWidth * 0.74 / CARD_RATIO), 240, 640);
  const avail = r.height - (wide ? 60 : 40);
  for (let k = 0; k < 3; k++) {
    const b = below(cardH), need = cardH + b.arc - b.foot;
    if (need > avail) cardH = Math.max(wide ? 300 : 240, cardH * avail / need);
  }
  const fb = below(cardH);
  const cardW = cardH * CARD_RATIO;
  geo.cardW = cardW; geo.cardH = cardH;
  host.style.setProperty('--cardH', cardH + 'px');
  host.style.setProperty('--cardW', cardW + 'px');
  host.style.setProperty('--slideW', Math.round(cardW * (wide ? 1 : 0.74)) + 'px');
  box = deck.getBoundingClientRect(); slideW = slides[0] ? slides[0].offsetWidth || 1 : 1;
  // Gruppe (Seite oben, vorderer Bogen unten) senkrecht mittig in die Bühne
  geo.ringY = cy - (fb.foot - cardH + fb.arc) / 2 + 3;
  scene3d && scene3d.fit();
  update();
}
function update(){
  const wide = wideMQ.matches, PP = wide ? PATH.wide : PATH.phone;
  lastScroll = rail.scrollLeft;
  const pos = lastScroll / slideW;                     // fortlaufende Auswahl (0 … 4)
  geo.sel = pos * PP.step;                             // der Ring dreht genau mit den Seiten mit
  const F = pathPoint(-Math.PI / 2, PP), cw = geo.cardW, ch = geo.cardH;
  cards.forEach((c, i) => {
    const o = clamp(i - pos, -3, 3), ao = Math.abs(o);
    let tf, shade, z;
    if (reduce.matches) {
      tf = `translate3d(${F.x - box.left - cw / 2 + o * slideW}px, ${F.y - box.top - ch}px, 0) scale(${1 - Math.min(ao, 1) * 0.12})`;
      shade = Math.min(0.6, ao * 0.4); z = 100 - Math.round(ao * 10);
    } else {
      const th = -Math.PI / 2 + o * PP.step, P = pathPoint(th, PP);
      tf = `translate3d(${P.x - box.left - cw / 2}px, ${P.y - box.top - ch}px, 0) scale(${P.s / F.s}) perspective(1400px) rotateY(${-Math.cos(th) * 24}deg)`;
      shade = (1 + Math.sin(th)) / 2 * 0.72; z = Math.round(50 - Math.sin(th) * 40);
      if (!wide && ao > 2.4) shade = 1;
    }
    c.style.transform = tf;
    const L = last[i];
    shade = Math.round(shade * 100) / 100;
    if (shade !== L.shade) { shades[i].style.opacity = String(shade); L.shade = shade; }
    if (z !== L.z) { c.style.zIndex = String(z); L.z = z; }
    const tab = ao < 0.5 ? 0 : -1;
    if (tab !== L.tab) { devices[i].tabIndex = tab; L.tab = tab; }
  });
  const idx = clamp(Math.round(pos), 0, MODES.length - 1);
  if (idx !== active) {
    active = idx;
    const m = MODES[idx];
    q('.ik-mode').innerHTML = iconSvg(m) + `<b>${m.name}</b>`;
    q('.ik-desc').textContent = m.desc;
    q('.ik-open').setAttribute('aria-label', m.name + ' öffnen');
    dots.forEach((d, i) => d.setAttribute('aria-current', i === idx ? 'true' : 'false'));
    listBtns.forEach((b, i) => b.setAttribute('aria-current', i === idx ? 'true' : 'false'));
    prevBtn.disabled = idx === 0; nextBtn.disabled = idx === MODES.length - 1;
    prevBtn.style.opacity = idx === 0 ? '.3' : ''; nextBtn.style.opacity = idx === MODES.length - 1 ? '.3' : '';
  }
}
// Karten und Ring im selben Bild bewegen: läuft der Ring, liest er die Wischposition selbst ein
hooks.tick = () => { if (rail.scrollLeft !== lastScroll) update(); };
let scrollRaf = 0;
rail.addEventListener('scroll', () => {
  if (scene3d && scene3d.running) return;
  if (!scrollRaf) scrollRaf = requestAnimationFrame(() => { scrollRaf = 0; update(); });
}, { passive: true });
const go = (i, instant) => {
  i = clamp(i, 0, MODES.length - 1);
  rail.scrollTo({ left: i * slideW, behavior: instant || reduce.matches ? 'auto' : 'smooth' });
};
prevBtn.addEventListener('click', () => go(active - 1));
nextBtn.addEventListener('click', () => go(active + 1));
dots.forEach(d => d.addEventListener('click', () => go(+d.dataset.i)));
listBtns.forEach(b => b.addEventListener('click', () => { if (+b.dataset.i === active) openMode(active); else go(+b.dataset.i); }));
devices.forEach(d => d.addEventListener('click', () => { const i = +d.dataset.i; if (i === active) openMode(i); else go(i); }));
function hitCard(x, y){
  let best = -1, bz = -1e9;
  devices.forEach((d, i) => { const r = d.getBoundingClientRect(); if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom && last[i].z > bz) { bz = last[i].z; best = i; } });
  return best;
}
rail.addEventListener('click', e => { const i = hitCard(e.clientX, e.clientY); if (i < 0) return; if (i === active) openMode(i); else go(i); });
q('.ik-open').addEventListener('click', () => openMode(active));
q('[data-ik="replay"]').addEventListener('click', replay);
q('[data-ik="gear"]').addEventListener('click', () => {
  hide(true);
  const btn = document.getElementById('settings-open');
  if (btn) setTimeout(() => btn.click(), 60);
});
addEventListener('keydown', e => {
  if (!isOpen() || e.defaultPrevented) return;
  if (!revealed) {
    if (['Enter', ' ', 'ArrowDown', 'ArrowUp', 'PageDown'].includes(e.key) && !e.target.closest('button')) { e.preventDefault(); reveal(); }
    return;
  }
  if (!q('#ik-opened').hidden) return;
  if (e.key === 'ArrowLeft' || (wideMQ.matches && e.key === 'ArrowUp')) { e.preventDefault(); go(active - 1); }
  if (e.key === 'ArrowRight' || (wideMQ.matches && e.key === 'ArrowDown')) { e.preventDefault(); go(active + 1); }
  if (e.key === 'Escape') { e.preventDefault(); hide(true); }
});
// Laptop: Mausrad dreht das Karussell um eine Seite
{
  let acc = 0, lock = 0;
  stage.addEventListener('wheel', e => {
    if (!wideMQ.matches || Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
    e.preventDefault();
    acc += e.deltaY;
    const now = performance.now();
    if (Math.abs(acc) > 40 && now > lock) { go(active + Math.sign(acc)); acc = 0; lock = now + 450; }
  }, { passive: false });
}
// leichtes Kippen der vorderen Seite mit der Maus
stage.addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse') return;
  rail.style.cursor = hitCard(e.clientX, e.clientY) >= 0 ? 'pointer' : '';
  if (reduce.matches) return;
  const d = devices[active]; if (!d) return;
  const r = d.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
  d.style.transform = `perspective(1300px) rotateY(${clamp(x, -0.8, 0.8) * 12}deg) rotateX(${clamp(-y, -0.8, 0.8) * 8}deg)`;
});
stage.addEventListener('pointerleave', () => devices.forEach(d => { d.style.transform = ''; }));
new ResizeObserver(sizeCards).observe(stage);
wideMQ.addEventListener('change', sizeCards);

/* ---------- Bereich öffnen: die Seite wächst auf den ganzen Bildschirm, dann übernimmt die echte App ---------- */
const opened = q('#ik-opened'), zoom = q('.ik-zoom'), zoomImg = zoom.querySelector('img');
function targetRect(){
  const vw = innerWidth, vh = innerHeight;
  if (vw < 600) return { x: 0, y: 0, w: vw, h: vh, r: 0 };
  const h = vh * 0.94, w = h * 390 / 844;
  return { x: (vw - w) / 2, y: (vh - h) / 2, w, h, r: 34 };
}
function place(rect){ zoom.style.width = rect.w + 'px'; zoom.style.height = rect.h + 'px'; zoom.style.transform = `translate(${rect.x}px,${rect.y}px)`; zoom.style.borderRadius = rect.r + 'px'; }
let opening = false;
function openMode(i){
  const d = devices[i];
  if (!d || opening) return;
  opening = true;
  const m = MODES[i], r = d.getBoundingClientRect();
  zoomImg.src = shot(m.id);
  zoom.style.background = appTheme() === 'dark' ? '#0b1020' : '#f6f7fb';
  opened.hidden = false;
  zoom.style.transition = 'none';
  place({ x: r.left, y: r.top, w: r.width, h: r.height, r: Math.min(r.width, r.height) * 0.12 });
  d.style.visibility = 'hidden';
  void zoom.offsetWidth;
  zoom.style.transition = reduce.matches ? 'none' : 'transform .55s cubic-bezier(.2,.8,.2,1), width .55s cubic-bezier(.2,.8,.2,1), height .55s cubic-bezier(.2,.8,.2,1), border-radius .55s';
  place(targetRect());
  setTimeout(() => {
    if (typeof selectTab === 'function') selectTab(m.id);
    hide(true, () => { opened.hidden = true; d.style.visibility = ''; opening = false; });
  }, reduce.matches ? 0 : 560);
}

/* ---------- Ein- und Ausblenden ---------- */
function currentTab(){
  const b = document.querySelector('nav.tabbar button.active');
  return b ? b.dataset.tab : 'convert';
}
function show(opts = {}){
  const withSplash = opts.splash !== false;
  host.classList.remove('ik-leaving');
  root.classList.add('intro-open');
  if (shellEl()) shellEl().inert = true;
  if (!shotsSet) applyShots();
  ensureScene();
  if (withSplash) {
    resetSplash();
    scene3d && scene3d.setMix(0);
  } else {
    revealed = true;
    splash.hidden = true;
    scene3d && scene3d.setMix(1);
    showPicker(!reduce.matches);
  }
  scene3d && scene3d.run(true);
  if (picker.classList.contains('ik-on')) requestAnimationFrame(frontCurrent);
  else pendingFront = true;
}
// die Karte des gerade gewählten Bereichs (Startbereich bzw. zuletzt genutzt) nach vorn holen
function frontCurrent(){
  scene3d && scene3d.fit();
  sizeCards();
  go(Math.max(0, MODES.findIndex(m => m.id === currentTab())), true);
  update();
}
let pendingFront = false;
new MutationObserver(() => {
  if (pendingFront && picker.classList.contains('ik-on')) { pendingFront = false; requestAnimationFrame(frontCurrent); }
}).observe(picker, { attributes: true, attributeFilter: ['class'] });
function hide(fade, done){
  const finish = () => {
    root.classList.remove('intro-open');
    host.classList.remove('ik-leaving');
    if (shellEl()) shellEl().inert = false;
    scene3d && scene3d.run(false);
    done && done();
  };
  if (!fade || reduce.matches) { finish(); return; }
  host.classList.add('ik-leaving');
  setTimeout(finish, 300);
}
window.UniKonIntro = { show, hide };

if (isOpen()) show({ splash: true });
})();
