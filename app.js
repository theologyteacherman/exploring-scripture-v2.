const games=[
['Science vs Theology','2.1','ep1','Route falling questions to the method that can answer them.',3],
['Modality Platformer','2.2','supercat','Leap between premises and unlock the door your evidence supports.',5],
['Roots of Reason','2.2','ep2','Grow a family tree from philosophy to particular traditions.',3],
['Bible Book Order','2.3','catreading','Reshelve all 73 books in the Catholic canon.',9],
['Salvation History','3.2','act2','Restore five illustrated scenes and their boundaries in Scripture.',3],
['Match the Literary Tools','3.3','cat_with_tools','Combine two lenses to uncover the meaning of each passage.',4],
['The Pattern of Genesis 1','4.5','ep15','Turn the rings of the creation week to pair realms and inhabitants.',3],
['Creation Days','4.5','day6','Find the hidden pairs and reconstruct the week from memory.',3],
['Chaos vs Creation','4.9','tiamat','Compare a cosmic struggle with creation by divine command.',3],
['Fall of the Angels','5.1','act1','Guide Michael through heaven and guard the garden against lies.',3],
['The Definition','5.2','level1','Restore three mosaics about moral order, love and Christ.',3],
['Walking in the Light','5.4','jesus','Stay in the light of Christ and bring others along the path.',5],
['The Presumption','5.3','supercat','Pilot Icarus between the heat of pride and the sea.',4],
['NDA Hallmarks Adventure','NDA','saintjulie','Explore two wings with the Biblical Catective, find the seven Hallmarks and meet St. Julie in the sunflowers.',3],
['Documentary Hypothesis','4.7','ep14','Deduce the proposed sources behind four anonymous scrolls.',3],
['Collect the Sources','4.7','jacobs','Climb the archive and collect evidence for each JEDP portrait.',4],
['Find the Literary Tools','3.4','cat','Explore a library maze and deliver the right lens to each reader.',4]]
let id=+document.body.dataset.page,game=games[id];const $=s=>document.querySelector(s),main=$('main'),pic=(x,alt='')=>'<img src="'+x+'.webp" alt="'+alt+'">',btn=(s,f,c='')=>'<button class="'+c+'" onclick="'+f+'">'+s+'</button>',arr=n=>Array.from({length:n},(_,i)=>i)
function shuffle(a){let b=a.slice();for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
let saves={},audio,muted=true,level=0,moves=0,stop=()=>{},act,draw
try{saves=JSON.parse(localStorage.esJourney||'{}')}catch{}
let music
function soundtrack(){
 if(!music){
 const theme=['Quantum','Pixel','Quantum','Classical','Path','Classical','Classical','Pixel','Quantum','Path','Classical','Path','Icarus','Hallway','Classical','Pixel','Hallway'][id]
 music=new Audio(theme+'.mp3');music.loop=true;music.volume=.19
 }
 if(muted||document.hidden)music.pause()
 else music.play().catch(()=>{})
}
document.addEventListener('visibilitychange',()=>{if(music)soundtrack()})
function tone(good=true){if(muted||!window.AudioContext)return;audio=audio||new AudioContext();let o=audio.createOscillator(),g=audio.createGain();o.frequency.value=good?620:180;o.connect(g);g.connect(audio.destination);g.gain.value=.075;g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.22);o.start();o.stop(audio.currentTime+.24)}
const nav=['Home','Games','Episodes','Listen','Tools','Contact','Music'],urls=['index.html','games.html','episodes.html','listen.html','tools.html','contact.html','music.html'],navIds=[17,18,19,20,21,22,24]
function drawHeader(){$('header').innerHTML='<nav><a class=brand href=index.html>'+pic('cat-cursor')+' Exploring Scripture</a><div>'+nav.map((n,i)=>'<a class="'+(navIds[i]===(game?18:id)?'active':'')+'" href="'+urls[i]+'">'+n+'</a>').join('')+'</div></nav>';if(typeof soundBtn!=='undefined'&&!game)$('nav').appendChild(soundBtn)}
drawHeader()
const count=i=>(saves[i]||[]).length,tag=i=>i===13?'NDA':'Lesson '+games[i][1]
function cards(){$('#gamesbyunit').innerHTML=byUnit(games.map((g,i)=>i),gUnit,xs=>'<div class=cardgrid>'+xs.map(i=>{const [name,u,img,d]=games[i];return '<a class=card href="'+links[i]+'"><section>'+pic(img)+'</section><article><small>'+tag(i)+'</small><h3>'+name+'</h3><p>'+d+'</p><strong>Play now \u2192</strong></article></a>'}).join('')+'</div>')}

