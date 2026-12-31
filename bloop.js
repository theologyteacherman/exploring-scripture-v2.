// A soft water-drop "bloop" for right answers. bloop() is one drop, bloop('level') is three rising drops for a beaten level.
(()=>{
 let c
 const wake=()=>{if(!c){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;c=new A()}if(c.state==='suspended')c.resume()}
 for(const t of['pointerdown','pointerup','touchend','keydown','click'])addEventListener(t,wake,true)
 function drop(at,f,v){
  const o=c.createOscillator(),h=c.createOscillator(),g=c.createGain(),k=c.createGain()
  o.type='sine';h.type='sine'
  o.frequency.setValueAtTime(f,at);o.frequency.exponentialRampToValueAtTime(f*.82,at+.035);o.frequency.exponentialRampToValueAtTime(f*2.1,at+.15)
  h.frequency.setValueAtTime(f*2,at);h.frequency.exponentialRampToValueAtTime(f*4.2,at+.15);k.gain.value=.16
  g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(v,at+.012);g.gain.setValueAtTime(v,at+.06);g.gain.exponentialRampToValueAtTime(.0001,at+.3)
  o.connect(g);h.connect(k).connect(g);g.connect(c.destination);o.start(at);h.start(at);o.stop(at+.32);h.stop(at+.32)
 }
 window.bloop=kind=>{
  if(window.gameSound&&!window.gameSound.on)return
  wake();if(!c)return
  const t=c.currentTime+.01;window.gameSound&&window.gameSound.duck&&window.gameSound.duck(kind?.8:.3)
  if(kind)[330,415,554].forEach((f,i)=>drop(t+i*.13,f,.5));else drop(t,392,.55)
 }
})()
