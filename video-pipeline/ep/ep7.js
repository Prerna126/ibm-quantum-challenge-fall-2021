import {idle,closeup,PH,X} from './common.js';
export default (C)=>{
const {THREE,V,lerp,ease,clamp,guy}=C;
const shots=C.mkShots(['A','B','C','D','E','F']);const S=id=>shots.find(s=>s.id===id);
// pillow
const pillow=C.rbox(.46,.32,.16,.07,C.M('#7fb6e8',{roughness:1}),{});C.scene.add(pillow);C.props.push(pillow);
// laptop
const lap=new THREE.Group();lap.position.set(0,.465,-.92);C.scene.add(lap);C.props.push(lap);
lap.add(C.box(.38,.02,.26,C.M('#b9bcc2',{roughness:.3,metalness:.6}),{p:[0,.01,0]}));
const hinge=new THREE.Group();hinge.position.set(0,.02,.12);lap.add(hinge);hinge.rotation.x=.28;
hinge.add(C.box(.38,.26,.012,C.M('#b9bcc2',{roughness:.3,metalness:.6}),{p:[0,.13,0]}));
const scrTex=C.canvasTex(760,500,(g,w,h)=>{g.fillStyle='#0d1117';g.fillRect(0,0,w,h);g.fillStyle='#e50914';g.font='900 40px Inter';g.fillText('MIKE\'S WATCH HISTORY',36,64);
  g.fillStyle='#8b949e';g.font='500 22px Inter';g.fillText('👀 logged in as: mike_2003 (password was "mike")',36,100);
  const items=[['Cooking With Grandma','S1 E2'],['Dragon Kingdom','S4 E8  ▶ CONTINUE WATCHING'],['Sad Penguin Documentary','S1 E1'],['Dragon Kingdom','S4 E7']];
  items.forEach(([a,b],i)=>{const y=150+i*84;g.fillStyle=i==1?'#2a1215':'#161b22';g.fillRect(30,y,w-60,68);g.fillStyle='#fff';g.font='700 28px Inter';g.fillText(a,50,y+32);g.fillStyle=i==1?'#ff6b6b':'#8b949e';g.font='600 20px Inter';g.fillText(b,50,y+56);
    if(i==1){g.strokeStyle='#ff2a2a';g.lineWidth=6;g.strokeRect(26,y-4,w-52,76);}});});
const scr=C.mesh(new THREE.PlaneGeometry(.35,.23),new THREE.MeshBasicMaterial({map:scrTex}),{p:[0,.135,-.007],r:[0,Math.PI,0],cast:false});hinge.add(scr);
lap.rotation.y=0;
// billboard
const bb=new THREE.Group();C.scene.add(bb);C.props.push(bb);
const bbTex=C.canvasTex(1200,600,(g,w,h)=>{g.fillStyle='#ffd21f';g.fillRect(0,0,w,h);g.fillStyle='#111';g.font='900 120px Inter';g.textAlign='center';
  g.fillText('MIKE.',w/2,150);g.font='900 92px Inter';g.fillText('THE DRAGON DIES',w/2,290);g.fillText('IN EPISODE 9.',w/2,400);g.fillStyle='#d3101a';g.font='800 46px Inter';g.fillText('love, your friend 🙂',w/2,520);});
bb.add(C.box(4.4,2.2,.12,C.M('#fff',{map:bbTex,roughness:.7,emissive:'#ffffff',emissiveMap:bbTex,emissiveIntensity:.35}),{p:[0,4.4,0]}));
bb.add(C.box(4.6,.12,.3,C.M('#333'),{p:[0,3.25,.1]}));
[-1.4,1.4].forEach(x=>bb.add(C.box(.18,3.4,.18,C.M('#444',{metalness:.6,roughness:.4}),{p:[x,1.7,-.1]})));
// plane + banner
const pl=new THREE.Group();C.scene.add(pl);C.props.push(pl);
const red=C.M('#d63a2f',{roughness:.4}),wht=C.M('#f2f2f2',{roughness:.4});
pl.add(C.mesh(new THREE.CapsuleGeometry(.32,2.0,8,16),wht,{r:[0,0,Math.PI/2]}));
pl.add(C.box(.7,.08,4.2,red,{p:[.3,.15,0]}));pl.add(C.box(.4,.06,1.4,red,{p:[-1.25,.1,0]}));pl.add(C.box(.45,.7,.06,red,{p:[-1.25,.4,0]}));
const prop=C.box(.06,1.2,.12,C.M('#222'),{p:[1.38,0,0]});pl.add(prop);
const banTex=C.canvasTex(1600,260,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#d3101a';g.font='900 150px Inter';g.textAlign='center';g.textBaseline='middle';g.fillText('MIKE THE DRAGON DIES 🐉',w/2,h/2+8);});
const ban=C.mesh(new THREE.PlaneGeometry(9,1.45,24,1),new THREE.MeshStandardMaterial({map:banTex,side:THREE.DoubleSide,roughness:.8}),{p:[-7.8,0,0]});pl.add(ban);
const rope=C.box(2.6,.02,.02,C.M('#333'),{p:[-2.3,0,0]});pl.add(rope);
const banBase=ban.geometry.attributes.position.array.slice();
const sfx=[[S('A').a+.9,'pop2',1],[S('A').a+1.7,'boom',.7],[S('B').a+.05,'scream',1],[S('C').a+1.3,'whoosh',.5],[S('D').a+.05,'boom',.9],[S('E').a,'plane',1],[S('E').a+.6,'laugh',1],[S('F').a+.8,'ding',1]];
const hdr=()=>C.setHeader('Mike','(seen)','M','linear-gradient(#7cc4ff,#3b82d6)');
const night=()=>{C.setEnv('living');C.sun.intensity=.25;C.sun.color.set('#7f93ff');C.hemi.intensity=.08;C.hemi.color.set('#7a8cff');C.scene.environmentIntensity=.05;C.renderer.toneMappingExposure=1.3;};
const dusk=()=>{C.setEnv('street');C.streetTime(.14);};
return {shots,sfx,render(sh,u,k,t,dur){
  const x0=C.GX();
  if(sh.id==='A'){C.setEnv('living');const got=u>.9,scr=u>1.7;
    closeup(C,t,k,{face:scr?X('scream',{lookX:.9,lookY:-.3,open:lerp(.4,1.3,ease((u-1.7)/.3))}):got?X('shock',{lookX:.9,lookY:-.3}):X('neutral',{lookX:.9,lookY:-.3,smile:.4,blink:C.blinkAt(u,[.5])})});
    C.phoneAt(PH);hdr();C.setMsgs(got?[{t:'in',x:'bro the dad was the villain the whole time 💀',s:lerp(.4,1,ease((u-.9)/.12))}]:[]);}
  if(sh.id==='B'){C.setEnv('living');pillow.visible=true;C.placePerson(guy,0,0,-2.05,0);const sh_=Math.sin(u*60)*.03;
    C.pose(guy,Object.assign({},C.SIT,{spineX:.05+sh_,headX:-.1,shoXL:-1.4,shoXR:-1.4,elbXL:-1.2,elbXR:-1.2,shoZL:.25,shoZR:-.25}));
    const drop=ease((u-1.45)/.25);C.face(guy,X('scream',{open:1.3}));
    const h=C.worldOf(guy.head);pillow.position.set(h.x,h.y+.12-drop*.32,h.z+.2);pillow.rotation.set(-.1-drop*.6,0,sh_);
    const j=Math.sin(u*47)*.015;C.cam(V(j,1.3+j,lerp(.6,.25,k)),V(0,1.28,-2.05),40);}
  if(sh.id==='C'){night();lap.visible=true;C.table.visible=true;C.placePerson(guy,0,0,-1.95,0);
    C.pose(guy,Object.assign({},C.SIT,{spineX:.45,headX:-.05,shoXL:-1.0,shoXR:-1.0,elbXL:-.6,elbXR:-.6,shoZL:-.05,shoZR:.05,y:.55}));
    const e=ease((u-.2)/.9);C.phoneLight.position.set(0,.75,-1.15);C.phoneLight.intensity=1.6;C.phoneLight.color.set('#ffd6d6');
    C.face(guy,Object.assign(X('evil',{glow:ease((u-.9)/.3)}),{smile:lerp(.1,1.1,e),blink:lerp(0,.42,e),brow:lerp(0,-1.1,e),browAng:lerp(0,-.32,e),teeth:e>.4?1:0,lteeth:e>.4?.6:0,open:lerp(0,.12,e)}));
    if(u<1.3)C.cam(V(.25,1.05,lerp(-.35,-.6,k)),V(0,1.2,-1.85),40);
    else C.cam(V(0,.95,lerp(-1.85,-1.7,ease((u-1.3)/1))),V(0,.6,-.82),36);}
  if(sh.id==='D'){dusk();bb.visible=true;bb.position.set(x0+1.6,0,-1.9);C.placePerson(guy,x0+1.6,0,.9,0);
    C.pose(guy,Object.assign(idle(C,t),{shoXL:-.55,shoXR:-.55,elbXL:-1.25,elbXR:-1.25,shoZL:-.3,shoZR:.3,handXL:Math.sin(u*12)*.3,handXR:-Math.sin(u*12)*.3,headX:-.08}));
    C.face(guy,X('evil',{glow:1}));
    C.cam(V(x0+lerp(2.4,2.0,k),.55,4.4),V(x0+1.6,2.6,-1.5),52);}
  if(sh.id==='E'){dusk();bb.visible=true;bb.position.set(x0+1.6,0,-1.9);pl.visible=true;
    pl.position.set(x0+lerp(3,11,u/1.15),12,-12);prop.rotation.x=u*80;
    const a=ban.geometry.attributes.position;for(let i=0;i<a.count;i++){const x=banBase[i*3];a.setZ(i,Math.sin(x*1.2+u*9)*.18*(1-(x+4.5)/9*.2));}a.needsUpdate=true;
    C.placePerson(guy,x0+.9,0,2.2,0);const p2=u>1.15;
    C.pose(guy,Object.assign(idle(C,t),{headX:-.42,spineX:-.18+Math.abs(Math.sin(u*12))*.05,shoXL:-.3,shoXR:-.3,shoZL:1.0+Math.sin(u*12)*.15,shoZR:-1.0-Math.sin(u*12)*.15,elbXL:-.6,elbXR:-.6}));
    C.face(guy,X('evil',{glow:1,open:.35+.25*Math.abs(Math.sin(u*12)),teeth:1,lteeth:.8,tongue:.6,lookY:.6}));
    if(!p2){bb.visible=false;C.cam(V(x0+1.2,1.4,4.2),V(x0+2.2,10.8,-12),56);}else{pl.visible=false;C.cam(V(x0+.9,1.3,lerp(3.4,3.2,(u-1.15)/1)),V(x0+.9,1.85,2.2),44);}}
  if(sh.id==='F'){dusk();bb.visible=true;bb.position.set(x0+1.6,0,-1.9);const got=u>.8;
    closeup(C,t,k,{x:x0+1.6,z:.9,ry:.1,face:got?X('cry',{lookX:.9,lookY:-.3,tears:clamp((u-1.2)/1.2,0,1),open:.35+.1*Math.sin(u*20)}):X('evil',{glow:1,lookX:.9,lookY:-.3})});
    C.phoneAt(PH);hdr();C.setMsgs([{t:'in',x:'bro the dad was the villain the whole time 💀'},{t:'out',x:'👀'},{t:'rc',x:'6:12 PM'}].concat(got?[{t:'in',x:'lol i finished dragon kingdom 2 years ago',s:lerp(.4,1,ease((u-.8)/.12))}]:[]));}
}};};
