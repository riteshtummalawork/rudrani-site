import{a as d,j as t}from"./vendor-react-C_3bAcc9.js";import{J as O,S as G,K as k,C as b,Q as T,h as $,X as P,Y as B,u as D,r as z,Z as I,$ as C,a0 as U,a1 as w,i as L,n as X,o as M,a2 as N,a3 as V}from"./vendor-three-q56okapU.js";import{j as W}from"./index-YUskdFej.js";import{E as q,B as H,V as Y}from"./vendor-postfx-BbsgCRmx.js";import"./vendor-gsap-DdEiTQuA.js";import"./vendor-supabase-C0j3487_.js";function Z(){const r=document.createElement("canvas");r.width=512,r.height=512;const o=r.getContext("2d"),a=document.createElement("canvas");a.width=512,a.height=512;const s=a.getContext("2d");o.fillStyle="#808080",o.fillRect(0,0,512,512),s.fillStyle="#484848",s.fillRect(0,0,512,512);let u=4219;const l=()=>(u=u*16807%2147483647,(u-1)/2147483646);for(let e=0;e<2400;e++){const n=l()*512,p=l()*512,f=1.8+l()*5.2,h=Math.floor(105+l()*48),v=Math.floor(55+l()*55),g=o.createRadialGradient(n,p,0,n,p,f);g.addColorStop(0,`rgb(${h},${h},${h})`),g.addColorStop(1,"rgba(128,128,128,0)"),o.fillStyle=g,o.beginPath(),o.arc(n,p,f,0,Math.PI*2),o.fill(),s.fillStyle=`rgba(${v},${v},${v},0.22)`,s.beginPath(),s.arc(n,p,f*1.15,0,Math.PI*2),s.fill()}const i=new P(r);i.wrapS=i.wrapT=B,i.repeat.set(3,3);const m=new P(a);return m.wrapS=m.wrapT=B,m.repeat.set(3,3),{bumpMap:i,roughnessMap:m}}function J(c=4){const{bumpMap:r,roughnessMap:o}=Z(),a=new O,s=a.load("/textures/chakra-inscriptions.webp");s.colorSpace=G,s.anisotropy=c;const u=a.load("/textures/chakra-inscriptions-bump.webp");u.anisotropy=c;const l=new k({color:new b("#D4A349"),emissive:new b("#2E1804"),emissiveIntensity:.22,metalness:.9,roughness:.26,roughnessMap:o,bumpMap:r,bumpScale:.008,clearcoat:.16,clearcoatRoughness:.24,reflectivity:.95,envMapIntensity:1.55}),i=new k({color:new b("#F5C96B"),emissive:new b("#4A2906"),emissiveIntensity:.36,metalness:.91,roughness:.23,roughnessMap:o,bumpMap:r,bumpScale:.004,clearcoat:.22,clearcoatRoughness:.18,reflectivity:1,envMapIntensity:1.85}),m=new T({color:new b("#8A5424"),metalness:.86,roughness:.42,bumpMap:r,bumpScale:.01,envMapIntensity:1.1}),e=new T({map:s,bumpMap:u,bumpScale:.02,emissive:new b("#F5C96B"),emissiveMap:s,emissiveIntensity:.32,metalness:.88,roughness:.28,envMapIntensity:1.25,side:$});return{antiqueGold:l,bevelGold:i,bronzeCollar:m,inscriptionBand:e,dispose:()=>{r.dispose(),o.dispose(),s.dispose(),u.dispose(),l.dispose(),i.dispose(),m.dispose(),e.dispose()}}}function K(){const r=document.createElement("canvas");r.width=128,r.height=128;const o=r.getContext("2d"),a=128/2,s=o.createRadialGradient(a,a,0,a,a,a);s.addColorStop(0,"rgba(255, 244, 210, 0.92)"),s.addColorStop(.22,"rgba(245, 201, 107, 0.48)"),s.addColorStop(.55,"rgba(200, 155, 66, 0.10)"),s.addColorStop(1,"rgba(200, 155, 66, 0)"),o.fillStyle=s,o.fillRect(0,0,128,128),o.save(),o.translate(a,a);for(let l=0;l<2;l++){o.rotate(Math.PI/2);const i=o.createLinearGradient(-a*.85,0,a*.85,0);i.addColorStop(0,"rgba(245, 201, 107, 0)"),i.addColorStop(.5,"rgba(255, 240, 195, 0.45)"),i.addColorStop(1,"rgba(245, 201, 107, 0)"),o.fillStyle=i,o.fillRect(-a*.85,-1.6,a*1.7,3.2)}o.restore();const u=new P(r);return u.colorSpace=G,u}const Q=[[1.41,0,.03],[0,1.41,.03],[-1.41,0,.03],[0,-1.41,.03]];function ee({quality:c,scale:r,timelineState:o,reducedMotion:a,paused:s,pointerParallax:u}){const{gl:l}=D(),i=d.useRef(null),m=d.useRef(null),e=d.useMemo(()=>W(c),[c]),n=d.useMemo(()=>J(Math.min(8,l.capabilities.getMaxAnisotropy())),[l]),p=d.useMemo(()=>K(),[]);return d.useEffect(()=>()=>{e.dispose(),n.dispose(),p.dispose()},[e,n,p]),z((f,h)=>{const v=i.current;if(!v)return;const g=o.current,R=s?0:Math.min(h,.05);if(!a&&!s){const y=g.surgeProgress,E=y*y*Math.PI*2*2.5;v.rotation.z-=R*(Math.PI*2/60+E)}const A=a?0:u.y*.045,F=a?0:u.x*.055;v.rotation.x=C.lerp(v.rotation.x,A,.05),v.rotation.y=C.lerp(v.rotation.y,F,.05);const x=Math.max(.001,g.chakramReveal),S=1+g.surgeProgress*g.surgeProgress*.9,j=r*(.86+.14*x)*S;if(v.scale.setScalar(j),n.antiqueGold.envMapIntensity=.35+x*1.15+g.surgeProgress*.5,n.bevelGold.envMapIntensity=.45+x*1.35+g.surgeProgress*.6,n.inscriptionBand.emissiveIntensity=.08+x*.28+g.surgeProgress*.35,m.current){const y=.5+.25*Math.sin(f.clock.elapsedTime*1.4);m.current.opacity=x*y*(1-g.surgeProgress*.65)}}),t.jsxs("group",{ref:i,children:[t.jsx("mesh",{geometry:e.rings,material:n.antiqueGold}),t.jsx("mesh",{geometry:e.innerCollar,material:n.bronzeCollar}),t.jsx("mesh",{geometry:e.inscriptions,material:n.inscriptionBand}),t.jsx("mesh",{geometry:e.beads,material:n.bevelGold}),t.jsx("mesh",{geometry:e.spikes,material:n.bevelGold}),t.jsx("mesh",{geometry:e.finials,material:n.bevelGold}),Q.map((f,h)=>t.jsx("sprite",{position:f,scale:[.22,.22,1],children:t.jsx("spriteMaterial",{ref:h===0?m:void 0,map:p,transparent:!0,opacity:.45,depthWrite:!1,blending:I})},h))]})}function te({profile:c,timelineState:r}){const o=d.useRef(null),a=d.useRef(null),s=d.useRef(null),u=d.useRef(null),l=d.useRef(null),i=d.useRef(null);return z(()=>{const m=r.current,e=Math.max(.15,m.chakramReveal),n=m.surgeProgress;o.current&&(o.current.intensity=.36*e),a.current&&(a.current.intensity=3.1*e+2.4*n),s.current&&(s.current.intensity=1.45*e),u.current&&(u.current.intensity=1.05*e),l.current&&(l.current.intensity=18*e),i.current&&(i.current.intensity=1.6*e+4.2*n)}),t.jsxs(t.Fragment,{children:[t.jsx("fog",{attach:"fog",args:["#050302",6.5,16]}),t.jsx("ambientLight",{ref:o,intensity:.36,color:"#4A1D12"}),t.jsx("directionalLight",{ref:a,position:[3.6,4.2,5.2],intensity:3.1,color:"#FFE5AE"}),t.jsx("directionalLight",{ref:s,position:[-2.8,2.1,4.2],intensity:1.45,color:"#F5C96B"}),t.jsx("directionalLight",{ref:u,position:[-2.4,-3.2,2.8],intensity:1.05,color:"#A6682B"}),t.jsx("spotLight",{ref:l,position:[-4.4,2.4,-2.1],angle:.75,penumbra:.9,intensity:18,color:"#8F1218"}),t.jsx("pointLight",{ref:i,position:[0,0,-.6],intensity:1.6,distance:6.5,decay:1.8,color:"#F5C96B"}),t.jsxs(U,{resolution:c.enableEnvironment?128:64,frames:1,children:[t.jsx(w,{form:"rect",intensity:2.6,color:"#F5C96B",position:[0,.8,5.5],scale:[9,7,1]}),t.jsx(w,{form:"ring",intensity:2.8,color:"#FFE5AE",position:[2.4,3.2,4.2],scale:[4.5,4.5,1]}),t.jsx(w,{form:"circle",intensity:1.9,color:"#C89B42",position:[-2.6,2,4.4],scale:[5,5,1]}),t.jsx(w,{form:"rect",intensity:1.4,color:"#8A5424",position:[-4.2,-2.2,2.6],scale:[5,2.2,1]}),t.jsx(w,{form:"rect",intensity:1.8,color:"#650D08",position:[-3.2,2.4,-3.4],scale:[4.5,4.5,1]}),t.jsx(w,{form:"circle",intensity:1.1,color:"#F5E5C7",position:[.4,-3.8,2.2],scale:[3.2,3.2,1]})]}),c.enablePostProcessing&&t.jsxs(q,{multisampling:0,children:[t.jsx(H,{luminanceThreshold:.8,luminanceSmoothing:.35,intensity:c.bloomIntensity,mipmapBlur:!0}),t.jsx(Y,{eskil:!1,offset:.22,darkness:.74})]})]})}const oe=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,ae=`
  uniform float uTime;
  uniform float uReveal;
  uniform float uFadeOut;
  uniform float uResolutionRatio;
  varying vec2 vUv;

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float amp = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += amp * noise(p);
      p = rot * p * 2.02;
      amp *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 centered = vUv - 0.5;
    vec2 aspectCentered = vec2(centered.x * uResolutionRatio, centered.y);
    float dist = length(aspectCentered);

    // Slow billowing smoke motion independent of chakra rotation
    vec2 drift1 = aspectCentered * 2.3 + vec2(uTime * 0.022, -uTime * 0.036);
    vec2 drift2 = aspectCentered * 3.8 + vec2(-uTime * 0.016, -uTime * 0.024);
    float n1 = fbm(drift1 + fbm(drift2));
    float n2 = fbm(aspectCentered * 1.4 - vec2(0.0, uTime * 0.018));

    vec3 cObsidian = vec3(0.0196, 0.0118, 0.0078);  // #050302
    vec3 cDeepMaroon = vec3(0.149, 0.0235, 0.0235); // #260606
    vec3 cCrimson = vec3(0.396, 0.051, 0.0314);     // #650D08
    vec3 cBronzeGlow = vec3(0.541, 0.329, 0.141);   // #8A5424

    float smokeDensity = smoothstep(0.18, 0.86, n1 * 0.7 + n2 * 0.3);
    float vignette = smoothstep(0.95, 0.06, dist);

    vec3 col = mix(cObsidian, cDeepMaroon, smokeDensity * vignette * 1.15);
    col += cCrimson * pow(smokeDensity, 1.8) * smoothstep(0.75, 0.12, dist) * 0.95;

    // Subtle warm golden-crimson haze behind the open center of the chakra
    float coreGlow = exp(-dist * 3.8) * (0.45 + 0.55 * n2);
    col += cBronzeGlow * coreGlow * 0.24;

    // Outer edge darkness so top Nrityam logo and bottom CTA always have clean contrast
    float edgeDarken = smoothstep(0.12, 0.85, dist);
    col = mix(col, cObsidian, edgeDarken * 0.55);

    col *= uReveal * (1.0 - uFadeOut);
    gl_FragColor = vec4(col, 1.0);
  }
`;function se(){return new L({vertexShader:oe,fragmentShader:ae,depthWrite:!1,uniforms:{uTime:{value:0},uReveal:{value:1},uFadeOut:{value:0},uResolutionRatio:{value:16/9}}})}const re=`
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uFlowForward;
  uniform float uReveal;
  attribute float aSize;
  attribute float aSpeed;
  attribute float aPhase;
  attribute float aDepth;
  attribute float aColorMix;
  varying float vAlpha;
  varying float vColorMix;
  varying float vStretch;

  void main() {
    vec3 pos = position;

    // Organic upward + subtle diagonal drift matching reference golden sparks
    float t = uTime * aSpeed + aPhase;
    pos.y = mod(pos.y + t * 0.28 + 3.4, 6.8) - 3.4;
    pos.x += sin(t * 0.65 + pos.y * 0.9) * 0.14 + cos(t * 0.35) * 0.06;
    pos.z += cos(t * 0.45 + aPhase) * 0.12;

    // Camera-rush motion during REGISTER transition
    pos.z += uFlowForward * (2.6 + aSpeed * 1.4);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float flicker = 0.55 + 0.45 * sin(uTime * (2.2 + aSpeed * 2.5) + aPhase * 3.1);
    float edgeFade = smoothstep(-3.4, -2.2, pos.y) * smoothstep(3.4, 2.0, pos.y);
    float zFade = smoothstep(-0.3, -4.5, mvPosition.z);

    vAlpha = clamp(flicker * edgeFade * zFade * uReveal * (0.45 + aDepth * 0.55), 0.0, 1.0);
    vColorMix = aColorMix;
    vStretch = clamp(aSpeed * 0.55 + uFlowForward * 0.4, 0.15, 0.95);

    gl_PointSize = aSize * uPixelRatio * (5.2 / max(1.0, -mvPosition.z));
  }
`,ie=`
  varying float vAlpha;
  varying float vColorMix;
  varying float vStretch;

  void main() {
    vec2 p = gl_PointCoord - 0.5;
    // Slight directional elongation along spark travel
    p.x *= 1.0 + vStretch * 0.75;
    p.y *= 0.85;
    float d = length(p);
    if (d > 0.5) discard;

    float core = smoothstep(0.22, 0.0, d);
    float halo = pow(smoothstep(0.5, 0.0, d), 2.1);

    vec3 warmGold = vec3(0.961, 0.788, 0.420); // #F5C96B
    vec3 amberEmber = vec3(0.89, 0.45, 0.12);
    vec3 tint = mix(warmGold, amberEmber, vColorMix);
    vec3 finalCol = mix(tint, vec3(1.0, 0.96, 0.85), core * 0.75);

    gl_FragColor = vec4(finalCol, halo * vAlpha);
  }
`;function ne(c){const r=new X,o=new Float32Array(c*3),a=new Float32Array(c),s=new Float32Array(c),u=new Float32Array(c),l=new Float32Array(c),i=new Float32Array(c);let m=9173;const e=()=>(m=m*48271%2147483647,(m-1)/2147483646);for(let p=0;p<c;p++){const f=e()>.7,h=f?.25+e()*1.6:-2.6+e()*2.25;o[p*3]=(e()-.5)*6.8,o[p*3+1]=(e()-.5)*6.8,o[p*3+2]=h,a[p]=f?5.6+e()*8.5:4.2+e()*7.2,s[p]=.28+e()*.95,u[p]=e()*Math.PI*2,l[p]=f?.9:.45+e()*.4,i[p]=e()}r.setAttribute("position",new M(o,3)),r.setAttribute("aSize",new M(a,1)),r.setAttribute("aSpeed",new M(s,1)),r.setAttribute("aPhase",new M(u,1)),r.setAttribute("aDepth",new M(l,1)),r.setAttribute("aColorMix",new M(i,1));const n=new L({vertexShader:re,fragmentShader:ie,transparent:!0,depthWrite:!1,blending:I,uniforms:{uTime:{value:0},uPixelRatio:{value:1},uFlowForward:{value:0},uReveal:{value:1}}});return{geometry:r,material:n,dispose:()=>{r.dispose(),n.dispose()}}}function le({profile:c,timelineState:r,reducedMotion:o,isTabVisible:a,pointerParallax:s,onReady:u}){const{viewport:l,camera:i,size:m}=D(),e=d.useMemo(()=>se(),[]),n=d.useMemo(()=>ne(c.particleCount),[c.particleCount]),p=d.useRef(!1),f=d.useRef(0);d.useEffect(()=>{p.current||(p.current=!0,u())},[u]),d.useEffect(()=>()=>{e.dispose(),n.dispose()},[e,n]);const h=m.height>m.width,v=2.84,g=h?Math.min(.68,Math.max(.42,l.width*.8/v)):Math.min(.92,Math.max(.48,l.height*.5/v)),R=h?l.height*.032:l.height*.02;return z((A,F)=>{const x=r.current,S=!a,j=S?0:Math.min(F,.05);f.current+=j;const y=o||S?0:Math.sin(f.current*.42)*.055,E=s.current.x*(h?.04:.12),_=s.current.y*(h?.03:.09);i.position.x=C.lerp(i.position.x,E,.04),i.position.y=C.lerp(i.position.y,_,.04),i.position.z=x.cameraZ+y,i.lookAt(0,R*.15,0),e.uniforms.uTime.value=f.current,e.uniforms.uReveal.value=x.atmosphere,e.uniforms.uFadeOut.value=x.surgeProgress*.72,e.uniforms.uResolutionRatio.value=Math.max(.4,m.width/Math.max(1,m.height)),n.material.uniforms.uTime.value=f.current,n.material.uniforms.uReveal.value=x.particlesReveal,n.material.uniforms.uFlowForward.value=x.flowForward,n.material.uniforms.uPixelRatio.value=Math.min(window.devicePixelRatio||1,c.dpr[1])}),t.jsxs(t.Fragment,{children:[t.jsx("color",{attach:"background",args:["#050302"]}),t.jsxs("mesh",{position:[0,0,-4.5],scale:[l.width*2.8,l.height*2.8,1],children:[t.jsx("planeGeometry",{args:[1,1]}),t.jsx("primitive",{object:e,attach:"material"})]}),t.jsx(te,{profile:c,timelineState:r}),t.jsxs("group",{position:[0,R,0],children:[t.jsx(ee,{quality:c.tier,scale:g,timelineState:r,reducedMotion:o,paused:!a,pointerParallax:s.current}),t.jsx("points",{geometry:n.geometry,material:n.material})]})]})}function he({profile:c,timelineState:r,reducedMotion:o,isTabVisible:a,pointerParallax:s,onReady:u,onWebGLError:l}){return t.jsx(N,{dpr:c.dpr,camera:{position:[0,0,5.4],fov:40,near:.1,far:40},gl:{antialias:c.antialias,powerPreference:"high-performance",alpha:!1,toneMapping:V,toneMappingExposure:1.06},frameloop:a?"always":"demand",onCreated:({gl:i})=>{i.domElement.addEventListener("webglcontextlost",m=>{m.preventDefault(),l()})},style:{width:"100%",height:"100%",display:"block"},children:t.jsx(le,{profile:c,timelineState:r,reducedMotion:o,isTabVisible:a,pointerParallax:s,onReady:u})})}export{he as DivineCanvas};
