/* ---------- people: one smooth body, eleven joints, clothes of our own design ----------
   bones: 0 hips 1 chest 2 head 3 L arm 4 L forearm 5 R arm 6 R forearm 7 L thigh 8 L shin 9 R thigh 10 R shin 11 back cloth */
const JP=[[0,.98,0],[0,1.12,0],[0,1.5,.0],[.2,1.42,0],[.255,1.15,0],[-.2,1.42,0],[-.255,1.15,0],[.095,.95,0],[.1,.52,0],[-.095,.95,0],[-.1,.52,0],[0,1.42,-.1]],JA=[-1,0,1,1,3,1,5,0,7,0,9,1];
const SKIN=['#c98e63','#a86f48','#8a5636','#e0b08a','#6e432b'];
/* what each group wears. Every pattern here is invented for this site */
const LOOK={
 you:{skin:'#b67c52',suit:'#6b5a4c',trim:'#2f6f9e',cape:'#2f5d82',hood:1,wrap:'#d8c29a',eye:'#2b1a10'},
 paul:{skin:'#d9a67e',hair:'#2a1c16',hs:'wave',suit:'#24505a',coat:'#2d6a70',trim:'#d6b25c',eye:'#2f6b46',k:.97},
 paulF:{skin:'#cf9a70',hair:'#2a1c16',hs:'wave',suit:'#6d5741',rib:1,wrap:'#c9a873',trim:'#2d6a70',cape:'#a57b50',eye:'blue',k:.98},
 emperor:{skin:'#c6926b',hair:'#3a2a22',hs:'long',beard:.4,suit:'#2b2338',coat:'#3b2f55',trim:'#d9a441',cape:'#251c33',eye:'blue'},
 blind:{skin:'#c6926b',hair:'#3a2a22',hs:'long',beard:.4,suit:'#6d5741',cape:'#8d6d4c',trim:'#4a8fc2',band:'#3a86c8',eye:'blue'},
 leto:{skin:'#c99468',hair:'#241a16',hs:'short',beard:1,suit:'#1f4650',coat:'#235c66',trim:'#d6b25c',sash:'#e2d3a4',eye:'#3a2a1c',k:1.04},
 jessica:{skin:'#ddb08c',hair:'#8a4a28',hs:'bun',suit:'#3c6f74',robe:'#4d8a88',trim:'#e2c98a',eye:'#3d6b4c',f:1,k:.97},
 reverend:{skin:'#d3a582',hair:'#8a4a28',hs:'veil',suit:'#4b3a6e',robe:'#5b4688',trim:'#e0b35a',eye:'blue',marks:'#3a86c8',f:1,k:.97},
 duncan:{skin:'#a9744c',hair:'#1f1613',hs:'tail',beard:.7,suit:'#2b4f56',trim:'#c98a3c',shoulder:'#3f7a80',eye:'#2a1a10',k:1.07},
 hayt:{skin:'#a08a7c',hair:'#1f1613',hs:'tail',beard:.4,suit:'#3e4450',coat:'#565e6e',trim:'#b9c4d2',eye:'steel',k:1.07},
 gurney:{skin:'#cf9c78',hair:'#5a4636',hs:'crop',beard:.5,suit:'#2b4f56',shoulder:'#376a70',trim:'#c98a3c',scar:1,eye:'#3a4a5c',k:1.02},
 hawat:{skin:'#8f5d3f',hair:'#d8d2c8',hs:'crop',beard:.8,suit:'#35555a',coat:'#44696c',trim:'#b8a071',eye:'#2a1a10',lip:'#8a2f3a',k:.98},
 yueh:{skin:'#d9b088',hair:'#1b1718',hs:'tail',suit:'#5a5f63',coat:'#7b8286',trim:'#c9d2d6',eye:'#1a1210',diamond:1,k:.97},
 mohiam:{skin:'#d6b79c',hair:'#cfc8c4',hs:'veil',suit:'#3b2c58',robe:'#48356e',trim:'#c7a0e0',eye:'#5a3a6a',f:1,k:.95},
 stilgar:{skin:'#a06a44',hair:'#231915',hs:'wild',beard:1,suit:'#6a543d',rib:1,wrap:'#b98d5b',cape:'#8a623c',trim:'#3f7f77',eye:'blue',k:1.03},
 chani:{skin:'#a8704a',hair:'#2b1b15',hs:'braid',suit:'#6a5240',rib:1,wrap:'#c79f6d',trim:'#3a86c8',scarf:'#3a86c8',eye:'blue',f:1,k:.95},
 jamis:{skin:'#74482e',hair:'#1c1412',hs:'crop',beard:.5,suit:'#5d4836',rib:1,wrap:'#a87b4c',trim:'#a8432f',eye:'blue',k:1.04},
 kynes:{skin:'#7d4e33',hair:'#2a1c18',hs:'braid',suit:'#6a5a46',rib:1,cape:'#c2a676',trim:'#6f9a4c',eye:'blue',f:1,k:.98},
 kynesB:{skin:'#b98258',hair:'#a8835a',hs:'long',beard:.9,suit:'#6a5a46',rib:1,cape:'#c2a676',trim:'#6f9a4c',eye:'blue',k:1.02},
 harah:{skin:'#a06a44',hair:'#1f1613',hs:'long',suit:'#7a4a3a',robe:'#9a5a3f',trim:'#e0b35a',eye:'blue',f:1,k:.95},
 shish:{skin:'#c08a62',hair:'#1f1613',hs:'braid',suit:'#5f4c3a',rib:1,wrap:'#a8794a',trim:'#c9563a',eye:'blue',f:1,k:.96},
 farok:{skin:'#5f3b27',hair:'#8a8078',hs:'crop',beard:.8,suit:'#5a4a3c',cape:'#7a6248',trim:'#a8432f',eye:'blue',k:1.02},
 fremen:{skin:'#a06a44',suit:'#66523e',rib:1,wrap:'#b98d5b',cape:'#94704a',hood:1,trim:'#3f7f77',eye:'blue'},
 fremenB:{skin:'#7d4e33',suit:'#5c4a3a',rib:1,wrap:'#c9a873',hs:'crop',hair:'#1c1412',trim:'#a8632f',eye:'blue',k:1.02},
 fremenC:{skin:'#b57c54',hair:'#2b1b15',hs:'long',suit:'#6a5240',robe:'#a8794a',trim:'#3a86c8',eye:'blue',f:1,k:.94},
 child:{skin:'#a06a44',hair:'#231915',hs:'wave',suit:'#6a543d',robe:'#c29a68',trim:'#3f7f77',eye:'blue',kid:1,k:.62},
 alia:{skin:'#d9a67e',hair:'#7a3f24',hs:'long',suit:'#4b3a6e',robe:'#5b4688',trim:'#e0b35a',eye:'blue',f:1,kid:1,k:.6},
 aliaA:{skin:'#e0b08a',hair:'#8a4a28',hs:'long',suit:'#3b2f55',robe:'#4a3a70',trim:'#e0b35a',cape:'#2d6a70',eye:'blue',f:1,k:.97},
 baron:{skin:'#d8b49c',hair:'#6a2a1c',hs:'crop',suit:'#5a2a1e',robe:'#7a3420',trim:'#e07a2a',eye:'#1a1010',fat:1,k:1.06},
 rabban:{skin:'#d0a68c',hair:'#4a2418',hs:'crop',suit:'#43302a',shoulder:'#7a3420',trim:'#e07a2a',eye:'#1a1010',wide:1,k:1.1},
 feyd:{skin:'#dcb79e',hair:'#1c1312',hs:'wave',suit:'#4a241c',shoulder:'#8a3a20',trim:'#f0a03a',eye:'#1a1010',k:1.01},
 piter:{skin:'#cdb49c',hair:'#2a2020',hs:'long',suit:'#4a3a30',coat:'#6a4a38',trim:'#e07a2a',lip:'#8a2f3a',eye:'blue',k:.98},
 hark:{skin:'#c9a58c',suit:'#4a332b',shoulder:'#7a3420',trim:'#e07a2a',helm:'#5a3a2e',eye:'#1a1010',k:1.03},
 sard:{skin:'#c9a58c',suit:'#8a8794',shoulder:'#b9b6c2',trim:'#d9a441',helm:'#c9c6d0',eye:'#1a1010',k:1.05},
 shaddam:{skin:'#d6b090',hair:'#b9b0a8',hs:'short',beard:.5,suit:'#8a7a4a',coat:'#d8cba0',trim:'#d9a441',collar:'#f0e6c4',eye:'#3a4a5c'},
 irulan:{skin:'#ecc6a4',hair:'#e0b45c',hs:'long',suit:'#b9ae90',robe:'#e6dcc0',trim:'#d9a441',collar:'#f4ecd2',eye:'#3f7a4c',f:1,k:.97},
 fenring:{skin:'#d3b096',hair:'#3a3030',hs:'crop',suit:'#5a5660',coat:'#7a7684',trim:'#d9a441',eye:'#1a1010',k:.92},
 margot:{skin:'#eac8aa',hair:'#dcb468',hs:'bun',suit:'#4b3a6e',robe:'#6a54a0',trim:'#d9a441',eye:'#3a5a6a',f:1,k:.98},
 scytale:{skin:'#c9c4be',hair:'#e8e4da',hs:'crop',suit:'#7a7f8a',robe:'#a9aeb8',trim:'#4a5060',eye:'#101216',mask:1,k:.98},
 bijaz:{skin:'#c99a74',hair:'#3a2a22',hs:'crop',suit:'#6a5a80',coat:'#8a76a4',trim:'#d9a441',eye:'#1a1210',k:.7},
 guildman:{skin:'#c4b8ac',suit:'#6a5038',robe:'#8a6a44',trim:'#ff9a3c',helm:'#5a4630',eye:'#ff8a2a'},
 letoT:{skin:'#c08a62',hair:'#2a1c16',hs:'wave',suit:'#6a5240',rib:1,wrap:'#c79f6d',trim:'#2d6a70',eye:'blue',k:.9},
 ghan:{skin:'#c08a62',hair:'#3a2218',hs:'braid',suit:'#6a5240',rib:1,wrap:'#c79f6d',trim:'#3a86c8',eye:'blue',f:1,k:.87},
 pilgrim:{skin:'#c08a62',suit:'#7a6a5a',robe:'#cdbb98',hood:1,trim:'#a8432f',eye:'#2a1a10'}};
