// On-screen game controls for phones and tablets. Pressing a button acts like the matching keyboard key.
(()=>{
 if(!(matchMedia('(pointer:coarse)').matches||'ontouchstart' in window))return
 const s=document.currentScript,want=(s&&s.dataset.keys||'left,right,up,down,space').split(','),label=s&&s.dataset.space||'Jump'
 const K={left:['ArrowLeft','ArrowLeft',37,'◀'],right:['ArrowRight','ArrowRight',39,'▶'],up:['ArrowUp','ArrowUp',38,'▲'],down:['ArrowDown','ArrowDown',40,'▼'],space:[' ','Space',32,label]}
 const fire=(type,k)=>{const [key,code,kc]=K[k];const ev=new KeyboardEvent(type,{key,code,bubbles:true,cancelable:true});for(const p of['keyCode','which'])try{Object.defineProperty(ev,p,{get:()=>kc})}catch{};(document.activeElement||document.body).dispatchEvent(ev)}
 const css=document.createElement('style');css.textContent=`html,body{max-width:100vw;overflow-x:hidden}#tpad{position:fixed;left:0;right:0;bottom:0;z-index:99999;display:flex;justify-content:space-between;align-items:flex-end;padding:10px 14px calc(10px + env(safe-area-inset-bottom));pointer-events:none;font-family:system-ui,sans-serif}#tpad .g{display:grid;grid-template-columns:repeat(3,58px);grid-template-rows:repeat(2,58px);gap:8px;pointer-events:auto}#tpad button{all:unset;box-sizing:border-box!important;display:grid!important;place-items:center!important;width:58px!important;height:58px!important;margin:0!important;padding:0!important;pointer-events:auto!important;border:2px solid #fff8!important;border-radius:16px!important;background:#000a!important;color:#fff!important;font:700 22px system-ui,sans-serif!important;letter-spacing:0!important;text-transform:none!important;box-shadow:none!important;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;cursor:pointer}#tpad button.on{background:#ffca61!important;color:#222!important}#tpad button.act{width:92px!important;height:92px!important;border-radius:50%!important;font-size:17px!important}#tpad [data-k=up]{grid-column:2;grid-row:1}#tpad [data-k=left]{grid-column:1;grid-row:2}#tpad [data-k=down]{grid-column:2;grid-row:2}#tpad [data-k=right]{grid-column:3;grid-row:2}`
 document.head.appendChild(css)
 const pad=document.createElement('div');pad.id='tpad'
 const arrows=want.filter(k=>k!=='space')
 pad.innerHTML=(arrows.length?'<div class=g>'+arrows.map(k=>'<button data-k="'+k+'" aria-label="'+k+'">'+K[k][3]+'</button>').join('')+'</div>':'<span></span>')+(want.includes('space')?'<button class=act data-k=space>'+label+'</button>':'')
 const add=()=>document.body.appendChild(pad);document.body?add():addEventListener('DOMContentLoaded',add)
 pad.querySelectorAll('button').forEach(b=>{const k=b.dataset.k;let down=false
  const on=e=>{e.preventDefault();if(down)return;down=true;b.classList.add('on');fire('keydown',k)}
  const off=e=>{if(!down)return;down=false;b.classList.remove('on');fire('keyup',k)}
  b.addEventListener('pointerdown',on);b.addEventListener('pointerup',off);b.addEventListener('pointercancel',off);b.addEventListener('pointerleave',off);b.addEventListener('contextmenu',e=>e.preventDefault())})
})()
