const games=[
['Science vs Theology','2.1','art/game-01','Route falling questions to the method that can answer them.',3],
['Modality Platformer','2.2','art/game-02','Leap between premises and unlock the door your evidence supports.',5],
['Roots of Reason','2.2','art/game-03','Grow a family tree from philosophy to particular traditions.',3],
['Bible Book Order','2.3','art/game-04','Reshelve all 73 books in the Catholic canon.',9],
['Salvation History','3.2','art/game-05','Restore five illustrated scenes and their boundaries in Scripture.',3],
['Match the Literary Tools','3.3','art/game-06','Combine two lenses to uncover the meaning of each passage.',4],
['The Pattern of Genesis 1','4.5','art/game-08','Turn the rings of the creation week to pair realms and inhabitants.',3],
['Creation Days','4.5','art/game-09','Find the hidden pairs and reconstruct the week from memory.',3],
['Chaos vs Creation','4.9','art/game-10','Compare a cosmic struggle with creation by divine command.',3],
['Fall of the Angels','5.1','art/game-13','Guide Michael through heaven and guard the garden against lies.',3],
['The Definition','5.2','art/game-14','Restore three mosaics about moral order, love and Christ.',3],
['Walking in the Light','5.4','art/game-15','Stay in the light of Christ and bring others along the path.',5],
['The Presumption','5.3','art/game-16','Pilot Icarus between the heat of pride and the sea.',4],
['Documentary Hypothesis','4.7','art/game-11','Deduce the proposed sources behind four anonymous scrolls.',3],
['Collect the Sources','4.7','art/game-12','Climb the archive and collect evidence for each JEDP portrait.',4],
['Find the Literary Tools','3.4','art/game-07','Explore a library maze and bring the right tool to each puzzled reader.',4]]
let id=+document.body.dataset.page,game=id<17?games[id]:null;const $=s=>document.querySelector(s),main=$('main'),pic=(x,alt='')=>'<img src="'+x+'.webp" alt="'+alt+'">',btn=(s,f,c='')=>'<button class="'+c+'" onclick="'+f+'">'+s+'</button>',arr=n=>Array.from({length:n},(_,i)=>i)
function shuffle(a){let b=a.slice();for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
let saves={},audio,muted=true,level=0,moves=0,stop=()=>{},act,draw
try{saves=JSON.parse(localStorage.esJourney||'{}')}catch{}
let music
function soundtrack(){
 if(!music){
 const theme=['Quantum','Pixel','Quantum','Classical','Path','Classical','Classical','Pixel','Quantum','Path','Classical','Path','Icarus','Classical','Pixel','Hallway'][id]
 music=new Audio(theme+'.mp3');music.loop=true;music.volume=.19
 }
 if(muted||document.hidden)music.pause()
 else music.play().catch(()=>{})
}
document.addEventListener('visibilitychange',()=>{if(music)soundtrack()})
function tone(good=true){if(muted||!window.AudioContext)return;audio=audio||new AudioContext();let o=audio.createOscillator(),g=audio.createGain();o.frequency.value=good?620:180;o.connect(g);g.connect(audio.destination);g.gain.value=.075;g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.22);o.start();o.stop(audio.currentTime+.24)}
const nav=['Home','Watch','Listen','Tools','Music','Games','Contact'],urls=['index.html','videos.html','listen.html','tools.html','music.html','games.html','contact.html'],navIds=[17,25,19,21,24,18,22]
function drawHeader(){$('header').innerHTML='<nav><a class=brand href=index.html>'+pic('cat-cursor')+' Exploring Scripture</a><div>'+nav.map((n,i)=>'<a class="'+(navIds[i]===(game?18:id)?'active':'')+'" href="'+urls[i]+'">'+n+'</a>').join('')+'</div></nav>';}
drawHeader()
const count=i=>(saves[i]||[]).length,tag=i=>'Lesson '+games[i][1]
function cards(){$('#gamesbyunit').innerHTML=byUnit(games.map((g,i)=>i),gUnit,xs=>'<div class=cardgrid>'+xs.map(i=>{const [name,u,img,d]=games[i];return '<a class=card href="'+links[i]+'"><section>'+pic(img)+'</section><article><small>'+tag(i)+'</small><h3>'+name+'</h3><p>'+d+'</p><strong>Play now \u2192</strong></article></a>'}).join('')+'</div>')}