function start(l){
 stop();level=l;moves=0;act=null
 main.innerHTML='<div class=bar><a href=games.html>← Games</a><small>'+tag(id)+'</small><select aria-label="Level" onchange="start(+this.value)">'+arr(game[4]).map(i=>'<option '+(l===i?'selected':'')+' value='+i+'>Level '+(i+1)+' / '+game[4]+(saves[id]?.includes(i)?' ✓':'')+'</option>').join('')+'</select>'+btn('Restart','start(level)')+btn(muted?'Sound off':'Sound on','muted=!muted;soundtrack();this.textContent=muted?\'Sound off\':\'Sound on\';tone()')+'</div><h2>'+game[0]+'</h2><div id=mission></div><div id=board></div><div role=status id=note></div>'
 if([0,1,8,9,11,12,15,16].includes(id))arcade(id,l);else puzzle(id,l)
}
function note(s,good=true){$('#note').textContent=s;$('#note').className=good?'':'bad';tone(good)}
function win(s){
 stop();act=null;let a=saves[id]||(saves[id]=[]);if(!a.includes(level))a.push(level)
 try{localStorage.esJourney=JSON.stringify(saves)}catch{}
 $('#mission').innerHTML='';$('#note').innerHTML=''
 $('#board').innerHTML='<div class=win>'+pic('jacobs')+'<small>Level '+(level+1)+' complete · '+count(id)+' of '+game[4]+' earned</small><h2>'+ (count(id)===game[4]?'Game complete!':'Well done!')+'</h2><p>'+s+'</p>'+btn('Play again','start(level)')+(count(id)<game[4]?btn('Next level →','start('+(arr(game[4]).find(i=>!a.includes(i)&&i>level)??arr(game[4]).find(i=>!a.includes(i)))+')','gold'):'<a class=cta href=games.html>All games →</a>')+'</div>'
 tone()
}