const _GC=new Map();
function bodyGeo(L){const key=JSON.stringify(L)+(window.GLO?1:'');if(_GC.has(key))return _GC.get(key);const g=new Geo(),sk=L.skin,W=L.fat?1.95:L.wide?1.22:L.f?.9:1,D=L.fat?2.1:1,su=L.suit,tr=L.trim,n=10,cl=mix(su,'#000000',.32),kid=L.kid?1.24:1.09,rb=L.rib?(a,t)=>1+.035*sin(t*58):0,sh=L.rib?(t,a,N)=>(.8+.28*max(0,sin(t*58)))*(.78+.22*(N[1]*.5+.5)):undefined;const B=i=>{g.bone=i;return g};
 /* legs and boots */
 for(const s of[1,-1]){const i=s>0?7:9;B(i).M(0).loft([[s*.09,1.0,0,.105*W,.115*D],[s*.1,.82,.01,.098,.108],[s*.102,.62,.012,.074,.082],[s*.1,.5,.01,.063,.07]],n,su,{f:rb,shade:sh});B(i+1).loft([[s*.1,.54,.012,.066,.072],[s*.1,.4,-.008,.07,.08],[s*.1,.22,-.004,.053,.06]],n,su,{f:rb,shade:sh});g.M(4).loft([[s*.1,.3,-.004,.071,.08],[s*.1,.16,0,.06,.07],[s*.1,.06,.01,.066,.085]],n,cl);g.M(0).loft([[s*.1,.05,-.075,.052,.048],[s*.1,.052,.02,.066,.055],[s*.102,.04,.12,.06,.042],[s*.104,.03,.185,.036,.026]],8,cl,{cap:.5})}
 /* body */
 B(0).M(0).loft([[0,.9,0,.17*W,.13*D],[0,1.0,0,.172*W,.128*D],[0,1.12,0,.152*W,.112*D]],12,su,{f:rb,shade:sh});
 const bs=L.f?.03:0;B(1).loft([[0,1.06,0,.153*W,.113*D],[0,1.18,.004,.165*W,.122*(L.fat?2:1)],[0,1.32,.012+bs*.4,.19*W,.13*(L.fat?1.7:1)+bs],[0,1.43,.0,.178*(L.wide?1.2:1),.108],[0,1.485,-.006,.1,.075]],14,su,{f:rb,shade:sh});
 B(0).M(4).ring(0,1.045,0,.158*W*(L.fat?1.02:1),.022,14,mix(tr,'#000000',.35),{sy:1.5,m:5});
 /* arms */
 for(const s of[1,-1]){const i=s>0?3:5;B(i).M(0).loft([[s*.14,1.452,0,.05,.062],[s*.198,1.418,0,.062,.068],[s*.228,1.3,0,.054,.058],[s*.25,1.14,0,.044,.047]],9,L.coat||L.robe||su,{f:L.coat||L.robe?0:rb,shade:L.coat||L.robe?undefined:sh});B(i+1).loft([[s*.255,1.17,0,.047,.05],[s*.262,1.05,.006,.046,.048],[s*.268,.92,.012,.034,.036]],9,L.coat||L.robe||su,{});g.M(4).loft([[s*.265,.985,.008,.046,.046],[s*.268,.93,.012,.043,.043]],9,tr);
  g.M(0).loft([[s*.268,.92,.012,.026,.03],[s*.27,.86,.018,.03,.042],[s*.27,.8,.026,.026,.036],[s*.268,.755,.034,.016,.022]],8,sk,{cap:.6});g.loft([[s*.258,.885,.03,.013,.013],[s*.246,.845,.058,.012,.012],[s*.244,.815,.066,.009,.009]],6,sk)}
 /* neck and head */
 B(2).loft([[0,1.45,-.012,.056,.058],[0,1.56,-.002,.05,.054]],10,sk);const hk=kid;const h=(x,y,z)=>[x*hk,1.56+(y-1.56)*hk,z*hk];
 const hf=(a,t)=>1;const HR=[[0,1.548,.03,.03,.036],[0,1.575,.026,.052,.062],[0,1.615,.018,.066,.082],[0,1.665,.01,.074,.093],[0,1.715,.002,.077,.098],[0,1.765,-.006,.069,.088],[0,1.8,-.012,.042,.055]].map(r=>[...h(r[0],r[1],r[2]),r[3]*hk,r[4]*hk]);g.loft(HR,16,sk,{sub:3,k:.16});
 /* nose, brow, eyes, ears, mouth */
 g.loft([h(0,1.695,.098).concat(.008*hk,.008*hk),h(0,1.665,.112).concat(.011*hk,.012*hk),h(0,1.642,.116).concat(.015*hk,.013*hk),h(0,1.634,.1).concat(.012*hk,.008*hk)],7,sk,{k:.05});
 for(const s of[1,-1]){const[ex,ey,ez]=h(s*.031,1.686,.09);g.ball(ex,ey,ez,.0135*hk,'#f3ece2',{d:1,sx:1.15,sy:.72,sz:.6,sm:1,k:0});const ec=L.eye==='blue'?'#1557d8':L.eye==='steel'?'#c9d6e4':L.eye;if(L.eye==='blue')g.ball(ex,ey,ez+.0012,.0138*hk,'#2f6fe0',{d:1,sx:1.12,sy:.7,sz:.62,sm:1,k:0});g.ball(ex,ey,ez+.006*hk,.0078*hk,ec,{d:1,sz:.55,sm:1,k:0});g.ball(ex,ey,ez+.0095*hk,.0034*hk,L.eye==='blue'?'#061a52':'#0c0806',{d:0,sz:.5,k:0});
  const hc=L.hair||'#2a1c16';g.loft([h(s*.012,1.706,.1).concat(.0045*hk,.0045*hk),h(s*.032,1.711,.0985).concat(.0055*hk,.005*hk),h(s*.054,1.703,.082).concat(.003*hk,.003*hk)],5,mix(hc,'#000000',.2),{side:[0,1,0]});g.ball(...h(s*.077,1.668,-.004),.02*hk,sk,{d:1,sx:.45,sy:1.15,sz:.75,sm:1})}
 g.loft([h(-.021,1.609,.088).concat(.003,.003),h(0,1.611,.0965).concat(.0062*hk,.005*hk),h(.021,1.609,.088).concat(.003,.003)],5,L.lip||mix(sk,'#8a3a34',L.f?.55:.35),{side:[0,1,0]});
 if(L.scar)g.loft([h(.045,1.655,.085).concat(.003,.003),h(.055,1.62,.072).concat(.005,.004),h(.05,1.585,.062).concat(.003,.003)],5,'#8a4a44',{side:[1,0,0]});
 if(L.diamond)g.box(...h(0,1.722,.1),.016,.016,.006,'#2a2a34',{rz:PI/4});
 if(L.marks)for(const s of[1,-1])for(let i=0;i<3;i++)g.ball(...h(s*(.03+i*.006),1.665-i*.012,.092-i*.003),.0036,L.marks,{d:0,sz:.5,k:0});
 if(L.mask)for(const s of[1,-1])g.loft([h(s*.058,1.74,.06).concat(.002,.002),h(s*.062,1.66,.056).concat(.003,.002),h(s*.045,1.59,.06).concat(.002,.002)],5,'#6a707c',{side:[1,0,0]});
 if(L.beard){const c=L.hair,b=L.beard;g.loft([h(0,1.632,.074).concat(.066*hk,.026*hk),h(0,1.6,.058).concat(.064*hk,.05*hk),h(0,1.57,.05).concat(.05*hk,.048*hk),h(0,1.555-.03*b,.052).concat(.026*hk,.026*hk)],10,mix(sk,c,.45+b*.55),{f:(a,t)=>sin(a)>.55&&t<.42?.72:1});g.loft([h(-.03,1.612,.087).concat(.005,.005),h(0,1.624,.101).concat(.008,.006),h(.03,1.612,.087).concat(.005,.005)],5,mix(sk,c,.4+b*.6),{side:[0,1,0]})}
 /* hair */
 const H=L.hair,cap=(k,low,c)=>g.loft([[0,1.8,-.018],[0,1.815,-.014],[0,1.79,-.016],[0,1.745,-.02],[0,low,-.03]].map((q,i)=>[...h(...q),[.004,.05,.082,.09,.086][i]*hk*k,[.004,.062,.1,.106,.092][i]*hk*k]),14,c,{f:(a,t)=>1+(L.hs==='wild'||L.hs==='wave'?.07*sin(a*5+t*7):.015*sin(a*9))-(sin(a)<-.1&&t>.55?0:0),shade:(t,a,N)=>.72+.3*(N[1]*.5+.5)+.1*sin(a*13),side:[1,0,0]});
 if(H&&L.hs&&L.hs!=='veil'){const hc=H;
  /* scalp: sits back so the face stays free */
  const P=[[0,1.757,.08,.05,.014],[0,1.795,.052,.079,.03],[0,1.812,-.01,.09,.05],[0,1.785,-.066,.092,.056],[0,1.72,-.09,.09,.056],[0,1.65,-.08,.078,.05],[0,L.hs==='crop'||L.hs==='short'?1.6:1.585,-.062,.05,.035]].map(r=>[...h(r[0],r[1],r[2]),r[3]*hk,r[4]*hk]);g.loft(P,12,hc,{f:(a,t)=>1+(L.hs==='wild'?.12:L.hs==='wave'?.08:.02)*sin(a*4+t*11),shade:(t,a,N)=>.7+.32*(N[1]*.5+.5)+.08*sin(a*12)});for(const s of[1,-1])g.loft([h(s*.05,1.79,.035).concat(.03*hk,.034*hk),h(s*.07,1.745,.018).concat(.018*hk,.046*hk),h(s*.075,1.7,-.008).concat(.013*hk,.044*hk),h(s*.074,1.655,-.03).concat(.012*hk,.03*hk)],8,hc,{sub:4});
  if(L.hs==='long'||L.hs==='wild'){const ln=L.hs==='long'?(L.f?1.3:1.42):1.47;g.loft([h(0,1.7,-.09).concat(.085*hk,.045*hk),h(0,1.6,-.085).concat(.095*hk,.05*hk),[0,(1.55+ln)/2,-.1,.1,.045],[0,ln,-.115,.07,.025]],12,hc,{f:(a,t)=>1+.07*sin(a*5+t*6),shade:(t,a)=>.78+.2*sin(a*9)*.5+.12});if(L.f)for(const s of[1,-1])g.loft([h(s*.072,1.74,.03).concat(.018,.03),h(s*.086,1.64,.012).concat(.022,.034),[s*.1,1.5,.03,.026,.03],[s*.105,1.36,.07,.014,.016]],7,hc)}
  if(L.hs==='bun'){g.ball(...h(0,1.775,-.105),.05*hk,hc,{d:2,sm:1,sy:.9});g.ring(...h(0,1.76,-.085),.036,.008,10,L.trim,{sy:1,rx:.9})}
  if(L.hs==='tail'){g.loft([h(0,1.74,-.1).concat(.03,.03),h(0,1.7,-.14).concat(.036,.03),[0,1.58,-.15,.03,.024],[0,1.46,-.135,.012,.01]],8,hc)}
  if(L.hs==='braid'){for(const s of[1,-1])g.loft([h(s*.06,1.7,-.06).concat(.026,.03),[s*.085,1.56,-.03,.024,.024],[s*.1,1.44,.05,.021,.021],[s*.095,1.3,.115,.014,.014]],7,hc,{f:(a,t)=>1+.18*sin(t*40),sub:5})}
  if(L.hs==='wave')for(let i=0;i<4;i++)g.loft([h(-.045+i*.03,1.79,.05).concat(.018,.014),h(-.05+i*.032,1.775,.085).concat(.016,.011),h(-.052+i*.03,1.745,.1).concat(.007,.006)],6,hc)}
 if(L.hs==='veil'||L.hood){const c=L.hs==='veil'?L.robe:L.cape||L.robe;/* hood: an open shell round the face */const seg=14,row=[[1.86,.0,.02],[1.835,.09,.105],[1.76,.118,.135],[1.66,.122,.14],[1.55,.13,.135],[1.45,.165,.13]].map(r=>[1.56+(r[0]-1.56)*(r[0]>1.56?hk:1),r[1]*hk,r[2]*hk]);const p=(i,j)=>{const a=lerp(-PI*.79,PI*.79,j/seg)+PI,[y,w,d]=row[i];const fr=pow2(abs(j/seg-.5)*2);return[sin(a)*w*(1-.12*fr),y+(i<3?.012*fr:0),cos(a)*d-.012+fr*.035]};const base=hex(c).map(v=>v/255);for(let i=0;i<5;i++)for(let j=0;j<seg;j++){const q=[p(i,j),p(i,j+1),p(i+1,j+1),p(i+1,j)],k=y=>base.map(v=>v*(.72+.28*clamp((y-1.4)/.45)));const nn=u=>{const l=hyp(u[0],(u[1]-1.62)*.6,u[2]+.01);return[u[0]/l,(u[1]-1.62)*.6/l,(u[2]+.01)/l]};g._t(q[0],q[1],q[2],k(q[0][1]),k(q[1][1]),k(q[2][1]),nn(q[0]),nn(q[1]),nn(q[2]));g._t(q[0],q[2],q[3],k(q[0][1]),k(q[2][1]),k(q[3][1]),nn(q[0]),nn(q[2]),nn(q[3]))}if(L.hs==='veil')g.ring(...h(0,1.765,-.01),.1*hk,.008,18,L.trim,{sy:1.6,rx:-.18})}
 if(L.helm){g.M(3).loft([h(0,1.86,-.01).concat(.012,.012),h(0,1.84,-.01).concat(.07,.08),h(0,1.76,-.01).concat(.1,.118),h(0,1.69,-.02).concat(.104,.12),h(0,1.6,-.045).concat(.098,.085)],12,L.helm,{side:[1,0,0]});g.box(...h(0,1.69,.1),.13,.03,.03,mix(L.helm,'#000000',.5),{});g.loft([h(0,1.87,.05).concat(.01,.01),h(0,1.9,-.03).concat(.014,.02),h(0,1.82,-.13).concat(.01,.01)],6,L.trim,{side:[1,0,0]});g.M(0)}
 if(L.band)g.M(4).loft([[0,1.712,.004,.088,.108],[0,1.688,.004,.09,.112],[0,1.664,.004,.086,.106]],16,L.band),g.loft([[.02,1.69,-.1,.02,.012],[.05,1.6,-.14,.03,.01],[.07,1.46,-.17,.034,.008]],6,L.band),g.M(0);
 /* clothes */
 const skirt=(c,top,bot,rw,rd,o={})=>{const N=20;const P=[];for(let i=0;i<=5;i++){const t=i/5;P.push([lerp(top,bot,t),rw[0]+(rw[1]-rw[0])*Math.pow(t,1.15),rd[0]+(rd[1]-rd[0])*Math.pow(t,1.15)])}const base=hex(c).map(v=>v/255),bt=hex(L.trim).map(v=>v/255);const f=(j,t)=>1+.06*t*sin(j/N*TAU*(o.fold||7)),gap=o.open?.09:0;const pt=(i,j)=>{const[y,w,d]=P[i],a=j/N*TAU+PI/2,t=i/5;let k=f(j,t);return[cos(a)*w*k,y,sin(a)*d*k]};for(let i=0;i<5;i++)for(let j=0;j<N;j++){if(o.open&&(j===0||j===N-1)&&i>0)continue;const Q=[pt(i,j),pt(i,j+1),pt(i+1,j+1),pt(i+1,j)],C=(ii,jj)=>{const s=.78+.24*(.5+.5*sin(jj/N*TAU*(o.fold||7)+.8))+(ii<2?.06:0);return(ii===5?bt:base).map(v=>v*s)},nn=u=>{const l=hyp(u[0]/rw[1],.25,u[2]/rd[1]);return[u[0]/rw[1]/l,.25/l,u[2]/rd[1]/l]};const sd=(ii,jj)=>{const p=pt(ii,jj);if(ii<2)return 0;return 0};const bn=(p,ii)=>ii<=1?0:p[0]>0?7:9;
   const T=(a,b,d,ia,ib,id)=>{const p0=g.b.length;g._t(a[0],b[0],d[0],a[1],b[1],d[1],nn(a[0]),nn(b[0]),nn(d[0]));g.b[p0]=100+ia;g.b[p0+1]=100+ib;g.b[p0+2]=100+id};const A=[Q[0],C(i,j)],Bq=[Q[1],C(i,j+1)],Cq=[Q[2],C(i+1,j+1)],Dq=[Q[3],C(i+1,j)];g.bone=0;T(A,Bq,Cq,i,i,i+1);T(A,Cq,Dq,i,i+1,i+1)}};
 g.M(4);if(L.robe)skirt(L.robe,1.1,.07,[.165*W,.36*(L.fat?1.45:1)],[.125*D,.34*(L.fat?1.5:1)],{fold:8});if(L.coat)skirt(L.coat,1.1,.42,[.168*W,.27],[.128*D,.25],{open:1,fold:6});
 if(L.robe||L.coat){const c=L.coat||L.robe;B(1).loft([[0,1.07,0,.166*W,.126*D],[0,1.2,.004,.178*W,.134*(L.fat?2:1)],[0,1.33,.012+bs*.4,.202*W,.142*(L.fat?1.7:1)+bs],[0,1.44,0,.186*(L.wide?1.2:1),.118],[0,1.49,-.006,.108,.085]],14,c,{shade:(t,a,N)=>(.8+.22*(N[1]*.5+.5))*(abs(((a+PI/2)%TAU+TAU)%TAU-PI)<.16&&t>.0?.72:1)});g.M(4);for(const s of[1,-1])g.loft([[s*.075,1.485,.07,.018,.01],[s*.052,1.42,.13*(L.fat?1.4:1)+bs*.6,.018,.01],[s*.034,1.33,.157*(L.fat?1.66:1)+bs*1.35,.017,.01],[s*.02,1.2,.141*(L.fat?1.98:1)+bs*.5,.016,.01],[s*.014,1.08,.13*D,.014,.01]],6,L.trim,{sub:4})}
 if(L.sash)B(1).M(4).loft([[.17,1.44,.0,.034,.02],[.06,1.36,.15,.036,.016],[-.07,1.2,.15,.036,.016],[-.15,1.08,.06,.03,.016]],7,L.sash);
 if(L.wrap){B(1).M(4);/* one long cloth, over the shoulder and round the waist */for(let i=0;i<3;i++)g.loft([[-.17,1.45-i*.02,-.02,.04,.02],[-.09,1.4-i*.05,.118+bs,.045,.016],[.05,1.27-i*.055,.15+bs,.046,.016],[.165,1.15-i*.05,.05,.04,.018],[.13,1.1-i*.03,-.1,.04,.016]],7,mix(L.wrap,'#5a3a20',i*.14));g.loft([[0,1.455,-.03,.125,.1],[0,1.5,0,.105,.094],[0,1.53,.01,.084,.086]],12,L.scarf||L.wrap,{f:(a,t)=>1+.06*sin(a*6+t*5)});if(L.scarf)g.loft([[.05,1.47,.1,.034,.018],[.075,1.36,.165+bs,.038,.012],[.07,1.2,.18+bs,.044,.01],[.09,1.06,.16,.05,.008]],7,L.scarf)}
 if(L.rib){B(1).M(0);/* the tube that brings water back */g.bone=2;g.loft([h(-.012,1.637,.112).concat(.0045,.0045),h(-.045,1.633,.092).concat(.0045,.0045),h(-.076,1.63,.04).concat(.005,.005),h(-.074,1.585,-.01).concat(.005,.005),[-.07,1.5,-.0,.005,.005]],5,'#3a2f28',{sub:4});g.bone=1;for(let i=0;i<3;i++)g.M(3).box(-.11,1.1+i*.0,.0,.02,.02,.02,cl);B(0).M(3);for(const s of[1,-1])g.box(s*.165,.97,.03,.05,.09,.08,mix(tr,'#3a2a1c',.35),{ch:.012})}
 if(L.shoulder){for(const s of[1,-1]){B(s>0?3:5).M(3).loft([[s*.12,1.485,0,.03,.07],[s*.2,1.485,0,.05,.1],[s*.262,1.42,0,.04,.095],[s*.28,1.34,0,.012,.07]],10,L.shoulder,{side:[0,1,0]})}B(1).M(3).loft([[0,1.12,.02,.172*W,.128*D],[0,1.26,.026,.19*W,.146],[0,1.38,.02,.19*W,.14],[0,1.46,0,.14,.1]],12,L.shoulder,{});g.M(3).ball(0,1.33,.168,.034,L.trim,{d:1,sz:.35,sy:1.3});g.loft([[-.16,1.4,.06,.012,.012],[-.08,1.24,.16,.012,.01],[0,1.17,.166,.012,.01],[.08,1.24,.16,.012,.01],[.16,1.4,.06,.012,.012]],6,L.trim,{side:[0,1,0]})}
 if(L.collar){B(1).M(0);const c=L.collar;for(let i=0;i<7;i++){const a=lerp(-1.9,1.9,i/6)+PI;g.loft([[sin(a)*.1,1.47,cos(a)*.09,.03,.008],[sin(a)*.17,1.56,cos(a)*.15,.038,.007],[sin(a)*.24,1.66+.05*cos((i-3)*.5),cos(a)*.2,.012,.005]],6,i%2?c:L.trim,{side:[cos(a),0,-sin(a)]})}}
 if(L.cape){B(11).M(4);const N=10,c=hex(L.cape).map(v=>v/255);const p=(i,j)=>{const t=i/6,u=j/N*2-1,w=lerp(.17,.36,t);return[u*w,1.47-1.28*t,-.085-.05*t-.1*(1-u*u)*lerp(.55,1,t)-.022*sin(j*2.1)*t]};for(let i=0;i<6;i++)for(let j=0;j<N;j++){const q=[p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1)],C=(ii,jj)=>c.map(v=>v*(.8+.2*sin(jj*2.1+1.2)*(.4+ii*.1))),nn=u=>{const l=hyp(u[0]*2,.2,.6);return[u[0]*2/l,.2/l,-.6/l]};g._t(q[0],q[2],q[1],C(i,j),C(i+1,j+1),C(i+1,j),nn(q[0]),nn(q[2]),nn(q[1]));g._t(q[0],q[3],q[2],C(i,j),C(i,j+1),C(i+1,j+1),nn(q[0]),nn(q[3]),nn(q[2]))}B(1).loft([[0,1.36,-.012,.236,.172+bs],[0,1.44,-.006,.212,.146],[0,1.492,0,.13,.108],[0,1.52,0,.085,.082]],16,L.cape,{f:(a,t)=>1+.05*sin(a*5)})}
 /* joints */
 const q=g.geom(),N=g.b.length,I=new Uint16Array(N*4),X=new Float32Array(N*4);for(let i=0;i<N;i++){const b=g.b[i];if(b>=100){/* skirt: follows hips at the top and the legs at the hem */const t=(b-100)/5,x=g.p[i*3],w=clamp(.5+x/.24),k=smooth(.1,.9,t)*(L.robe?.62:.8);I[i*4]=0;I[i*4+1]=7;I[i*4+2]=9;X[i*4]=1-k;X[i*4+1]=k*w;X[i*4+2]=k*(1-w)}else{I[i*4]=b;X[i*4]=1}}
 q.setAttribute('skinIndex',new THREE.BufferAttribute(I,4));q.setAttribute('skinWeight',new THREE.BufferAttribute(X,4));_GC.set(key,q);return q}
