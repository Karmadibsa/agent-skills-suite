// Une seule maille de 23 000 sommets. Le navigateur ne redessine qu’à la demande.
(() => {
  const panel = document.querySelector('.cover-visual');
  const buttons = [...panel.querySelectorAll('.exhibit-switch button')];
  const canvas = document.getElementById('sculpture');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const weight = panel.querySelector('#lettres input');
  let draw = () => {};
  const select = id => {
    for (const button of buttons) {
      const current = button.getAttribute('aria-controls') === id;
      button.setAttribute('aria-pressed',String(current));
      const scene = document.getElementById(button.getAttribute('aria-controls'));
      scene.hidden = !current;
      if (current && !reduced.matches) scene.animate?.([{opacity:.55},{opacity:1}],{duration:240});
    }
    if (id === 'volume') draw();
  };
  buttons.forEach(b => b.onclick = () => select(b.getAttribute('aria-controls')));
  weight.oninput = () => weight.parentElement.parentElement.style.setProperty('--weight',weight.value);
  const fallback = () => {
    buttons[0].hidden = true;
    if (!canvas.parentElement.hidden) select('encres');
  };
  const gl = canvas.getContext('webgl',{antialias:true,alpha:true,premultipliedAlpha:true});
  if (!gl) return fallback();
  canvas.addEventListener('webglcontextlost',fallback);
  const vertex = `
    attribute vec3 position, normal;
    uniform vec2 angle, scale;
    varying vec3 n, p;
    void main() {
      vec2 c=cos(angle), s=sin(angle);
      mat3 spin=mat3(c.x,0.,s.x, 0.,1.,0., -s.x,0.,c.x);
      mat3 tilt=mat3(1.,0.,0., 0.,c.y,-s.y, 0.,s.y,c.y);
      p=tilt*spin*position;
      n=tilt*spin*normal;
      float w=1.-p.z*.033;
      gl_Position=vec4((p.xy+vec2(0.,.04))*scale, -p.z*.13,w);
    }`;
  const fragment = `
    precision highp float;
    varying vec3 n,p;
    uniform vec3 tint;
    float band(float a,float b,float x) {
      return smoothstep(a-.035,a+.035,x)*(1.-smoothstep(b-.035,b+.035,x));
    }
    void main() {
      vec3 N=normalize(n), V=normalize(vec3(-p.xy*.033,1.-p.z*.033));
      vec3 R=reflect(-V,N);
      float rim=pow(1.-abs(dot(N,V)),3.);
      float h=R.y+.28*R.x+.14*sin(R.z*7.);
      float broad=smoothstep(-.4,.95,h);
      vec3 pearl=.54+.46*cos(4.2*h+R.x*2.+vec3(.3,1.9,3.2));
      vec3 base=mix(tint*.24,tint*1.35,broad);
      base+=.14*pearl+.08*rim;
      base*=.54+.46*smoothstep(-.65,.32,h);
      base=mix(base,vec3(.87,.9,1.),.78*pow(max(0.,dot(R,normalize(vec3(-.6,.6,.4)))),5.));
      base+=vec3(.43,.58,.82)*band(-.84,-.64,h)*(.65+.35*R.z);
      base+=vec3(1.,.72,.47)*band(-.63,-.575,h)*.8;
      base+=vec3(.82,.93,1.)*band(.55,.74,h)*(.62+.42*R.z);
      base+=vec3(.85,.96,1.)*band(.84,.9,h);
      base+=vec3(1.,.95,.87)*band(.65,.75,R.x+.14*R.z)*.74;
      base+=vec3(.95,.88,1.)*pow(max(0.,dot(R,normalize(vec3(.58,-.35,.8)))),24.);
      base=mix(base,pearl*.5+vec3(.54,.55,.57),rim*.86);
      base*=.66+.34*smoothstep(-1.6,.45,p.z);
      gl_FragColor=vec4(base,1.);
    }`;
  const program = gl.createProgram();
  for (const [type,source] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]) {
    const shader=gl.createShader(type);
    gl.shaderSource(shader,source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) return fallback();
    gl.attachShader(program,shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program,gl.LINK_STATUS)) return fallback();
  gl.useProgram(program);
  const {sin,cos,hypot,PI} = Math;
  const unit = a => a.map(x => x/hypot(...a));
  const cross = ([x,y,z],[u,v,w]) => [y*w-z*v,z*u-x*w,x*v-y*u];
  const diff = (a,b) => a.map((v,i)=>v-b[i]);
  const path = t => [sin(t)+2*sin(2*t),cos(t)-2*cos(2*t),-1.09*sin(3*t)];
  // Le repère périodique maintient la section elliptique fermée après un tour.
  function point(t,a) {
    const center=path(t);
    const tangent=unit(diff(path(t+.0001),path(t-.0001)));
    const u=unit(cross(tangent,[0,0,1])), v=cross(tangent,u);
    const k=2*t+.45*sin(3*t);
    const radius=1+.004*cos(12*a);
    const x=1.03*cos(a)*radius, y=.59*sin(a)*radius;
    return center.map((d,i)=> d+u[i]*(x*cos(k)-y*sin(k))+v[i]*(x*sin(k)+y*cos(k)));
  }
  const pos=[], indices=[], normals=[];
  const rows=240, cols=96;
  for(let i=0;i<rows;i++) for(let j=0;j<cols;j++) {
    pos.push(point(2*PI*i/rows,2*PI*j/cols));
  }
  const at=(i,j)=>((i+rows)%rows)*cols+(j+cols)%cols;
  for(let i=0;i<rows;i++) for(let j=0;j<cols;j++) {
    const a=at(i,j),b=at(i+1,j),c=at(i+1,j+1),d=at(i,j+1);
    indices.push(a,b,c,a,c,d);
    normals.push(...unit(cross(diff(pos[d],pos[at(i,j-1)]),diff(pos[b],pos[at(i-1,j)]))));
  }
  for(const [name,data] of [['position',pos.flat()],['normal',normals]]) {
    const attr=gl.getAttribLocation(program,name);
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);
    gl.enableVertexAttribArray(attr);
    gl.vertexAttribPointer(attr,3,gl.FLOAT,false,0,0);
  }
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices),gl.STATIC_DRAW);
  gl.enable(gl.DEPTH_TEST);
  const angle=gl.getUniformLocation(program,'angle'), scale=gl.getUniformLocation(program,'scale');
  const tint=gl.getUniformLocation(program,'tint');
  const colors={'liquid-glass':[.06,.53,.9],'liquid-design':[.91,.08,.28],
    'neo-brutalism':[.95,.58,.03],'swiss-flat':[.96,.14,.01],
    industrial:[.64,.66,.68],'editorial-galerie':[.72,.13,.31]};
  let x=.34,y=.24,tx=x,ty=y,frame=0,last=0;
  function paint(time) {
    frame=0;
    if (!canvas.clientWidth || gl.isContextLost()) return;
    const dpr=Math.min(devicePixelRatio,1.75,1300/Math.max(canvas.clientWidth,canvas.clientHeight));
    const w=Math.round(canvas.clientWidth*dpr), h=Math.round(canvas.clientHeight*dpr);
    if (canvas.width!==w || canvas.height!==h) { canvas.width=w; canvas.height=h; }
    const step=reduced.matches ? 1 : 1-Math.exp(-Math.min(50,time-last)/85);
    last=time;
    x+=(tx-x)*step; y+=(ty-y)*step;
    const size=Math.min(w,h*.865)/4.21;
    gl.viewport(0,0,w,h);
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.uniform2f(scale,size/w,size/h);
    gl.uniform2f(angle,x,y);
    gl.uniform3fv(tint,colors[document.documentElement.dataset.daPreview]||[.115,.2,.91]);
    gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0);
    if (Math.abs(tx-x)+Math.abs(ty-y)>.001) draw();
  }
  draw=()=>{ if (!frame) frame=requestAnimationFrame(paint); };
  let drag=null, anchorX=x, anchorY=y;
  canvas.onpointerdown=e=>{
    if (!e.isPrimary || e.button!==0) return;
    canvas.setPointerCapture(e.pointerId);
    drag={x:e.clientX,y:e.clientY,tx,ty};
  };
  canvas.onpointermove=e=>{
    if (!e.isPrimary) return;
    if (drag) {
      tx=drag.tx+(e.clientX-drag.x)*.012;
      ty=drag.ty+(e.clientY-drag.y)*.012;
    } else if (!reduced.matches && e.pointerType==='mouse') {
      tx=anchorX+(e.offsetX/canvas.clientWidth-.5)*.8;
      ty=anchorY+(e.offsetY/canvas.clientHeight-.5)*.65;
    } else return;
    draw();
  };
  canvas.onlostpointercapture=()=>{ drag=null; anchorX=tx; anchorY=ty; };
  canvas.onpointerleave=()=>{ if (!drag) { tx=anchorX; ty=anchorY; draw(); } };
  function turn(dx,dy) { tx=anchorX+=dx; ty=anchorY+=dy; draw(); }
  canvas.onkeydown=e=>{
    if (e.key==='Home') { anchorX=.34; anchorY=.24; turn(0,0); }
    else {
      const delta={ArrowLeft:[-.3,0],ArrowRight:[.3,0],ArrowDown:[0,.3],ArrowUp:[0,-.3]}[e.key];
      if (!delta) return;
      turn(...delta);
    }
    e.preventDefault();
  };
  panel.querySelector('.turn').onclick=()=>turn(.82,.24);
  new ResizeObserver(draw).observe(canvas);
  window.addEventListener('studio-change',draw);
  reduced.addEventListener('change',draw);
  draw();
})();
