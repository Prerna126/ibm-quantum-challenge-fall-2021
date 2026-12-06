const {chromium}=require('playwright');
const [,,mode,...rest]=process.argv;
(async()=>{
 const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const p=await b.newPage({viewport:{width:720,height:1280}});
 p.on('console',m=>{if(m.type()==='error')console.log('ERR',m.text())});p.on('pageerror',e=>console.log('PAGEERR',e.message));
 await p.goto('http://127.0.0.1:8765/'+(process.env.EP?'engine.html?ep='+process.env.EP:'index.html'));await p.waitForFunction('window.READY',null,{timeout:120000});
 await p.evaluate(()=>document.fonts.ready);if(process.env.EP)require('fs').writeFileSync('ep/'+process.env.EP+'.sfx.json',JSON.stringify(await p.evaluate('window.SFX')));
 const el=await p.$('#stage');
 if(mode==='stills'){for(const t of rest){const id=await p.evaluate(t=>renderAt(t),+t);await el.screenshot({path:`stills/${process.env.EP||'ep1'}_${t}.png`});console.log(t,id);}}
 else{const [a,bb]=rest.map(Number);const fps=30;const n=Math.ceil(await p.evaluate('DURATION')*fps);const t0=Date.now();
  for(let i=a;i<Math.min(bb,n);i++){await p.evaluate(t=>renderAt(t),i/fps);await el.screenshot({path:`frames${process.env.EP||''}/f_${String(i).padStart(5,'0')}.jpg`,type:'jpeg',quality:92});
   if(i%60==0)console.log(i,'/',n,((Date.now()-t0)/1000).toFixed(0)+'s');}}
 await b.close();})();
