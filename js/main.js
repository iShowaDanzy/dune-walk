/* ---------- start ---------- */
$('bHome').innerHTML=ICON('list');$('bWho').innerHTML=ICON('people');$('bMap').innerHTML=ICON('map');$('bDiff').innerHTML=ICON('split');$('bX').innerHTML=ICON('x');
const sndI=()=>{$('bSnd').innerHTML=ICON(G.snd?'snd':'mute')};sndI();Snd.set(G.snd);
$('bHome').onclick=()=>{Snd.wake();sheetPlaces()};$('bWho').onclick=()=>{Snd.wake();sheetWho()};$('bMap').onclick=()=>{Snd.wake();sheetMap()};$('bDiff').onclick=()=>{Snd.wake();sheetDiff()};$('bX').onclick=()=>UI.close();
$('bSnd').onclick=()=>{G.snd=G.snd?0:1;Snd.wake();Snd.set(G.snd);sndI();store()};
$('act').onclick=()=>UI.doAct();$('cap').onclick=()=>UI.capTap();
$('goal').querySelector('em').innerHTML='Take me'+ICON('go');$('goal').onclick=()=>{if(!goalS||busy)return;Snd.wake();Snd.tap();if(goalS.go)return goalS.go();HP.go=[goalS.x,goalS.z,Math.min(1.1,goalS.r*.6)];HP.stuck=0};
document.addEventListener('pointerdown',()=>Snd.wake(),{passive:true});
size();init3D();size();initInput();addEventListener('resize',()=>{size()});
Promise.race([Promise.all(['700 40px Kufi','500 16px Fig','700 16px Fig'].map(f=>document.fonts.load(f))),new Promise(r=>setTimeout(r,2500))]).then(()=>{const h=(location.hash||'').slice(1);if(window.__test&&h.startsWith('p-')){G.far=3;const id=h.slice(2);if(id==='hub')goHub();else if(id==='folk')folk();else enter(id)}else goTitle();window.__ready=true;window.__frame=frame;requestAnimationFrame(loop)});
/* everyone in a row, to look at them */
function folk(){document.body.classList.remove('title');newStage({y:()=>0,R:99});mood(MO.dawn);ground(SANDF);const K=Object.keys(LOOK);K.forEach((k,i)=>npc(k,(i%12-5.5)*1.05,-flr(i/12)*2.4,0,{},{name:k}));hero.root.visible=false;busy=true;UI.fade(0)}
