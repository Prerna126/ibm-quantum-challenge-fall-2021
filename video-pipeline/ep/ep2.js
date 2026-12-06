import {idle,closeup,PH,PHBIG,nightLiving,holdPhone} from './common.js';
export default (C)=>{
const shots=C.mkShots(['A','B','C','D','E','F','G']);const S=id=>shots.find(s=>s.id===id);
const G=[{t:'in',from:'Mom',x:'Good morning!! ☀️🙏'},{t:'in',from:'Uncle Ray',x:'FORWARD THIS TO 10 PEOPLE OR BAD LUCK 🍀'},{t:'in',from:'Mom',x:'Who is coming Sunday??'},
 {t:'in',from:'Aunt Linda',x:'👍'},{t:'in',from:'Grandpa',x:'HOW DO I TURN OFF CAPS LOCK'},{t:'in',from:'Mom',x:'Hello??'},{t:'in',from:'Uncle Ray',x:'📹 minion_dance.mp4'}];
const sfx=[];for(let i=1;i<7;i++)sfx.push([S('A').a+.25+i*.5,'pop2',.6]);
sfx.push([S('B').a+.55,'pop',.8],[S('E').a+.6,'whoosh',1],[S('G').a,'ring',1],[S('C').a,'tick',1]);
const hdr=(sub)=>C.setHeader('Family 🏡',sub,'🏡','linear-gradient(#ffd56b,#f2a93b)');
return {shots,sfx,render(sh,u,k,t,dur){
  const {guy,V,lerp,ease,clamp}=C;
  if(sh.id==='A'){C.setEnv('living');closeup(C,t,k,{face:{brow:-.3,browAng:.15,smile:-.05,blink:C.blinkAt(u,[1.2,2.9])}});
    C.phoneAt(PH);hdr('(14)');const n=Math.min(G.length,1+Math.floor((u-.25)/.5));
    C.setMsgs(G.slice(0,Math.max(n,1)).map((m,i)=>i==n-1?Object.assign({},m,{s:lerp(.5,1,ease((u-.25-(n-1)*.5)/.12))}):m),{bottom:true});}
  if(sh.id==='B'){C.setEnv('living');closeup(C,t,k,{});C.canvasEl.style.filter='blur(10px) brightness(.8)';
    C.phoneAt(PHBIG);hdr(u>.55?'🔕 muted':'(14)');const L=G.slice(2).concat(u>.55?[{t:'sys',x:'🔕 Hide Alerts: ON',id:'mute'}]:[]);C.setMsgs(L,{bottom:true});
    if(u>.7)C.circle('mute',(u-.7)/.4);return{capTop:1170};}
  if(sh.id==='C'){C.setEnv('living');C.placePerson(guy,0,0,-2.05,0);C.pose(guy,Object.assign({},C.SIT,{spineX:0,shoXL:-.3,shoXR:-.3,elbXL:-1.05,elbXR:-1.05,shoZL:.06,shoZR:-.06,handXL:.4,handXR:.4}));
    C.face(guy,{brow:-.1,smile:.05});
    const kk=ease(k);C.sun.position.set(lerp(-6,5,kk),lerp(5,2,kk),3);C.sun.color.set(new C.THREE.Color('#fff3e0').lerp(new C.THREE.Color('#ff8a4a'),kk));
    C.sun.intensity=lerp(2.4,1.4,kk);C.hemi.intensity=lerp(.9,.35,kk);C.renderer.toneMappingExposure=lerp(1.05,.9,kk);
    C.cam(V(0,1.3,1.9),V(0,1.15,-2.05),40);}
  if(sh.id==='D'){nightLiving(C,1);C.placePerson(guy,0,0,-2.05,0);
    C.pose(guy,Object.assign({},C.SIT,{spineX:.12,headX:.35,shoXL:-.75,shoXR:-.75,elbXL:-1.55,elbXR:-1.55,shoZL:-.15,shoZR:.15}));
    C.face(guy,{lookY:-.6,brow:-.6,browAng:-.2,smile:.25});holdPhone(C,guy,1.4);
    C.cam(V(lerp(.45,.3,k),1.3,lerp(.4,-.2,ease(k))),V(0,1.2,-2.0),40);}
  if(sh.id==='E'){nightLiving(C,.8);closeup(C,t,k,{face:{brow:-.7,browAng:-.25,smile:.2}});
    C.phoneLight.position.set(-.1,1.72,-.6);C.phoneLight.intensity=1.2;
    C.phoneAt(PH);hdr('🔕 muted');const L=G.slice(3).concat(u>.6?[{t:'sys',x:'You left the conversation.',id:'left'}]:[]);C.setMsgs(L,{bottom:true});
    if(u>.6)C.inpEl.style.visibility='hidden';if(u>.8)C.circle('left',(u-.8)/.4,10);}
  if(sh.id==='F'){nightLiving(C,1.1);C.placePerson(guy,0,0,-2.1,0);
    C.pose(guy,Object.assign({},C.SIT,{spineX:-.22+C.breathe(t),headX:-.12,shoZL:1.3,shoZR:-1.3,shoXL:.15,shoXR:.15,elbXL:-.25,elbXR:-.25,hipXL:-1.35,hipXR:-1.35,kneeXL:1.1,kneeXR:1.1}));
    C.face(guy,{blink:.85,smile:.7,brow:.3});
    C.cam(V(lerp(.6,.3,k),1.3,lerp(1.3,.6,ease(k))),V(0,1.2,-2.1),40);}
  if(sh.id==='G'){nightLiving(C,.8);
    const ringOn=(u%1.4)<.95;const j=ringOn?Math.sin(u*95)*2.2:0;
    closeup(C,t,clamp(u/.4,0,1),{d0:1.15,d1:.9,face:{brow:1,browAng:.25,smile:-.55,lookX:.9,lookY:-.3}});
    C.phoneLight.position.set(-.1,1.72,-.6);C.phoneLight.intensity=1.3;
    C.phoneAt({x:515+j,y:640,s:1.12,rot:3+j*.8});C.showCall(true,'Mom ❤️','M');
    C.flashEl.style.opacity=u<.08?.0:0;}
}};};
