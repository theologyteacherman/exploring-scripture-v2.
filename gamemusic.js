// Quiet background music for the games, and the round button that turns the sound off (the choice is remembered).
// With data-song it plays that song as soon as the browser allows: at once, or from the player's first click, tap, drag or key press. With data-own it controls the music the game already has.
(()=>{
 const s=document.currentScript,song=s.dataset.song,box=s.dataset.in,KEY='catective-music'
 let on=true;try{on=localStorage.getItem(KEY)!=='off'}catch{}
 const own=s.dataset.own!=null,a=own?document.getElementById('bgMusic'):new Audio();if(!own){a.preload='auto';a.src=song;a.loop=true;a.volume=.5}else a.muted=!on
 let begun=false
 const GO=['pointerdown','pointerup','touchend','dragstart','dragend','click','keydown']
 const css=document.createElement('style')
 css.textContent=`#gmus{all:unset;box-sizing:border-box;position:fixed;right:14px;bottom:14px;z-index:9000;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;cursor:pointer;background:#0f766e;color:#fff;box-shadow:0 2px 8px #0006;border:2px solid #ffffffb0;touch-action:manipulation}#gmus:focus-visible{outline:3px solid #fbbf24;outline-offset:2px}#gmus svg{width:22px;height:22px}#gmus.off{background:#475569}#gmus:not(.off) .x,#gmus.off .w{display:none}@media(max-width:700px),(max-height:480px){#gmus{position:absolute;right:6px;top:8px;bottom:auto;width:36px;height:36px}header.panel h1{padding-right:34px}body>.banner{padding-right:46px!important}body>.banner:has(.box){padding-right:0!important}}@media(min-width:701px) and (min-height:481px){body:has(#tpad) #gmus{bottom:calc(120px + env(safe-area-inset-bottom))}}#gmus.in{position:static;flex:none;width:36px;height:36px}@media print{#gmus{display:none}}`
 const b=document.createElement('button');b.id='gmus';b.type='button'
 b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/><path class="w" d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11"/><path class="x" d="M16 9.5l5 5M21 9.5l-5 5"/></svg>'
 const show=()=>{b.classList.toggle('off',!on);b.setAttribute('aria-label',on?'Turn sound off':'Turn sound on');b.title=on?'Sound: on':'Sound: off'}
 const go=()=>{if(own)a.muted=!on;else if(on&&begun&&!document.hidden)a.play().catch(()=>{})}
 let full=0,dt
 window.gameSound={get on(){return on},duck(sec){if(!full)full=a.volume;a.volume=full*.45;clearTimeout(dt);dt=setTimeout(()=>{a.volume=full;full=0},sec*1000+150)}}
 const first=e=>{if(own)return;if(e.target&&e.target.closest&&e.target.closest('#gmus,a'))return;begun=true;if(on&&!document.hidden){a.play().then(()=>{for(const t of GO)removeEventListener(t,first,true)}).catch(()=>{});return}if(!on)for(const t of GO)removeEventListener(t,first,true)}
 for(const t of GO)addEventListener(t,first,true)
 // already allowed (the player clicked something on the site before this page): start right away
 if(!own&&on)a.play().then(()=>{begun=true;for(const t of GO)removeEventListener(t,first,true)}).catch(()=>{})
 b.addEventListener('click',()=>{if(begun||!on)on=!on;begun=true;try{localStorage.setItem(KEY,on?'on':'off')}catch{};show();if(!on&&window.catHush)catHush();own||on?go():a.pause();b.blur()})
 if(!own){document.addEventListener('visibilitychange',()=>document.hidden?a.pause():go());addEventListener('pagehide',()=>a.pause())}
 const put=()=>{document.head.append(css);const w=box&&document.querySelector(box);if(w){b.classList.add('in');w.append(b)}else document.body.append(b);show()}
 document.body?put():addEventListener('DOMContentLoaded',put)
})()
