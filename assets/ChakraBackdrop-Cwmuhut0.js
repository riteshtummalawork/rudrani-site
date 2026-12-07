const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/DivineCanvas-C0Alc6aZ.js","assets/vendor-react-C_3bAcc9.js","assets/vendor-three-q56okapU.js","assets/index-Bw373Max.js","assets/vendor-gsap-DdEiTQuA.js","assets/vendor-supabase-C0j3487_.js","assets/index-CM2JDw4n.css","assets/vendor-postfx-BbsgCRmx.js"])))=>i.map(i=>d[i]);
import{c,k,l as h,C as m}from"./index-Bw373Max.js";import{_ as u}from"./vendor-three-q56okapU.js";import{a as e,j as a}from"./vendor-react-C_3bAcc9.js";/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _=c("EyeOff",[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E=c("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]),y=e.lazy(()=>u(()=>import("./DivineCanvas-C0Alc6aZ.js"),__vite__mapDeps([0,1,2,3,4,5,6,7])).then(t=>({default:t.DivineCanvas})));function j(){const{webglAvailable:t,profile:r,reducedMotion:s,isTabVisible:l}=k(),[o,n]=e.useState(!1),d=e.useRef(h(!0)),p=e.useRef({x:0,y:0}),f=e.useMemo(()=>({...r,dpr:[1,Math.min(r.dpr[1],1.25)]}),[r]),i=a.jsx("div",{className:"chakra-backdrop__flat",children:a.jsx(m,{reducedMotion:s})});return a.jsx("div",{className:"chakra-backdrop","aria-hidden":"true",children:t&&!o?a.jsx(e.Suspense,{fallback:i,children:a.jsx("div",{className:"chakra-backdrop__canvas",children:a.jsx(y,{profile:f,timelineState:d,reducedMotion:s,isTabVisible:l,pointerParallax:p,onReady:()=>{},onWebGLError:()=>n(!0)})})}):i})}export{j as C,_ as E,E as a};