function start(l){
 stop();level=l;moves=0;act=null
 main.innerHTML='<div class=bar><a href=games.html>← Games</a><small>'+tag(id)+'</small><select aria-label="Level" onchange="start(+this.value)">'+arr(game[4]).map(i=>'<option '+(l===i?'selected':'')+' value='+i+'>Level '+(i+1)+' / '+game[4]+(saves[id]?.includes(i)?' ✓':'')+'</option>').join('')+'</select>'+btn('Restart','start(level)')+btn(muted?'Sound off':'Sound on','muted=!muted;soundtrack();this.textContent=muted?\'Sound off\':\'Sound on\';tone()')+'</div><h2>'+game[0]+'</h2><div id=mission></div><div id=board></div><div role=status id=note></div>'
 if([0,1,8,9,11,12,14,15].includes(id))arcade(id,l);else puzzle(id,l)
}
function note(s,good=true){$('#note').textContent=s;$('#note').className=good?'':'bad';tone(good)}
function win(s){
 stop();act=null;let a=saves[id]||(saves[id]=[]);if(!a.includes(level))a.push(level)
 try{localStorage.esJourney=JSON.stringify(saves)}catch{}
 $('#mission').innerHTML='';$('#note').innerHTML=''
 $('#board').innerHTML='<div class=win>'+pic('host')+'<small>Level '+(level+1)+' complete · '+count(id)+' of '+game[4]+' earned</small><h2>'+ (count(id)===game[4]?'Game complete!':'Well done!')+'</h2><p>'+s+'</p>'+btn('Play again','start(level)')+(count(id)<game[4]?btn('Next level →','start('+(arr(game[4]).find(i=>!a.includes(i)&&i>level)??arr(game[4]).find(i=>!a.includes(i)))+')','gold'):'<a class=cta href=games.html>All games →</a>')+'</div>'
 tone()
}

