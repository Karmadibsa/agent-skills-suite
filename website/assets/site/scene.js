/* L'équipe de nuit : six personnages en relief, un projecteur, un sol. WebGL2 sans dépendance.
   creerScene(canvas, options) -> { lumiere(), saluer(i), placer(), visible() }. Tourne dans un Worker (bas du fichier) :
   la 3D ne bloque jamais la page.
   Rien ne se redessine quand rien ne bouge ou que la scène est hors écran. */
(() => {
  'use strict';

  /* ---------- Matrices (colonnes) ---------- */
  const mul = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k]; o[c * 4 + r] = s; } return o; };
  const persp = (fov, asp, n, f) => { const t = 1 / Math.tan(fov / 2), d = 1 / (n - f); return new Float32Array([t / asp, 0, 0, 0, 0, t, 0, 0, 0, 0, (f + n) * d, -1, 0, 0, 2 * f * n * d, 0]); };
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const norm = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const look = (e, t) => { const z = norm(sub(e, t)), x = norm(cross([0, 1, 0], z)), y = cross(z, x); return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, e), -dot(y, e), -dot(z, e), 1]); };
  const trs = (t, r = [0, 0, 0], s = [1, 1, 1]) => {
    const [cx, sx, cy, sy, cz, sz] = [Math.cos(r[0]), Math.sin(r[0]), Math.cos(r[1]), Math.sin(r[1]), Math.cos(r[2]), Math.sin(r[2])];
    return new Float32Array([
      cy * cz * s[0], cy * sz * s[0], -sy * s[0], 0,
      (sx * sy * cz - cx * sz) * s[1], (sx * sy * sz + cx * cz) * s[1], sx * cy * s[1], 0,
      (cx * sy * cz + sx * sz) * s[2], (cx * sy * sz - sx * cz) * s[2], cx * cy * s[2], 0,
      t[0], t[1], t[2], 1]);
  };
  const rgb = (h) => [1, 3, 5].map((i) => Math.pow(parseInt(h.slice(i, i + 2), 16) / 255, 2.2));
  const mix = (a, b, t) => a + (b - a) * t;

  /* ---------- Formes ---------- */
  const grille = (nu, nv, f) => {
    const v = [], idx = [];
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) v.push(...f(i / nu, j / nv));
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + nu + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
    return { v, idx };
  };
  const tour = (pts, nu = 56, nv = 48) => { // profil [rayon, hauteur] lissé, tourné autour de Y
    const P = (t) => {
      const n = pts.length - 1, x = Math.min(t * n, n - 1e-6), i = Math.floor(x), u = x - i;
      const p = [pts[Math.max(i - 1, 0)], pts[i], pts[i + 1], pts[Math.min(i + 2, n)]];
      return [0, 1].map((k) => 0.5 * (2 * p[1][k] + (p[2][k] - p[0][k]) * u + (2 * p[0][k] - 5 * p[1][k] + 4 * p[2][k] - p[3][k]) * u * u + (3 * p[1][k] - p[0][k] - 3 * p[2][k] + p[3][k]) * u * u * u));
    };
    return grille(nu, nv, (u, t) => {
      const a = u * Math.PI * 2, [r, y] = P(t), A = P(Math.max(t - 0.004, 0)), B = P(Math.min(t + 0.004, 1));
      const d = [B[0] - A[0], B[1] - A[1]], l = Math.hypot(...d) || 1, R = Math.max(r, 0);
      return [Math.cos(a) * R, y, Math.sin(a) * R, Math.cos(a) * d[1] / l, -d[0] / l, Math.sin(a) * d[1] / l];
    });
  };
  const boule = () => grille(48, 32, (u, t) => { const a = u * 2 * Math.PI, b = t * Math.PI, n = [Math.cos(a) * Math.sin(b), -Math.cos(b), Math.sin(a) * Math.sin(b)]; return [...n, ...n]; });
  const anneau = (r) => grille(64, 20, (u, t) => { const a = u * 2 * Math.PI, b = t * 2 * Math.PI, n = [Math.cos(a) * Math.cos(b), Math.sin(a) * Math.cos(b), Math.sin(b)]; return [Math.cos(a) + n[0] * r, Math.sin(a) + n[1] * r, n[2] * r, ...n]; });
  const boite = (h, r) => { // boîte à arêtes rondes, demi-tailles h
    const v = [], idx = [], N = 18;
    for (let ax = 0; ax < 3; ax++) for (const sg of [-1, 1]) {
      const base = v.length / 6;
      for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) {
        const c = [0, 0, 0]; c[ax] = sg * h[ax];
        const e = (k, x) => { const q = x / N * 2 - 1; return Math.sign(q) * (1 - Math.pow(1 - Math.abs(q), 2)) * h[k]; };
        c[(ax + 1) % 3] = e((ax + 1) % 3, i); c[(ax + 2) % 3] = e((ax + 2) % 3, j);
        const inn = c.map((x, k) => Math.max(-(h[k] - r), Math.min(h[k] - r, x))), n = norm(sub(c, inn));
        v.push(...inn.map((x, k) => x + n[k] * r), ...n);
      }
      for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const a = base + j * (N + 1) + i, b = a + N + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
    }
    return { v, idx };
  };

  const FORMES = {
    boule: () => boule(),
    anneau: () => anneau(0.17),
    poire: () => tour([[0, 0], [0.5, 0.01], [0.78, 0.16], [0.82, 0.5], [0.64, 1.0], [0.5, 1.4], [0.36, 1.72], [0.14, 1.87], [0, 1.88]]),
    goutte: () => tour([[0, 0], [0.52, 0.02], [0.86, 0.26], [0.92, 0.66], [0.72, 1.1], [0.42, 1.48], [0.2, 1.86], [0.07, 2.12], [0, 2.2]]),
    brique: () => boite([0.86, 0.72, 0.7], 0.26),
    casque: () => tour([[0.98, 0], [1.02, 0.05], [0.96, 0.1], [0.74, 0.13], [0.7, 0.32], [0.5, 0.56], [0.2, 0.67], [0, 0.68]]),
    fusee: () => tour([[0, 0], [0.4, 0], [0.56, 0.1], [0.72, 0.6], [0.7, 1.15], [0.5, 1.72], [0.24, 2.12], [0.06, 2.3], [0, 2.32]]),
    nez: () => tour([[0.5, 0], [0.47, 0.1], [0.36, 0.33], [0.2, 0.56], [0.06, 0.72], [0, 0.74]]),
    aile: () => boite([0.32, 0.36, 0.1], 0.099),
    gelule: () => tour([[0, 0], [0.42, 0.02], [0.66, 0.2], [0.7, 0.6], [0.7, 1.2], [0.64, 1.6], [0.4, 1.8], [0, 1.84]]),
    cone: () => tour([[0, 0], [0.13, 0], [0.17, 0.08], [0.2, 0.4], [0.34, 0.8], [0.62, 1.12], [0.68, 1.14], [0.66, 1.08], [0.36, 0.78], [0, 0.6]]),
    tige: () => tour([[0, 0], [0.8, 0], [1, 0.03], [1, 0.5], [1, 0.97], [0.8, 1], [0, 1]], 20, 24),
    fanion: () => boite([0.42, 0.25, 0.05], 0.049),
    palette: () => tour([[0, 0], [0.9, 0], [1, 0.05], [1, 0.12], [0.9, 0.17], [0, 0.17]]),
    sol: () => ({ v: [-60, 0, -60, 0, 1, 0, 60, 0, -60, 0, 1, 0, -60, 0, 60, 0, 1, 0, 60, 0, 60, 0, 1, 0], idx: [0, 2, 1, 1, 2, 3] })
  };

  /* ---------- L'équipe ---------- */
  const NOIR = '#1a1220', BLANC = '#fff6e6';
  const pieds = (c, x = 0.36) => [-x, x].map((d) => ['boule', trs([d, 0.09, 0.42], [0, 0, 0], [0.25, 0.15, 0.34]), c]);
  const yeux = (y, z, e, r = 0.2) => [-e, e].map((d) => ['boule', trs([d, y, z], [0, 0, 0], [r, r, r]), BLANC, 1]);
  const EQUIPE = [
    { h: 1.9, r: 0.8, c: '#ffc21f', p: (c) => [['poire', trs([0, 0.06, 0]), c], ...yeux(1.12, 0.5, 0.21), ...pieds('#e08600'),
      ['tige', trs([0.86, 0.02, 0.22], [0, 0, -0.06], [0.045, 2.55, 0.045]), BLANC], ['fanion', trs([1.42, 2.26, 0.22], [0, -0.25, -0.04]), '#ff4d2e'], ['boule', trs([0.8, 0.8, 0.3], [0, 0, 0], [0.17, 0.17, 0.17]), c]] },
    { h: 2.2, r: 0.9, c: '#ff5fa8', p: (c) => [['goutte', trs([0, 0.06, 0]), c], ...yeux(0.86, 0.78, 0.25, 0.21), ...pieds('#c7256d', 0.4),
      ['palette', trs([-0.92, 0.72, 0.62], [1.25, 0.1, 0.35], [0.5, 0.6, 0.42]), BLANC],
      ['boule', trs([-1.1, 0.86, 0.75], [0, 0, 0], [0.1, 0.1, 0.08]), '#ffc21f'], ['boule', trs([-0.88, 0.95, 0.72], [0, 0, 0], [0.1, 0.1, 0.08]), '#2f8dff'], ['boule', trs([-1.06, 0.6, 0.83], [0, 0, 0], [0.1, 0.1, 0.08]), '#ff4d2e'], ['boule', trs([-0.78, 0.66, 0.72], [0, 0, 0], [0.16, 0.16, 0.16]), c]] },
    { h: 1.95, r: 1, c: '#ff6a21', p: (c) => [['brique', trs([0, 0.82, 0]), c], ...yeux(0.98, 0.64, 0.28, 0.21), ...pieds('#b83a00', 0.42),
      ['casque', trs([0, 1.42, 0], [-0.08, 0, 0.05], [0.98, 1.05, 0.95]), '#ffe9a8'], ['boite0', trs([0, 0, 0]), c]] },
    { h: 2.35, r: 1.15, c: '#2f8dff', p: (c) => [['boule', trs([0, 1.16, 0], [0, 0, 0], [1.12, 1.1, 1.05]), c], ['boule', trs([0, 1.3, 0.74], [0, 0, 0], [0.55, 0.55, 0.5]), BLANC, 1],
      ['anneau', trs([0, 1.3, 0.92], [0, 0, 0], [0.62, 0.62, 0.62]), '#ffc21f'], ['tige', trs([0.5, 0.86, 0.98], [0, 0, -2.36], [0.1, 0.8, 0.1]), '#ffc21f'], ['boule', trs([0.98, 0.42, 0.98], [0, 0, 0], [0.2, 0.2, 0.2]), c], ...pieds('#1450b8', 0.46)] },
    { h: 2.35, r: 0.8, c: '#1fc98b', p: (c) => [['fusee', trs([0, 0.2, 0]), c], ['nez', trs([0, 1.86, 0], [0, 0, 0], [1.03, 0.95, 1.03]), '#ff4d2e'], ...yeux(1.18, 0.6, 0.23),
      ['aile', trs([-0.78, 0.42, 0], [0, 0, 0.5]), '#0b8a5d'], ['aile', trs([0.78, 0.42, 0], [0, 0, -0.5]), '#0b8a5d'], ['aile', trs([0, 0.36, 0.7], [0, 1.57, 0], [0.7, 0.8, 0.9]), '#0b8a5d']] },
    { h: 1.85, r: 0.75, c: '#a77bff', p: (c) => [['gelule', trs([0, 0.06, 0]), c], ...yeux(1.3, 0.58, 0.22), ...pieds('#6a3fd0', 0.34),
      ['cone', trs([0.42, 0.62, 0.78], [0.3, 0, -1.05], [0.95, 1.05, 0.95]), BLANC], ['boule', trs([0.5, 0.6, 0.84], [0, 0, 0], [0.18, 0.18, 0.18]), c]] }
  ];
  const LARGE = [[-6.1, 0.3], [-3.75, -0.7], [-1.35, 0.5], [1.55, -0.3], [4.05, 0.5], [6.2, -0.4]];
  const ETROIT = [[-2.15, 2.2], [-2.35, -3], [0, -3.6], [0, 2.7], [2.35, -3], [1.95, 2.2]];

  /* ---------- Programmes ---------- */
  const VS = `#version 300 es
  layout(location=0) in vec3 p; layout(location=1) in vec3 n;
  uniform mat4 M,VP,LP; out vec3 W,N,O; out vec4 S;
  void main(){ vec4 w=M*vec4(p,1.); W=w.xyz; O=n; mat3 m=mat3(M); vec3 s2=vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]));
    N=m*(n/s2); S=LP*w; gl_Position=VP*w; }`;
  const FS = `#version 300 es
  precision highp float; precision highp sampler2DShadow;
  in vec3 W,N,O; in vec4 S; out vec4 F;
  uniform vec3 C,E,L,D,K,G; uniform float cI,cO,force,amb; uniform int type; uniform vec2 regard; uniform float paupiere,portrait; uniform sampler2DShadow Z; uniform vec4 occ[6];
  float h(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
  float ombre(float nl){ vec3 q=S.xyz/S.w*.5+.5; if(q.z>1.||S.w<0.) return 1.; float b=mix(.0016,.0004,nl), a=h(gl_FragCoord.xy)*6.28, s=0.;
    for(int i=0;i<14;i++){ float r=sqrt((float(i)+.5)/14.)*.0055, t=a+float(i)*2.399; s+=texture(Z,vec3(q.xy+vec2(cos(t),sin(t))*r,q.z-b)); } return s/14.; }
  void main(){
    vec3 n=normalize(N), v=normalize(E-W), l=normalize(L-W); vec3 base=C; float brille=.35, lueur=0., alpha=1.;
    if(type==1){ vec3 o=normalize(O), d=normalize(vec3(regard,1.)); float a=dot(o,d); float pup=smoothstep(.80,.815,a);
      base=mix(base,vec3(.012,.008,.02),pup); vec3 r=normalize(vec3(regard+vec2(.2,.24),1.)); base=mix(base,vec3(1.),smoothstep(.978,.984,dot(o,r)));
      float ferme=step(mix(1.05,-1.05,paupiere),o.y); base=mix(base,K*.82,ferme); brille=mix(1.,.3,ferme); lueur=.32*(1.-ferme)*(1.-pup); }
    float nl=dot(n,l), sp=smoothstep(cO,cI,dot(-l,D)), sh=ombre(max(nl,0.));
    float df=pow(clamp((nl+.22)/1.22,0.,1.),1.15);
    float ao=1.; for(int i=0;i<6;i++){ vec3 q=occ[i].xyz-W; float d=length(q); if(type==2||d>occ[i].w*1.25) ao*=1.-clamp(dot(n,q/d),0.,1.)*pow(occ[i].w/max(d,occ[i].w),2.)*.62; }
    if(type!=2) ao*=mix(.45,1.,smoothstep(0.,.75,W.y));
    vec3 lum=vec3(1.,.90,.74)*force*sp;
    vec3 c=base*(mix(vec3(.10,.07,.16),vec3(.26,.24,.42),n.y*.5+.5)*amb*ao + lum*df*mix(.06,1.,sh)*mix(.6,1.,ao));
    c+=base*base*lum*.16*(1.-abs(nl))*sh;
    if(type!=2){ vec3 hv=normalize(l+v); float s=pow(max(dot(n,hv),0.),mix(28.,140.,brille)); c+=lum*s*brille*sh;
      float f=pow(1.-max(dot(n,v),0.),3.5); c+=f*(vec3(.30,.20,.62)*amb*.8+base*.35*amb); c+=base*lueur; }
    else { float d=length(W-vec3(0.,0.,0.)); alpha=smoothstep(26.,5.,length((W.xz-vec2(0.,2.))*vec2(.5,1.)))*(.9+.1*h(gl_FragCoord.xy)); }
    c=1.-exp(-c*1.35); c=pow(c,vec3(1./2.2)); c+=(h(gl_FragCoord.xy+.5)-.5)/255.; F=vec4(c,alpha); }`;
  const VF = `#version 300 es
  void main(){ vec2 p=vec2(gl_VertexID%2,gl_VertexID/2)*4.-1.; gl_Position=vec4(p,.9999,1.); }`;
  const FF = `#version 300 es
  precision highp float; out vec4 F; uniform vec2 R,A,B; uniform float W,I,T; uniform vec3 G;
  float h(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
  void main(){ vec2 p=gl_FragCoord.xy/R.y, a=A*vec2(R.x/R.y,1.), b=B*vec2(R.x/R.y,1.), d=b-a; float L=length(d); d/=L; vec2 q=p-a; float t=dot(q,d)/L, e=abs(dot(q,vec2(-d.y,d.x)));
    float w=max(t,0.)*W+.012, x=e/w; float g=h(floor(gl_FragCoord.xy/T)), g2=h(floor(gl_FragCoord.xy/T)+7.);
    float coeur=exp(-x*x*3.2), bord=step(g*.95,1.-smoothstep(.45,1.12,x));
    float k=smoothstep(-.02,.1,t)*mix(.52,.34,clamp(t,0.,1.))*(1.-smoothstep(.92,1.3,t));
    float i=(coeur*.62+bord*.38)*k*I;
    vec3 c=G+mix(vec3(.62,.10,.03),vec3(1.,.42,.07),coeur)*i*(.72+.28*g2);
    c=pow(1.-exp(-c*1.35),vec3(1./2.2)); F=vec4(c,1.); }`;

  // Construction par petits morceaux : la page répond pendant que la scène se prépare.
  const pause = () => new Promise((ok) => setTimeout(ok));
  self.creerScene = async (cv, opt = {}) => {
    const gl = cv.getContext('webgl2', { antialias: true, alpha: !!opt.portrait, premultipliedAlpha: !!opt.vivant, preserveDrawingBuffer: !!opt.portrait && !opt.vivant, powerPreference: 'low-power', failIfMajorPerformanceCaveat: !opt.portrait });
    if (!gl) return null;
    const prog = (v, f) => {
      const p = gl.createProgram();
      for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); gl.attachShader(p, o); }
      gl.linkProgram(p); return p;
    };
    const lire = (p) => {
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
      const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
      for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i); u[a.name.replace('[0]', '')] = gl.getUniformLocation(p, a.name); }
      return { p, u };
    };
    let P, Q, X;
    try {
      const ext = gl.getExtension('KHR_parallel_shader_compile'), ps = [prog(VS, FS), prog(VF, FF), prog(VS, '#version 300 es\nprecision highp float; void main(){}')];
      if (ext) while (!ps.every((p) => gl.getProgramParameter(p, ext.COMPLETION_STATUS_KHR))) await new Promise((ok) => setTimeout(ok, 30));
      [P, X, Q] = ps.map(lire);
    } catch (e) { console.warn(e); return null; }
    const maille = {};
    for (const [k, f] of Object.entries(FORMES)) {
      await pause(); const m = f();
      const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(m.v), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 24, 0);
      gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 24, 12);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(m.idx), gl.STATIC_DRAW);
      maille[k] = { vao, n: m.idx.length };
    }
    await pause();
    const vide = gl.createVertexArray();
    const TZ = 2048, tz = gl.createTexture(), fz = gl.createFramebuffer();
    gl.bindTexture(gl.TEXTURE_2D, tz); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, TZ, TZ);
    for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fz); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, tz, 0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.enable(gl.DEPTH_TEST);

    const FOND = rgb(opt.fond || '#130d1b'), SOL = rgb(opt.sol || '#e8431c');
    const perso = EQUIPE.map((e, i) => ({ ...e, i, k: rgb(e.c), parts: e.p(e.c).filter((q) => maille[q[0]]).map(([f, m, c, t]) => ({ f, m, c: rgb(c), t: t || 0 })), x: 0, z: 0, y: 0, vy: 0, s: 0, vs: 0, pen: 0, rx: 0, ry: 0, lid: 1, clin: 0, eveil: 0 }));
    const calme = opt.calme || false;
    let vis = [0, 1, 0], but = [0, 1, 0], ouv = 0.12, ouvB = 0.12, force = 0, forceB = 0, amb = 0.55, ambB = 0.55;
    let W = 0, H = 0, V, vpInv, oeil, etroit = false, raf = 0, av = 0, visible = true, fin = 0, seul = opt.seul ?? -1, vise = [0, 1, 0];
    const lampe = () => (etroit ? [4.5, 12, 6] : [8.5, 11, 7.5]);

    const placer = () => {
      const [l, h, dpr] = opt.taille || [cv.clientWidth, cv.clientHeight, devicePixelRatio || 1], d = Math.min(dpr, opt.portrait && !opt.vivant ? 1 : 1.75); W = Math.round(l * d); H = Math.round(h * d);
      if (!W || !H) return; cv.width = W; cv.height = H; etroit = W / H < 0.95;
      const asp = W / H, place = etroit ? ETROIT : LARGE;
      perso.forEach((q, i) => { [q.x, q.z] = place[i]; });
      const fov = 0.5; let dist, cible;
      if (seul >= 0) { const q = perso[seul]; q.x = 0; q.z = 0; oeil = [0, 1.9, 8.6]; cible = [0, 1.32, 0]; }
      else if (etroit) { dist = Math.max(3.9 / (Math.tan(fov / 2) * asp), 28); /* tablette en hauteur : reculer pour garder les pieds */ oeil = [0, 0.42 * dist, dist]; cible = [0, opt.haut?.[1] ?? 3.1, 0]; }
      else { dist = Math.max(8.1 / (Math.tan(fov / 2) * asp), 16); oeil = [0, 3.4, dist]; cible = [0, opt.haut?.[0] ?? 3.3, 0]; }
      vise = cible; V = mul(persp(fov, asp, 1, 90), look(oeil, cible)); reveil();
      opt.surPlace?.(perso.map((q) => { const a = proj([q.x, q.h + 0.25, q.z]), b = proj([q.x, 0, q.z]), c = proj([q.x + q.r, 1, q.z]), m = proj([q.x, 1, q.z]); return { x: a[0], haut: a[1], bas: b[1], demi: Math.abs(c[0] - m[0]) }; }));
    };
    const proj = (p) => { const w = V[3] * p[0] + V[7] * p[1] + V[11] * p[2] + V[15]; return [((V[0] * p[0] + V[4] * p[1] + V[8] * p[2] + V[12]) / w) * 0.5 + 0.5, 0.5 - ((V[1] * p[0] + V[5] * p[1] + V[9] * p[2] + V[13]) / w) * 0.5]; };

    const pas = (dt) => {
      const a = 1 - Math.exp(-dt * 6); let bouge = 0;
      for (let k = 0; k < 3; k++) { const d = but[k] - vis[k]; vis[k] += d * a; bouge += Math.abs(d); }
      for (const [g, b, s] of [[ouv, ouvB, (v) => (ouv = v)], [force, forceB, (v) => (force = v)], [amb, ambB, (v) => (amb = v)]]) { bouge += Math.abs(b - g); s(g + (b - g) * (1 - Math.exp(-dt * 5))); }
      const L = lampe(), D = norm(sub(vis, L)), cO = Math.cos(ouv * 1.05);
      for (const q of perso) {
        const c = [q.x, q.h * 0.55, q.z], eclaire = seul >= 0 || (force > 0.8 && dot(norm(sub(c, L)), D) > cO);
        if (eclaire && !q.eveil) { q.eveil = 1; if (!calme) { q.vy = 5.2 + (q.i % 3) * 0.5; q.vs = -3; } }
        if (!eclaire && force > 0.8 && opt.rendort) q.eveil = 0;
        q.vy -= 19 * dt; q.y += q.vy * dt; if (q.y <= 0) { if (q.vy < -1.2) q.vs -= Math.min(-q.vy, 6) * 1.1; q.y = 0; q.vy = 0; }
        q.vs += (-150 * q.s - 11 * q.vs) * dt; q.s += q.vs * dt;
        const dx = vis[0] - q.x, dz = vis[2] + 5 - q.z, rx = Math.max(-0.5, Math.min(0.5, dx / 7)), ry = Math.max(-0.4, Math.min(0.42, (vis[1] - q.h * 0.6) / Math.max(dz, 3)));
        if (q.i === opt.vedette) { q.rx += (0.02 - q.rx) * a; } else q.rx += (rx - q.rx) * a; q.ry += (ry - q.ry) * a; q.pen += (dx * -0.012 - q.pen) * a;
        q.clin = Math.max(0, q.clin - dt); const cl = q.clin > 0 ? 1 : 0, but2 = Math.max(cl, q.eveil ? 0.06 : opt.dort ? 0.97 : 0.52);
        q.lid += (but2 - q.lid) * (1 - Math.exp(-dt * 22));
        bouge += Math.abs(q.vy) + Math.abs(q.vs) * 0.3 + Math.abs(q.s) * 5 + Math.abs(but2 - q.lid) + q.clin;
      }
      return bouge;
    };

    const dessine = () => {
      const L = lampe(), D = norm(sub(vis, L)), o = ouv * 1.05, LP = mul(persp(Math.min(o * 2.1, 1.9), 1, 4, 40), look(L, vis));
      const mats = perso.map((q) => trs([q.x, q.y, q.z], [0, q.rx * 0.55, q.pen], [1 - q.s * 0.09, 1 + q.s * 0.16, 1 - q.s * 0.09]));
      const objets = (g, plein) => perso.forEach((q, i) => {
        if (seul >= 0 && seul !== i) return;
        if (plein) { gl.uniform3fv(g.u.K, q.k); gl.uniform2f(g.u.regard, q.rx * 0.55, q.ry); gl.uniform1f(g.u.paupiere, q.lid); }
        for (const b of q.parts) { gl.uniformMatrix4fv(g.u.M, false, mul(mats[i], b.m)); if (plein) { gl.uniform3fv(g.u.C, b.c); gl.uniform1i(g.u.type, b.t); } gl.bindVertexArray(maille[b.f].vao); gl.drawElements(gl.TRIANGLES, maille[b.f].n, gl.UNSIGNED_SHORT, 0); }
      });
      gl.bindFramebuffer(gl.FRAMEBUFFER, fz); gl.viewport(0, 0, TZ, TZ); gl.clear(gl.DEPTH_BUFFER_BIT); gl.useProgram(Q.p); gl.uniformMatrix4fv(Q.u.VP, false, LP); objets(Q, false);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      if (!opt.portrait) {
        gl.disable(gl.DEPTH_TEST); gl.useProgram(X.p); gl.bindVertexArray(vide);
        const a = etroit ? [0.98, -0.06] : [0.86, -0.12], b = proj(vis);
        gl.uniform2f(X.u.R, W, H); gl.uniform2f(X.u.A, a[0], 1 - a[1]); gl.uniform2f(X.u.B, b[0], 1 - b[1]); gl.uniform1f(X.u.W, Math.tan(o) * (etroit ? 0.62 : 0.95)); gl.uniform1f(X.u.I, force * 0.2); gl.uniform1f(X.u.T, Math.max(1, Math.round(opt.taille?.[2] || self.devicePixelRatio || 1))); gl.uniform3fv(X.u.G, FOND);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.enable(gl.DEPTH_TEST);
      }
      gl.useProgram(P.p); gl.uniformMatrix4fv(P.u.VP, false, V); gl.uniformMatrix4fv(P.u.LP, false, LP); gl.uniform3fv(P.u.E, oeil); gl.uniform3fv(P.u.L, L); gl.uniform3fv(P.u.D, D); gl.uniform3fv(P.u.G, FOND);
      gl.uniform1f(P.u.cI, Math.cos(o * 0.72)); gl.uniform1f(P.u.cO, Math.cos(o)); gl.uniform1f(P.u.force, force); gl.uniform1f(P.u.amb, amb);
      gl.uniform4fv(P.u.occ, perso.flatMap((q, i) => (seul >= 0 && seul !== i ? [0, -99, 0, 0.1] : [q.x, q.h * 0.42 + q.y, q.z, q.r * 0.95])));
      objets(P, true);
      if (!opt.portrait) { gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE); gl.uniform1i(P.u.type, 2); gl.uniform3fv(P.u.C, SOL); gl.uniformMatrix4fv(P.u.M, false, trs([0, 0, 0])); gl.bindVertexArray(maille.sol.vao); gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0); gl.disable(gl.BLEND); }
    };

    const boucle = (t) => {
      raf = 0; if (!visible || !V) return; let dt = Math.min((t - av) / 1000, 0.05); av = t;
      let b = 0; for (let k = 0; k < 2; k++) b = pas(dt / 2);
      dessine(); fin = b < 0.004 ? fin + 1 : 0; if (fin < 6) raf = requestAnimationFrame(boucle);
    };
    const reveil = () => { fin = 0; if (!raf && visible) { av = performance.now(); raf = requestAnimationFrame(boucle); } };

    const api = {
      perso, placer, reveil,
      lumiere(o = {}) { if (o.but) but = o.but; if (o.ouv) ouvB = o.ouv; if (o.force != null) forceB = o.force; if (o.amb != null) ambB = o.amb; if (o.net) { vis = [...but]; ouv = ouvB; force = forceB; amb = ambB; } reveil(); },
      viser(i) { const q = perso[i]; api.lumiere({ but: [q.x, q.h * 0.6, q.z + 0.4] }); },
      viserEcran(x, y) { // point visé au plan z = 0
        const f = 0.5, asp = W / H, z = norm(sub(oeil, vise)), X1 = norm(cross([0, 1, 0], z)), Y1 = cross(z, X1), k = Math.tan(f / 2);
        const d = [0, 1, 2].map((i) => -z[i] + X1[i] * (x * 2 - 1) * k * asp + Y1[i] * (1 - y * 2) * k), t = -oeil[2] / d[2];
        api.lumiere({ but: [oeil[0] + d[0] * t, Math.max(0.2, Math.min(3, oeil[1] + d[1] * t)), 0.4] });
      },
      saluer(i) { const q = perso[i]; if (!calme && q.y === 0) { q.vy = 5; q.vs = -2.5; } q.clin = 0.1; reveil(); },
      cligner(i) { perso[i].clin = 0.11; reveil(); },
      final() { for (let k = 0; k < 400; k++) pas(1 / 60); dessine(); },
      portrait(i, dort) { seul = i; opt.dort = dort; placer(); vis = but = [0.6, 1.2, 0]; ouv = ouvB = 0.5; force = forceB = 2.5; amb = ambB = 2.1; for (let k = 0; k < 240; k++) pas(1 / 60); if (dort) perso[i].lid = 0.97; dessine(); return cv.toDataURL('image/png'); },
      visible(v) { visible = v; if (v) reveil(); else if (raf) { cancelAnimationFrame(raf); raf = 0; } }
    };
    placer();
    return api;
  };

  /* ---------- Côté Worker : premier message = canvas et options, ensuite { f: méthode, a: arguments } ---------- */
  if (typeof document === 'undefined') {
    let scene = null, opt = null;
    self.onmessage = async ({ data: m }) => {
      if (m.cv) {
        opt = { ...m.opt, taille: m.taille, surPlace: (places) => postMessage({ places }) };
        scene = await self.creerScene(m.cv, opt); postMessage({ pret: scene ? scene.perso.map((q) => q.x) : null }); return;
      }
      if (m.taille) opt.taille = m.taille;
      scene?.[m.f](...(m.a || []));
    };
  }
})();