const pow2=x=>x*x;
const shD=new THREE.CircleGeometry(.3,18),shM=new THREE.MeshBasicMaterial({color:0x1a0c08,transparent:true,opacity:.24,depthWrite:false});
function person(L){const root=new THREE.Group(),J=JP.map(()=>new THREE.Bone());JP.forEach((p,i)=>{const a=JA[i];J[i].position.set(p[0]-(a<0?0:JP[a][0]),p[1]-(a<0?0:JP[a][1]),p[2]-(a<0?0:JP[a][2]));if(a>=0)J[a].add(J[i])});const m=new THREE.SkinnedMesh(bodyGeo(L),MS);m.keep=1;m.castShadow=true;m.receiveShadow=true;m.frustumCulled=false;const body=new THREE.Group();body.add(J[0],m);body.scale.setScalar(L.k||1);root.add(body);J[0].updateMatrixWorld(true);m.bind(new THREE.Skeleton(J));const s=new THREE.Mesh(shD,shM);s.keep=1;s.rotation.x=-PI/2;s.position.y=.03;root.add(s);
 const c={root,J,body,mesh:m,look:L,st:{},t0:0,w:0,ph:0,sc:L.k||1,p:{},hold:null,shade:s};
 c.step=dt=>stepPerson(c,dt);return c}