const gUnit=i=>+games[i][1][0]
const unitCard=([n,t,d,img,eps])=>{const g=games.filter((x,i)=>gUnit(i)===n).length,r=readings.filter(x=>+x[0][5]===n).length,s=songs.filter(x=>x[0]===n).length,bits=[eps.length&&eps.length+' episode'+(eps.length>1?'s':''),r&&r+' article'+(r>1?'s':''),g&&g+' game'+(g>1?'s':''),s&&s+' song'+(s>1?'s':'')].filter(Boolean);return '<a class="card unitcard" href="units.html?u='+n+'"><section>'+pic(img)+'<b>'+n+'</b></section><article><small>Unit '+n+'</small><h3>'+t+'</h3><p>'+d+'</p><strong>'+(bits.length?bits.join(' · ')+' →':'Coming soon')+'</strong></article></a>'}
const W=['','One','Two','Three','Four','Five','Six','Seven','Eight'],uline=n=>'<div class=unitline><span>Unit '+W[n]+' \u00b7 '+units.find(u=>u[0]===n)[1]+'</span></div>',tr=k=>'transcripts/'+encodeURIComponent('Episode '+String(k).padStart(2,'0')+' Transcript.pdf')+'?v=3',byUnit=(items,unitOf,draw)=>units.map(u=>{const xs=items.filter(x=>unitOf(x)===u[0]);return xs.length?uline(u[0])+draw(xs):''}).join('')
// the workbook articles read out loud: one card per unit, a round play button for each
const reads=(rs,plain)=>'<section class="reads'+(plain?' plain':'')+'">'+(plain?'':'<header class=readhead><h3>\ud83d\udcd6 Read along with your workbook</h3><p>Press play to hear the article read out loud.</p></header>')+'<ul>'+rs.map(r=>'<li><button class=rdplay onclick="rdToggle(this)" aria-label="Play '+r[1]+'"></button><div class=rdt><b>'+r[1]+'</b><input type=range min=0 max=1000 value=0 step=1 aria-label="Move through '+r[1]+'" oninput="rdSeek(this)"></div><time data-len="'+r[3]+'">'+r[3]+'</time><audio preload=none src="audio/'+encodeURIComponent('Scripture - '+r[0]+' Audio - '+r[2]+'.mp3')+'"></audio></li>').join('')+'</ul></section>'
function rdToggle(b){const li=b.closest('li'),x=li.querySelector('audio'),tm=li.querySelector('time'),bar=li.querySelector('input'),name=li.querySelector('b').textContent,mmss=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0')
if(!x.dataset.on){x.dataset.on=1
const show=()=>{li.classList.toggle('playing',!x.paused);b.setAttribute('aria-label',(x.paused?'Play ':'Pause ')+name)}
x.onplay=()=>{document.querySelectorAll('audio,video').forEach(o=>{if(o!==x)o.pause()});li.classList.add('started');show()};x.onpause=show
x.ontimeupdate=()=>{if(!x.duration)return;const p=x.currentTime/x.duration;bar.value=p*1000;bar.style.setProperty('--p',p*100+'%');tm.textContent=mmss(x.currentTime)+' / '+tm.dataset.len}
x.onended=()=>{x.currentTime=0;li.classList.remove('started','playing');tm.textContent=tm.dataset.len}}
if(x.paused)x.play().catch(()=>{});else x.pause()}
function rdSeek(bar){const x=bar.closest('li').querySelector('audio');if(x.duration)x.currentTime=bar.value/1000*x.duration}
const unitGrid=()=>'<div id=cards class=units>'+units.map(unitCard).join('')+'</div>'
function unitPage(n){const u=units.find(x=>x[0]===n);if(!u)return location.replace('units.html');const [,t,d,img,eps]=u,gs=games.map((g,i)=>[g,i]).filter(([g,i])=>gUnit(i)===n),rs=readings.filter(x=>+x[0][5]===n),ss=songs.filter(x=>x[0]===n)
document.title='Unit '+n+': '+t+' | Exploring Scripture'
let h='<div class=bar style="justify-content:flex-start"><a href=units.html>← All units</a></div><div class=hero><article><small>Exploring Scripture workbook · Unit '+n+'</small><h2>'+t+'</h2><p>'+d+'</p>'+(n>2?'<a class=secondary href="units.html?u='+(n-1)+'">← Unit '+(n-1)+'</a>':'')+(n<8?'<a class=cta href="units.html?u='+(n+1)+'">Unit '+(n+1)+' →</a>':'')+'</article>'+pic(img)+'</div>'
const sec=(title,body)=>'<section class=unitsec><h2>'+title+'</h2>'+body+'</section>'
if(eps.length)h+=sec('Episodes','<div id=cards>'+eps.map(k=>{const e=episodes[k-1];return '<a class=card href="videos.html?ep='+k+'"><section>'+pic(e[0])+'</section><article><h3>'+e[1]+'</h3><p>'+e[2]+'</p><strong>Watch →</strong></article></a>'}).join('')+'</div>')
if(rs.length)h+=reads(rs)
if(gs.length)h+=sec('Games','<div id=cards>'+gs.map(([[name,l,im,ds],i])=>'<a class=card href="'+links[i]+'"><section>'+pic(im)+'</section><article><small>'+tag(i)+'</small><h3>'+name+'</h3><p>'+ds+'</p><strong>Play now →</strong></article></a>').join('')+'</div>')
if(ss.length)h+=sec('Songs','<div class=songs>'+ss.map(s=>'<div class=song>'+(s[3].endsWith('.mp4')?'<video controls playsinline preload=none poster="'+s[3].replace('.mp4','.webp')+'" src="'+s[3]+'"></video>':'<audio controls preload=none src="'+s[3]+'"></audio>')+'<h3>'+s[1]+'</h3><p>'+s[2]+'</p><a class=secondary download href="'+s[4]+'">Download lyric sheet</a></div>').join('')+'</div>')
if(n===3)h+=sec('Literary tools','<p>The Biblical Catective\u2019s tools for interpreting Scripture.</p><a class=cta href=tools.html>Open the literary tools →</a>')
if(!eps.length&&!rs.length&&!gs.length&&!ss.length)h+=sec('Coming soon','<p>Episodes, games and songs for this unit are on the way. For now, use your workbook for Unit '+n+'.</p>')
main.innerHTML=h}
if(!game)document.body.classList.add('catcursor')
function render(){if(id===19&&+new URLSearchParams(location.search).get('ep'))id=20;document.title='Exploring Scripture';main.className='';main.innerHTML=''
if(game){document.title=game[0]+' | Exploring Scripture';main.className='play';start(arr(game[4]).find(i=>!saves[id]?.includes(i))??0)}
else if(id<19){
 main.innerHTML=(id===17?'<div class=hero><article><small>The Jacobs Theology Show</small><h1>Exploring<br>Scripture</h1><p>Join the Biblical Catective, Brandon and Alice on a journey through faith, reason and God’s story.</p></article>'+pic('cat_detective','The Biblical Catective')+'</div>'+'<div class="cardgrid five">'+[['videos.html','Watch','The animated show, right here on the site.','cat_video3'],['listen.html','Listen','The podcast, and the workbook articles read out loud.','cat_podcast'],['tools.html','Tools','The Biblical Catective\u2019s literary tools.','cat_builder'],['music.html','Music','Songs and music videos with lyric sheets.','catsinging'],['games.html','Games','Play a game for each unit of the course.','cat_computer']].map(([h,t,d,im])=>'<a class=card href='+h+'><section>'+pic(im)+'</section><article><h3>'+t+'</h3><p>'+d+'</p><strong>Open \u2192</strong></article></a>').join('')+'</div>':'')+(id===17?'':'<div class=heading><div><small>Exploring Scripture</small><h2>Games Hub</h2></div><b>'+games.length+' games</b></div><p>Games are grouped by course unit.</p><div id=gamesbyunit></div><p class=soon>More to come!</p>');if(id===18)cards()
}else if(id===23){const u=+new URLSearchParams(location.search).get('u');if(u)unitPage(u);else main.innerHTML='<div class=heading><div><small>Follow along with your workbook</small><h2>Units</h2></div></div><p>Pick the unit you\u2019re on in your workbook to find its episodes, articles, games and songs.</p>'+unitGrid()}
else if(id===24)main.innerHTML='<div class=hero><article><small>The Jacobs Theology Show</small><h2>Songs and music videos</h2><p>Sing along with the Biblical Catective. Each song goes with a unit of the course, and every one has a printable lyric sheet.</p></article>'+pic('catsinging')+'</div>'+[2,3].map(n=>'<section class=unitsec>'+uline(n)+'<div class=songs>'+songs.filter(s=>s[0]===n).map(s=>'<div class=song>'+(s[3].endsWith('.mp4')?'<video controls playsinline preload=none poster="'+s[3].replace('.mp4','.webp')+'" src="'+s[3]+'"></video>':'<audio controls preload=none src="'+s[3]+'"></audio>')+'<h3>'+s[1]+'</h3><p>'+s[2]+'</p><a class=secondary download href="'+s[4]+'">Download lyric sheet</a></div>').join('')+'</div></section>').join('')+'<p class=soon>More to come!</p>'
else if(id===19){main.innerHTML='<div class=hero><article><small>The Jacobs Theology Show</small><h2>Listen to the podcast</h2><p>Take Brandon, Alice and the Biblical Catective with you. The show is free on these apps.</p><a class=cta href="https://open.spotify.com/show/1XDqkSTiEj7gAdRh7bZx8J">Listen on Spotify \u2197</a><a class=secondary href="https://podcasts.apple.com/us/podcast/the-jacobs-theology-show/id1825152816">Listen on Apple Podcasts \u2197</a></article>'+pic('cat_podcast','The Biblical Catective at the microphone')+'</div><div class="layerhead withpic" id=articles>'+pic('cat_reading','The Biblical Catective reading a book')+'<div><small>Exploring Scripture workbook</small><h2>Listen to the articles</h2><p>Press play to hear an article from your workbook read out loud, right here on the site.</p></div></div>'+units.map(u=>{const rs=readings.filter(r=>+r[0][5]===u[0]);return rs.length?uline(u[0])+reads(rs,1):''}).join('')+'<p class=soon>More to come!</p>'}
// old addresses: an episode link goes to its video, anything else to the Listen page
else if(id===20){const n=+new URLSearchParams(location.search).get('ep');location.replace(n>=1&&n<=animated.length?'videos.html?ep='+n:'listen.html'+(/articles/.test(location.pathname)?'#articles':''))}
else if(id===21){const ep=(n,t)=>'<a href="videos.html?ep='+n+'">\ud83c\udfac Episode '+n+': '+t+'</a>',gm=(k)=>'<a href="'+links[k]+'">\ud83c\udfae '+games[k][0]+'</a>'
const tool=(img,name,q,def,ex,more)=>'<div class=tool><button class=toolimg onclick="zoom(\''+img+'\',this.dataset.t)" data-t="'+name+'" aria-label="Open '+name+' full size">'+pic(img,name)+'<span>\u2922 Full size</span></button><article><h3>'+name+'</h3><p class=q>\u201c'+q+'\u201d</p><p>'+def+'</p><p class=ex><b>Try it:</b> '+ex+'</p><div class=more>'+more.join('')+'</div></article></div>'
const quiz=[['You want to know what was going on in the city of Corinth when St. Paul wrote his letters to the Christians there.','Historical Criticism'],['You notice that Psalm 23 is a poem, so \u201cThe Lord is my shepherd\u201d is not a report about sheep farming.','Genre Criticism'],['You notice Genesis tells the creation story twice, using different names for God, and wonder whether two older accounts were woven together.','Source Criticism'],['You read the Israelites crossing the Red Sea as a foreshadowing of Christian Baptism.','Allegorical Criticism']],opts=['Historical Criticism','Genre Criticism','Source Criticism','Allegorical Criticism']
main.innerHTML='<div class=hero><article><small>Exploring Scripture</small><h2>Literary Tools for Biblical Interpretive Analysis</h2><p>An expert is nothing without their tools!</p></article>'+pic('cat_builder','The Catective, ready to work')+'</div><blockquote class=dv>\u201cSince God speaks in Sacred Scripture through men in human fashion, the interpreter of Sacred Scripture, in order to see clearly what God wanted to communicate to us, should carefully investigate what meaning the sacred writers really intended, and what God wanted to manifest by means of their words.\u201d<cite>\u2014 Dei Verbum, \u00a712</cite><span class=dvcat><picture><source media="(prefers-reduced-motion: reduce)" srcset="art/cat_thinking_still.webp"><img src="art/cat_thinking.webp" width=380 height=425 alt="The Catective rubbing his chin"></picture><svg class=dvthink viewBox="0 0 440 214" role="img" aria-label="The Catective is thinking: Investigate you say..."><g fill="#3a2015"><circle cx="118" cy="92" r="57"/><circle cx="172" cy="58" r="55"/><circle cx="246" cy="46" r="57"/><circle cx="322" cy="54" r="55"/><circle cx="382" cy="84" r="55"/><circle cx="352" cy="122" r="51"/><circle cx="276" cy="132" r="51"/><circle cx="196" cy="132" r="51"/><circle cx="138" cy="122" r="49"/><ellipse cx="62" cy="158" rx="21" ry="17"/><ellipse cx="22" cy="190" rx="13" ry="11"/></g><g fill="#fff"><circle cx="118" cy="92" r="52"/><circle cx="172" cy="58" r="50"/><circle cx="246" cy="46" r="52"/><circle cx="322" cy="54" r="50"/><circle cx="382" cy="84" r="50"/><circle cx="352" cy="122" r="46"/><circle cx="276" cy="132" r="46"/><circle cx="196" cy="132" r="46"/><circle cx="138" cy="122" r="44"/><path d="M120 60h260v70H130z"/><ellipse cx="62" cy="158" rx="16" ry="12"/><ellipse cx="22" cy="190" rx="8.5" ry="6.5"/></g><text x="250" y="86" text-anchor="middle">Investigate</text><text x="250" y="129" text-anchor="middle">you say...</text></svg></span></blockquote>'
+'<section class=layers>'+tool('three-layers','The Three Layers of Sacred Scripture','What does this passage really mean?','Sacred Scripture has three layers of meaning. <b>(1) The text itself</b> (natural): the words on the page as written, the surface starting point for all interpretation. <b>(2) The human author\u2019s intended meaning</b> (natural): what the human biblical writer sought to communicate to their original audience, uncovered through historical, genre and source criticism. <b>(3) The Holy Spirit\u2019s intended meaning</b> (supernatural): the deeper divine meaning intended by God, uncovered through theological allegorical criticism in light of the full witness of Scripture and Sacred Tradition.','Read a verse, then ask what it says, what its human author meant by it, and what God is saying through it.',[ep(8,'How to Interpret the Bible')])+'</section>'
+'<div class="layerhead withpic">'+pic('cat_detective','The Catective investigating')+'<div><small>Tools for Layer 2</small><h2>Finding the human author\u2019s meaning</h2><p>These three tools help you understand what the person who wrote the text meant to say to his first readers.</p></div></div><div class=tools>'
+tool('Historical_Criticism','Historical Criticism','Who wrote this, when, and for whom?','The literary tool of understanding writing in the historical, cultural, and biographical context of the author, as a means of \u201cgetting at\u201d the intended meaning of their text.','Knowing that Paul wrote to a real church with real arguments helps explain why 1 Corinthians spends so long on divisions in the community.',[ep(9,'Literary Tools for Biblical Interpretation')])
+tool('Genre_Criticism','Genre Criticism','What kind of writing is this?','The literary tool of understanding writing in the context of the literary genre and conventions in which an author composed a text, as a means of \u201cgetting at\u201d the intended meaning of their text.','Psalm 23 is poetry, so \u201cthe Lord is my shepherd\u201d is an image about God\u2019s care, not a job description.',[ep(10,'Genre Criticism'),'<a href="listen.html#articles">\ud83d\udcd6 Listen to the article: Genre Criticism</a>'])
+tool('Source_Criticism','Source Criticism','What older sources was this woven from?','The literary tool of understanding writing in the context of the original and independent sources that went into the composite text as we see it today, as a means of \u201cgetting at\u201d the intended meaning of the text.','Genesis 1 and Genesis 2 tell creation in two different ways. Source criticism asks whether two older accounts were placed side by side.',[ep(17,'Two Creation Accounts in Genesis? Part 2'),gm(13),gm(14)])
+'</div><div class="layerhead withpic">'+pic('cat_church','The Catective praying in church')+'<div><small>Tools for Layer 3</small><h2>Finding the Holy Spirit\u2019s meaning</h2><p>This tool reads a passage in light of all of Scripture and Tradition.</p></div></div><div class=tools>'
+tool('Allegorical_Criticism','(Theological) Allegorical Criticism','What is God revealing through this, in light of Christ?','The (theological) literary tool of understanding divinely inspired writing in the context of the full body of divinely inspired texts and tradition, the canonical context, as a means of \u201cgetting at\u201d the divinely intended meaning of the text.','The crossing of the Red Sea is a defining moment in Israel\u2019s story of freedom, and the Church also reads it as a sign pointing to Baptism (CCC 1221).',[])+'</div><section class=practice><h2>Practice with the tools</h2><p>Play the Literary Tools games:</p><div class=more>'+gm(5)+gm(15)+'</div><h3>Quick check: which tool would you use?</h3>'+quiz.map(([s,ans],k)=>'<div class=qz><p>'+(k+1)+'. '+s+'</p><div>'+opts.map(o=>'<button onclick="check(this,'+(o===ans)+')">'+o.replace(' Criticism','')+'</button>').join('')+'</div><span role=status></span></div>').join('')+'</section><div id=lightbox onclick="this.className=\'\'"><figure><img alt=""><figcaption></figcaption></figure><button aria-label="Close">\u2715</button></div>'}
else if(id===25){const two=k=>String(k).padStart(2,'0'),src=k=>'video/animated/'+encodeURIComponent('Episode '+two(k)+' Animated.mp4')+'?v=81',poster=k=>'video/animated/poster-'+two(k)+'.webp?v=39',last=animated.length,n=+new URLSearchParams(location.search).get('ep')
if(n>=1&&n<=last){const e=episodes[n-1];document.title=e[1]+' | Exploring Scripture'
main.innerHTML='<div class="bar watchbar"><a href=videos.html>\u2190 All videos</a><button id=capbtn onclick="capToggle()"></button></div><div class=watch><video controls autoplay playsinline preload=metadata poster="'+poster(n)+'" src="'+src(n)+'"></video><div class=capstrip aria-hidden=true><p></p></div><article><h2>'+e[1]+'</h2><p>'+e[2]+'</p><div class=epnav>'+(n>1?'<a class=secondary href="videos.html?ep='+(n-1)+'">\u2190 Previous</a>':'')+(n<last?'<a class=cta href="videos.html?ep='+(n+1)+'">Next video \u2192</a>':'')+'<a class=secondary download href="'+tr(n)+'">\ud83d\udcc4 Transcript</a><a class=secondary download href="'+src(n)+'">\u2b07 Download video</a></div></article></div>';capStart(n)}
else main.innerHTML='<div class=hero><article><small>The Jacobs Theology Show</small><h2>Watch the show</h2><p>Brandon, Alice and the Biblical Catective in animated episodes, grouped by course unit.</p></article>'+pic('video_trio3','Brandon, the Biblical Catective and Alice')+'</div>'+units.map(u=>{const es=u[4].filter(k=>k<=last);return es.length?uline(u[0])+'<div class=cardgrid>'+es.map(k=>'<a class="card vidcard" href="videos.html?ep='+k+'"><section><img loading=lazy src="'+poster(k)+'" alt=""><i></i><b>'+animated[k-1]+'</b></section><article><h3>'+episodes[k-1][1]+'</h3></article></a>').join('')+'</div>':''}).join('')+'<p class=soon>More to come!</p>'}
else main.innerHTML='<div class=hero><article><small>The Jacobs Theology Show</small><h2>Contact the show</h2><a class=cta href="mailto:jacobstheologyshow@gmail.com">jacobstheologyshow@gmail.com</a></article><img class=portrait src="host.webp" alt="A friendly cartoon man waving hello"></div>'
}
render()

