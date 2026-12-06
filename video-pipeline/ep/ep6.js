import {idle,X} from './common.js';
export default (C)=>{
const {THREE,V,lerp,ease,clamp,guy,friend}=C;const nb=friend;
const shots=C.mkShots(['A','B','C','D','E','F','G']);const S=id=>shots.find(s=>s.id===id);
const chalk=new THREE.Mesh(new THREE.PlaneGeometry(1.6,2.3),new THREE.MeshStandardMaterial({transparent:true,roughness:1,depthWrite:false,map:C.canvasTex(512,736,(g,w,h)=>{
  g.strokeStyle='rgba(255,255,255,.92)';g.lineWidth=11;g.lineCap='round';g.lineJoin='round';g.beginPath();
  const P=[[256,40],[300,60],[310,120],[285,165],[330,190],[470,120],[490,150],[345,260],[335,380],[420,650],[385,670],[290,430],[256,430],[222,430],[127,670],[92,650],[177,380],[167,260],[22,150],[42,120],[182,190],[227,165],[202,120],[212,60],[256,40]];
  P.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();})}));
chalk.rotation.x=-Math.PI/2;C.scene.add(chalk);C.props.push(chalk);
const talk=(u,sp=1)=>({open:.08+.32*Math.abs(Math.sin(u*11*sp))*(Math.sin(u*2.3)>-.7?1:0),teeth:.7});
const gest=(u)=>({shoXL:-.55+Math.sin(u*5)*.35,shoZL:.25+Math.sin(u*3.1)*.15,elbXL:-1.1+Math.sin(u*6.3)*.4,shoXR:-.5+Math.sin(u*4.2+1)*.35,elbXR:-1.2+Math.sin(u*5.5)*.35,shoZR:-.2});
const day=()=>{C.setEnv('street');C.streetTime(.99);C.sun.intensity=2.4;C.sun.position.set(C.GX()-6,9,9);C.sun.color.set('#fff1dc');C.hemi.intensity=.9;C.renderer.toneMappingExposure=1.0;};
const sfx=[[S('C').a+.05,'drone',1],[S('F').a,'thud',1],[S('F').a+.1,'boom',.7],[S('G').a+2.0,'pop2',.4]];
for(let i=0;i<6;i++)sfx.push([S('E').a+i*.22,'step',.5]);
for(let i=0;i<4;i++)sfx.push([S('B').a+.3+i*.33,'laugh',.0]);
return {shots,sfx,render(sh,u,k,t,dur){
  day();const x0=C.GX();C.show(nb.root);
  if(sh.id==='A'||sh.id==='D'){
    C.placePerson(guy,x0+.36,0,1.6,-.85);C.placePerson(nb,x0-.36,0,1.6,.85);
    C.pose(nb,Object.assign(idle(C,t),gest(u),{headX:Math.sin(u*4)*.05}));C.face(nb,X('happy',Object.assign({lookX:.2,blink:C.blinkAt(u,[1.1])},talk(u))));
    if(sh.id==='A'){C.pose(guy,Object.assign(idle(C,t),{shoXL:-.1,shoXR:-.1,elbXL:-.3,elbXR:-.3}));C.face(guy,X('nervous',{sweat:u+.01,lookX:-.4}));
      C.cam(V(x0,1.5,lerp(4.9,4.5,k)),V(x0,1.25,1.6),40);}
    else{const fl=Math.sin(u*14);C.pose(guy,Object.assign(idle(C,t),{shoXL:-2.6+fl*.3,shoXR:-.9,shoZR:-.9,elbXR:-.2,elbXL:-.4,headY:.3+Math.sin(u*9)*.1}));
      C.face(guy,X('shock',{sweat:u+.01,lookX:-.4}));C.pose(nb,Object.assign(idle(C,t),{headX:Math.max(0,Math.sin(u*7))*.2}));C.face(nb,X('happy',{open:0,teeth:0,lookX:.3}));
      C.cam(V(x0+.35,1.55,3.6),V(x0+.2,1.35,1.6),40);}}
  if(sh.id==='B'){C.placePerson(guy,x0+.36,0,1.6,-.85);C.placePerson(nb,x0-.36,0,1.6,.85);
    C.pose(guy,Object.assign(idle(C,t),{shoXR:-1.15,shoZR:.3,elbXR:-1.45,elbYR:-.2,handXR:.2,headZ:-.1,headX:-.12,spineX:-.08+Math.abs(Math.sin(u*8))*.06}));
    C.face(guy,X('happy',{open:.35+.25*Math.abs(Math.sin(u*9)),blink:.9,smile:1,wide:1.3,teeth:1,lteeth:.6}));
    const h=C.worldOf(guy.handR);C.show(C.fphone);const hd=C.worldOf(guy.head);C.fphone.position.set(h.x,h.y-.05,h.z);C.fphone.lookAt(hd.x,hd.y+.1,hd.z);
    C.pose(nb,Object.assign(idle(C,t),{shoXL:-.1,shoXR:-.1}));C.face(nb,X('happy',{open:0,teeth:0,smile:.9,lookX:.2}));
    C.cam(V(x0-.05,1.6,lerp(3.4,3.15,k)),V(x0+.28,1.52,1.6),38);}
  if(sh.id==='C'){C.placePerson(guy,x0+.36,0,1.6,-.85);C.placePerson(nb,x0-.36,0,1.6,.85);C.pose(guy,idle(C,t));
    C.pose(nb,Object.assign(idle(C,t),{headZ:lerp(0,.22,ease(k)),headX:.03}));
    C.face(nb,{smile:1,open:.12,wide:1.45,teeth:1,lteeth:.8,eyeS:1.18,pupilS:.55,brow:.9,browAng:0});
    const h=C.worldOf(nb.head);const d=lerp(.95,.62,ease(k));const dx=Math.sin(.85),dz=Math.cos(.85);
    C.cam(V(h.x+dx*d,h.y+.15,h.z+dz*d),V(h.x,h.y+.14,h.z),34);}
  if(sh.id==='E'){const gx=x0+lerp(-.5,2.6,k);C.placePerson(guy,gx,0,1.5,Math.PI/2);C.placePerson(nb,gx-.75,0,1.75,Math.PI/2);
    C.pose(guy,Object.assign(C.walk(u*9),{headY:Math.sin(u*3)>0?-1.1:0}));C.face(guy,X('nervous',{sweat:u+.01,lookX:-.6}));
    C.pose(nb,Object.assign(C.walk(u*9+1.5),gest(u)));C.face(nb,X('happy',talk(u)));
    C.cam(V(gx-.35,1.45,4.9),V(gx-.35,1.2,1.6),40);}
  if(sh.id==='F'||sh.id==='G'){const gx=x0+2.3;chalk.visible=true;chalk.position.set(gx,.03,1.55);
    C.placePerson(guy,gx,0,1.7,0);C.pose(guy,{y:.12,shoZL:2.2,shoZR:-2.2,elbXL:-.2,elbXR:-.2,hipZL:.28,hipZR:-.28,headY:.25,footXL:.8,footXR:.8});guy.root.rotation.set(-Math.PI/2,0,0);
    const peek=sh.id==='G'&&u>1.7;
    if(peek)guy.head.rotation.y=-1.0;
    C.face(guy,peek?X('deadinside',{twitch:1,lookX:.8,lookY:.3,open:.2,tongue:1,teeth:0}):X('dead'));
    if(sh.id==='F'){C.placePerson(nb,gx+.75,0,1.45,-1.4);C.pose(nb,Object.assign(idle(C,t),{headX:.45,shoXL:-.1,shoXR:-.1}));C.face(nb,X('neutral',{lookY:-.6,brow:.4,open:0}));
      C.cam(V(gx-.1,lerp(3.3,3.0,k),3.3),V(gx,.1,1.55),46);}
    else{C.placePerson(nb,gx+.78,0,1.3,-Math.PI/2);C.pose(nb,Object.assign({},C.SIT,gest(u),{y:.17,kneeXL:2.1,kneeXR:2.1,hipXL:-1.95,hipXR:-1.95,hipZL:.35,hipZR:-.35}));C.face(nb,X('happy',talk(u,1.1)));
      C.cam(V(gx-lerp(1.25,1.1,k),.72,.3),V(gx+.4,.4,1.2),42);}}
}};};
