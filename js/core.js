/* ---------- small helpers ---------- */
const $=i=>document.getElementById(i),TAU=Math.PI*2,PI=Math.PI,sin=Math.sin,cos=Math.cos,abs=Math.abs,min=Math.min,max=Math.max,hyp=Math.hypot,flr=Math.floor;
const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,smooth=(a,b,v)=>{v=clamp((v-a)/(b-a));return v*v*(3-2*v)};
const rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0];
const outC=t=>1-Math.pow(1-clamp(t),3),inOut=t=>{t=clamp(t);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2};
const angd=(a,b)=>Math.atan2(sin(b-a),cos(b-a));
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,t)=>{a=hex(a);b=hex(b);return'#'+a.map((v,i)=>Math.round(lerp(v,b[i],clamp(t))).toString(16).padStart(2,'0')).join('')};
const V3=THREE.Vector3,v3=(x,y,z)=>new V3(x,y,z);
/* repeatable random: a place looks the same on every visit */
let _s=7;const seed=n=>{_s=n*7919%2147483647||7},R=(a=0,b=1)=>{_s=(_s*16807)%2147483647;return a+(_s/2147483647)*(b-a)},Rp=a=>a[R()*a.length|0];
/* smooth noise for land */
const _H=(()=>{const h=new Float32Array(65536);let s=4321;for(let i=0;i<65536;i++){s=(s*16807)%2147483647;h[i]=s/2147483647}return h})();
const vn=(x,y,p=256,sd=0)=>{const xi=Math.floor(x),yi=Math.floor(y),fx=x-xi,fy=y-yi,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy),g=(a,b)=>_H[((((a%p)+p)%p)*131+(((b%p)+p)%p)*7919+sd*977)&65535];return(g(xi,yi)*(1-u)+g(xi+1,yi)*u)*(1-v)+(g(xi,yi+1)*(1-u)+g(xi+1,yi+1)*u)*v};
const fbm=(x,y,o=3,sd=0)=>{let a=.5,s=0,t=0;for(let i=0;i<o;i++){s+=a*vn(x,y,256,sd+i);t+=a;a*=.5;x*=2.03;y*=2.03}return s/t};
/* wind-built dunes: a long slow climb, then a sharp fall on the far side */
function dune(x,z,L,H,ang=.5,wob=1,sd=0){const c=cos(ang),s=sin(ang),u=x*c+z*s,w=-x*s+z*c,ph=u/L+wob*(vn(w/L*.55+9,u/L*.3+3,256,sd)*1.5)+.2*vn(w/L*1.7,5,256,sd+3),t=ph-Math.floor(ph),k=t<.7?.5-.5*cos(PI*t/.7):Math.pow(1-(t-.7)/.3,1.25);return H*k*(.35+.9*vn(x/L*.7+40,z/L*.7+11,256,sd+5))}

/* ---------- light and surfaces ---------- */
const WU={uT:{value:0},uHero:{value:v3(0,0,0)},uWind:{value:1},uTex:{value:null},uRim:{value:new THREE.Color('#ffb27a')},uRimK:{value:.35},uSpice:{value:0}};
const ramp=(()=>{const d=new Uint8Array([58,74,104,150,196,226,246,255]),t=new THREE.DataTexture(d,8,1,THREE.LuminanceFormat);t.minFilter=t.magFilter=THREE.LinearFilter;t.needsUpdate=true;return t})();
/* one picture, four surfaces: r wind ripples, g soft cloud, b rock layers, a panels and weave. Made once at the start */
WU.uTex.value=(()=>{const N=512,A=new Uint8Array(N*N*4),C=v=>v<0?0:v>1?255:v*255|0,fb=(x,y,p,sd,o)=>{let a=.5,s=0,t=0;for(let i=0;i<o;i++){s+=a*vn(x*p,y*p,p,sd+i);t+=a;a*=.55;p*=2}return s/t};
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=i/N,y=j/N,k=(j*N+i)*4,gr=_H[(i*7919+j*104729)&65535],n1=fb(x,y,4,3,4),w=fb(x,y,3,21,3),ph=(y*14+w*3.4+.3*vn(x*9,y*9,9,33))%1,rp=ph<.7?ph/.7:(1-ph)/.3,am=.2+.8*smooth(.35,.62,fb(x,y,3,41,2));
    A[k]=C(.5+(rp-.5)*.7*am+(gr-.5)*.08);A[k+1]=C(.5+(n1-.5)*1.5+(gr-.5)*.12);
    const w2=fb(x,y,4,61,4),l=vn(3,(y+w2*.14)*24,24,62),cr=abs(fb(x,y,6,71,3)-.5);A[k+2]=C((.5+(l-.5)*.62+(w2-.5)*.8+(gr-.5)*.1)*(cr<.004?.8:1));
    const px=x*8,py=y*8,e=min(px-Math.floor(px),py-Math.floor(py),1-px+Math.floor(px),1-py+Math.floor(py)),h=_H[(Math.floor(px)*61+Math.floor(py)*397)&65535];A[k+3]=C((.56+(h-.5)*.22+(gr-.5)*.08)*(e<.035?.55:1))}
  const t=new THREE.DataTexture(A,N,N,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.needsUpdate=true;return t})();
