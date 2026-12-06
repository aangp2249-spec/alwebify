/* =========================================================
   Alwebify — aliran cahaya (WebGL, tanpa pustaka)
   Satu aliran cahaya hijau lime yang mengalir sepanjang halaman,
   bergeser saat di-scroll dan mengikuti kursor. Jika WebGL tidak
   tersedia atau pengguna memilih "kurangi gerakan", latar biasa dipakai.
   ========================================================= */
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cv = document.createElement('canvas');
  cv.className = 'flow'; cv.setAttribute('aria-hidden', 'true');
  const gl = cv.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: 'low-power' });
  if (!gl) return;
  document.body.prepend(cv);
  document.documentElement.classList.add('has-flow');

  const vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const fs = `precision mediump float;
uniform vec2 r;uniform float t;uniform float s;uniform vec2 m;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
void main(){
 vec2 uv=(gl_FragCoord.xy-.5*r)/r.y;
 float tt=t*.12;
 vec2 q=uv*1.1+vec2(0.,s*.9);
 float w=fbm(q*1.3+vec2(tt,-tt*.6));
 float w2=fbm(q*2.4-vec2(tt*.8,tt*.3)+w);
 /* jalur aliran: kurva diagonal yang berkelok */
 float path=uv.x*.55+.18*sin(uv.y*2.2+s*3.+tt*2.)+(w-.5)*.55+(m.x-.5)*.18;
 float d=abs(path-(uv.y*.25+.05*sin(tt*3.)));
 float core=.0012/(d*d+.0012);
 float halo=exp(-d*7.)*.38;
 float mist=smoothstep(.45,.95,w2)*exp(-d*3.)*.4;
 vec3 lime=vec3(.776,.953,.42),mint=vec3(.43,.95,.79),deep=vec3(.08,.22,.12);
 vec3 col=deep*mist*1.4+mix(lime,mint,smoothstep(-.4,.6,uv.y+w*.4))*(halo+mist*.5)+vec3(.95,1.,.85)*core*.35;
 /* serat-serat tipis di sekitar aliran */
 float fib=pow(abs(sin((path-uv.y*.25)*90.+w2*14.)),24.)*exp(-d*22.)*.18;
 col+=lime*fib;
 float vig=smoothstep(1.25,.25,length(uv*vec2(.85,1.)));
 col*=vig*.8;
 float a=clamp(max(max(col.r,col.g),col.b)*1.1,0.,1.);
 gl_FragColor=vec4(col,a);
}`;
  const sh = (type, src) => { const o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); return gl.getShaderParameter(o, gl.COMPILE_STATUS) ? o : null; };
  const v = sh(gl.VERTEX_SHADER, vs), f = sh(gl.FRAGMENT_SHADER, fs);
  if (!v || !f) { cv.remove(); document.documentElement.classList.remove('has-flow'); return; }
  const pr = gl.createProgram(); gl.attachShader(pr, v); gl.attachShader(pr, f); gl.linkProgram(pr); gl.useProgram(pr);
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = { r: gl.getUniformLocation(pr, 'r'), t: gl.getUniformLocation(pr, 't'), s: gl.getUniformLocation(pr, 's'), m: gl.getUniformLocation(pr, 'm') };

  let W = 0, H = 0, mx = .5, my = .5, tmx = .5, sc = 0, tsc = 0, run = true;
  const SCALE = Math.min(devicePixelRatio || 1, 1.25) * 0.6; /* render lebih kecil lalu diperbesar: ringan dan tetap halus */
  function size() { W = Math.ceil(innerWidth * SCALE); H = Math.ceil(innerHeight * SCALE); cv.width = W; cv.height = H; gl.viewport(0, 0, W, H); }
  size(); addEventListener('resize', size);
  addEventListener('pointermove', e => { tmx = e.clientX / innerWidth; my = e.clientY / innerHeight; }, { passive: true });
  const maxS = () => Math.max(1, document.documentElement.scrollHeight - innerHeight);
  addEventListener('scroll', () => { tsc = scrollY / maxS(); }, { passive: true });
  document.addEventListener('visibilitychange', () => { run = !document.hidden; if (run) requestAnimationFrame(loop); });
  const start = performance.now();
  function loop(now) {
    if (!run) return;
    mx += (tmx - mx) * .04; sc += (tsc - sc) * .06;
    gl.uniform2f(U.r, W, H); gl.uniform1f(U.t, (now - start) / 1000); gl.uniform1f(U.s, sc); gl.uniform2f(U.m, mx, my);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
  requestAnimationFrame(() => cv.classList.add('on'));
})();
