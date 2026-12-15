function arcade(g,l){
let board=$('#board'),mission=$('#mission'),keys={},running=false,ended=false,t=0,last=0,frame,slow=false,score=0,goal=3,hp=100,flash=0,stage=0,msg='',tip='',finish='',control=[],init,step,paint,press=()=>{},dust=[],x=60,y=340,v=0,ground=false,idx=0,items=[],cool=0
const W=800,H=400,clamp=(a,min,max)=>Math.max(min,Math.min(max,a)),near=(a,b,r)=>Math.hypot(x-a,y-b)<r,X=()=>Number(!!keys.R)-Number(!!keys.L),Y=()=>Number(!!keys.D)-Number(!!keys.U)
const images={}
for(let s of ['catreading','supercat','jacobs','tiamat','marduk','jesus','cat-cursor','theteacher','Librarian']){let im=new Image;im.src=s+'.webp';images[s]=im}
let c
function rect(a,b,w,h,color,r=9){c.fillStyle=color;c.beginPath();if(c.roundRect)c.roundRect(a,b,w,h,r);else c.rect(a,b,w,h);c.fill()}
function circle(a,b,r,color){c.beginPath();c.arc(a,b,r,0,7);c.fillStyle=color;c.fill()}
function text(s,a,b,size=19,color='white',w=780){c.font='bold '+size+'px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillStyle=color;c.fillText(s,a,b,w)}
function sprite(s,a,b,h=65){let im=images[s];if(!im.naturalWidth)return;let w=h*im.naturalWidth/im.naturalHeight;c.drawImage(im,a-w/2,b-h/2,w,h)}
function label(s,a,b,w=165,col='#154662'){rect(a-w/2,b-18,w,36,col);text(s,a,b,18,'white',w-10)}
function spark(a,b){tone();for(let i=0;i<16;i++)dust.push({a,b,u:Math.cos(i*2)*90,v:Math.sin(i*2)*90,life:.48})}
function hurt(s,d=20){if(flash>0)return;hp-=d;flash=.8;note(s,false);if(hp<=0)lose(s)}
function lose(s){running=false;ended=true;overlay('Try again',s,'Retry')}
function complete(){running=false;ended=true;win(finish)}
function fly(dt,s=240){x=clamp(x+X()*s*dt,24,776);y=clamp(y+Y()*s*dt,45,367)}
let arrows=['L','R'],dirs=['L','U','D','R']
if(g===0){
let bank=[
[['How old is this rock?',0],['Why is creation a gift?',1],['What causes thunder?',0],['What does Baptism signify?',1]],
[['How does a seed sprout?',0],['What does Genesis teach about human dignity?',1],['How do cells divide?',0],['Why give thanks to the Creator?',1],['How fast is light?',0]],
[['When did stars first form?',0],['Why does anything exist as a gift from God?',1],['How often do people pray?',0],['What does prayer mean for communion with God?',1],['What does the Resurrection reveal?',1],['How do fossils form?',0]]
][l];goal=bank.length;bank=shuffle(bank);control=arrows;let lane=0,fall=0
tip='Switch the track before each question reaches the fork. Left uses observation. Right uses faith and reason.';finish='Science investigates natural processes. Theology draws on reason and revelation. Both can ask questions about the same world.'
press=k=>{if(arrows.includes(k))lane=+ (k==='R')}
step=dt=>{fall+=dt*(.18+l*.035);if(fall>=1){fall=0;if(bank[score][1]===lane){spark(200+400*lane,315);note(lane?'Revelation informs this question.':'Observation can test this question.');if(++score===goal)complete()}else hurt(bank[score][1]?'Consider what faith reveals.':'Look for something measurable.',25)}}
paint=()=>{for(let i=0;i<2;i++){c.strokeStyle=i===lane?'#ffcc59':'#7294ae';c.lineWidth=9;c.beginPath();c.moveTo(400,65);c.lineTo(400,202);c.lineTo(200+i*400,310);c.stroke();label(['Science','Theology'][i],200+i*400,356,210,i===lane?'#16766c':'#274261')}
sprite('catreading',200+lane*400,291,84);label(bank[score][0],400,60+fall*136,650,'#863950');circle(400,202,11,'#ffda84')}
}else if(g===1||g===15){
let climb=g===15,lessons=[
['Use only empirical evidence about natural causes.',['Theology','Science','Art'],1,['Observe','Measure']],
['Include divine revelation in your reasoning.',['Theology','Physics','Chemistry'],0,['Reason','Revelation']],
['Find the Abrahamic tradition centered on the Qur’an.',['Christianity','Judaism','Islam'],2,['Abraham','Qur’an']],
['Follow the tradition centered on Jesus Christ.',['Christianity','Hinduism','Judaism'],0,['Gospels','Christ']],
['Scripture and Sacred Tradition transmit one deposit of faith.',['Religious studies','Catholicism','Physics'],1,['Scripture','Tradition']]
],sources=[['J · Yahwist','YHWH','Garden','Human imagery','Ritual'],['E · Elohist','Elohim','Dreams','Angels','One sanctuary'],['D · Deuteronomist','Covenant','Law','One sanctuary','Garden'],['P · Priestly','Sabbath','Genealogy','Ritual','Walking God']]
let lesson=lessons[l],src=sources[l],platforms=[[0,370,800],[75,290,190],[315,210,175],[550,130,210]],labels=climb?shuffle(src.slice(1)):lesson[3]
tip=climb?'Classical JEDP model · '+src[0]+'. Touch three matching clues, avoid the outlier, then climb to the flag.':'Collect both seals, then enter the correct ground door with ↓. '+lesson[0]
finish=climb?src[0]+' · '+src.slice(1,4).join(', ')+'. These clues suggest a source within the hypothesis.':lesson[0]+' → '+lesson[1][lesson[2]]
control=climb?['L','U','R']:['L','U','R','D'];goal=climb?3:2;y=350;ground=true
items=labels.map((s,i)=>({s,x:[160,397,600,713][i],y:[251,171,91,333][i]}))
let buffer=0,grace=0
press=k=>{if(k==='U')buffer=.16;if(k==='D'&&!climb){let j=[110,400,690].findIndex(a=>Math.abs(x-a)<80);if(y<330||j<0)return note('Stand in a ground door.',false);if(score<goal)return note('Collect both seals first.',false);if(j===lesson[2])complete();else hurt('Check the premises. '+lesson[0])}}
step=dt=>{
platforms[2][0]=315+Math.sin(t*1.5)*Math.min(38,l*13)
if(ground)grace=.11;else grace-=dt
if(buffer>0&&grace>0){v=-535;ground=false;buffer=grace=0}buffer-=dt
x=clamp(x+X()*285*dt,18,782);let old=y;v+=1150*dt;y+=v*dt;ground=false
for(let [a,b,w] of platforms)if(v>=0&&old<=b-20&&y>=b-20&&x>a-10&&x<a+w+10){ground=true;y=b-20;v=0}
for(let q of items)if(!q.got&&near(q.x,q.y,39)){if(climb&&q.s===src[4]){q.got=true;hurt('Set aside '+q.s+'. It belongs to a different profile.');continue}q.got=true;spark(q.x,q.y);score++;note(q.s+' collected. '+(score===goal?(climb?'Reach the upper flag.':'Choose a door with ↓.') :''))}
if(climb&&score===goal&&near(725,97,40))complete()
}
paint=()=>{if(!climb)lesson[1].forEach((s,i)=>{let a=110+i*290;rect(a-80,307,160,63,'#11324a');label(s,a,323,158)})
else text('⚑',725,96,42,'#ffd671')
for(let [a,b,w] of platforms){rect(a,b,w,20,'#865237');rect(a,b,w,7,'#74e0b9')}
for(let q of items)if(!q.got)label(q.s,q.x,q.y+4*Math.sin(t*4),138,'#944523')
sprite(climb?'jacobs':'catreading',x,y-9,61)}
}else if(g===8){
let phase=0,words=['Light','Sky','Land','Luminaries','Birds and fish','Animals and humans','Sabbath'],seq=l===1?arr(3):arr(7),options=[]
goal=l?seq.length:5;control=l?['L','U','R']:['A']
tip=l?'Genesis 1 · Choose the next work with ← ↑ →. Watch the world take shape.':'Enuma Elish · Tap Pulse as the moving star crosses the gold band to press back Tiamat. Misses cost ground.'
finish=l?'In Genesis, God speaks and creation responds. Even the great sea creatures belong to creation (Gen 1:21).':'In Enuma Elish, Marduk orders the world through conflict with Tiamat. Compare this with the divine word in Genesis.'
function renew(){options=shuffle([score,...shuffle(arr(7).filter(i=>i!==score)).slice(0,2)])}renew()
press=k=>{if(l){let j=control.indexOf(k);if(j<0)return;if(options[j]!==score)return hurt('Think about which realm comes next. '+(score>=3?'The filling days echo the forming days.':'Begin with the forming days.'));spark(400,200);if(++score===goal)return complete();renew()}else if(k==='A'&&cool<=0){cool=.38;if(Math.abs(Math.sin(phase))<.32){spark(400,307);if(++score===goal)complete()}else{score=Math.max(0,score-1);hurt('Wait until the star reaches the center.')}}}
step=dt=>phase+=dt*(1.65+score*.16)
paint=()=>{if(!l){sprite('marduk',125+score*40,167,210);sprite('tiamat',570+score*32,165,210);rect(140,298,520,20,'#284561');rect(320,290,160,36,'#b97721');text('✦',400+250*Math.sin(phase),307,44,'#fff');text('Marduk   •   Tiamat',400,365)}else{
if(score)circle(400,138,89,'#ffe7a449')
if(score>1)rect(0,204,800,80,'#3488ad')
if(score>2)circle(100,306,156,'#528d57')
if(score>3)circle(610,95,40,'#ffca68')
if(score>4){text('⌁  ⌁  ⌁',245,96,48);text('◁◉   ◁◉',600,242,25)}
if(score>5)sprite('jacobs',114,170,104)
label('Day '+(score+1),400,56);options.forEach((i,j)=>label(['←','↑','→'][j]+' '+words[i],140+260*j,343,249))}}
}else if(g===9){
let pairs=[
[['Serve','Rule all'],['Humility','Pride'],['Trust','Rebellion']],
[['God gives life','God envies you'],['Trust God','Seize control'],['Receive the good','Invent good and evil'],['Truth','Deceit']],
[['Love','Domination'],['Fidelity','Betrayal'],['Gratitude','Envy'],['Service','Pride'],['Trust','Suspicion']]
][l],order,offset=0
goal=pairs.length;control=arrows;x=400;tip=['Revelation 12 · Guide Michael to the faithful banner.','Genesis 3 · Intercept the truthful word before the serpent’s lie reaches the garden.','Guard the garden. Follow the moving words and catch the virtue.'][l]+' Hold left or right.'
finish=['Michael and his angels oppose the dragon. Evil is a rejection of God, never a power equal to God.','The serpent casts doubt on God’s goodness. Trust is at the heart of the choice.','The fall of the angels and the human fall are distinct acts of rebellion.'][l]
let reset=()=>{offset=0;order=shuffle([0,1])};reset()
let pos=i=>200+400*i+(l===2?Math.sin(t*2)*85:0)
step=dt=>{x=clamp(x+X()*340*dt,30,770);offset+=dt*(78+l*17)
if(offset>255){if(Math.abs(pos(order.indexOf(0))-x)<105){spark(x,320);note(pairs[score][0]+' ✓');if(++score===goal)return complete()}else hurt('Seek '+pairs[score][0].toLowerCase()+'.');reset()}}
paint=()=>{sprite('tiamat',400,98,132);order.forEach((j,i)=>label(pairs[score][j],pos(i),64+offset,218));circle(x,345,33,'#ffe89955');c.save();c.translate(x,344)
for(let side of [-1,1]){c.save();c.scale(side,1);c.rotate(-.4+.2*Math.sin(t*7));for(let i=0;i<5;i++)rect(4,-17+i*6,47-i*7,6,i%2?'#e4eaff':'#fff',3);c.restore()}
rect(-11,-4,22,27,'#ffc559');rect(-8,-2,16,21,'#2874aa');circle(0,-12,11,'#ffe0b6');rect(-12,-27,24,4,'#ffe395');c.restore();text('Michael',x,382,16)}
}else if(g===11){
let progress=0,radius=115-10*l,people=['Listen','Comfort','Forgive','Serve','Welcome','Encourage','Share'],path=p=>[70+660*p,202+110*Math.sin(p*Math.PI*(l+1))]
x=70;y=202;control=dirs;goal=3+l;tip='Follow Christ with the arrows. Stay inside the glow and approach each neighbor to carry the light onward.';finish='Walking in the light means living in communion with Christ and putting love into action (1 John 1:7).'
step=dt=>{fly(dt,205);let [a,b]=path(progress);if(near(a,b,radius)){hp=Math.min(100,hp+dt*10);progress=Math.min((score+1)/goal,progress+dt/(10+3*l))}else hp-=dt*16
if(hp<=0)return lose('Return to the light to recover.')
let [j,k]=path((score+1)/goal);if(progress>=(score+1)/goal-.05&&near(j,k,39)){spark(j,k);note(people[score]+' · Love in action.');if(++score===goal)complete()}}
paint=()=>{let [a,b]=path(progress);for(let i=0;i<=100;i+=2)circle(...path(i/100),3,'#c9e7fe68')
for(let i=6;i>0;i--)circle(a,b,radius*i/6,'#ffdc7522')
sprite('jesus',a,b,47);let [j,k]=path((score+1)/goal);label(people[score],j,k-40,128);sprite('theteacher',j,k,58);sprite('jacobs',x,y,58)}
}else if(g===12){
x=125;y=205;control=['U','D'];goal=4+l;let distance=0,amp=52+l*11
tip='Icarus · Hold ↑ to rise, release to glide down. ↓ dives. Fly through the gold gaps. Heat and sea spray weaken your wings.'
finish='Daedalus gives limits that protect life. Icarus illustrates hubris, the presumption that we can ignore our limits.'
let gate=i=>[670+i*365-distance,201+amp*Math.sin(i*2.6+l)]
step=dt=>{v=clamp(v+(keys.U?-475:keys.D?610:295)*dt,-185,185);y=clamp(y+v*dt,26,374);distance+=dt*(115+l*18);if(y<61||y>343)hurt(y<61?'Too close to the sun.':'Sea spray weighs down the wings.',12)
let [a,b]=gate(idx);if(a<x){if(Math.abs(y-b)<85-l*8){spark(x,y);score++;note('Steady flight.');if(score===goal)return complete()}else hurt('Respect the middle path.',25);idx++}}
paint=()=>{circle(680,5,65,'#ffcf6c');for(let i=0;i<25;i++)circle(i*36,388+8*Math.sin(t*3+i),41,'#318aba')
for(let i=idx;i<idx+3;i++){let [a,b]=gate(i),h=85-l*8;rect(a-9,0,18,b-h,'#db765d');rect(a-9,b+h,18,400-b-h,'#3aa6bb');circle(a,b-h,9,'gold');circle(a,b+h,9,'gold');text(['Pride','Ego','Hubris'][i%3],a,36,17)}
c.save();c.translate(x,y);c.rotate(v/480);for(let s of [-1,1]){c.save();c.scale(s,1);c.rotate(Math.sin(t*9)*.35);for(let i=0;i<5;i++){rect(3,-8+i*4,45-i*6,5,'#fff4d1')}c.restore()}circle(0,-12,9,'#f4bb81');rect(-7,-4,14,23,'#903d24');c.restore()}
}else{
let tools=['Historical','Genre','Source','Allegorical'],requests=['Rebuild the world of the exile','Read the psalm as poetry','Compare two creation traditions','Find a figure of Baptism in the Exodus'],order=shuffle(arr(l+1)),held=-1
goal=l+1;control=dirs;tip='Library · Pick up a lens by touching it. Deliver it to the reader on the right. Touch another lens to swap.'
finish='Interpretation considers the human author and the text. In faith, we also seek the spiritual sense under the inspiration of the Holy Spirit.'
let walls=arr(3+l).map(i=>[155+i*490/(2+l),i%2?140:46,23,212])
x=55;y=212
step=dt=>{let ox=x,oy=y;fly(dt,255);for(let [a,b,w,h] of walls)if(x>a-15&&x<a+w+15&&y>b-15&&y<b+h+15){if(ox<=a-15||ox>=a+w+15)x=ox;else y=oy}
for(let i=0;i<4;i++)if(near(73,85+84*i,35)&&held!==i){held=i;tone();note('Carrying '+tools[i]+' criticism.')}
if(held>=0&&near(735,208,41)){if(held===order[score]){spark(x,y);held=-1;if(++score===goal)return complete();note('Delivered. Return for the next lens.');x=690}else{hurt('Look for '+tools[order[score]]+' criticism.');x=690}}}
paint=()=>{for(let [a,b,w,h] of walls){rect(a,b,w,h,'#85563d');for(let j=0;j<12;j++)rect(a+3,b+5+j*17,17,12,['#ebac54','#6fcac3','#d47864'][j%3],2)}
tools.forEach((s,i)=>label(s,74,85+i*84,141,held===i?'#b46822':'#265677'));sprite('Librarian',733,204,105);label(requests[order[score]],400,25,476);sprite('catreading',x,y,52);if(held>=0)text(tools[held],x,y-31,15,'#ffdf70')}
}
mission.textContent=tip
board.innerHTML='<div class=stage><canvas width=1200 height=600 aria-label="'+tip+'"></canvas><div id=cover></div></div><div class=pad>'+control.map(k=>'<button data-k="'+k+'">'+({U:g===1||g===15?'↑ Jump':'↑',D:g===1?'↓ Enter':'↓',L:'←',R:'→',A:'Pulse · Space'})[k]+'</button>').join('')+'<button id=speed>1×</button><button id=pause>Pause</button></div>'
c=$('canvas').getContext('2d');c.scale(1.5,1.5)
function overlay(title,s,action){
let el=$('#cover');el.hidden=false;el.innerHTML='<small>'+title+'</small><p>'+s+'</p><button class=gold>'+action+'</button>';el.querySelector('button').onclick=()=>{if(ended)return start(level);el.hidden=true;keys={};running=true;last=performance.now();frame=requestAnimationFrame(loop)}}
function pause(){if(!running)return;running=false;cancelAnimationFrame(frame);overlay('Paused',tip,'Resume')}
$('#pause').onclick=pause;$('#speed').onclick=e=>{slow=!slow;e.target.textContent=slow?'0.6×':'1×'}
function down(k){if(!running||keys[k])return;keys[k]=true;press(k)}
for(let el of board.querySelectorAll('[data-k]')){let k=el.dataset.k;el.onpointerdown=e=>{e.preventDefault();el.setPointerCapture(e.pointerId);down(k)};el.onlostpointercapture=el.onpointerup=el.onpointercancel=()=>keys[k]=false;el.onclick=e=>{if(e.detail===0&&running)press(k)}}
const codes={ArrowRight:'R',ArrowLeft:'L',ArrowDown:'D',ArrowUp:'U',KeyA:'L',KeyD:'R',KeyW:'U',KeyS:'D',Space:g===8&&!l?'A':'U'}
function key(e){if(e.code==='Escape')return pause();if(!running||!codes[e.code]||e.target.tagName==='SELECT')return;e.preventDefault();if(e.type==='keydown'){if(!e.repeat)down(codes[e.code])}else keys[codes[e.code]]=false}
window.addEventListener('keydown',key);window.addEventListener('keyup',key);window.addEventListener('blur',pause)
stop=()=>{running=false;cancelAnimationFrame(frame);window.removeEventListener('keydown',key);window.removeEventListener('keyup',key);window.removeEventListener('blur',pause)}
function render(){
let grad=c.createLinearGradient(0,0,0,400);grad.addColorStop(0,['#122145','#192846','#45263a','#17324b'][l%4]);grad.addColorStop(1,g===12?'#d88254':g===11?'#0d1429':['#286777','#674b77','#9e6153'][l%3]);c.fillStyle=grad;c.fillRect(0,0,W,H)
for(let i=0;i<65;i++)circle(i*137%800,(i*57+t*6)%400,1+i%2,'#ffffff48')
for(let i=0;i<9;i++)circle(i*114,480+Math.sin(i*4)*60,153,'#05193332')
paint()
for(let q of dust)circle(q.a,q.b,4*q.life*2,'#ffda67')
rect(10,8,112,28,'#102138');text('✦ '+score+' / '+goal,65,22,17,'#ffda67')
rect(675,10,115,15,'#172239');rect(678,13,Math.max(0,hp*1.09),9,hp>30?'#6ce2b6':'#ff7868')
if(flash>.55){c.strokeStyle='#ff9e80';c.lineWidth=9;c.strokeRect(0,0,800,400)}}
function loop(now){if(!running)return;let dt=Math.min(.04,Math.max(0,(now-last)/1000))*(slow?.6:1);last=now;t+=dt;flash-=dt;cool-=dt;step(dt);if(!running)return;dust=dust.filter(q=>(q.life-=dt)>0);dust.forEach(q=>{q.a+=q.u*dt;q.b+=q.v*dt});render();frame=requestAnimationFrame(loop)}
render();overlay('Level '+(l+1)+' · '+goal+' goals','Use the controls below or arrow keys. '+(g===8&&!l?'Space pulses. ':'')+'Tap 1× for a slower pace.','Start level')
}