/* pattern + warm edge light, put into the toon material */
function patt(m,cloth,skin){const uvm=skin==='uv';m.onBeforeCompile=s=>{Object.assign(s.uniforms,WU);
  s.vertexShader='attribute float mk;varying float vMk;varying vec3 vW,vNw,vO;uniform float uT,uWind;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvMk=mk;'+(uvm?'vO=vec3(uv,0.);':'vO=position;')+'vec4 wq=modelMatrix*vec4(transformed,1.);'+(cloth?'float wa=clamp((wq.y-modelMatrix[3][1]-.4)*.1,0.,.35)*uWind;transformed.x+=sin(uT*1.9+wq.x*.6+wq.y*.8)*wa;transformed.z+=sin(uT*2.4+wq.z*.7+wq.y*.5)*wa;':'')+'vW=wq.xyz;vNw=normalize(mat3(modelMatrix)*normal);');
  s.fragmentShader='varying float vMk;varying vec3 vW,vNw,vO;uniform sampler2D uTex;uniform vec3 uRim;uniform float uRimK,uT;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  {vec3 a=abs(vNw);vec3 q=${skin?'vO*3.':'vW'};vec2 u=${uvm?'vO.xy':'a.y>max(a.x,a.z)?q.xz:(a.x>a.z?q.zy:q.xy)'};float k=1.;
  if(vMk>.5&&vMk<1.5){${uvm?'k=.72+.3*texture2D(uTex,u*vec2(.09,.03)).r+.34*texture2D(uTex,u*vec2(.05,.05)).g;k*=.93;':'k=.5+1.*texture2D(uTex,u*vec2(.05,.075)).b;k*=.8+.4*texture2D(uTex,u*.017).g;'}}
  else if(vMk>1.5&&vMk<2.5){k=.72+.32*texture2D(uTex,u*.09).g+.24*texture2D(uTex,u*.31).b;k*=.9;}
  else if(vMk>2.5&&vMk<3.5){k=.5+.9*texture2D(uTex,u*.11).a;k*=.82+.36*texture2D(uTex,u*.06).g;}
  else if(vMk>3.5&&vMk<4.5){k=.8+.4*texture2D(uTex,u*.33).r;}
  diffuseColor.rgb*=k;diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.59,.11))),diffuseColor.rgb,.8);}`).replace('#include <dithering_fragment>',`#include <dithering_fragment>`).replace('vec3 outgoingLight =','float rm=pow(1.-clamp(abs(dot(normalize(vViewPosition),normal)),0.,1.),3.);totalEmissiveRadiance+=uRim*rm*uRimK*(.35+.65*clamp(vNw.y+.5,0.,1.))*diffuseColor.rgb*2.;vec3 outgoingLight =')};return m}
