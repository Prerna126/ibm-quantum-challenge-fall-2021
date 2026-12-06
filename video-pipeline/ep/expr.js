import {EX} from './common.js';
export default (C)=>{const names=Object.keys(EX);
return {shots:[{id:'X',a:0,b:99}],sfx:[],render(sh,u,k,t){
  C.setEnv('living');const n=names[Math.floor(t)%names.length];
  C.placePerson(C.guy,-.35,0,-1,0);C.pose(C.guy,{});C.face(C.guy,EX[n]);
  C.cam(C.V(-.35,1.77,-1+.72),C.V(-.35,1.76,-1),34);
  document.getElementById('cap').innerHTML='<span>'+n+'</span>';return{capTop:1100};
}};};
