import {idle,closeup,PH,PHBIG,typed} from './common.js';
export default (C)=>{
const shots=C.mkShots(['A','B','C','D','E','F','G','H']);const S=id=>shots.find(s=>s.id===id);
const sfx=[[S('A').a+.3,'pop',1],[S('A').a+1.3,'boom',.6],[S('D').a+.1,'boom',1],[S('E').a+.2,'whoosh',.7],[S('H').a+.9,'ding',1]];
for(let i=0;i<6;i++)sfx.push([S('B').a+i*.25,'step',.6]);
const msg={t:'out',x:'ugh tyler is SO annoying lol'};
const hdr=()=>C.setHeader('Tyler','(seen)','T');
return {shots,sfx,render(sh,u,k,t,dur){
  const {guy,V,lerp,ease,clamp}=C;
  if(sh.id==='A'){C.setEnv('living');const real=u>1.3;
    closeup(C,t,k,{face:real?{brow:1,browAng:.25,smile:-.5}:{brow:0,smile:.45,blink:C.blinkAt(u,[.9])}});
    C.phoneAt(PH);hdr();C.setMsgs(u>.3?[Object.assign({},msg,{s:lerp(.4,1,ease((u-.3)/.12))})]:[]);C.setTyping(u>.3?'':msg.x,true);}
  if(sh.id==='B'){C.setEnv('living');const th=u*3.6;const x=1.25*Math.sin(th),z=-.75+.9*Math.cos(th);
    const ry=Math.atan2(1.25*Math.cos(th),-.9*Math.sin(th));C.placePerson(guy,x,0,z,ry);
    const w=C.walk(u*14,1.1);C.pose(guy,Object.assign(w,{shoXL:-2.7+Math.sin(u*20)*.35,shoXR:-2.7+Math.cos(u*20)*.35,shoZL:.3,shoZR:-.3,elbXL:-.3,elbXR:-.3}));
    C.face(guy,{brow:1,browAng:.3,smile:-.6});
    C.cam(V(0,2.3,4.3),V(0,.95,-.9),50);}
  if(sh.id==='C'||sh.id==='D'){C.setEnv('living');closeup(C,t,0,{});C.canvasEl.style.filter='blur(10px) brightness(.8)';
    C.phoneAt(PHBIG);hdr();
    if(sh.id==='C'){C.setMsgs([Object.assign({},msg,{s:1.04})]);C.setSheet([{x:'Reply',ic:'↩︎'},{x:'Copy',ic:'⧉'},{x:'Undo Send',ic:'↶',hl:u>.9,id:'undo'},{x:'Edit',ic:'✎'}]);
      if(u>.5)C.circle('undo',(u-.5)/.4,6);}
    else{C.setMsgs([msg].concat(u>.1?[{t:'rc',x:'2:47 PM',id:'r1'}]:[]));if(u>.35)C.circle('r1',(u-.35)/.35,12);}
    return{capTop:1170};}
  if(sh.id==='E'){C.setEnv('living');C.show(C.pack,C.shades);C.placePerson(guy,.9,0,-1.2,-.75);
    const nod=Math.max(0,Math.sin(u*6))*.12;
    C.pose(guy,Object.assign(idle(C,t),{shoXL:-.35,shoXR:-.35,elbXL:-1.5,elbXR:-1.5,shoZL:-.05,shoZR:.05,headX:nod,headY:.5}));
    C.face(guy,{brow:-.5,smile:.35});
    C.cam(V(lerp(.0,.2,k),1.45,lerp(1.5,1.1,k)),V(.75,1.3,-1.2),40);}
  if(sh.id==='F'){C.setEnv('street');C.streetTime(.08);C.show(C.pack,C.shades);
    const gx=60+lerp(-1,2.2,k);C.placePerson(guy,gx,0,1.6,Math.PI/2);C.pose(guy,Object.assign(C.walk(u*7),{shoXL:-.35,shoXR:-.35,elbXL:-1.5,elbXR:-1.5}));
    C.face(guy,{smile:.3});
    C.cam(V(gx-3.4,1.7,2.9),V(gx+2.5,1.2,1.2),44);}
  if(sh.id==='G'){C.setEnv('street');C.streetTime(.99);C.show(C.pack,C.shades,C.stache);
    C.placePerson(guy,C.GX(),0,C.GZ(),0);
    C.pose(guy,Object.assign(idle(C,t),{shoZR:-2.6+Math.sin(u*11)*.3,elbZR:-.3+Math.sin(u*11)*.25,shoXL:-.35,elbXL:-1.5,headZ:.08}));
    C.face(guy,{smile:.8,brow:.4});
    C.cam(V(C.GX()+.5,1.45,C.GZ()+lerp(2.7,2.3,k)),V(C.GX(),1.4,C.GZ()),40);}
  if(sh.id==='H'){C.setEnv('street');C.streetTime(.99);C.show(C.shades,C.stache,C.pack);const rep=u>.9;
    closeup(C,t,k,{x:C.GX(),z:C.GZ(),ry:.1,face:rep?{brow:1,browAng:.25,smile:-.5}:{smile:.5}});
    C.phoneAt(PH);C.setHeader('Tyler','(seen)','T');
    C.setMsgs([msg,{t:'rc',x:'2:47 PM'}].concat(rep?[{t:'in',x:'why did you move in next door to me',s:lerp(.4,1,ease((u-.9)/.12))}]:[]));}
}};};