const gUnit=i=>i===13?1:+games[i][1][0],aud=n=>'audio/'+encodeURIComponent('Scripture - Podcast - Episode '+String(n).padStart(2,'0')+'.mp3')
const unitCard=([n,t,d,img,eps])=>{const g=games.filter((x,i)=>gUnit(i)===n).length,r=readings.filter(x=>+x[0][5]===n).length,s=songs.filter(x=>x[0]===n).length,bits=[eps.length&&eps.length+' episode'+(eps.length>1?'s':''),r&&r+' reading'+(r>1?'s':''),g&&g+' game'+(g>1?'s':''),s&&s+' song'+(s>1?'s':'')].filter(Boolean);return '<a class="card unitcard" href="units.html?u='+n+'"><section>'+pic(img)+'<b>'+n+'</b></section><article><small>Unit '+n+'</small><h3>'+t+'</h3><p>'+d+'</p><strong>'+(bits.length?bits.join(' · ')+' →':'Coming soon')+'</strong></article></a>'}
const W=['','One','Two','Three','Four','Five','Six','Seven','Eight'],uline=n=>'<div class=unitline><span>Unit '+W[n]+' \u00b7 '+units[n-1][1]+'</span></div>',epUnit=k=>(units.find(u=>u[4].includes(k))||[0])[0],tr=k=>'transcripts/'+encodeURIComponent('Episode '+String(k).padStart(2,'0')+' Transcript.pdf'),trx=k=>'<a class=trx download href="'+tr(k)+'">\ud83d\udcc4 Transcript</a>',byUnit=(items,unitOf,draw)=>units.map(u=>{const xs=items.filter(x=>unitOf(x)===u[0]);return xs.length?uline(u[0])+draw(xs):''}).join('')
const unitGrid=()=>'<div id=cards class=units>'+units.map(unitCard).join('')+'</div>'
function unitPage(n){const u=units.find(x=>x[0]===n);if(!u)return location.replace('units.html');const [,t,d,img,eps]=u,gs=games.map((g,i)=>[g,i]).filter(([g,i])=>gUnit(i)===n),rs=readings.filter(x=>+x[0][5]===n),ss=songs.filter(x=>x[0]===n)
document.title='Unit '+n+': '+t+' | Exploring Scripture'
let h='<div class=bar style="justify-content:flex-start"><a href=units.html>← All units</a></div><div class=hero><article><small>Exploring Scripture workbook · Unit '+n+'</small><h2>'+t+'</h2><p>'+d+'</p>'+(n>1?'<a class=secondary href="units.html?u='+(n-1)+'">← Unit '+(n-1)+'</a>':'')+(n<8?'<a class=cta href="units.html?u='+(n+1)+'">Unit '+(n+1)+' →</a>':'')+'</article>'+pic(img)+'</div>'
const sec=(title,body)=>'<section class=unitsec><h2>'+title+'</h2>'+body+'</section>'
if(eps.length)h+=sec('Podcast episodes','<div id=cards>'+eps.map(k=>{const e=episodes[k-1];return '<a class=card href="listen.html?ep='+k+'"><section>'+pic(e[0])+'</section><article><h3>'+e[1]+'</h3><p>'+e[2]+'</p><strong>Listen →</strong></article></a>'}).join('')+'</div>')
if(rs.length)h+=sec('Listen-along article readings','<p>Play these while you read the matching article in your workbook.</p><ul class=audiolist2>'+rs.map(r=>'<li><span>'+r[1]+'</span><audio controls preload=none src="audio/'+encodeURIComponent('Scripture - '+r[0]+' Audio - '+r[2]+'.mp3')+'"></audio></li>').join('')+'</ul>')
if(gs.length)h+=sec('Games','<div id=cards>'+gs.map(([[name,l,im,ds],i])=>'<a class=card href="'+links[i]+'"><section>'+pic(im)+'</section><article><small>'+tag(i)+'</small><h3>'+name+'</h3><p>'+ds+'</p><strong>Play now →</strong></article></a>').join('')+'</div>')
if(ss.length)h+=sec('Songs','<div class=songs>'+ss.map(s=>'<div class=song>'+(s[3].endsWith('.mp4')?'<video controls preload=metadata src="'+s[3]+'"></video>':'<audio controls preload=none src="'+s[3]+'"></audio>')+'<h3>'+s[1]+'</h3><p>'+s[2]+'</p><a class=secondary download href="'+s[4]+'">Download lyric sheet</a></div>').join('')+'</div>')
if(n===3)h+=sec('Literary tools','<p>The Biblical Catective\u2019s tools for interpreting Scripture.</p><a class=cta href=tools.html>Open the literary tools →</a>')
if(!eps.length&&!rs.length&&!gs.length&&!ss.length)h+=sec('Coming soon','<p>Podcast episodes, games and songs for this unit are on the way. For now, use your workbook for Unit '+n+'.</p>')
main.innerHTML=h}
if(!game)document.body.classList.add('catcursor')
function render(){document.title='Exploring Scripture';main.className='';main.innerHTML=''
if(game){document.title=game[0]+' | Exploring Scripture';main.className='play';start(arr(game[4]).find(i=>!saves[id]?.includes(i))??0)}
else if(id<19){
 main.innerHTML=(id===17?'<div class=hero><article><small>The Jacobs Theology Show</small><h1>Exploring<br>Scripture</h1><p>Join the Biblical Catective, Brandon and Alice on a journey through faith, reason and God’s story.</p><a class=cta href=games.html>Play the games →</a><a class=secondary href=listen.html>Listen to the show</a></article>'+pic('cat_detective','The Biblical Catective')+'</div>'+'<div class="cardgrid four">'+[['games.html','Games','Play a game for each unit of your workbook.','cat_with_tools'],['episodes.html','Episodes','Every podcast episode, with a transcript to download.','cat_podcast'],['music.html','Music','Songs and music videos with lyric sheets.','catsinging'],['tools.html','Tools','The Biblical Catective\u2019s literary tools.','cat_builder']].map(([h,t,d,im])=>'<a class=card href='+h+'><section>'+pic(im)+'</section><article><h3>'+t+'</h3><p>'+d+'</p><strong>Open \u2192</strong></article></a>').join('')+'</div>':'')+(id===17?'':'<div class=heading><div><small>Exploring Scripture</small><h2>Jacobs Games Hub</h2></div><b>17 games</b></div><p>Games are grouped by the unit they go with in your workbook.</p><div id=gamesbyunit></div>');if(id===18)cards()
}else if(id===23){const u=+new URLSearchParams(location.search).get('u');if(u)unitPage(u);else main.innerHTML='<div class=heading><div><small>Follow along with your workbook</small><h2>Units</h2></div></div><p>Pick the unit you\u2019re on in your workbook to find its podcast episodes, readings, games and songs.</p>'+unitGrid()}
else if(id===24)main.innerHTML='<div class=hero><article><small>The Jacobs Theology Show</small><h2>Songs and music videos</h2><p>Sing along with the Biblical Catective. Each song goes with a unit in your workbook, and every one has a printable lyric sheet.</p></article>'+pic('catsinging')+'</div>'+[1,2,3].map(n=>'<section class=unitsec>'+uline(n)+'<div class=songs>'+songs.filter(s=>s[0]===n).map(s=>'<div class=song>'+(s[3].endsWith('.mp4')?'<video controls preload=metadata src="'+s[3]+'"></video>':'<audio controls preload=none src="'+s[3]+'"></audio>')+'<h3>'+s[1]+'</h3><p>'+s[2]+'</p><a class=secondary download href="'+s[4]+'">Download lyric sheet</a></div>').join('')+'</div></section>').join('')
else if(id===19)main.innerHTML='<h2>Episode guide</h2><p>Grouped by the unit they go with in your workbook. Each episode has a transcript you can download.</p>'+byUnit(episodes.map((e,k)=>k+1),epUnit,ks=>'<div class=cardgrid>'+ks.map(k=>{const [i,t,d]=episodes[k-1],l='listen.html?ep='+k;return '<div class="card epcard"><a href="'+l+'"><section>'+pic(i)+'</section></a><article><h3><a href="'+l+'">'+t+'</a></h3><p>'+d+'</p><div class=cardlinks><a class=cta href="'+l+'">Listen \u2192</a>'+trx(k)+'</div></article></div>'}).join('')+'</div>')
else if(id===21){const ep=(n,t)=>'<a href="listen.html?ep='+n+'">\ud83c\udfa7 Episode '+n+': '+t+'</a>',gm=(k)=>'<a href="'+links[k]+'">\ud83c\udfae '+games[k][0]+'</a>'
const tool=(img,name,q,def,ex,more)=>'<div class=tool><button class=toolimg onclick="zoom(\''+img+'\',this.dataset.t)" data-t="'+name+'" aria-label="Open '+name+' full size">'+pic(img,name)+'<span>\u2922 Full size</span></button><article><h3>'+name+'</h3><p class=q>\u201c'+q+'\u201d</p><p>'+def+'</p><p class=ex><b>Try it:</b> '+ex+'</p><div class=more>'+more.join('')+'</div></article></div>'
const quiz=[['You want to know what was going on in the city of Corinth when St. Paul wrote his letters to the Christians there.','Historical Criticism'],['You notice that Psalm 23 is a poem, so \u201cThe Lord is my shepherd\u201d is not a report about sheep farming.','Genre Criticism'],['You notice Genesis tells the creation story twice, using different names for God, and wonder whether two older accounts were woven together.','Source Criticism'],['You read the Israelites crossing the Red Sea as a foreshadowing of Christian Baptism.','Allegorical Criticism']],opts=['Historical Criticism','Genre Criticism','Source Criticism','Allegorical Criticism']
main.innerHTML='<div class=hero><article><small>Exploring Scripture</small><h2>Literary Tools for Biblical Interpretive Analysis</h2><p>An expert is nothing without their tools!</p></article>'+pic('cat_builder','The Catective, ready to work')+'</div><blockquote class=dv>\u201cSince God speaks in Sacred Scripture through men in human fashion, the interpreter of Sacred Scripture, in order to see clearly what God wanted to communicate to us, should carefully investigate what meaning the sacred writers really intended, and what God wanted to manifest by means of their words.\u201d<cite>\u2014 Dei Verbum, \u00a712</cite></blockquote>'
+'<section class=layers>'+tool('three-layers','The Three Layers of Sacred Scripture','What does this passage really mean?','Sacred Scripture has three layers of meaning. <b>(1) The text itself</b> (natural): the words on the page as written, the surface starting point for all interpretation. <b>(2) The human author\u2019s intended meaning</b> (natural): what the human biblical writer sought to communicate to their original audience, uncovered through historical, genre and source criticism. <b>(3) The Holy Spirit\u2019s intended meaning</b> (supernatural): the deeper divine meaning intended by God, uncovered through theological allegorical criticism in light of the full witness of Scripture and Sacred Tradition.','Read a verse, then ask what it says, what its human author meant by it, and what God is saying through it.',[ep(8,'How to Interpret the Bible')])+'</section>'
+'<div class="layerhead withpic">'+pic('cat_detective','The Catective investigating')+'<div><small>Tools for Layer 2</small><h2>Finding the human author\u2019s meaning</h2><p>These three tools help you understand what the person who wrote the text meant to say to his first readers.</p></div></div><div class=tools>'
+tool('Historical_Criticism','Historical Criticism','Who wrote this, when, and for whom?','The literary tool of understanding writing in the historical, cultural, and biographical context of the author, as a means of \u201cgetting at\u201d the intended meaning of their text.','Knowing that Paul wrote to a real church with real arguments helps explain why 1 Corinthians spends so long on divisions in the community.',[ep(9,'Literary Tools for Biblical Interpretation')])
+tool('Genre_Criticism','Genre Criticism','What kind of writing is this?','The literary tool of understanding writing in the context of the literary genre and conventions in which an author composed a text, as a means of \u201cgetting at\u201d the intended meaning of their text.','Psalm 23 is poetry, so \u201cthe Lord is my shepherd\u201d is an image about God\u2019s care, not a job description.',[ep(10,'Genre Criticism'),'<a href="listen.html">\ud83d\udcd6 Listen-along reading: Genre Criticism</a>'])
+tool('Source_Criticism','Source Criticism','What older sources was this woven from?','The literary tool of understanding writing in the context of the original and independent sources that went into the composite text as we see it today, as a means of \u201cgetting at\u201d the intended meaning of the text.','Genesis 1 and Genesis 2 tell creation in two different ways. Source criticism asks whether two older accounts were placed side by side.',[ep(17,'Two Creation Accounts in Genesis? Part 2'),gm(14),gm(15)])
+'</div><div class=layerhead><small>Tools for Layer 3</small><h2>Finding the Holy Spirit\u2019s meaning</h2><p>This tool reads a passage in light of all of Scripture and Tradition.</p></div><div class=tools>'
+tool('Allegorical_Criticism','(Theological) Allegorical Criticism','What is God revealing through this, in light of Christ?','The (theological) literary tool of understanding divinely inspired writing in the context of the full body of divinely inspired texts and tradition, the canonical context, as a means of \u201cgetting at\u201d the divinely intended meaning of the text.','The crossing of the Red Sea is a real event in Israel\u2019s story, and the Church also reads it as a sign pointing to Baptism.',[])
+'</div><section class=practice><h2>Practice with the tools</h2><p>Play the Literary Tools games:</p><div class=more>'+gm(5)+gm(16)+'</div><h3>Quick check: which tool would you use?</h3>'+quiz.map(([s,ans],k)=>'<div class=qz><p>'+(k+1)+'. '+s+'</p><div>'+opts.map(o=>'<button onclick="check(this,'+(o===ans)+')">'+o.replace(' Criticism','')+'</button>').join('')+'</div><span role=status></span></div>').join('')+'</section><div id=lightbox onclick="this.className=\'\'"><figure><img alt=""><figcaption></figcaption></figure><button aria-label="Close">\u2715</button></div>'}
else if(id===20&&+new URLSearchParams(location.search).get('ep')){const n=+new URLSearchParams(location.search).get('ep'),e=episodes[n-1],t=e?e[1]:(moreEpisodes[n-17]||['Episode '+n])[0],src='audio/'+encodeURIComponent('Scripture - Podcast - Episode '+String(n).padStart(2,'0')+'.mp3')
document.title=t+' | Exploring Scripture'
main.innerHTML='<div class=bar style="justify-content:flex-start"><a href=episodes.html>← Episode guide</a></div><div class=single>'+(e?pic(e[0]):pic('cat_podcast'))+'<article><small>The Jacobs Theology Show</small><h2>'+t+'</h2>'+(e?'<p>'+e[2]+'</p>':'')+'<audio controls autoplay src="'+src+'"></audio><div class=epnav>'+(n>1?'<a class=secondary href="listen.html?ep='+(n-1)+'">← Previous episode</a>':'')+(n<20?'<a class=cta href="listen.html?ep='+(n+1)+'">Next episode →</a>':'')+'<a class=secondary href=listen.html>All episodes</a>'+(n<=20?'<a class=secondary download href="'+tr(n)+'">\ud83d\udcc4 Download transcript</a>':'')+'</div></article></div>'}
else if(id===20){const ep=n=>'audio/'+encodeURIComponent('Scripture - Podcast - Episode '+String(n).padStart(2,'0')+'.mp3'),all=episodes.map(e=>e[1]),row=(t,src,k)=>'<li><span>'+t+'</span><div class=rowr><audio controls preload=none src="'+src+'"></audio>'+(k?trx(k):'')+'</div></li>'
main.innerHTML='<div class=hero><article><small>The Jacobs Theology Show</small><h2>Listen to the podcast</h2><p>Play every episode right here, or follow the show on your favorite app.</p><a class=cta href="https://open.spotify.com/show/1XDqkSTiEj7gAdRh7bZx8J">Spotify ↗</a><a class=secondary href="https://podcasts.apple.com/us/podcast/the-jacobs-theology-show/id1825152816">Apple Podcasts ↗</a></article>'+pic('cat_podcast')+'</div><section class=audiolist><p>Episodes and listen-along readings, grouped by the unit they go with in your workbook.</p>'+units.map(([n,,,,es])=>{const rs=readings.filter(r=>+r[0][5]===n);return es.length||rs.length?uline(n)+'<ul>'+es.map(k=>row(all[k-1],ep(k),k)).join('')+rs.map(r=>row('\ud83d\udcd6 Reading: '+r[1],'audio/'+encodeURIComponent('Scripture - '+r[0]+' Audio - '+r[2]+'.mp3'))).join('')+'</ul>':''}).join('')+'</section>'}
else main.innerHTML='<div class=hero><article><small>The Jacobs Theology Show</small>'+(id===20?'<h2>Listen to the podcast</h2><a class=cta href="https://open.spotify.com/show/1XDqkSTiEj7gAdRh7bZx8J">Spotify ↗</a><a class=secondary href="https://podcasts.apple.com/us/podcast/the-jacobs-theology-show/id1825152816">Apple Podcasts ↗</a>':'<h2>Contact Mr. Jacobs</h2><a class=cta href="mailto:jacobstheologyshow@gmail.com">jacobstheologyshow@gmail.com</a>')+'</article>'+(id===20?pic('cat_podcast'):'<img class=portrait src="jacobs.webp" alt="Mr. Jacobs">')+'</div>'
}
render()

