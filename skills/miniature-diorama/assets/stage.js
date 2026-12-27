// stage.js: the camera with its macro lens, the light of the room, the clock and the capture hook.
import * as T from './three.js';
import { world, lights } from './mini.js';
export const ease = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
export const ramp = (t, start, dur) => Math.min(1, Math.max(0, (t - start) / dur));
/** 0 -> 1 with a small overshoot */
export const pop = (t, start, dur = 0.45) => { const k = ramp(t, start, dur), u = k - 1; return k <= 0 ? 0 : 1 + 2.4 * u * u * u + 1.4 * u * u; };
export const mix = (a, b, k) => Array.isArray(a) ? a.map((v, i) => v + (b[i] - v) * k) : a + (b - a) * k;
/** 0, going up and down for ever. every: seconds of each swing */
export const sway = (t, every = 2, late = 0) => Math.sin((t / every + late) * Math.PI * 2);
/** Goes from one shot to the next. shots: [second, {at, to, lens, focus, blur}]. The camera waits in each one until `leave` seconds before the next */
export const film = (t, shots, leave = 1) => { let i = 0; while (i < shots.length - 1 && t >= shots[i + 1][0]) i++; const A = shots[i][1], n = shots[i + 1]; if (!n) return A; const k = ease(ramp(t, n[0] - (n[2] ?? leave), n[2] ?? leave)); return Object.fromEntries(Object.keys(A).map((q) => [q, mix(A[q], n[1][q] ?? A[q], k)])); };