const MT=patt(new THREE.MeshToonMaterial({vertexColors:true,gradientMap:ramp}));
const MD=patt(new THREE.MeshToonMaterial({vertexColors:true,gradientMap:ramp,side:THREE.DoubleSide}));
const MW=patt(new THREE.MeshToonMaterial({vertexColors:true,gradientMap:ramp,side:THREE.DoubleSide}),1);
const MS=patt(new THREE.MeshToonMaterial({vertexColors:true,gradientMap:ramp,skinning:true,side:THREE.DoubleSide}),0,1);
const MB=new THREE.MeshBasicMaterial({vertexColors:true,toneMapped:false});
const MU=patt(new THREE.MeshToonMaterial({vertexColors:true,gradientMap:ramp,side:THREE.DoubleSide}),0,'uv');
[MT,MD,MW,MS,MU].forEach((m,i)=>m.customProgramCacheKey=()=>'p'+i);
/* sand: ripples that catch the light, blown streaks, grains that glint, spice that shimmers */
const sandMat=()=>{const m=new THREE.MeshPhongMaterial({vertexColors:true,shininess:8,specular:0x221208});m.onBeforeCompile=s=>{Object.assign(s.uniforms,WU);
  s.vertexShader='attribute float mk;varying float vS;varying vec3 vW,vNw;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvS=mk;vW=(modelMatrix*vec4(position,1.)).xyz;vNw=normal;');
  s.fragmentShader=`varying float vS;varying vec3 vW,vNw;uniform sampler2D uTex;uniform vec3 uRim;uniform float uT,uWind,uRimK;float hh(vec2 q){return fract(sin(dot(q,vec2(12.99,78.23)))*43758.5);}\n`+s.fragmentShader
  .replace('#include <color_fragment>',`#include <color_fragment>
   float dst=length(vViewPosition);vec2 su=vW.xz;float g1=texture2D(uTex,su*.013).g,g2=texture2D(uTex,su*.11).g;float sandy=step(vS,.5)+step(1.5,vS);
   diffuseColor.rgb*=.86+.28*g1;diffuseColor.rgb*=.97+.06*g2;
   if(vS>.5&&vS<1.5){diffuseColor.rgb*=.62+.76*texture2D(uTex,vW.xz*.06).b;}
   float st=texture2D(uTex,vec2(su.x*.02-uT*.09*uWind,su.y*.16)).g*texture2D(uTex,vec2(su.x*.045-uT*.16*uWind,su.y*.07)).g;
   diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*1.35+.05,smoothstep(.3,.5,st)*.4*sandy*smoothstep(3.,16.,dst));`)
  .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   {float fd=1.-smoothstep(24.,95.,dst);vec2 a=vW.xz*.16,b=vW.xz*vec2(.043,.05);float e=.004;float h0=texture2D(uTex,a).r+1.6*texture2D(uTex,b).r;float hx=texture2D(uTex,a+vec2(e,0.)).r+1.6*texture2D(uTex,b+vec2(e,0.)).r;float hz=texture2D(uTex,a+vec2(0.,e)).r+1.6*texture2D(uTex,b+vec2(0.,e)).r;
   vec3 dn=vec3(h0-hx,0.,h0-hz)*(2.1*fd+.25)*sandy;normal=normalize(normal+(viewMatrix*vec4(dn,0.)).xyz);}`)
  .replace('vec3 outgoingLight =',`float rm=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),4.);vec3 ex=uRim*rm*uRimK*.55*diffuseColor.rgb;
   vec2 gc=floor(vW.xz*26.);float gl=step(.9972,hh(gc))*pow(max(0.,sin(hh(gc+3.)*6.28+dot(vViewPosition,vec3(3.,5.,2.)))),8.)*(1.-smoothstep(4.,16.,dst))*sandy;ex+=gl*.8*uRim;
   if(vS>1.5){float sp=(vS-1.5)*2.;float gg=texture2D(uTex,vW.xz*.5+vec2(uT*.004)).g;ex+=vec3(1.,.36,.05)*sp*(.1+.5*smoothstep(.55,.85,gg))*(.7+.3*sin(uT*1.4+vW.x+vW.z));}
   totalEmissiveRadiance+=ex;vec3 outgoingLight =`)};m.customProgramCacheKey=()=>'sand';return m};
const MG=sandMat();

/* soft round glow */
const glowTex=(()=>{const n=64,d=new Uint8Array(n*n*4);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const r=hyp(x-31.5,y-31.5)/32,a=Math.pow(clamp(1-r),2.2)*255,i=(y*n+x)*4;d[i]=d[i+1]=d[i+2]=a;d[i+3]=255}const t=new THREE.DataTexture(d,n,n,THREE.RGBAFormat);t.needsUpdate=true;t.magFilter=t.minFilter=THREE.LinearFilter;return t})();
const halo=(p,x,y,z,col,s,o=.7)=>{const m=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,toneMapped:false,color:col,transparent:true,opacity:o,depthWrite:false,fog:false,blending:THREE.AdditiveBlending}));m.scale.set(s,s,1);m.position.set(x,y,z);p.add(m);return m};
const beamM=(col,o)=>new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,uniforms:{c:{value:new THREE.Color(col)},o:{value:o}},vertexShader:'varying vec2 u;varying float f;void main(){u=uv;vec3 n=normalize(normalMatrix*normal);f=abs(n.z);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 c;uniform float o;varying vec2 u;varying float f;void main(){gl_FragColor=vec4(c,o*pow(1.-u.y,1.5)*f*f);}'});
function beam(p,x,y,z,r,h,col='#8fd0ff',o=.5){const m=new THREE.Mesh(new THREE.CylinderGeometry(r*.8,r,h,16,1,true),beamM(col,o));m.position.set(x,y+h/2,z);p.add(m);return m}

/* ---------- sky: sun, moons, stars, high dust ---------- */
const sky=new THREE.Mesh(new THREE.SphereGeometry(900,32,20),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{a:{value:new THREE.Color()},b:{value:new THREE.Color()},m:{value:new THREE.Color()},st:{value:0},cl:{value:.4},sz:{value:1},sd:{value:v3(0,1,0)},sc:{value:new THREE.Color()},m1:{value:v3(0,-1,0)},m2:{value:v3(0,-1,0)},uT:WU.uT},vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`precision highp float;varying vec3 p;uniform vec3 a,b,m,sd,sc,m1,m2;uniform float st,uT,cl,sz;float h(vec2 q){return fract(sin(dot(q,vec2(12.99,78.23)))*43758.5);}float vn(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}
  vec3 moon(vec3 c,vec3 n,vec3 d,float r,float k){float x=dot(n,d);if(x<.9)return c;vec3 u=normalize(cross(d,vec3(0.,1.,0.))),v=cross(u,d);vec2 q=vec2(dot(n,u),dot(n,v))/r;float l=length(q);float s=smoothstep(1.,.96,l);float cr=vn(q*3.+k)*.5+vn(q*7.+k)*.3;float sh=smoothstep(-.5,.75,q.x*.8+q.y*.5+.35);vec3 mc=mix(vec3(.93,.86,.78),vec3(.62,.52,.5),smoothstep(.35,.6,cr))*mix(.16,1.,sh);c+=vec3(.5,.45,.4)*exp(-l*1.6)*.25;return mix(c,mix(c,mc,.93),s);}
  void main(){vec3 n=normalize(p);float y=n.y;vec3 c=y<.22?mix(b,m,smoothstep(-.02,.22,y)):mix(m,a,smoothstep(.22,.75,y));float d=max(dot(n,normalize(sd)),0.);c=mix(c,mix(sc,vec3(1.,.93,.8),.35),pow(d,7.)*.42+pow(d,70.)*.4);float su=1.-.0016*sz;c=mix(c,vec3(1.,.97,.88)*1.15,smoothstep(su,su+.0006,d));
  if(y>.015){vec2 q=n.xz/(y+.18)*vec2(.9,2.4)+vec2(uT*.006,0.);float w=vn(q)*.5+vn(q*2.1+3.)*.27+vn(q*4.3+7.)*.15+vn(q*8.7)*.08;float k=smoothstep(.46,.8,w)*smoothstep(.0,.14,y)*(1.-smoothstep(.5,.95,y));c=mix(c,mix(b,vec3(1.),.35)+sc*pow(d,4.)*.5,k*cl);}
  if(st>0.){vec2 u=vec2(atan(n.x,n.z)*40.,y*50.);vec2 i=floor(u),f=fract(u)-.5;float r=h(i),s=step(.82,r)*smoothstep(.13+.12*h(i+3.),.0,length(f+(vec2(h(i+7.),h(i+9.))-.5)*.5));float mw=vn(n.xz*3.+n.y*2.)*smoothstep(.45,.0,abs(n.x*.7+n.z*.3-n.y*.4));c+=(s*(.6+.4*sin(uT*2.+r*90.))+mw*.12)*st*smoothstep(.02,.22,y);}
  c=moon(c,n,m1,.055,2.);c=moon(c,n,m2,.034,7.);gl_FragColor=vec4(c,1.);}`}));sky.frustumCulled=false;sky.renderOrder=-5;

/* ---------- dust and sparks ---------- */
const PN=260,bits=[];let bitM;const MX=new THREE.Matrix4(),QT=new THREE.Quaternion(),EU=new THREE.Euler(),SV=v3(1,1,1),PV=v3(0,0,0);
const SANDC=['#e8b577','#d79a5c','#f3cf9a','#c9864c'],SPICE=['#ff8a2a','#ffb04a','#ff6a1a','#ffd28a'],IBAD=['#6fc0ff','#b9e2ff','#3a8fff'],FIRE=['#ffd27a','#ff9a3c','#ff6a2a','#8a3a22'];
function burst(x,y,z,n,cols=SANDC,o={}){n=calm?n/3:n;for(let i=0;i<n;i++){const a=rnd(0,TAU),v=rnd(.4,1)*(o.v||3);bits.push({x:x+rnd(-1,1)*(o.w||.1),y:y+rnd(0,o.h||0),z:z+rnd(-1,1)*(o.w||.1),vx:cos(a)*v,vz:sin(a)*v,vy:rnd(.4,1)*(o.up===undefined?4:o.up),g:o.g===undefined?8:o.g,t:0,l:rnd(.6,1.2)*(o.l||1),s:rnd(.05,.13)*(o.s||1),c:new THREE.Color(pick(cols)).convertSRGBToLinear(),r:rnd(0,6)})}while(bits.length>PN)bits.shift()}
function stepBits(dt){for(let i=0;i<bits.length;i++){const b=bits[i];b.t+=dt;b.vy-=b.g*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;const k=max(0,1-b.t/b.l),s=b.s*min(1,k*2.4);b.r+=dt*4;MX.compose(PV.set(b.x,b.y,b.z),QT.setFromEuler(EU.set(b.r,b.r*.7,0)),SV.set(s,s,s));bitM.setMatrixAt(i,MX);bitM.setColorAt(i,b.c)}bitM.count=bits.length;for(let i=bits.length-1;i>=0;i--)if(bits[i].t>=bits[i].l)bits.splice(i,1);bitM.visible=bitM.count>0;bitM.instanceMatrix.needsUpdate=true;if(bitM.instanceColor)bitM.instanceColor.needsUpdate=true}
/* air full of fine dust round the camera */
const AIRN=260;let air;function makeAir(){const p=new Float32Array(AIRN*3);for(let i=0;i<AIRN*3;i++)p[i]=Math.random()*40;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));air=new THREE.Points(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uT:WU.uT,w:WU.uWind,c:{value:new THREE.Color('#ffd9a8')},o:{value:.5},cp:{value:v3(0,0,0)},px:{value:2}},vertexShader:'uniform float uT,w,px;uniform vec3 cp;varying float a;void main(){vec3 q=position;q.x+=uT*2.6*w;q.y+=sin(uT*.6+position.z)*.6;q.z+=sin(uT*.4+position.x)*1.2;q=mod(q-cp+20.,40.)-20.+cp;vec4 m=viewMatrix*vec4(q,1.);float d=-m.z;a=smoothstep(20.,8.,d)*smoothstep(.6,2.5,d);gl_PointSize=px*min(5.,9./max(d,.1)+1.);gl_Position=projectionMatrix*m;}',fragmentShader:'uniform vec3 c;uniform float o;varying float a;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c,o*a*smoothstep(1.,.2,r));}'}));air.frustumCulled=false;return air}
