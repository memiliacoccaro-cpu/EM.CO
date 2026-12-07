/* Mónaco · agua en vivo (WebGL)
   Dibuja una minipiscina vista de arriba, a escala real, con agua, cáusticas y ondas al tocar.
   Sin librerías. Cada <canvas data-water> es una instancia. */
(() => {
  const MODELS = {
    270: { L: 2.70, W: 2.06, I: "1,85 × 1,50", D: 70 },
    370: { L: 3.70, W: 2.06, I: "2,80 × 1,50", D: 70 },
    470: { L: 4.70, W: 2.15, I: "3,85 × 1,50", D: 93 },
  };
  window.MONACO_MODELS = MODELS;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const VS = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
  const FS = `
precision highp float;
uniform vec2 uRes;
uniform float uT;
uniform vec4 uPool;   // centro x,y y medio ancho/alto en px de dispositivo (origen abajo-izq)
uniform float uRim;   // ancho del borde en px
uniform float uRad;   // radio de esquina en px
uniform float uPx;    // px por metro
uniform vec4 uRip[8]; // x,y (m), inicio (s), fuerza
uniform float uGrid;
uniform float uBleed;

float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),u.x),u.y);}
float sdBox(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}

float height(vec2 m){
  float h=.010*sin(m.x*5.1+uT*1.3)+.008*sin(m.y*6.3-uT*1.1)+.006*sin((m.x+m.y)*8.+uT*1.7);
  for(int i=0;i<8;i++){
    vec4 r=uRip[i];
    float age=uT-r.z;
    if(r.w<=0.||age<0.||age>4.5) continue;
    float d=length(m-r.xy);
    float front=age*.85;
    float env=exp(-age*1.05)*exp(-abs(d-front)*5.5)*r.w;
    h+=.07*env*sin((d-front)*26.);
  }
  return h;
}
float caustic(vec2 m,float t){
  vec2 p=m*2.4;
  float a=noise(p+vec2(t*.17,t*.11));
  float b=noise(p+vec2(-t*.12,t*.15)+a*1.8);
  float c1=1.-abs(a-b)*2.5;
  float a2=noise(p*2.2+vec2(t*.2,-t*.08)+b);
  float b2=noise(p*2.2-vec2(t*.14,t*.19)+a2*1.4);
  float c2=1.-abs(a2-b2)*2.7;
  return pow(clamp(c1,0.,1.),7.)*.75+pow(clamp(c2,0.,1.),9.)*.55;
}

void main(){
  vec2 p=gl_FragCoord.xy;
  vec2 q=p-uPool.xy;
  float d=uBleed>.5?-1e4:sdBox(q,uPool.zw,uRad);
  vec4 col=vec4(0.);

  if(uGrid>.5){
    vec2 g=q/(uPx*.5);
    vec2 gf=abs(fract(g+.5)-.5)*uPx*.5;
    float line=1.-smoothstep(0.,1.3,min(gf.x,gf.y));
    col=vec4(vec3(.055,.133,.251)*line*.10,line*.10);
  }

  // sombra apoyada sobre el piso
  float ds=sdBox(q+vec2(0.,uPx*.07),uPool.zw,uRad);
  float sh=exp(-max(ds-uRim,0.)/(uPx*.12))*.20;
  sh*=1.-smoothstep(uPx*.16,uPx*.38,ds-uRim);              // que muera antes del borde del canvas
  vec4 shadow=vec4(vec3(.04,.10,.20)*sh,sh);
  col=col+shadow*(1.-col.a);

  // borde de fibra (gelcoat beige)
  float e=1.;
  float dx=sdBox(q+vec2(e,0.),uPool.zw,uRad)-d;
  float dy=sdBox(q+vec2(0.,e),uPool.zw,uRad)-d;
  vec2 gr=normalize(vec2(dx,dy)+1e-5);
  float tr=clamp(d/uRim,0.,1.);
  float bevel=sin(tr*3.14159);
  vec3 gel=vec3(.925,.875,.785);
  gel*=.93+.10*dot(gr,normalize(vec2(-.55,.85)))*bevel+.05*bevel;
  gel=mix(gel*.86,gel,smoothstep(0.,uRim*.35,d));        // labio interior más oscuro
  float rimA=smoothstep(uRim+.8,uRim-.8,d);
  col=mix(col,vec4(gel,1.),rimA);

  // agua
  float wA=smoothstep(.8,-.8,d);
  if(wA>0.){
    vec2 m=q/uPx;
    float hh=height(m);
    float ep=.012;
    float hx=(height(m+vec2(ep,0.))-hh)/ep;
    float hy=(height(m+vec2(0.,ep))-hh)/ep;
    vec3 n=normalize(vec3(-hx*.9,-hy*.9,1.));
    float ao=uBleed>.5?1.:smoothstep(0.,uPx*.45,-d);
    vec3 deep=vec3(.13,.55,.66);
    vec3 shallow=vec3(.50,.84,.83);
    vec3 w=mix(deep,shallow,.25+.55*ao);
    w=mix(w,vec3(.86,.83,.72),.08);                         // piso beige que se ve a través
    float c=caustic(m+n.xy*.08,uT);
    w+=vec3(.92,1.,.95)*c*(.20+.20*ao);
    vec3 L=normalize(vec3(-.45,.55,.9));
    vec3 H=normalize(L+vec3(0.,0.,1.));
    float spec=pow(max(dot(n,H),0.),260.)*1.4;
    w+=spec;
    w+=vec3(.9,.97,1.)*(1.-n.z)*1.1;                        // brillo del cielo en las crestas
    w*=.80+.20*smoothstep(0.,uPx*.06,-d);                   // sombra del borde sobre el agua
    col=mix(col,vec4(clamp(w,0.,1.),1.),wA);
  }
  gl_FragColor=col;
}`;

  class Water {
    constructor(canvas) {
      this.c = canvas;
      const gl = canvas.getContext("webgl", { premultipliedAlpha: true, antialias: false, alpha: true });
      if (!gl) { canvas.closest("figure, div, section")?.classList.add("water--fallback"); this.dead = true; return; }
      this.gl = gl;
      const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
      const pr = gl.createProgram();
      gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS));
      gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS));
      gl.linkProgram(pr); gl.useProgram(pr);
      const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(pr, "a"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      this.u = {};
      ["uRes", "uT", "uPool", "uRim", "uRad", "uPx", "uRip", "uGrid", "uBleed"].forEach((k) => (this.u[k] = gl.getUniformLocation(pr, k)));

      const m = MODELS[canvas.dataset.model] || MODELS[370];
      this.L = m.L; this.W = m.W; this.from = { L: m.L, W: m.W }; this.to = { L: m.L, W: m.W }; this.tw = 1;
      this.grid = "grid" in canvas.dataset;
      this.bleed = "bleed" in canvas.dataset;
      this.fill = "fill" in canvas.dataset; // portada: la pileta ocupa todo el canvas, sin interacción
      this.rips = new Float32Array(32); this.ri = 0;
      this.t0 = performance.now();
      this.visible = false; this.raf = 0; this.lastTouch = -10; this.listeners = [];

      new ResizeObserver(() => { this.layout(); this.draw(); this.emit(); }).observe(canvas);
      new IntersectionObserver(([en]) => { this.visible = en.isIntersecting; this.loop(); }, { rootMargin: "120px" }).observe(canvas);
      document.addEventListener("visibilitychange", () => this.loop());
      if (!this.bleed && !this.fill) this.bindPointer();
      this.layout();
    }

    now() { return (performance.now() - this.t0) / 1000; }

    layout() {
      const r = this.c.getBoundingClientRect();
      this.dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      this.cw = r.width; this.ch = r.height;
      this.c.width = Math.max(1, Math.round(r.width * this.dpr));
      this.c.height = Math.max(1, Math.round(r.height * this.dpr));
      this.vertical = r.height > r.width * 1.05;
      // escala: el plano usa siempre la más grande como referencia, así se comparan a escala
      const ref = this.grid ? MODELS[470] : this.to;
      const pad = this.grid ? 0.55 : 0.30;
      const long = this.vertical ? r.height : r.width;
      const short = this.vertical ? r.width : r.height;
      this.ppm = Math.min(long / (ref.L + pad * 2), short / (ref.W + pad * 2));
      if (this.fill) { // escala real: el lado largo de la pantalla ~ 3,9 m de pileta
        this.ppm = long / 3.9;
        const edge = Math.max(6, 0.12 * this.ppm) + 10;
        this.L = this.to.L = (long - edge * 2) / this.ppm;
        this.W = this.to.W = (short - edge * 2) / this.ppm;
      }
    }

    rect() { // rectángulo de la pileta en px CSS (origen arriba-izq)
      const lp = this.L * this.ppm, wp = this.W * this.ppm;
      const w = this.vertical ? wp : lp, h = this.vertical ? lp : wp;
      return { x: (this.cw - w) / 2, y: (this.ch - h) / 2, w, h, vertical: this.vertical, rim: Math.max(6, 0.12 * this.ppm) };
    }

    setModel(n) {
      const m = MODELS[n]; if (!m || this.dead) return;
      this.from = { L: this.L, W: this.W }; this.to = { L: m.L, W: m.W }; this.tw = 0; this.twStart = performance.now();
      if (!this.grid) this.layout();
      if (reduce) { this.tw = 1; this.L = m.L; this.W = m.W; this.draw(); this.emit(); return; }
      this.ripple(this.cw / 2, this.ch / 2, 0.9);
      this.loop(true);
    }

    ripple(x, y, s) {
      if (this.dead) return;
      const mx = (x - this.cw / 2) / this.ppm, my = -(y - this.ch / 2) / this.ppm;
      const i = (this.ri++ % 8) * 4;
      this.rips[i] = mx; this.rips[i + 1] = my; this.rips[i + 2] = this.now(); this.rips[i + 3] = s;
    }

    bindPointer() {
      let lx = -99, ly = -99, lt = 0;
      const pos = (e) => { const r = this.c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
      const inside = (x, y) => { const r = this.rect(); return x > r.x && x < r.x + r.w && y > r.y && y < r.y + r.h; };
      this.c.addEventListener("pointerdown", (e) => {
        const [x, y] = pos(e); if (!inside(x, y)) return;
        this.ripple(x, y, 1); this.lastTouch = this.now(); this.c.dispatchEvent(new CustomEvent("water:touch", { bubbles: true }));
      });
      this.c.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse") return;
        const [x, y] = pos(e); const t = performance.now();
        if (!inside(x, y) || t - lt < 90 || Math.hypot(x - lx, y - ly) < 16) return;
        lx = x; ly = y; lt = t; this.ripple(x, y, 0.38); this.lastTouch = this.now();
      });
    }

    ambient() { // una gota cada tanto, si nadie toca
      const t = this.now();
      if (this.bleed || t - this.lastTouch < 4 || t < (this.nextDrop || 1.2)) return;
      this.nextDrop = t + 2.4 + Math.random() * 1.8;
      const r = this.rect();
      this.ripple(r.x + r.w * (0.2 + Math.random() * 0.6), r.y + r.h * (0.2 + Math.random() * 0.6), 0.55);
    }

    emit() { this.c.dispatchEvent(new CustomEvent("water:rect", { detail: this.rect() })); }

    draw() {
      if (this.dead) return;
      const gl = this.gl, d = this.dpr;
      if (this.tw < 1) {
        const k = Math.min(1, (performance.now() - this.twStart) / 750);
        const e = 1 - Math.pow(2, -10 * k); // ease-out expo
        this.L = this.from.L + (this.to.L - this.from.L) * e;
        this.W = this.from.W + (this.to.W - this.from.W) * e;
        this.tw = k; this.emit();
      }
      const r = this.rect();
      gl.viewport(0, 0, this.c.width, this.c.height);
      gl.uniform2f(this.u.uRes, this.c.width, this.c.height);
      gl.uniform1f(this.u.uT, reduce ? 14.0 : this.now());
      gl.uniform4f(this.u.uPool, (r.x + r.w / 2) * d, (this.ch - (r.y + r.h / 2)) * d, (r.w / 2) * d, (r.h / 2) * d);
      gl.uniform1f(this.u.uRim, Math.max(6, 0.12 * this.ppm) * d);
      gl.uniform1f(this.u.uRad, Math.max(8, 0.20 * this.ppm) * d);
      gl.uniform1f(this.u.uPx, this.ppm * d);
      gl.uniform4fv(this.u.uRip, this.rips);
      gl.uniform1f(this.u.uGrid, this.grid ? 1 : 0);
      gl.uniform1f(this.u.uBleed, this.bleed ? 1 : 0);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!this.emitted) { this.emitted = true; this.emit(); }
    }

    loop(force) {
      if (this.dead) return;
      const run = this.visible && !document.hidden;
      if (reduce) { if (run || force) this.draw(); return; }
      if (!run) { cancelAnimationFrame(this.raf); this.raf = 0; return; }
      if (this.raf) return;
      const tick = () => { this.ambient(); this.draw(); this.raf = requestAnimationFrame(tick); };
      this.raf = requestAnimationFrame(tick);
    }
  }

  window.MonacoWater = Water;
  window.monacoWaters = [...document.querySelectorAll("canvas[data-water]")].map((c) => {
    try { const w = new Water(c); c._water = w; return w; }
    catch (err) { console.warn("agua sin WebGL:", err); c.closest("figure, div, section")?.classList.add("water--fallback"); return null; }
  });
})();
