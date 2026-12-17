/* Responsive Canvas fallback for browsers without WebGL. Original artwork from the MIT-licensed MochiTree chicken variant. */
window.startMochiFallback = function () {
  if (document.getElementById('kun-fallback')) return;
  const images = [document.getElementById('sp-back'), document.getElementById('sp-smile'), document.getElementById('sp-zen')];
  const host = document.createElement('main');
  host.id = 'kun-fallback';
  host.innerHTML = `<style>
  body:has(#kun-fallback)>:not(#kun-fallback):not(#mochiSpriteVault){display:none!important}
  #kun-fallback{position:fixed;inset:0;z-index:10000;background:#080f13;color:#f6e5bf;font:15px system-ui,sans-serif;overflow:hidden}
  #kun-stage{display:block;width:100%;height:100%;touch-action:none}
  #kun-fallback header{position:absolute;top:22px;left:22px;pointer-events:none}
  #kun-fallback h1{font-size:18px;font-weight:600;margin:0 0 5px;letter-spacing:.08em}
  #kun-fallback small{color:#a9a6a0;font-size:12px}
  #kun-fallback nav{position:absolute;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);display:flex;flex-wrap:wrap;justify-content:center;gap:6px;width:max-content;max-width:94%;padding:10px;border:1px solid #ffffff20;border-radius:20px;background:#11191ee8;box-shadow:0 12px 30px #0008}
  #kun-fallback button{border-radius:100px;border:1px solid #ffffff20;color:#f5dfb3;padding:9px 12px;background:#ffffff09;font:14px system-ui;cursor:pointer}
  #kun-fallback button.active{color:#201b13;background:#f1d5a4;border-color:#f1d5a4}
  #kun-fallback a{position:absolute;top:23px;right:22px;color:#adab9d;font-size:12px}
  @media(max-width:600px){#kun-fallback header{left:14px;top:14px}#kun-fallback a{right:14px;top:17px}#kun-fallback button{padding:8px 10px}}
  </style><canvas id="kun-stage" aria-label="可拖动的篮球小鸡圣诞树"></canvas><header><h1>坤坤圣诞树 · 64 只小鸡</h1><small>兼容模式 · 拖动旋转，轻点摇晃</small></header><a href="https://github.com/csz888zsc/mochi-tree-chicken" target="_blank" rel="noopener">开源项目</a><nav aria-label="圣诞树控制"><button data-mood="0" class="active">平静</button><button data-mood="1">哭泣</button><button data-mood="2">眯眼笑</button><button id="kun-shape">爱心</button><button id="kun-palette">变色</button><button id="kun-spin">暂停旋转</button></nav>`;
  document.body.appendChild(host);
  const cv = host.querySelector('canvas'), ctx = cv.getContext('2d');
  if(!ctx) return;
  let width=1,height=1,angle=0,mood=0,palette=0,heart=false,spin=true,drag=null,kick=0;
  const palettes=[['#0a2924','#dcca83'],['#301328','#f8a8c3'],['#172541','#92d5ff'],['#341a12','#ffd298']];
  const rows=[1,4,7,9,12,14,17], nodes=[];
  for(let j=0;j<rows.length;j++) for(let i=0;i<rows[j];i++)nodes.push({row:j,a:i/rows[j]*Math.PI*2+j*.7,p:nodes.length*.91});
  const flakes=Array.from({length:100},(_,i)=>({x:Math.sin(i*12.4)*.5+.5,y:Math.sin(i*7.2+1)*.5+.5,z:1+(i%3)*.5}));
  function resize(){width=cv.clientWidth;height=cv.clientHeight;const dpr=Math.min(devicePixelRatio||1,2);cv.width=Math.round(width*dpr);cv.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0)}
  addEventListener('resize',resize);resize();
  host.querySelectorAll('[data-mood]').forEach(b=>b.addEventListener('click',()=>{mood=Number(b.dataset.mood);host.querySelectorAll('[data-mood]').forEach(v=>v.classList.toggle('active',v===b));kick=1}));
  host.querySelector('#kun-shape').onclick=e=>{heart=!heart;e.currentTarget.textContent=heart?'圣诞树':'爱心';kick=1};
  host.querySelector('#kun-palette').onclick=()=>{palette=(palette+1)%palettes.length};
  host.querySelector('#kun-spin').onclick=e=>{spin=!spin;e.currentTarget.textContent=spin?'暂停旋转':'继续旋转'};
  cv.addEventListener('pointerdown',e=>{drag={x:e.clientX};cv.setPointerCapture(e.pointerId);kick=1});
  cv.addEventListener('pointermove',e=>{if(drag){angle+=(e.clientX-drag.x)*.012;drag.x=e.clientX}});
  function stop(){drag=null}
  cv.addEventListener('pointerup',stop);cv.addEventListener('pointercancel',stop);
  function draw(t){const time=t/1000;const [base,gold]=palettes[palette];if(spin&&!drag)angle+=.006;kick*=.95;
    const bg=ctx.createRadialGradient(width/2,height*.44,5,width/2,height*.44,Math.max(width,height)*.66);bg.addColorStop(0,base);bg.addColorStop(1,'#080c12');ctx.fillStyle=bg;ctx.fillRect(0,0,width,height);
    ctx.fillStyle=gold;for(let i=0;i<flakes.length;i++){const f=flakes[i];ctx.globalAlpha=.2+.2*Math.sin(time+i);ctx.beginPath();ctx.arc(f.x*width,((f.y+time*.023*f.z)%1)*height,f.z,0,Math.PI*2);ctx.fill()}ctx.globalAlpha=1;
    const H=Math.min(height*.68,width*1.15),R=Math.min(width*.38,H*.4),midX=width/2,midY=(height-90)/2, top=midY-H*.5, baseY=midY+H*.43, size=Math.min(H*.205,width*.19);
    const pts=nodes.map((n,i)=>{let row=n.row/6,ang=n.a+angle;let radial=R*(.05+.95*row);let z=Math.sin(ang)*radial,x=Math.cos(ang)*radial;let y=top+row*(baseY-top);
      if(heart){let a=i/nodes.length*Math.PI*2;let hx=16*Math.sin(a)**3,hy=13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a);x=hx/17*R;z=x*Math.sin(angle);x*=Math.cos(angle);y=midY-hy/16*H*.41;}
      let depth=1+z/(R||1)*.18;return {x:midX+x,y:y+z*.12+Math.sin(time*1.5+n.p)*3+Math.sin(time*12+n.p)*kick*12,z,s:size*depth,depth};}).sort((a,b)=>a.z-b.z);
    ctx.save();ctx.strokeStyle=gold;ctx.globalAlpha=.16;ctx.lineWidth=1;for(const p of pts){ctx.beginPath();ctx.moveTo(p.x,p.y-p.s*.19);ctx.lineTo(p.x*.98+midX*.02,p.y-p.s*.71);ctx.stroke()}ctx.restore();
    if(!heart){ctx.save();ctx.translate(midX,top-size*.35);ctx.fillStyle=gold;ctx.shadowColor=gold;ctx.shadowBlur=22;ctx.beginPath();for(let i=0;i<10;i++){let r=i%2?7:17,a=-Math.PI/2+i*Math.PI/5;let x=Math.cos(a)*r,y=Math.sin(a)*r;i?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.closePath();ctx.fill();ctx.restore()}
    for(const p of pts){const im=images[mood];if(im&&im.complete&&im.naturalWidth){ctx.globalAlpha=.82+(p.depth-.82)*.48;const s=p.s;ctx.drawImage(im,p.x-s*.5,p.y-s*.5,s,s)} }ctx.globalAlpha=1;
    ctx.fillStyle=gold;ctx.globalAlpha=.1;ctx.beginPath();ctx.ellipse(midX,baseY+size*.65,R*1.2,12,0,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
};