function zoom(img,t){const l=document.getElementById('lightbox');l.querySelector('img').src=img+'.webp';l.querySelector('img').alt=t;l.querySelector('figcaption').textContent=t;l.className='open'}
function check(b,ok){quizSound(ok?3:5);const q=b.closest('.qz');q.querySelectorAll('button').forEach(x=>x.classList.remove('right','wrong'));b.classList.add(ok?'right':'wrong');q.querySelector('[role=status]').textContent=ok?'✔ Correct!':'Not quite — try another tool.'}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const l=document.getElementById('lightbox');if(l)l.className=''}})
// The site itself is quiet. Only two sounds are left, both on purpose: right/wrong on the practice questions, and "Howdy!" on the email link
let clickBusy=false
const quizClips={}
function quizSound(n){Object.values(quizClips).forEach(c=>c.pause());const x=quizClips[n]=quizClips[n]||new Audio('sfx/click'+n+'.mp3');x.volume=.8;clickBusy=true;x.onended=x.onerror=()=>{clickBusy=false};x.currentTime=0;x.play().catch(()=>{clickBusy=false})}
const pages={'':17,'index.html':17,'units.html':23,'games.html':18,'listen.html':19,'tools.html':21,'contact.html':22,'music.html':24,'videos.html':25}

function howdy(){if(clickBusy)return;const s=window.speechSynthesis;if(!s)return;const vs=s.getVoices().filter(v=>/^en/i.test(v.lang)),v=vs.find(v=>/david|guy|daniel|alex|fred|mark|male|george|james|ryan|aaron/i.test(v.name)&&!/female|zira|susan|samantha|karen|hazel|aria|jenny/i.test(v.name))||vs[0];const u=new SpeechSynthesisUtterance('Howdy!');if(v)u.voice=v;u.rate=.95;u.pitch=.8;clickBusy=true;u.onend=u.onerror=()=>clickBusy=false;s.cancel();s.speak(u);setTimeout(()=>clickBusy=false,2500)}
try{speechSynthesis.getVoices();speechSynthesis.onvoiceschanged=()=>speechSynthesis.getVoices()}catch{}
function go(url,push){const u=new URL(url,location.href),p=u.pathname.split('/').pop();id=pages[p];game=undefined;if(push)history.pushState({},'',u.href);document.body.dataset.page=id;drawHeader();render();if(u.hash&&document.querySelector(u.hash))document.querySelector(u.hash).scrollIntoView();else scrollTo(0,0)}
if(!game){
 drawHeader()
 addEventListener('popstate',()=>go(location.href,false))
 document.addEventListener('click',e=>{
  const a=e.target.closest('a[href]');if(!a||a.closest('audio,video,#lightbox,.qz,#capbtn,.reads'))return
  const h=a.getAttribute('href');if(h.startsWith('mailto:')){const im=document.querySelector('.portrait');if(im){im.classList.remove('spin');void im.offsetWidth;im.classList.add('spin')}return howdy()}
  if(h.startsWith('#'))return
   let u;try{u=new URL(a.href)}catch{return}
   const p=u.pathname.split('/').pop()
   // pages of this site switch in place, anything else (games, files, other sites) opens normally
   if(u.origin===location.origin&&u.pathname.replace(/[^/]*$/,'')===location.pathname.replace(/[^/]*$/,'')&&p in pages&&!a.target&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!a.hasAttribute('download')){e.preventDefault();go(u.href,true)}
 },true)
}
// Captions under the animated episodes: one line at a time, the spoken word lit up, with an on/off button
var capOn,capTrack
function capShow(){if(capOn===undefined){capOn=false;try{capOn=localStorage.getItem('captions')==='on'}catch(e){}}const b=document.getElementById('capbtn'),w=document.querySelector('.watch');if(!b||!w)return;w.classList.toggle('nocaps',!capOn);b.textContent='Captions: '+(capOn?'On':'Off');b.className=capOn?'on':'';b.setAttribute('aria-pressed',capOn)}
function capToggle(){capOn=!capOn;try{localStorage.setItem('captions',capOn?'on':'off')}catch(e){}capShow();capTrack()}
async function capStart(n){capShow();const v=document.querySelector('.watch video'),line=document.querySelector('.capstrip p');let L=[];capTrack=()=>{}
try{L=await(await fetch('video/animated/captions-'+String(n).padStart(2,'0')+'.json?v=33')).json()}catch(e){return}
if(!v.isConnected)return
// full screen shows only the video, so there the browser's own captions take over
const tr=v.addTextTrack('captions','English','en');tr.mode='hidden';const Cue=window.VTTCue;if(Cue)L.forEach(l=>tr.addCue(new Cue(l[0],l[1],l[3].map(w=>w[0]).join(' '))))
let full=false;capTrack=()=>{tr.mode=full&&capOn?'showing':'hidden'}
const fs=()=>{full=(document.fullscreenElement||document.webkitFullscreenElement)===v;capTrack()};v.addEventListener('fullscreenchange',fs);v.addEventListener('webkitfullscreenchange',fs);v.addEventListener('webkitbeginfullscreen',()=>{full=true;capTrack()});v.addEventListener('webkitendfullscreen',()=>{full=false;capTrack()})
let cur=-1,word=-1
const draw=()=>{const t=v.currentTime,i=L.findIndex(l=>t>=l[0]&&t<l[1]);if(i!==cur){cur=i;word=-1;line.textContent='';if(i>=0){const l=L[i];line.className='sp'+l[2];l[3].forEach((w,k)=>{const s=document.createElement('span');s.textContent=w[0];line.append(s,' ')})}}
if(cur>=0){const ws=L[cur][3];let k=0;ws.forEach((w,j)=>{if(w[1]-.05<=t)k=j});if(k!==word){word=k;[...line.children].forEach((s,j)=>s.className=j===k?'now':j<k?'said':'')}}}
const loop=()=>{if(!v.isConnected)return;draw();if(!v.paused&&!v.ended)requestAnimationFrame(loop)}
v.addEventListener('play',loop);v.addEventListener('seeked',draw);v.addEventListener('timeupdate',draw);loop()}