/* put something in the right hand (or left) */
function give(c,f,left,mat){const m=make(f,mat);m.position.set(0,-.29,.03);c.J[left?4:6].add(m);return m}
const KEYS=['hy','hx','hz','cx','cy','cz','nx','ny','lx','lz','le','rx','rz','re','a7','a8','a9','a10','bk'];
function stepPerson(c,dt){const s=c.st,J=c.J,t=T+c.t0,P={};for(const k of KEYS)P[k]=0;c.w=lerp(c.w,s.walk||0,min(1,dt*9));const w=c.w,run=smooth(.7,1,w);c.ph+=dt*(5.2+4.6*w);const a=sin(c.ph),b=cos(c.ph);
 /* quiet breathing */P.cx=.02*sin(t*1.5);P.lz=.09+.015*sin(t*1.5);P.rz=-P.lz;P.le=-.18;P.re=-.18;P.ny=.12*sin(t*.37)*(s.still?0:1);P.nx=.02*sin(t*.9);
 const pose=s.pose;if(pose==='sit'){P.hy=-.52;P.a7=P.a9=-1.45;P.a8=P.a10=1.5;P.lx=P.rx=-.5;P.le=P.re=-.75}
 else if(pose==='kneel'){P.hy=-.46;P.a7=-1.5;P.a8=1.55;P.a9=.12;P.a10=1.62;P.cx=.12;P.lx=-.5;P.le=-.7}
 else if(pose==='bow'){P.cx=.6;P.nx=.35;P.lx=P.rx=-.5;P.hy=-.05}
 else if(pose==='pray'){P.hy=-.5;P.a7=P.a9=-.35;P.a8=P.a10=1.85;P.cx=.75;P.nx=.3;P.lx=P.rx=-1.2;P.le=P.re=-.4}
 else if(pose==='lie'){P.lz=.3;P.rz=-.3;P.le=P.re=-.1;P.ny=0}
 else if(pose==='talk'){P.rx=-.55+.16*sin(t*2.3);P.re=-1.1+.22*sin(t*2.9);P.ny=.16*sin(t*1.1);P.nx=.05*sin(t*2.6);P.cy=.06*sin(t*1.2)}
 else if(pose==='cross'){P.lx=-.5;P.rx=-.5;P.lz=-.25;P.rz=.25;P.le=-1.75;P.re=-1.75}
 else if(pose==='hips'){P.lz=.62;P.rz=-.62;P.le=P.re=-1.05;P.lx=P.rx=.12}
 else if(pose==='clasp'){P.lx=P.rx=-.42;P.lz=-.24;P.rz=.24;P.le=P.re=-1.0}
 else if(pose==='point'){P.rx=-1.45;P.re=-.12;P.cy=.18}
 else if(pose==='raise'){P.rx=-2.7;P.re=-.2;P.nx=-.2;P.lz=.2}
 else if(pose==='arms'){P.lx=P.rx=-2.55;P.lz=.35;P.rz=-.35;P.nx=-.25;P.cx=-.08}
 else if(pose==='fight'){P.hy=-.1;P.a7=-.55;P.a8=.55;P.a9=.35;P.a10=.4;P.cy=-.35;P.ny=.35;P.rx=-1.15+.1*sin(t*3);P.re=-1.15;P.lx=-.9+.1*sin(t*3+1);P.le=-1.35;P.cx=.14}
 else if(pose==='slash'){P.hy=-.14;P.a7=-.8;P.a8=.65;P.a9=.5;P.a10=.25;P.cy=.45;P.rx=-1.7;P.re=-.15;P.lx=.3;P.le=-.9;P.cx=.24}
 else if(pose==='guard'){P.hy=-.12;P.a7=-.4;P.a8=.6;P.a9=.45;P.a10=.35;P.cx=-.12;P.lx=-1.5;P.le=-1.2;P.rx=-1.3;P.re=-1.5;P.cy=-.1}
 else if(pose==='ride'){P.hy=-.16;P.a7=-.65;P.a8=.8;P.a9=.25;P.a10=.35;P.lx=P.rx=-1.05+.05*sin(t*4);P.le=P.re=-.35;P.cx=.12;P.nx=-.05}
 else if(pose==='hurt'){P.cx=.5;P.nx=.3;P.lx=-.7;P.le=-1.5;P.rx=-.6;P.re=-1.55;P.hy=-.08;P.a7=-.3;P.a8=.4}
 else if(pose==='reach'){P.lx=P.rx=-1.35;P.le=P.re=-.25;P.cx=.14}
 else if(pose==='hold'){P.lx=P.rx=-.95;P.le=P.re=-.95;P.lz=.02;P.rz=-.02;P.nx=.16}
 else if(pose==='box'){P.rx=-1.0;P.re=-.35;P.cx=.05}
 else if(pose==='float'){P.lz=.35;P.rz=-.35;P.a7=-.12;P.a9=.05;P.a8=.2;P.a10=.25;P.hy=.25+.05*sin(t*1.3)}
 if(w>.01&&pose!=='ride'){const A=.42+.4*run;P.a7=lerp(P.a7,-a*A,w>.05?1:0);P.a9=lerp(P.a9,a*A,1);P.a8=max(.06,(b>0?.25+.75*w:.12)*(b>0?b:.4)+.1);P.a10=max(.06,(b<0?.25+.75*w:.12)*(b<0?-b:.4)+.1);P.hy=-.03*w+.028*abs(b)*w-.02*run;P.cx=.05+.13*run;P.cy=a*.1*w;P.hz=b*.02*w;if(!pose||pose==='talk'||pose==='clasp'||pose==='cross'||pose==='hips'){P.lx=a*(.36+.5*run);P.rx=-a*(.36+.5*run);P.le=-.3-.85*run;P.re=-.3-.85*run}P.nx=-.03;P.ny=0}
 P.bk=(.06+w*.42+.1*WU.uWind.value+.05*sin(t*2.2+1))*1;if(pose==='sit'||pose==='pray')P.bk=.02;if(s.head!==undefined)P.ny=s.head;if(s.nod)P.nx+=.12*sin(t*3);
 const k=1-Math.exp(-(s.k||10)*dt),p=c.p;for(const q of KEYS)p[q]=p[q]===undefined?P[q]:lerp(p[q],P[q],k);
 J[0].position.y=.98+p.hy;J[0].rotation.set(p.hx,0,p.hz);J[1].rotation.set(p.cx,p.cy,p.cz);J[2].rotation.set(p.nx,p.ny,0);J[3].rotation.set(p.lx,0,p.lz);J[4].rotation.set(p.le,0,0);J[5].rotation.set(p.rx,0,p.rz);J[6].rotation.set(p.re,0,0);J[7].rotation.set(p.a7,0,.02);J[8].rotation.set(p.a8,0,0);J[9].rotation.set(p.a9,0,-.02);J[10].rotation.set(p.a10,0,0);J[11].rotation.set(p.bk,0,0);
 if(s.pose==='lie'){c.body.rotation.x=-PI/2;c.body.position.set(0,.14,.9)}else{c.body.rotation.x=0;c.body.position.set(0,0,0)}}
/* a still crowd: many people in one draw */
function crowd(look,P,poseA=0){const g=new Geo();void poseA;window.GLO=1;const geo=bodyGeo(LOOK[look]).clone();window.GLO=0;geo.deleteAttribute('skinIndex');geo.deleteAttribute('skinWeight');const m=new THREE.InstancedMesh(geo,MD,P.length),M=new THREE.Matrix4(),q=new THREE.Quaternion(),u=v3(0,1,0);P.forEach(([x,z,f,y,k],i)=>{q.setFromAxisAngle(u,f);const s=(k||1)*(LOOK[look].k||1);M.compose(v3(x,y===undefined?ST.y(x,z):y,z),q,v3(s,s,s));m.setMatrixAt(i,M)});m.castShadow=false;m.frustumCulled=false;ST.g.add(m);return m}

const wear=(c,L)=>{c.mesh.geometry=bodyGeo(L);c.look=L};