function zoom(img,t){const l=document.getElementById('lightbox');l.querySelector('img').src=img+'.webp';l.querySelector('img').alt=t;l.querySelector('figcaption').textContent=t;l.className='open'}
function check(b,ok){quizSound(ok?3:5);const q=b.closest('.qz');q.querySelectorAll('button').forEach(x=>x.classList.remove('right','wrong'));b.classList.add(ok?'right':'wrong');q.querySelector('[role=status]').textContent=ok?'✔ Correct!':'Not quite — try another tool.'}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const l=document.getElementById('lightbox');if(l)l.className=''}})// Click sounds on the site's own pages (not inside games, players or videos)
let clickOn=true;try{clickOn=localStorage.esClicks!=='off'}catch{}
const clicks=[1,2,3,4,5,6,7,8,9].map(n=>{const x=new Audio('sfx/click'+n+'.mp3');x.preload='auto';x.volume=.8;return x});let lastClick=-1
let clickBusy=false
function clickSound(){if(!clickOn||clickBusy)return;let i;do i=Math.floor(Math.random()*clicks.length);while(i===lastClick&&clicks.length>1);lastClick=i;const x=clicks[i];clickBusy=true;const done=()=>{clickBusy=false;x.onended=x.onpause=x.onerror=null};x.onended=x.onpause=x.onerror=done;x.currentTime=0;x.play().catch(done)}
function quizSound(n){if(!clickOn)return;clicks.forEach(c=>{c.pause()});clickBusy=false;const x=clicks[n-1];clickBusy=true;const done=()=>{clickBusy=false;x.onended=x.onpause=x.onerror=null};x.onended=x.onerror=done;x.currentTime=0;x.play().catch(done)}
const pages={'':17,'index.html':17,'units.html':23,'games.html':18,'episodes.html':19,'listen.html':20,'tools.html':21,'contact.html':22,'music.html':24}

