(function defineVerreOptique() {
  // Lentille locale. Le fond est calculé une fois, seule la région du verre est rééchantillonnée.
  const N = 900;
  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
  const { sin, cos, abs, pow } = Math;

  function textile(ctx) {
    // Une étoffe rayée dont la trame se resserre dans les plis.
    const pixels = ctx.createImageData(N, N);
    let seed = 41;
    for (let j = 0, p = 0; j < N; j++) {
      const y = j / N;
      for (let i = 0; i < N; i++) {
        const x = i / N;
        const u = x + .24 * sin(4.5*y - .6 + .95*x) - .38*y + .06*sin(11*y + 2.8*x);
        const t = 13*u + .8*sin(9*u + 3*y) + y*3;
        const fold = .5 + .5*sin(t + .57*cos(2*t + 1.4*y));
        const silk = pow(fold, 4);
        const red = u < .53 + .11*cos(5*y);
        const thread = 3.8*sin(825*u + 4*sin(t)) + 2*cos(1610*y - 14*u);
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        const grain = thread + 11 * (seed / 4294967296 - .5);
        const shade = .24 + .76*fold;
        const piping = abs(u - .53 - .11*cos(5*y));
        const line = piping < .004 || abs(piping - .018) < .0015;
        pixels.data[p++] = (line ? 242 : red ? 106 + 153*shade + 32*silk : 9 + 12*shade + 83*silk) + grain;
        pixels.data[p++] = (line ? 188 : red ? 6 + 37*shade + 94*silk : 8 + 50*shade + 102*silk) + grain;
        pixels.data[p++] = (line ? 127 : red ? 21 + 20*shade + 39*silk : 28 + 215*shade + 28*silk) + grain;
        pixels.data[p++] = 255;
      }
    }
    ctx.putImageData(pixels, 0, 0);
  }

  class VerreOptique extends HTMLElement {
    static source() { return '(' + defineVerreOptique.toString() + ')();'; }
    static observedAttributes = ['x', 'y', 'width', 'height', 'blur', 'radius', 'refraction', 'dispersion', 'highlight', 'plain', 'grid'];
    connectedCallback() {
      if (!this.canvas) {
        this.canvas = document.createElement('canvas');
        this.canvas.width = this.canvas.height = N;
        this.canvas.style.cssText = 'display:block;width:100%;height:auto;touch-action:pan-y';
        this.append(this.canvas);
        this.ctx = this.canvas.getContext('2d', { alpha: false });
        this.photo = document.createElement('canvas');
        this.photo.width = this.photo.height = N;
        this.buffer = this.photo.cloneNode();
        this.setImage();
        this.canvas.addEventListener('pointerdown', e => {
          if (e.button !== 0 || !e.isPrimary || this.hasAttribute('plain')) return;
          this.canvas.setPointerCapture(e.pointerId);
          this.move(e);
        });
        this.canvas.addEventListener('pointermove', e => {
          if (this.canvas.hasPointerCapture(e.pointerId)) this.move(e);
        });
        this.addEventListener('keydown', e => {
          const delta = {ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
          if (!delta || this.hasAttribute('plain')) return;
          e.preventDefault();
          this.position(this.num('x',50)+delta[0]*2, this.num('y',50)+delta[1]*2);
        });
      }
      this.schedule();
    }
    disconnectedCallback() { cancelAnimationFrame(this.frame); this.frame = 0; }
    attributeChangedCallback(name) {
      if (name === 'grid' || name === 'blur') this.source = null;
      if (this.ctx && this.isConnected) this.schedule();
    }
    setImage(img) {
      const ctx = this.photo.getContext('2d');
      if (img) {
        const size = Math.min(img.width, img.height);
        ctx.fillStyle = '#17203a';
        ctx.fillRect(0,0,N,N);
        ctx.drawImage(img,(img.width-size)/2,(img.height-size)/2,size,size,0,0,N,N);
      } else textile(ctx);
      this.source = null;
      this.schedule();
    }
    num(name, fallback) {
      const value = Number(this.getAttribute(name) ?? fallback);
      return Number.isFinite(value) ? clamp(value, 0, 100) : fallback;
    }
    move(event) {
      const r = this.canvas.getBoundingClientRect();
      this.position(100*(event.clientX-r.left)/r.width,100*(event.clientY-r.top)/r.height);
    }
    position(x,y) {
      this.setAttribute('x', Math.round(clamp(x,22,78)));
      this.setAttribute('y', Math.round(clamp(y,29,71)));
      this.dispatchEvent(new Event('input',{bubbles:true}));
    }
    schedule() {
      if (!this.frame) this.frame = requestAnimationFrame(() => { this.frame = 0; this.draw(); });
    }
    draw() {
      if (!this.source) {
        const g = this.buffer.getContext('2d', {willReadFrequently:true});
        g.drawImage(this.photo,0,0);
        if (this.hasAttribute('grid')) {
          g.fillStyle = '#102049';
          g.fillRect(0,0,N,N);
          g.fillStyle = '#a0ebff';
          for (let i = 0; i < N; i+=36) {
            g.fillRect(i,0,2,N); g.fillRect(0,i,N,2);
          }
        }
        const blur = this.num('blur',0);
        let sample = g;
        if (blur && 'filter' in g) {
          this.blurred ??= this.buffer.cloneNode();
          sample = this.blurred.getContext('2d',{willReadFrequently:true});
          sample.clearRect(0,0,N,N);
          sample.filter = 'blur('+blur*.12+'px)';
          sample.drawImage(this.buffer,0,0);
        }
        this.source = sample.getImageData(0,0,N,N).data;
      }
      const ctx = this.ctx;
      ctx.drawImage(this.buffer,0,0);
      if (this.hasAttribute('plain')) return;
      const cx = clamp(this.num('x',50),22,78)*9;
      const cy = clamp(this.num('y',50),29,71)*9;
      const a = Math.round(clamp(this.num('width',41),12,42)*4.5);
      const b = Math.round(clamp(this.num('height',54),12,56)*4.5);
      const radius = 4 + this.num('radius',34)*.01*(Math.min(a,b)-4);
      const strength = this.num('refraction',76) / 100;
      const rainbow = this.num('dispersion',40) / 100;
      const shine = this.num('highlight',85) / 100;
      const src = this.source;
      const patch = ctx.createImageData(2*a,2*b);
      const out = patch.data;
      // Distance au bord d’un rectangle arrondi et normale locale.
      for (let y=-b, p=0; y<b; y++) {
        for (let x=-a; x<a; x++, p+=4) {
          const qx=abs(x)-a+radius, qy=abs(y)-b+radius;
          const vx=Math.max(qx,0), vy=Math.max(qy,0);
          const length=Math.sqrt(vx*vx+vy*vy);
          const depth=radius-length-Math.min(Math.max(qx,qy),0);
          if (depth < 0) continue;
          const nx=Math.sign(x)*(length ? vx/length : Number(qx>qy));
          const ny=Math.sign(y)*(length ? vy/length : Number(qy>=qx));
          const rim=Math.max(0,1-depth/47);
          const bend=strength*72*rim*rim;
          const scale=1-.075*strength;
          const light=shine*(Math.max(0,1-depth/3)*205 + rim**6*(85+60*(nx-ny)) + 28*rim**2);
          for (let c=0;c<3;c++) {
            const shift=bend*(1+(c-1)*rainbow*.27);
            const sx=clamp(Math.round(cx+x*scale-nx*shift),0,N-1);
            const sy=clamp(Math.round(cy+y*scale-ny*shift),0,N-1);
            out[p+c]=src[4*(sy*N+sx)+c]*(.96-rim*.23)+11+light;
          }
          out[p+3]=255;
        }
      }
      this.lens ??= document.createElement('canvas');
      if (this.lens.width !== 2*a || this.lens.height !== 2*b) {
        this.lens.width=2*a; this.lens.height=2*b;
      }
      this.lens.getContext('2d').putImageData(patch,0,0);
      ctx.save();
      ctx.shadowColor='rgba(0,8,36,.48)'; ctx.shadowBlur=24; ctx.shadowOffsetY=16;
      ctx.drawImage(this.lens,cx-a,cy-b);
      ctx.restore();
    }
  }
  if (!customElements.get('verre-optique')) customElements.define('verre-optique', VerreOptique);
})();
