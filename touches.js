// disposition des touches tactiles de First World (chargée par le jeu et, plus récente, par l'application)
// mise a jour : Safari rouvre souvent cette page sans repasser par l'accueil, qui installe les nouveautes ; on verifie donc aussi ici
(()=>{'use strict'; if(window.FWMAJ||!/\/jeu\.html$/.test(location.pathname)||!window.caches)return; window.FWMAJ=1; let vu=0;
const enjeu=()=>{try{return !!image}catch(e){return false}};
const va=()=>location.replace('./'); window.FWVA=()=>{try{verifie(true)}catch(e){} try{gardeAuto()}catch(e){} setTimeout(va,700)};
const voit=async()=>{if(document.hidden||Date.now()-vu<20000)return; vu=Date.now(); try{const n=await(await fetch('moteur.json',{cache:'no-store'})).json(),r=await(await caches.open('jeu')).match(location.origin+location.pathname); if(!r||!n.v||r.headers.get('X-Moteur')==n.v)return;
  if(!enjeu()){let d=null; try{d=sessionStorage.getItem('fw-maj');sessionStorage.setItem('fw-maj',n.v)}catch(e){return} if(d!=n.v)va(); return}
  if(document.getElementById('fwmaj'))return; const b=document.createElement('button'); b.id='fwmaj'; b.textContent='Nouvelle version : touche ici (ta partie est gardée)'; b.style.cssText='position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom) + 8px);transform:translateX(-50%);z-index:9;width:max-content;min-width:0;margin:0;padding:9px 16px;border:0;border-radius:20px;background:#ffcf4a;color:#1b1600;font:650 14px system-ui'; b.onclick=window.FWVA; document.body.append(b)}catch(e){}};
voit(); document.addEventListener('visibilitychange',voit); setInterval(voit,300000)})();
(()=>{'use strict'; const V=3; if(window.FWT&&window.FWT.v>=V)return;
const $=i=>document.getElementById(i), B=document.body, pad=$('pad'); if(!pad||typeof tact==='undefined')return;
const premier=!window.FWT, F=window.FWT={v:V}; let z=[],c={x:0,y:0,u:60}; const pris=new Map();
const st=document.createElement('style'); st.textContent=`
.tactile.enjeu #vit,.tactile.enjeu #sg,.tactile.enjeu #sd,.tactile.enjeu #ouvre{position:fixed!important;transform:none!important;right:auto!important;bottom:auto!important;margin:0!important;min-width:0!important;min-height:0!important;max-width:none!important;display:flex!important;align-items:center!important;justify-content:center!important;flex-direction:row!important;gap:5px!important;padding:0!important;line-height:1!important;white-space:nowrap;border:1px solid rgba(200,215,255,.35)!important;background:rgba(16,23,42,.72)!important;color:#eef2fb!important;opacity:.85!important;z-index:3!important;touch-action:none}
.tactile #sg small,.tactile #sd small{display:none!important}.tactile #sg i,.tactile #sd i{font-size:14px!important}
.tactile.enjeu #sd:disabled{opacity:.35!important}
.tactile.enjeu #vit{border-radius:50%!important;flex-direction:column!important;gap:1px!important;font-weight:650;background:rgba(130,150,200,.24)!important}
.tactile.enjeu #vit.on,.tactile.enjeu .inst.ok{background:#ffcf4a!important;color:#1b1600!important;opacity:1!important}
#pad b{text-shadow:0 1px 3px rgba(0,0,0,.55)}`; document.head.append(st);
const met=(id,x,y,w,h,t)=>{const e=$(id); if(!e)return; const s=e.style; for(const [k,v] of [['left',x-w/2],['top',y-h/2],['width',w],['height',h],['font-size',t]])s.setProperty(k,v+'px','important')};
F.pave=()=>{const W=innerWidth,H=innerHeight,p=H>W,cs=getComputedStyle($('marge')||B),[mh,md,mb,mg]=$('marge')?[cs.paddingTop,cs.paddingRight,cs.paddingBottom,cs.paddingLeft].map(parseFloat):[0,0,0,0];
  $('vit').innerHTML='<span style="font-size:1.35em">×4</span><span style="font-size:.72em">vite</span>'; let u,y,ax,bx,A,Bb,X4,l,r,se,sa,hb,yb,lb;
  if(p){const haut=mh+W/1.5; hb=44; yb=haut+10+hb/2; const dl=yb+hb/2, lib=H-mb-dl; u=Math.min(W/6.3,lib/5.6,92);
    const bas=H-mb-u*.55, ly=dl+u*.6; y=Math.min(bas-u*2.1,(ly+bas)/2+u*.1); ax=mg+u*1.62; bx=W-md-u*.75;
    A=[bx,y-u*.35]; Bb=[bx-u*1.25,y+u*.55]; X4=[bx-u*1.35,y-u*.95]; l=[mg+u*.95,ly]; r=[W-md-u*.95,ly]; se=[W/2-u*.85,bas]; sa=[W/2+u*.85,bas]; lb=(W-mg-md-32)/3;
    ['ouvre','sg','sd'].forEach((i,k)=>met(i,mg+8+lb/2+k*(lb+8),yb,lb,hb,14))}
  else{u=Math.min((H-mb-mh-16)/5,(W-mg-md)/11,72); const bas=H-Math.max(6,mb*.6); y=bas-u*2.2; ax=mg+6+u*1.5; bx=W-md-6-u*.58;
    A=[bx,y-u*.35]; Bb=[bx-u*.98,y+u*.72]; X4=[bx-u*1.35,y-u*.62]; l=[mg+6+u*.75,mh+8+u*.37]; r=[W-md-6-u*.75,mh+8+u*.37]; se=[mg+6+u*.62,bas-u*.25]; sa=[W-md-6-u*.62,bas-u*.25]; hb=36; lb=94;
    ['sg','sd','ouvre'].forEach((i,k)=>met(i,W/2+(k-1)*(lb+8),mh+8+hb/2,lb,hb,13))}
  const pil=p?1.4:1.24; c={x:ax,y,u}; met('vit',X4[0],X4[1],u*.86,u*.86,Math.max(12,u*.27));
  z=[['▲',64,ax,y-u,u],['▼',128,ax,y+u,u],['◀',32,ax-u,y,u],['▶',16,ax+u,y,u],['A',1,...A,u*1.12],['B',2,...Bb,u*1.12],['L',512,...l,u*.74,u*1.5],['R',256,...r,u*.74,u*1.5],['SELECT',4,...se,u*.5,u*pil],['START',8,...sa,u*.5,u*pil]];
  pad.innerHTML=z.map(q=>{const w=q[5]||q[4],h=q[4]; return `<b style="left:${q[2]-w/2}px;top:${q[3]-h/2}px;width:${w}px;height:${h}px;font-size:${q[5]?Math.max(10,h*(q[0].length>1?.38:.44)):h*.34}px;border-radius:${q[5]?h/2+'px':'50%'}">${q[0]}</b>`}).join('')};
const acte={vit:()=>typeof accel=='function'?accel():$('vit').click(),sg:()=>$('sg').click(),sd:()=>$('sd').click(),ouvre:()=>$('ouvre').click(),fwmaj:()=>window.FWVA()};
// une seule touche par doigt : la plus proche, pour ne jamais appuyer sur deux boutons voisins
const vise=(X,Y)=>{const dx=X-c.x,dy=Y-c.y,d=Math.hypot(dx,dy); let m=null,k=1; for(const q of z.slice(4)){const w=(q[5]||q[4])/2+c.u*.2,h=q[4]/2+c.u*.2,e=q[5]?Math.max(Math.abs(X-q[2])/w,Math.abs(Y-q[3])/h):Math.hypot(X-q[2],Y-q[3])/w; if(e<k){k=e;m=q[1]}}
  if(m)return m; if(d<c.u*2&&d>c.u*.22)return Math.abs(dx)>Math.abs(dy)?(dx>0?16:32):(dy>0?128:64); return 0};
F.maj=e=>{if(!marche||!B.classList.contains('tactile')){pris.clear();return} e.preventDefault(); e.stopImmediatePropagation();
  for(const t of e.changedTouches){if(e.type=='touchstart'){const b=t.target.closest&&t.target.closest('#vit,#sg,#sd,#ouvre,#fwmaj'); if(b){pris.set(t.identifier,b.id); if(b.id=='vit')acte.vit()}}
    else if(e.type!='touchmove'&&pris.has(t.identifier)){const i=pris.get(t.identifier),r=$(i).getBoundingClientRect(); pris.delete(t.identifier); if(e.type=='touchend'&&i!='vit'&&t.clientX>r.left-12&&t.clientX<r.right+12&&t.clientY>r.top-12&&t.clientY<r.bottom+12){if(typeof ctx!=='undefined'&&ctx&&ctx.state!='running')ctx.resume(); acte[i]()}}}
  tact.clear(); if(marche)for(const t of e.touches)if(!pris.has(t.identifier)){const k=vise(t.clientX,t.clientY); if(k)tact.add(k)}
  [...pad.children].forEach((b,i)=>b.classList.toggle('on',tact.has(z[i][1])))};
if(premier)for(const n of ['touchstart','touchmove','touchend','touchcancel'])window.addEventListener(n,e=>window.FWT.maj(e),{capture:true,passive:false});
if(B.classList.contains('tactile')){pave=()=>window.FWT.pave(); taille()}
})();