function howdy(){if(!clickOn||clickBusy)return;const s=window.speechSynthesis;if(!s)return clickSound();const vs=s.getVoices().filter(v=>/^en/i.test(v.lang)),v=vs.find(v=>/david|guy|daniel|alex|fred|mark|male|george|james|ryan|aaron/i.test(v.name)&&!/female|zira|susan|samantha|karen|hazel|aria|jenny/i.test(v.name))||vs[0];const u=new SpeechSynthesisUtterance('Howdy!');if(v)u.voice=v;u.rate=.95;u.pitch=.8;clickBusy=true;u.onend=u.onerror=()=>clickBusy=false;s.cancel();s.speak(u);setTimeout(()=>clickBusy=false,2500)}
try{speechSynthesis.getVoices();speechSynthesis.onvoiceschanged=()=>speechSynthesis.getVoices()}catch{}
var soundBtn=document.createElement('button');soundBtn.className='soundtoggle';const lab=()=>soundBtn.textContent=clickOn?'🔊 Click sounds':'🔇 Click sounds';lab();soundBtn.title='Turn click sounds on or off'
soundBtn.onclick=e=>{e.stopPropagation();clickOn=!clickOn;try{localStorage.esClicks=clickOn?'on':'off'}catch{};lab();clickSound()}
function go(url,push){const u=new URL(url,location.href),p=u.pathname.split('/').pop();id=pages[p];game=undefined;if(push)history.pushState({},'',u.href);document.body.dataset.page=id;drawHeader();render();if(u.hash&&document.querySelector(u.hash))document.querySelector(u.hash).scrollIntoView();else scrollTo(0,0)}
if(!game){
 drawHeader()
 addEventListener('popstate',()=>go(location.href,false))
 document.addEventListener('click',e=>{
  const el=e.target.closest('a,button,.card');if(!el||el.closest('audio,video,#lightbox,.soundtoggle,.qz')||el.classList.contains('epcard'))return
  const a=el.closest('a[href]')
  if(a){const h=a.getAttribute('href');if(h.startsWith('mailto:')){const im=document.querySelector('.portrait');if(im){im.classList.remove('spin');void im.offsetWidth;im.classList.add('spin')}return howdy()}if(h.startsWith('#'))return clickSound()
   let u;try{u=new URL(a.href)}catch{return}
   const p=u.pathname.split('/').pop()
   // pages of this site switch in place, so the sound keeps playing; anything else (games, files, other sites) opens normally with no sound
   if(u.origin===location.origin&&u.pathname.replace(/[^/]*$/,'')===location.pathname.replace(/[^/]*$/,'')&&p in pages&&!a.target&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!a.hasAttribute('download')){e.preventDefault();if(!a.closest('header')&&!(p==='listen.html'&&u.searchParams.get('ep')))clickSound();go(u.href,true)}
   return}
  clickSound()
 },true)
}