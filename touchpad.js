// On-screen game controls for phones and tablets. Pressing a button acts like the matching keyboard key.
(()=>{
 if(!(matchMedia('(pointer:coarse)').matches||'ontouchstart' in window))return
 const s=document.currentScript,want=(s&&s.dataset.keys||'left,right,up,down,space').split(','),label=s&&s.dataset.space||'Jump'
 const K={left:['ArrowLeft','ArrowLeft',37,'◀'],right:['ArrowRight','ArrowRight',39,'▶'],up:['ArrowUp','ArrowUp',38,'▲'],down:['ArrowDown','ArrowDown',40,'▼'],space:[' ','Space',32,label],shield:['Shift','ShiftLeft',16,'Shield']}
 const fire=(type,k)=>{const [key,code,kc]=K[k];const ev=new KeyboardEvent(type,{key,code,bubbles:true,cancelable:true});for(const p of['keyCode','which'])try{Object.defineProperty(ev,p,{get:()=>kc})}catch{};(document.activeElement||document.body).dispatchEvent(ev)}
 const css=document.createElement('style');css.textContent=`html,body{max-width:100vw;overflow-x:hidden}#tpad{position:fixed;left:0;right:0;bottom:0;z-index:99999;display:flex;justify-content:space-between;align-items:flex-end;padding:10px 14px calc(10px + env(safe-area-inset-bottom));pointer-events:none;font-family:system-ui,sans-serif}#tpad .r{display:flex;gap:10px}#tpad .g{display:grid;grid-template-columns:repeat(3,58px);grid-template-rows:repeat(2,58px);gap:8px;pointer-events:auto}#tpad .g.two{grid-template-columns:64px;grid-template-rows:64px 64px}#tpad .g.two button{grid-column:1!important;width:64px!important;height:64px!important}#tpad button{all:unset;box-sizing:border-box!important;display:grid!important;place-items:center!important;width:58px!important;height:58px!important;margin:0!important;padding:0!important;pointer-events:auto!important;border:2px solid #fff8!important;border-radius:16px!important;background:#000a!important;color:#fff!important;font:700 22px system-ui,sans-serif!important;letter-spacing:0!important;text-transform:none!important;box-shadow:none!important;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;cursor:pointer}#tpad button.on{background:#ffca61!important;color:#222!important}#tpad button.act{width:92px!important;height:92px!important;border-radius:50%!important;font-size:17px!important}#tpad [data-k=up]{grid-column:2;grid-row:1}#tpad [data-k=left]{grid-column:1;grid-row:2}#tpad [data-k=down]{grid-column:2;grid-row:2}#tpad [data-k=right]{grid-column:3;grid-row:2}`
 document.head.appendChild(css)
 // Phones: the whole game fits the screen both ways up, and the buttons hide while there is something to read
 const small='(max-width:640px)',side='(orientation:landscape) and (max-height:560px)'
 const fit=document.createElement('style');fit.textContent=`
@media ${small},${side}{
body{height:100dvh!important;min-height:0!important}
#cabinet{width:100vw!important;height:100dvh!important;border:0!important;border-radius:0!important;padding:0!important}#monitor{border:0!important}
#cabinet .ui-layer,#cabinet .screen{padding:18px 18px 26px!important;box-sizing:border-box;overflow-y:auto;justify-content:safe center!important}
#cabinet .ui-layer>*,#cabinet .screen>*{flex-shrink:0}#cabinet h1{font-size:2rem!important;letter-spacing:1px!important;margin:0 0 14px!important}#cabinet h2{font-size:1.4rem!important;margin:0 0 26px!important;text-align:center}
#cabinet .quote-container,#cabinet .quote-box{min-height:0!important;margin:0 0 16px!important;padding:8px 0 8px 14px!important;max-width:640px!important}
#cabinet .quote-text,#cabinet .scripture{font-size:1.15rem!important;min-height:0!important}#cabinet .citation{font-size:.85rem!important;margin-top:9px!important}
#cabinet #mission-text,#cabinet p{font-size:1.02rem!important;line-height:1.45!important;margin:0 0 10px!important}#cabinet .screen>p:first-child{font-size:1.45rem!important}
#cabinet button{font-size:1.05rem!important;padding:13px 26px!important;margin-top:10px!important;letter-spacing:1px!important}#cabinet #lvl-controls{font-size:.95rem!important}
#cabinet #mission-group{text-align:center}#story-text-container{padding:18px!important}#story-content{font-size:1.25rem!important;min-height:0!important}#cutscene-text{font-size:1.15rem!important;bottom:190px!important;padding:0 14px;box-sizing:border-box}
#cabinet #hud{top:12px!important;left:12px!important;right:12px!important;font-size:15px!important}#level-indicator{top:14px!important;left:12px!important;font-size:1rem!important}#faith-bar-container{top:18px!important;left:auto!important;right:12px;transform:none!important;width:56vw!important}
#cabinet canvas[width]{margin:48px auto 0!important}
body:has(#cabinet .ui-layer.active) #tpad,body:has(#cabinet .screen.visible) #tpad,body:has(#cabinet .ui-layer:not(.hidden):not(.active)):not(:has(#monitor)) #tpad{display:none!important}
}
@media ${side}{
#cabinet .ui-layer,#cabinet .screen{padding:10px 18px 12px!important}#cabinet h1{font-size:1.6rem!important;margin:0 0 6px!important}#cabinet .quote-container,#cabinet .quote-box{margin:0 0 8px!important;padding:3px 0 3px 14px!important}#cabinet .quote-text{font-size:1.05rem!important}#cabinet .citation{margin-top:4px!important;font-size:.78rem!important}#cabinet #mission-text{font-size:.9rem!important;line-height:1.28!important;margin:0 0 4px!important}#cabinet .ui-layer button{padding:9px 24px!important;margin-top:4px!important}
#tpad{padding:8px 12px!important}#tpad .g:not(.two){grid-template-columns:repeat(3,50px);grid-template-rows:repeat(2,50px)}#tpad .g:not(.two) button{width:50px!important;height:50px!important}#tpad .r{flex-direction:column}#tpad button.act{width:78px!important;height:78px!important;font-size:15px!important}
html body canvas[width]:not(#confetti):not(#game-container *){max-width:calc(100vw - 300px)!important;max-height:100dvh!important}
#cabinet canvas[width]{position:absolute;top:50%;left:calc(50% + 40px);transform:translate(-50%,-50%);margin:0!important}
#cabinet #hud{max-width:none}#hud:not(:has(#hud-score)){right:auto!important;max-width:120px!important;line-height:1.4}#level-indicator{max-width:80px}#faith-bar-container{width:44vw!important;right:calc(28vw - 40px)}
#cutscene-text{bottom:30px!important}
}`;document.head.appendChild(fit)
 // On a touch screen there is no space bar, so the games name the button instead
 const BTN=label,words=t=>/SPACE|Arrow Keys|ARROWS/.test(t)?t.replace('Arrow Keys / WASD to move | SPACE to jump','Use the arrows to move and Jump to jump').replace('[SPACE] Interact','Tap '+BTN).replace('(SPACE)','('+BTN+' button)').replace(/PRESS SPACE(?!BAR)/g,'TAP '+BTN.toUpperCase()).replace(/Press SPACE(?!BAR)/g,'Tap '+BTN).replace(/\bSPACE:/g,BTN.toUpperCase()+':'):t
 for(const m of['fillText','strokeText']){const o=CanvasRenderingContext2D.prototype[m];CanvasRenderingContext2D.prototype[m]=function(t,...r){return o.call(this,typeof t==='string'?words(t):t,...r)}}
 const swap=n=>{if(n.nodeType===3){const w=words(n.data);if(w!==n.data)n.data=w}else if(n.nodeType===1&&!/^(SCRIPT|STYLE|AUDIO|VIDEO)$/.test(n.tagName))n.childNodes.forEach(swap)}
 const go=()=>{swap(document.body);new MutationObserver(l=>l.forEach(m=>m.type==='characterData'?swap(m.target):m.addedNodes.forEach(swap))).observe(document.body,{childList:true,subtree:true,characterData:true})};document.readyState==='loading'?addEventListener('DOMContentLoaded',go):go()
 const pad=document.createElement('div');pad.id='tpad'
 const arrows=want.filter(k=>k!=='space'&&k!=='shield')
 pad.innerHTML=(arrows.length?'<div class="g'+(arrows.includes('left')?'':' two')+'">'+arrows.map(k=>'<button data-k="'+k+'" aria-label="'+k+'">'+K[k][3]+'</button>').join('')+'</div>':'<span></span>')+'<div class=r>'+(want.includes('shield')?'<button class=act data-k=shield>Shield</button>':'')+(want.includes('space')?'<button class=act data-k=space>'+label+'</button>':'')+'</div>'
 const add=()=>document.body.appendChild(pad);document.body?add():addEventListener('DOMContentLoaded',add)
 pad.querySelectorAll('button').forEach(b=>{const k=b.dataset.k;let down=false
  const on=e=>{e.preventDefault();if(down)return;down=true;b.classList.add('on');fire('keydown',k)}
  const off=e=>{if(!down)return;down=false;b.classList.remove('on');fire('keyup',k)}
  b.addEventListener('pointerdown',on);b.addEventListener('pointerup',off);b.addEventListener('pointercancel',off);b.addEventListener('pointerleave',off);b.addEventListener('contextmenu',e=>e.preventDefault())})
})()
