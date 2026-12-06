import {idle,closeup,PH,X,sticky} from './common.js';
export default (C)=>{
const {THREE,V,lerp,ease,clamp,guy,pal}=C;
const shots=C.mkShots(['A','B','C','D','E','F','G','H']);const S=id=>shots.find(s=>s.id===id);
// --- props
const notes=[['MY\nCOUCH',[-.25,.98,-2.53],[-.12,0,.08]],['PROPERTY\nOF ME',[.25,1.85,-2.93],[0,0,-.06]],['DO NOT\nEAT',[-.3,.465,-.55],[-Math.PI/2,0,.3]],
 ['MY\nPILLOW',[.92,.86,-2.32],[-.2,0,.15]],['mine.',[-.7,1.42,-2.88],[0,0,.08]],['MY\nRUG',[.7,.012,.35],[-Math.PI/2,0,-.4]],['NOT\nDAVE\'S',[-1.25,.75,-2.05],[0,0,-.1]],['MY\nWALL',[1.2,1.3,-2.93],[0,0,.12]]]
 .map(([t,p,r],i)=>{const m=sticky(C,t,['#ffe866','#ffb3d1','#b8f0a8','#a8dcff'][i%4],.24);m.position.set(...p);m.rotation.set(...r);C.living.add(m);C.props.push(m);return m;});
const fore=sticky(C,'MINE','#ffe866',.11);fore.position.set(0,.2,.142);fore.rotation.x=-.3;pal.head.add(fore);C.props.push(fore);
const eaten=sticky(C,'MINE','#ffe866',.09);C.scene.add(eaten);C.props.push(eaten);
const pad=new THREE.Mesh(new THREE.BoxGeometry(.09,.02,.09),C.M('#ffe866'));pad.position.set(0,-.08,.04);guy.handR.add(pad);C.props.push(pad);
// cookies
const plate=new THREE.Group();plate.position.set(0,.465,-.72);C.living.add(plate);C.props.push(plate);
plate.add(C.mesh(new THREE.CylinderGeometry(.17,.14,.015,32),C.M('#f4f4f4',{roughness:.3}),{}));
const fills=[];const darkM=C.M('#2a1a12',{roughness:.9});
for(let i=0;i<6;i++){const a=i/6*Math.PI*2,g=new THREE.Group();g.position.set(Math.cos(a)*.09,.016,Math.sin(a)*.09);plate.add(g);
  g.add(C.mesh(new THREE.CylinderGeometry(.034,.034,.009,24),darkM,{p:[0,.005,0]}));const fm=C.M('#f7f2e6',{roughness:.6});fills.push(fm);
  g.add(C.mesh(new THREE.CylinderGeometry(.031,.031,.008,24),fm,{p:[0,.013,0]}));g.add(C.mesh(new THREE.CylinderGeometry(.034,.034,.009,24),darkM,{p:[0,.021,0]}));}
function cookie(){const g=new THREE.Group();g.add(C.mesh(new THREE.CylinderGeometry(.034,.034,.009,24),darkM,{p:[0,-.008,0]}));
  g.add(C.mesh(new THREE.CylinderGeometry(.031,.031,.008,24),C.M('#8fe3cf'),{}));g.add(C.mesh(new THREE.CylinderGeometry(.034,.034,.009,24),darkM,{p:[0,.008,0]}));g.rotation.x=Math.PI/2;return g;}
const pc=cookie();pc.position.set(0,-.09,.04);pal.handR.add(pc);C.props.push(pc);
function tube(){const g=new THREE.Group();g.add(C.mesh(new THREE.CapsuleGeometry(.022,.13,6,14),C.M('#f5f5f5',{roughness:.4}),{s:[1,1,.55]}));
  g.add(C.mesh(new THREE.CylinderGeometry(.0225,.0225,.04,14),C.M('#2a6be0'),{p:[0,.02,0],s:[1,1,.56]}));
  g.add(C.mesh(new THREE.CylinderGeometry(.012,.012,.03,12),C.M('#e23b3b'),{p:[0,-.098,0]}));return g;}
const gt=tube();gt.position.set(0,-.1,.03);gt.rotation.x=.3;guy.handR.add(gt);C.props.push(gt);
const pt=tube();pt.position.set(0,-.1,.04);pt.rotation.x=Math.PI;pal.handR.add(pt);C.props.push(pt);
const sfx=[[S('A').a+.3,'pop',1],[S('A').a+1.7,'pop2',1],[S('D').a+1.0,'boom',.9],[S('G').a+.1,'sparkle',1],[S('H').a+.2,'boom',.5]];
notes.forEach((n,i)=>sfx.push([S("B").a+.15+i*.16,"slap",.8]));sfx.push([S("B").a+.2+notes.length*.16,"slap",1]);
for(let i=0;i<7;i++)sfx.push([S('C').a+.1+i*.19,'chew',.8]);
for(let i=0;i<6;i++)sfx.push([S('E').a+.3+i*.42,'squish',.8]);
for(let i=0;i<4;i++)sfx.push([S('G').a+.2+i*.3,'chew',.6]);
const hdr=()=>C.setHeader('Dave 🍕','(seen)','D','linear-gradient(#ffb36b,#e0742f)');
const evilLight=(a)=>{C.sun.color.set(new THREE.Color('#fff3e0').lerp(new THREE.Color('#ff3020'),a));C.hemi.color.set(new THREE.Color('#ffffff').lerp(new THREE.Color('#ff4030'),a));C.renderer.toneMappingExposure=lerp(1.05,.8,a);};
return {shots,sfx,render(sh,u,k,t,dur){
  if(sh.id==='A'){C.setEnv('living');const got=u>1.7;
    closeup(C,t,k,{face:got?X('deadinside',{lookX:.9,lookY:-.3,twitch:u>2.2?(Math.sin(u*50)>.3?.5:0):0}):X('neutral',{lookX:.9,lookY:-.3,brow:-.6,browAng:.1,blink:C.blinkAt(u,[.9])})});
    C.phoneAt(PH);hdr();C.setMsgs([{t:'out',x:'dave did you eat my pasta',s:lerp(.4,1,ease((u-.3)/.12))},{t:'rc',x:'2:47 PM'}].concat(got?[{t:'in',x:'what pasta 🍝',s:lerp(.4,1,ease((u-1.7)/.12))}]:[]));}
  if(sh.id==='B'){C.setEnv('living');notes.forEach((m,i)=>{m.visible=u>.15+i*.16;});C.show(pal.root);fore.visible=u>.2+notes.length*.16;
    C.placePerson(pal,.5,0,-2.05,0);C.pose(pal,Object.assign({},C.SIT,{shoXL:-.3,shoXR:-.3,elbXL:-1.05,elbXR:-1.05,headX:-.05}));C.face(pal,X('neutral',{brow:.5,lookX:-.5}));
    C.placePerson(guy,-.8,0,-1.3,.45);C.pad=1;pad.visible=true;
    C.pose(guy,Object.assign(idle(C,t),{shoXR:-1.0+Math.sin(u*9)*.15,elbXR:-.6,shoXL:-.2,headY:.3}));C.face(guy,X('smug'));
    C.cam(V(lerp(.1,0,k),1.45,lerp(2.6,2.3,k)),V(0,1.05,-2.0),50);}
  if(sh.id==='C'){C.setEnv('living');C.show(pal.root);C.placePerson(pal,.5,0,-2.05,0);
    C.pose(pal,Object.assign({},C.SIT,{shoXL:-.3,shoXR:-.3,elbXL:-1.05,elbXR:-1.05,headX:Math.sin(u*16)*.04}));
    const ch=Math.sin(u*33)>0;C.face(pal,X('happy',{open:ch?.35:.04,teeth:ch?.7:0,blink:.6,brow:.6,blush:.4}));
    const h=C.worldOf(pal.head);eaten.visible=true;eaten.position.set(h.x,h.y+.05,h.z+.16);eaten.scale.setScalar(clamp(1.3-u/1.2,.1,1.3));eaten.rotation.set(-.2,0,Math.sin(u*30)*.2);
    C.cam(V(.5,1.38,-1.3),V(.5,1.32,-2.05),38);}
  if(sh.id==='D'){C.setEnv('living');const e=ease((u-.2)/1.0);
    closeup(C,t,k,{d0:1.15,d1:.9,face:Object.assign(X('evil',{lookX:0,lookY:0,glow:ease((u-1.0)/.3)}),{smile:lerp(0,1.1,e),open:lerp(0,.12,e),teeth:e>.3?1:0,lteeth:e>.3?.6:0,blink:lerp(0,.42,e),brow:lerp(0,-1.1,e),browAng:lerp(0,-.32,e)}),pose:{shoXR:.0,shoZR:-.1,elbXR:-.1,headY:0}});
    evilLight(e);}
  if(sh.id==='E'){C.setEnv('living');evilLight(1);plate.visible=true;gt.visible=true;
    const n=Math.floor((u-.3)/.42)+1;fills.forEach((f,i)=>f.color.set(i<n?'#8fe3cf':'#f7f2e6'));
    C.placePerson(guy,0,0,-1.22,0);const sq=Math.max(0,Math.sin((u-.3)/.42*Math.PI*2));
    C.pose(guy,{y:.5,hipXL:.05,hipXR:.05,kneeXL:1.57,kneeXR:1.57,spineX:.2,headX:-.25,shoXL:-1.0,shoXR:-1.15+sq*.1,shoZR:.1,elbXL:-.5,elbXR:-.55,handXR:-.4});
    C.face(guy,X('evil',{glow:1,lookY:-.5}));
    C.cam(V(lerp(.4,.25,k),1.0,lerp(.55,.35,k)),V(0,.9,-1.05),50);}
  if(sh.id==='F'){C.setEnv('living');C.show(pal.root);pc.visible=true;
    C.placePerson(pal,.6,0,-2.05,0);const bite=Math.sin(u*4)>0;
    C.pose(pal,Object.assign({},C.SIT,{shoXL:-.3,elbXL:-1.05,shoXR:bite?-1.55:-.9,shoZR:.25,elbXR:bite?-2.15:-1.4,headX:.05}));
    C.face(pal,X('happy',{open:bite?.3:.05,blink:.3}));
    C.placePerson(guy,-.55,0,-2.88,0);C.pose(guy,{y:.29,headX:-.05,headY:Math.sin(u*2)*.15});C.face(guy,X('evil',{glow:1,open:0,teeth:0}));
    const st=Math.min(2,Math.floor(u/.62));const kk=ease(clamp((u-st*.62)/.25,0,1));const zs=[[2.0,44],[1.0,34],[.2,26],[-.6,22]];
    const z=lerp(zs[st][0],zs[st+1][0],kk),fov=lerp(zs[st][1],zs[st+1][1],kk);
    C.cam(V(lerp(0,-.4,(st+kk)/3),1.15,z),V(lerp(0,-.55,(st+kk)/3),1.08,-2.8),fov);}
  if(sh.id==='G'){C.setEnv('living');C.show(pal.root);pc.visible=true;C.placePerson(pal,.5,0,-2.05,0);const bite=Math.sin(u*9)>0;
    C.pose(pal,Object.assign({},C.SIT,{shoXL:-.3,elbXL:-1.05,shoXR:-1.55,shoZR:.25,elbXR:-2.15,headZ:Math.sin(u*5)*.12,headX:-.1}));
    C.face(pal,X('happy',{blink:.92,smile:1,open:bite?.3:.1,blush:1,brow:.9}));
    C.cam(V(.5,1.4,lerp(-1.1,-1.3,k)),V(.5,1.36,-2.05),38);}
  if(sh.id==='H'){C.setEnv('living');C.show(pal.root);pt.visible=true;
    C.placePerson(pal,.15,0,-2.45,-.2);const sq=Math.sin(u*6)>0;
    C.pose(pal,Object.assign(idle(C,t),{shoXR:-1.5,shoZR:.35,elbXR:-2.2,headX:-.15}));C.face(pal,X('happy',{blink:.9,smile:1,open:sq?.35:.15,blush:1}));
    C.placePerson(guy,-.35,0,-1,.15);C.pose(guy,idle(C,t));
    C.face(guy,X('deadinside',{tears:clamp((u-1.2)/1.5,0,1)*.35,twitch:Math.sin(u*45)>.4?.5:0}));
    C.cam(V(-.27,1.76,lerp(.2,.05,k)),V(-.18,1.72,-1),40);}
}};};
