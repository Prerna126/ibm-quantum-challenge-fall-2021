import {idle,closeup,PH,holdPhone,typed} from './common.js';
export default (C)=>{
const shots=C.mkShots(['A','B','C','D','E','F','G','H']);const S=id=>shots.find(s=>s.id===id);
const drafts=['are you mad at me?','omg im so sorry!!! 😭😭😭','i can explain','ok'];
// typing schedule within E: each draft: type .45, hold .25, delete .15 ; last: type .2 hold
const sched=[];{let tt=.15;drafts.forEach((d,i)=>{const last=i==drafts.length-1;sched.push({d,a:tt,ty:last?.25:.45,h:last?9:.25,del:.15});tt+=last?0:.45+.25+.15;});}
const sfx=[[S('A').a+1.6,'pop2',1],[S('C').a+2.0,'boom',.6],[S('F').a+.15,'pop',1],[S('H').a+.25,'ding',1],[S('H').a+1.3,'boom',.8]];
sched.forEach(s=>{for(let x=0;x<s.ty;x+=.07)sfx.push([S('E').a+s.a+x,'type',.5]);});
const base=[{t:'out',x:'might be like 10 min late 😅'},{t:'rc',x:'2:47 PM'}];
const hdr=()=>C.setHeader('Jess','(seen)','J','linear-gradient(#f7a6c2,#d9668f)');
const bx=cx=>-.7+(cx/1200-.5)*2.0, by=cy=>1.9-(cy/820-.5)*1.37;
return {shots,sfx,render(sh,u,k,t,dur){
  const {guy,friend,pal,V,lerp,ease,clamp}=C;
  if(['A','E','F','H'].includes(sh.id)){C.setEnv('living');C.phoneAt(PH);hdr();}
  if(sh.id==='A'){const got=u>1.6;closeup(C,t,k,{face:got?{brow:.6,browAng:.2,smile:-.25}:{brow:0,smile:.3,blink:C.blinkAt(u,[.8])}});
    C.setMsgs(base.concat(got?[{t:'in',x:'k',s:lerp(.4,1,ease((u-1.6)/.12))}]:[]));}
  if(sh.id==='B'){C.setEnv('living');C.show(C.cork);C.placePerson(guy,-.7,0,-1.45,Math.PI);
    C.pose(guy,Object.assign(idle(C,t),{shoXR:-.6,shoZR:.5,elbXR:-2.0,shoXL:-.5,shoZL:-.3,elbXL:-1.6,headZ:Math.sin(u*1.5)*.08,headX:-.1}));
    C.face(guy,{brow:-.8});
    C.cam(V(lerp(.1,-.3,k),1.6,lerp(1.5,.2,ease(k))),V(-.7,1.75,-2.9),42);}
  if(sh.id==='C'){C.setEnv('living');C.show(C.cork);
    const P=[[bx(170),by(150)],[bx(1020),by(140)],[bx(600),by(420)]];
    const w1=ease((u-.75)/.35),w2=ease((u-1.75)/.4);
    const tx=lerp(lerp(P[0][0],P[1][0],w1),P[2][0],w2),ty=lerp(lerp(P[0][1],P[1][1],w1),P[2][1],w2);
    const d=lerp(.75,1.25,w2)-Math.max(0,u-2.0)*.12;
    C.placePerson(guy,-3,0,3,0);
    C.cam(V(tx+.05,ty-.05,-2.9+d),V(tx,ty,-2.9),36);return{capTop:1000};}
  if(sh.id==='D'){C.setEnv('living');C.show(C.cork,friend.root,pal.root);C.table.visible=false;
    C.placePerson(friend,.62,0,-2.05,0);C.pose(friend,Object.assign({},C.SIT,{headY:-.5,shoXL:-.3,shoXR:-.3,elbXL:-1.05,elbXR:-1.05,handXL:.4,handXR:.4}));
    C.face(friend,{lookX:-.6,brow:.5,browAng:.2,smile:-.15,blink:C.blinkAt(u,[1.1])});
    C.placePerson(pal,-.08,0,-2.05,0);C.pose(pal,Object.assign({},C.SIT,{headY:-.45,shoXL:-.9,shoXR:-.9,elbXL:-1.9,elbXR:-1.9,shoZL:-.25,shoZR:.25}));
    C.face(pal,{lookX:-.6,brow:-.3,smile:-.1});
    C.placePerson(guy,-1.12,0,-1.5,.35);
    C.pose(guy,Object.assign(idle(C,t),{shoXL:-2.55+Math.sin(u*9)*.08,shoZL:.45,elbXL:-.1,shoXR:-.2,elbXR:-.4,headY:.3,headX:-.05}));
    C.face(guy,{brow:-.9,browAng:-.25,smile:-.2,lookX:.3});
    C.cam(V(lerp(-.1,-.3,k),1.55,lerp(3.0,2.6,k)),V(-.25,1.45,-2.1),52);}
  if(sh.id==='E'){closeup(C,t,k,{d0:1.1,d1:.95,face:{brow:-.7,browAng:-.25,smile:-.1,lookX:.9,lookY:-.3}});
    C.setMsgs(base.concat([{t:'in',x:'k'}]));
    let txt='',car=true;for(const s of sched){const v=u-s.a;if(v<0)break;if(v<s.ty)txt=typed(s.d,v/s.ty);else if(v<s.ty+s.h)txt=s.d;else if(v<s.ty+s.h+s.del)txt=typed(s.d,1-(v-s.ty-s.h)/s.del);else txt='';}
    C.setTyping(txt,true);}
  if(sh.id==='F'){closeup(C,t,k,{d0:.95,d1:.92,face:{brow:-.5,smile:.0}});
    const sent=u>.15;C.setMsgs(base.concat([{t:'in',x:'k'}],sent?[{t:'out',x:'ok',s:lerp(.4,1,ease((u-.15)/.12))},{t:'rc',x:'',d:true}]:[]));C.setTyping(sent?'':'ok',true);}
  if(sh.id==='G'){C.setEnv('living');C.show(friend.root,pal.root,C.cork);
    C.placePerson(guy,0,0,-2.05,0);C.pose(guy,Object.assign({},C.SIT,{spineX:.15,headX:.4,shoXL:-.75,shoXR:-.75,elbXL:-1.55,elbXR:-1.55,shoZL:-.15,shoZR:.15}));
    C.face(guy,{lookY:-.7,brow:-.5,smile:-.1});holdPhone(C,guy,.3);
    C.placePerson(friend,.68,0,-2.05,-.35);C.pose(friend,Object.assign({},C.SIT,{spineX:.35,spineZ:.25,headX:.35,shoXL:-.3,shoXR:-.3,elbXL:-1.05,elbXR:-1.05}));C.face(friend,{lookY:-.7,lookX:-.3,brow:.4,smile:-.1});
    C.placePerson(pal,-.68,0,-2.05,.35);C.pose(pal,Object.assign({},C.SIT,{spineX:.35,spineZ:-.25,headX:.35,shoXL:-.9,shoXR:-.9,elbXL:-1.9,elbXR:-1.9}));C.face(pal,{lookY:-.7,lookX:.3,brow:.4,smile:-.1});
    C.cam(V(0,1.45,lerp(.9,.1,ease(k))),V(0,1.15,-2.05),42);}
  if(sh.id==='H'){const tw=(u>1.4)?(Math.sin(u*50)>.2?.6:.1):0;
    closeup(C,t,clamp(u/2.5,0,1),{d0:1.0,d1:.85,face:{brow:u>.4?-.9:.6,browAng:u>.4?-.3:.2,smile:-.4,twitch:tw}});
    C.setMsgs(base.concat([{t:'in',x:'k'},{t:'out',x:'ok'},{t:'rc',x:'2:49 PM'}],u>.25?[{t:'in',x:'k.',id:'kdot',s:lerp(.4,1,ease((u-.25)/.12))}]:[]));
    if(u>1.3)C.circle('kdot',(u-1.3)/.4,16);}
}};};