/** paint(t, studio) moves the pieces for one pose. studio.shot = {at, to, lens, focus, blur}: camera, where it looks, its angle, the point in focus, and how much the rest melts (0 to 100). studio.night = 0 to 1 */
export async function run({ paint, dur = 8, poses = 12, sounds = [], shot = { at: [5.2, 20, 38], to: [0.15, 3.75, -0.6], lens: 29, focus: [1.2, 1.9, 4.9], blur: 58 }, night = 1 }) {
  const Q = new URLSearchParams(location.search), [w, h] = (Q.get('size') || (Q.has('capture') ? '1080x1920' : '540x960')).split('x').map(Number), big = w > 700;
  const r = new T.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true }); r.setPixelRatio(1); r.setSize(w, h); r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap; document.body.appendChild(r.domElement);
  const sky = new T.HemisphereLight('#7f92c8', '#5a3626', 0.62), key = new T.SpotLight('#ccd6ff', 400, 80, 0.5, 0.6, 1.7), side = new T.SpotLight('#ffa468', 300, 70, 0.55, 0.7, 1.7); key.position.set(-14, 24, 14); key.target.position.set(0, 2, -2); key.castShadow = true; key.shadow.mapSize.set(big ? 4096 : 2048, big ? 4096 : 2048); key.shadow.camera.near = 8; key.shadow.camera.far = 70; key.shadow.bias = -0.0005; key.shadow.normalBias = 0.03; key.shadow.radius = 4; side.position.set(18, 15, 16); side.target.position.set(0, 2, 0); world.add(sky, key, key.target, side, side.target); const desk = new T.PointLight('#ffb27a', 420, 60, 1.7); desk.position.set(6, 15, 27); world.add(desk);
  const cam = new T.PerspectiveCamera(29, w / h, 1, 200), A = big ? 1 : 1.5, RT = new T.WebGLRenderTarget(w * A, h * A, { type: T.HalfFloatType, samples: 4 }); RT.depthTexture = new T.DepthTexture(w * A, h * A); RT.depthTexture.type = T.UnsignedIntType;
  // the macro lens: what is far from the plane of focus melts into discs of light
  const lens = new T.ShaderMaterial({ depthTest: false, uniforms: { c: { value: RT.texture }, d: { value: RT.depthTexture }, px: { value: new T.Vector2(1 / w, 1 / h) }, S: { value: w / 1080 }, F: { value: 40 }, B: { value: 58 }, n: { value: cam.near }, f: { value: cam.far } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: `varying vec2 u;uniform sampler2D c,d;uniform vec2 px;uniform float S,F,B,n,f;
float Z(vec2 p){float z=texture2D(d,p).x*2.-1.;return 2.*n*f/(f+n-z*(f-n));}float coc(float z){return clamp((z-F)/z*B,-.38*B,.7*B)*S;}
float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
void main(){float z=Z(u),r=abs(coc(z));vec3 s=min(texture2D(c,u).rgb,vec3(14.));float W=1.,a=h(u*999.)*6.28;float M=0.;for(int i=0;i<12;i++){float t=float(i)*2.4;M=max(M,min(abs(coc(Z(u+vec2(cos(t),sin(t))*px*S*(6.+4.*float(i))))),S*(6.+4.*float(i))+2.));}float mr=max(r,M);
float N=clamp(mr*mr*.45/S/S,6.,110.);for(int i=0;i<110;i++){if(float(i)>=N)break;float k=sqrt((float(i)+.5)/N)*mr,t=float(i)*2.39996+a*.12;vec2 q=u+vec2(cos(t),sin(t))*k*px;float zz=Z(q),cr=abs(coc(zz));if(zz>z+.6)cr=min(cr,r*1.6+.5);float m=smoothstep(k-1.5,k+1.5,cr);vec3 e=min(texture2D(c,q).rgb,vec3(14.));m*=1.+.35*max(max(e.r,e.g),e.b);s+=e*m;W+=m;}
vec3 v=s/W*1.15;vec2 o=u-.5;v*=1.-.75*dot(o,o)*1.3;v=(v*(2.51*v+.03))/(v*(2.43*v+.59)+.14);v=pow(clamp(v,0.,1.),vec3(1./2.2));v+=(h(u*777.)-.5)*.03;gl_FragColor=vec4(v,1.);}` }), screen = new T.Scene(), eye = new T.Camera(); screen.add(new T.Mesh(new T.PlaneGeometry(2, 2), lens));
  const studio = { shot, night, sky, key, side, desk }, day = { sky: [new T.Color('#e4ecf5'), new T.Color('#b98f66'), 1.5], key: [new T.Color('#fff1d8'), 1150], side: 330 }, dark = { sky: [sky.color.clone(), sky.groundColor.clone(), sky.intensity], key: [key.color.clone(), key.intensity], side: side.intensity };
  const light = (k) => { sky.color.lerpColors(day.sky[0], dark.sky[0], k); sky.groundColor.lerpColors(day.sky[1], dark.sky[1], k); sky.intensity = mix(day.sky[2], dark.sky[2], k); key.color.lerpColors(day.key[0], dark.key[0], k); key.intensity = mix(day.key[1], dark.key[1], k); side.intensity = mix(day.side, dark.side, k); };
  let t = 0, pose = -1, drawn = -2; const step = () => { const n = Math.floor(t * poses + 1e-4); if (n === pose) return 0; pose = n; return 1; };
  const draw = () => { if (drawn === pose) return; drawn = pose; lights(1); paint(pose / poses, studio); light(studio.night); const s = studio.shot; cam.fov = s.lens; cam.position.set(...s.at); cam.lookAt(...s.to); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); lens.uniforms.F.value = -new T.Vector3(...s.focus).applyMatrix4(cam.matrixWorldInverse.copy(cam.matrixWorld).invert()).z; lens.uniforms.B.value = s.blur; r.setRenderTarget(RT); r.render(world, cam); r.setRenderTarget(null); r.render(screen, eye); };
  const restart = () => { t = 0; pose = -1; drawn = -2; step(); }; restart(); draw(); window.__stage = { dur, poses, sounds, restart, advance: (x) => { t += x; return step(); }, paint: draw }; window.__ready = 1;
  if (!Q.has('capture')) { let p = 0; const loop = (now) => { t += Math.min(0.1, (now - (p || now)) / 1000); p = now; if (t > dur) restart(); step(); draw(); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
}
