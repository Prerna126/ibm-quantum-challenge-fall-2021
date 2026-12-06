export const idle=(C,t)=>({spineX:.02+C.breathe(t),headX:Math.sin(t*.7)*.02,headY:Math.sin(t*.5)*.03});
export const phonePose=(C,t,extra={})=>Object.assign({spineX:.02+C.breathe(t),shoXR:-1.25,shoZR:.35,elbXR:-1.35,elbYR:-.2,handXR:.2,shoXL:.05,headX:.06+Math.sin(t*.7)*.015,headY:-.12},extra);
// guy holding phone (overlay) close-up; face on left, phone overlay on right
export function closeup(C,t,k,{x=-.35,z=-1,ry=.15,d0=1.2,d1=1.08,fov=36,face={},pose={}}={}){
  C.placePerson(C.guy,x,0,z,ry);C.pose(C.guy,phonePose(C,t,pose));
  C.face(C.guy,Object.assign({lookX:.9,lookY:-.3},face));
  const d=C.lerp(d0,d1,C.ease(k));C.cam(C.V(x+.06,1.78,z+d),C.V(x+.07,1.75,z),fov);
}
export const PH={x:515,y:640,s:1.12,rot:3};
export const PHBIG={x:360,y:640,s:1.6,rot:0};
export function nightLiving(C,lv=1){C.setEnv('living');C.sun.intensity=.35*lv;C.sun.color.set('#7f93ff');C.sun.position.set(-5,3,1);
  C.hemi.intensity=.12*lv;C.hemi.color.set('#7a8cff');C.hemi.groundColor.set('#221a30');C.scene.environmentIntensity=.06*lv;C.renderer.toneMappingExposure=1.25;}
// put friend phone mesh between the hands of person J, lighting face
export function holdPhone(C,J,lightI=.9){J.root.updateMatrixWorld(true);const a=new C.THREE.Vector3(),b=new C.THREE.Vector3(),h=new C.THREE.Vector3();
  J.handL.getWorldPosition(a);J.handR.getWorldPosition(b);J.head.getWorldPosition(h);const m=a.add(b).multiplyScalar(.5);m.y-=.04;
  C.show(C.fphone);C.fphone.position.copy(m);C.fphone.lookAt(h.x,h.y+.14,h.z);
  C.phoneLight.position.copy(m).lerp(h.clone().setY(h.y+.14),.35);C.phoneLight.intensity=lightI;}
export const typed=(s,p)=>s.slice(0,Math.round(s.length*C01(p)));
const C01=x=>x<0?0:x>1?1:x;

export const EX={
 neutral:{},
 happy:{smile:.8,open:.25,teeth:.9,blush:.6,brow:.4},
 evil:{smile:1.1,open:.12,wide:1.5,teeth:1,lteeth:.6,blink:.42,brow:-1.1,browAng:-.32},
 shock:{open:.9,smile:-.3,eyeS:1.35,pupilS:.55,brow:1.4,browAng:.25,squash:.08},
 scream:{open:1.3,wide:1.25,smile:-.5,tongue:1,teeth:.6,lteeth:.5,eyeS:1.3,pupilS:.4,brow:1.5,browAng:.35,squash:.12,sweat:.3},
 smug:{smile:.6,wide:.9,blink:.5,browL:.9,browR:-.3,brow:0},
 cry:{smile:-.7,open:.35,teeth:.4,tears:1,brow:.8,browAng:.4,blink:.25},
 rage:{smile:-.6,open:.5,wide:1.2,teeth:1,lteeth:1,rage:1,brow:-1.4,browAng:-.4,eyeS:1.1,pupilS:.6},
 dead:{xEyes:1,open:.35,tongue:1,smile:-.2,teeth:0},
 deadinside:{smile:0,blink:.5,pupilS:.7,brow:-.2,browAng:.05},
 crazy:{eyeSL:1.45,eyeSR:.85,pupilS:.5,smile:1,open:.4,wide:1.4,teeth:1,lteeth:.6,browL:1.4,browR:-.8},
 nervous:{smile:.25,open:.1,wide:1.25,teeth:1,lteeth:1,sweat:.6,brow:.8,browAng:.3,lookX:.6},
};
export const X=(name,extra={})=>Object.assign({},EX[name],extra);
export function sticky(C,text,col="#ffe866",w=.14){const t=C.canvasTex(256,256,(g,W,H)=>{g.fillStyle=col;g.fillRect(0,0,W,H);g.fillStyle="rgba(0,0,0,.08)";g.fillRect(0,0,W,30);g.fillStyle="#222";g.font="800 44px Inter";g.textAlign="center";g.textBaseline="middle";const L=text.split("\n");L.forEach((l,i)=>g.fillText(l,W/2,H/2+(i-(L.length-1)/2)*52));});
  const m=new C.THREE.Mesh(new C.THREE.PlaneGeometry(w,w),new C.THREE.MeshStandardMaterial({map:t,roughness:.9,side:C.THREE.DoubleSide}));m.castShadow=false;return m;}
