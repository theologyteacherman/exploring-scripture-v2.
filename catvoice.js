// The Catective's voice, for the games where you play as him. A game calls catSay('yes'), catSay('hurt') and so on; he picks a line he hasn't just said.
(()=>{
 const s=document.currentScript,game=s.dataset.game,V=/*V*/{"science":{"file":"sfx/catective-science.mp3","clips":{"A1":[0.25,0.54],"A2":[1.04,0.69],"A3":[1.98,1.33],"A4":[3.56,0.9],"A5":[4.71,0.77],"A6":[5.73,1.08],"A7":[7.06,1.93],"H1":[9.24,2.14],"H2":[11.63,1.62],"H3":[13.5,2.2],"H4":[15.95,1.63],"C1":[17.83,1.94],"C2":[20.02,1.88],"C3":[22.15,1.86],"C4":[24.26,1.69],"H8":[26.2,1.79],"H9":[28.24,2.78],"D1":[31.27,0.51],"D2":[32.03,1.75],"D3":[34.03,1.36],"D4":[35.64,0.95],"H6":[36.84,1.62],"H7":[38.71,1.9],"A11":[40.86,1.11],"A12":[42.22,2.47],"A13":[44.94,1.38],"B1":[46.57,1.33],"B2":[48.15,3.58],"B3":[51.98,2.82],"H10":[55.05,1.69],"C6":[56.99,3.94],"C7":[61.18,3.43],"E5":[64.86,1.66],"E6":[66.77,1.1],"E7":[68.12,0.76],"A10":[69.13,0.99],"C8":[70.37,2.65],"G5":[73.27,2.48],"G6":[76.0,2.42],"G7":[78.67,1.87],"E1":[80.79,3.97],"F1":[85.01,1.32],"F2":[86.58,1.315]}},"modality":{"file":"sfx/catective-modality.mp3","clips":{"C1":[0.25,1.94],"C2":[2.44,1.88],"C3":[4.57,1.86],"C4":[6.68,1.69],"H8":[8.62,1.79],"H9":[10.66,2.78],"A11":[13.69,1.11],"A12":[15.05,2.47],"A13":[17.77,1.38],"B1":[19.4,1.33],"B2":[20.98,3.58],"B3":[24.81,2.82],"H10":[27.88,1.69],"C6":[29.82,3.94],"C7":[34.01,3.43],"A8":[37.69,2.03],"A9":[39.97,1.94],"A1":[42.16,0.54],"E9":[42.95,0.29],"E10":[43.49,1.45],"C8":[45.19,2.65],"G5":[48.09,2.48],"G6":[50.82,2.42],"G7":[53.49,1.87],"E2":[55.61,2.84],"C5":[58.7,2.52],"F3":[61.47,3.63],"F4":[65.35,3.93],"F5":[69.53,3.11],"F6":[72.89,3.43],"F7":[76.57,3.01],"F8":[79.83,3.56],"F9":[83.64,4.37],"F10":[88.26,3.34],"F11":[91.85,3.4],"P1":[95.5,8.48],"P2":[104.23,7.76],"P3":[112.24,6.84],"P4":[119.33,6.15],"P5":[125.73,6.66],"P6":[132.64,5.84],"P7":[138.73,5.975]}},"order":{"file":"sfx/catective-order.mp3","clips":{"A2":[0.25,0.69],"A3":[1.19,1.33],"A5":[2.77,0.77],"A7":[3.79,1.93],"A12":[5.97,2.47],"B9":[8.69,1.66],"H1":[10.6,2.14],"B1":[12.99,1.33],"B2":[14.57,3.58],"B3":[18.4,2.82],"H10":[21.47,1.69]}},"history":{"file":"sfx/catective-history.mp3","clips":{"B3":[0.25,2.82]}},"tools":{"file":"sfx/catective-tools.mp3","clips":{"A1":[0.25,0.54],"A2":[1.04,0.69],"A3":[1.98,1.33],"A4":[3.56,0.9],"A5":[4.71,0.77],"A6":[5.73,1.08],"A7":[7.06,1.93],"H1":[9.24,2.14],"H2":[11.63,1.62],"H3":[13.5,2.2],"H4":[15.95,1.63],"E5":[17.83,1.66],"E6":[19.74,1.1],"E7":[21.09,0.76],"A10":[22.1,0.99],"C8":[23.34,2.65],"G5":[26.24,2.48],"G6":[28.97,2.42],"G7":[31.64,1.87],"E3":[33.76,2.59],"B3":[36.6,2.82],"B9":[39.67,1.66],"B10":[41.58,2.235],"D5":[44.065,2.48],"G1":[46.795,2.94],"G2":[49.985,2.86],"G3":[53.095,3.14],"G4":[56.485,2.46],"G8":[59.195,2.19]}},"sources":{"file":"sfx/catective-sources.mp3","clips":{"D1":[0.25,0.51],"D2":[1.01,1.75],"D3":[3.01,1.36],"D4":[4.62,0.95],"H6":[5.82,1.62],"H7":[7.69,1.9],"A11":[9.84,1.11],"A12":[11.2,2.47],"A13":[13.92,1.38],"E9":[15.55,0.29],"E10":[16.09,1.45],"A14":[17.79,1.39],"A15":[19.43,1.21],"H5":[20.89,2.21],"C8":[23.35,2.65],"G5":[26.25,2.48],"G6":[28.98,2.42],"G7":[31.65,1.87],"E4":[33.77,4.28],"E8":[38.3,1.07],"B4":[39.62,2.32],"B5":[42.19,2.38],"B6":[44.82,2.5],"B7":[47.57,2.71],"B8":[50.53,3.49]}}}/*V*/[game],T=V.clips,SETS={yes:['A1','A2','A3','A4','A5','A6','A7','H1','H2','H3','H4'],no:['C1','C2','C3','C4','H8','H9'],hurt:['D1','D2','D3','D4','H6','H7'],level:['A11','A12','A13'],win:['B1','B2','B3','H10'],lose:['C6','C7'],beat:['A2','A3','A5','A7','A12','B9','H1'],star:['A8','A9','A1'],grab:['E5','E6','E7','A10'],jump:['E9','E10'],dodge:['A14','A15','H5'],idle:['C8','G5','G6','G7']}
 let ctx,buf,cur=null,endsAt=0,rank=0,recent=[],wait=null,lastInput=Date.now(),napped=false,intro=s.dataset.intro
 const raw=fetch(V.file+'?v=3').then(r=>r.arrayBuffer()).catch(()=>null)
 const quiet=()=>window.gameSound&&!window.gameSound.on
 const RANK={jump:0,idle:0,grab:1,star:1,dodge:1}
 function wake(){
  lastInput=Date.now();napped=false
  if(!ctx){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ctx=new A();raw.then(b=>b&&ctx.decodeAudioData(b.slice(0),d=>{buf=d;if(wait){const w=wait;wait=null;if(Date.now()-w[2]<2500)catSay(w[0],w[1])}else if(intro){const i=intro.split(',');intro=null;catSay(i[0]);i[1]&&catSay(i[1],{next:1})}},()=>{}))}
  if(ctx.state==='suspended')ctx.resume()
 }
 for(const t of['pointerdown','pointerup','keydown'])addEventListener(t,wake,true)
 function hush(){if(cur){try{cur.stop()}catch{};cur=null}endsAt=0}
 window.catHush=hush
 // seconds of talking left (below zero once he has stopped)
 window.catLeft=()=>ctx&&endsAt?endsAt-ctx.currentTime:-9
 // opt.p = how often he bothers to say it, opt.now = cut off whatever he is saying, opt.after = milliseconds to wait
 let turn=0
 window.catSay=function catSay(what,opt={}){
  // opt.next = say it as soon as he has finished what he is saying (a newer one takes its place)
  if(opt.next){const me=++turn,go=()=>{if(me!==turn)return;if(ctx&&buf&&ctx.currentTime<endsAt)return void setTimeout(go,(endsAt-ctx.currentTime)*1000+260);catSay(what)};if(!ctx||!buf){if(intro)return;wait=[what,{},Date.now()];return}setTimeout(go,320);return}
  if(quiet()||document.hidden)return
  if(opt.p!=null&&Math.random()>opt.p)return
  if(opt.after){const o={...opt};delete o.after;delete o.p;setTimeout(()=>catSay(what,o),opt.after);return}
  if(!ctx||!buf){wait=[what,opt,Date.now()];intro=null;return}
  const r=SETS[what]?(RANK[what]??2):3,now=ctx.currentTime
  if(now<endsAt&&!opt.now&&r<=rank)return
  let list=(SETS[what]||[what]).filter(k=>T[k]);if(!list.length)return
  const fresh=list.filter(k=>!recent.includes(k)),pool=fresh.length?fresh:list.filter(k=>k!==recent[recent.length-1]).concat(list.length===1?list:[])
  const k=pool[Math.random()*pool.length|0]||list[0],[at,len]=T[k];recent.push(k);if(recent.length>6)recent.shift()
  hush();const n=ctx.createBufferSource(),g=ctx.createGain();n.buffer=buf;g.gain.value=1.15;n.connect(g).connect(ctx.destination);n.start(0,at-.02,len+.06);cur=n;rank=r;endsAt=now+len
  window.catSaid=k;window.gameSound&&window.gameSound.duck&&window.gameSound.duck(len)
 }
 setInterval(()=>{if(ctx&&!napped&&Date.now()-lastInput>30000){napped=true;catSay('idle')}},2000)
})()
