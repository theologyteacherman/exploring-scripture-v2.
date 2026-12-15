function puzzle(g,l){
const board=$('#board'),mission=$('#mission'),show=s=>board.innerHTML=s,task=s=>mission.innerHTML=s,
row=(a,n=3)=>'<div class="grid n'+n+'">'+a.join('')+'</div>',key=(s,i,c='')=>btn(s,'act('+i+')',c),fail=s=>note(s,false),
mix=a=>{let b=shuffle(a);if(b.join()==a.join())b.push(b.shift());return b}
let sel=-1,done=[],idx=0,deck,answer
if(g===2){
const branches=[
['Philosophy','Science|Theology','Natural science|Social science|Revealed theology','Physics|Religious studies|Christian theology'],
['Theology','Judaism|Christianity|Islam','Tanakh|Christian Bible|Qur’an','Torah in the Tanakh|Gospels|Surahs'],
['Philosophy','Science|Theology','Social science|Christian theology','Religious studies|Catholic theology|Protestant theology']
][l].map(s=>s.split('|'))
let paths=[[[0,0],[0,0,1],[0,1,2]],[[0,0,0],[0,1,2],[0,1,2]],[[0,0],[0,1],[0,1,1]]][l]
let clues=[['Study matter through measurement','Study religion as a social phenomenon','Reason from faith in Christ'],['Trace the Torah through the Jewish canon','Find the tradition centered on Jesus','Trace the Qur’an back to its tradition'],['Describe worship using interviews','Receive Scripture and Sacred Tradition within the Church','Follow the Reformation branch']][l]
let route=[0],orders=branches.map(a=>shuffle(arr(a.length)))
draw=()=>{task(clues[idx]+'. Grow one branch at a time from the root.');show('<b>'+idx+' / 3 branches</b>'+branches.map((b,d)=>d>route.length?'':'<div class=branch>'+orders[d].map(j=>key(b[j],j,route[d]===j?'ok':d===route.length?'':'dim')).join('')+'</div>').join('')+btn('Prune last branch','act(-1)'))}
act=i=>{if(i<0){if(route.length>1)route.pop();return draw()}
let d=route.length;if(i>=branches[d].length)return;if(paths[d-1][i]!==route[d-1])return fail('That branch grows from '+branches[d-1][paths[d-1][i]]+'. Prune or choose a different branch.')
route.push(i);if(d===3){if(i!==idx){route=[0];draw();return fail('A valid path, but to a different destination. Trace the clue again.')}
done.push(route.map((j,d)=>branches[d][j]).join(' → '));if(++idx===3)return win(done.join(' • '));route=[0];note(done[done.length-1])}
draw()}
}else if(g===3){
const shelves=['Pentateuch|Genesis|Exodus|Leviticus|Numbers|Deuteronomy','Historical books I|Joshua|Judges|Ruth|1 Samuel|2 Samuel|1 Kings|2 Kings|1 Chronicles|2 Chronicles','Historical books II|Ezra|Nehemiah|Tobit|Judith|Esther|1 Maccabees|2 Maccabees','Wisdom|Job|Psalms|Proverbs|Ecclesiastes|Song of Songs|Wisdom|Sirach','Prophets I|Isaiah|Jeremiah|Lamentations|Baruch|Ezekiel|Daniel','Prophets II|Hosea|Joel|Amos|Obadiah|Jonah|Micah|Nahum|Habakkuk|Zephaniah|Haggai|Zechariah|Malachi','Gospels and Acts|Matthew|Mark|Luke|John|Acts','Letters I|Romans|1 Corinthians|2 Corinthians|Galatians|Ephesians|Philippians|Colossians|1 Thessalonians|2 Thessalonians|1 Timothy|2 Timothy|Titus|Philemon','Letters II and Revelation|Hebrews|James|1 Peter|2 Peter|1 John|2 John|3 John|Jude|Revelation']
let [title,...books]=shelves[l].split('|'),queue=mix(arr(books.length)),shelf=[queue.pop()]
task(title+' · Insert each book at the correct + in Catholic Bible order.')
draw=()=>show('<h3>Place '+books[queue[queue.length-1]]+'</h3><div class=shelf>'+[...shelf,null].map((x,i)=>key('+',i,'gold')+(x==null?'':'<span>'+books[x]+'</span>')).join('')+'</div><p>'+shelf.length+' of '+books.length+' shelved</p>'+key('Show one neighbor',-1))
act=i=>{let x=queue[queue.length-1];if(i<0)return note(x?books[x]+' follows '+books[x-1]+'.':books[x]+' begins this shelf.')
if(shelf[i-1]>x||shelf[i]<x)return fail(books[x]+(shelf[i-1]>x?' comes before '+books[shelf[i-1]]:' comes after '+books[shelf[i]])+'.')
shelf.splice(i,0,queue.pop());if(!queue.length)return win(title+' · '+books.join(' → ')+'. The Catholic Bible contains 46 Old Testament and 27 New Testament books.');draw();note('In order!')}
}else if(g===4){
let acts=['Creation','The Falls','The Formation of the People Israel','The Life of Jesus Christ','The Church'],labels=[acts,['Genesis opens','The serpent in Genesis 3','Abram’s call in Genesis 12','Matthew opens','Acts opens'],['God gives existence','Sin fractures communion','A people called to bless all families','Christ announces the Kingdom','The Spirit sends witnesses']][l]
deck=mix(arr(5));task('God’s Theo-Drama · Swap two captions to align them with the scenes in order. Then check the timeline.')
draw=()=>show(row(deck.map((x,i)=>'<div>'+pic('act'+i,acts[i])+'<small>Act '+(i+1)+(l?' · '+acts[i]:'')+'</small>'+key(labels[x],i,sel===i?'gold':done.includes(i)?'ok':'')+'</div>'),5)+key('Check timeline',5,'gold'))
act=i=>{if(i===5){done=deck.filter((x,j)=>x===j);if(done.length===5)return win('The first three acts all begin in Genesis. The story of Israel runs to Matthew, and the Church’s act stretches from Acts through Revelation.');draw();return fail(done.length+' aligned. '+['Creation precedes the serpent.','The Falls lead up to Abram’s call.','Israel’s story begins with Abram’s call.','The Gospels tell the life of Christ.','Acts opens the story of the Church.'][deck.findIndex((x,j)=>x!==j)])}
if(sel<0)sel=i;else{[deck[sel],deck[i]]=[deck[i],deck[sel]];sel=-1;done=[]}draw()}
}else if(g===5){
let [passage,clues,result]=[
['Genesis 1 · Why does the sun appear so late?',['Babylonian worship of celestial bodies','Days 1 and 4 mirror each other','',''],'The ordered week places the lights within creation. They serve God’s purposes.'],
['Genesis 1–2 · Why tell creation twice?',['','A patterned week gives way to a garden narrative','Two accounts with different sequences and divine names',''],'Distinct traditions and literary forms can illuminate complementary theological truths.'],
['Exodus 14 · What does the sea crossing mean?',['Flight from slavery in Egypt','','','Passage through water prefigures Baptism'],'A Christian spiritual reading builds on Israel’s deliverance. See 1 Corinthians 10:1–2.'],
['Psalm 23 · How can the Lord be a shepherd?',['','A poem uses metaphor and parallel lines','','Christ calls himself the Good Shepherd in John 10'],'The poem expresses trust. A Christian reading connects the shepherd image with Jesus.']
][l],tools=['Historical','Genre','Source','Allegorical'],defs=['Reconstruct the author’s world','Read conventions and form','Compare underlying traditions','Read in light of Christ'],order=shuffle(arr(4))
task(passage+'. Build a two-lens reading. Select a lens, then investigate the evidence it can explain.')
let evidence=shuffle(arr(4).filter(i=>clues[i]))
draw=()=>show(row(order.map(i=>key(tools[i]+'<em>'+defs[i]+'</em>',i,done.includes(i)?'ok':sel===i?'gold':'')),2)+'<h3>Evidence</h3>'+row(evidence.map(i=>key((done.includes(i)?tools[i]+' ✓ · ':'')+clues[i],i+4,done.includes(i)?'ok':'')),2))
act=i=>{if(i<4){sel=i;return draw()}if(sel<0)return fail('Select a lens first.');if(i-4!==sel)return fail(tools[sel]+' criticism asks you to '+defs[sel].toLowerCase()+'. Try another lens.');if(!done.includes(sel))done.push(sel);if(done.length===2)return win(result);sel=-1;draw();note('One connection made. Find its partner.')}
}else if(g===6){
let a=['Light','Sky and sea','Dry land and plants'],b=['Sun, moon, stars','Birds and fish','Animals and humans'],r=[1,2,1].map((x,i)=>[[1,2,0],[2,1,2],[1,1,2]][l][i])
if(l===0)r[2]=0
task('Align the columns in day order. Rotate a row with ↻. '+['The day numbers stay fixed.','Move all three rows.','Each turn also moves the next row. The last row moves alone.'][l])
draw=()=>show(['Forming','Filling','Day pairs'].map((t,i)=>'<div class=ring>'+arr(3).map(j=>'<span>'+[a,b,['1 + 4','2 + 5','3 + 6']][i][(j+r[i])%3]+'</span>').join('')+(i===2&&!l?'<b>Fixed</b>':key(t+' ↻',i))+'</div>').join('')+'<h3>Day 7 · Sabbath</h3>'+key('Seal the week',3,'gold'))
act=i=>{if(i===3){if(!r.some(Boolean))return win('God forms realms, fills them, then blesses the seventh day. The literary structure invites us to see purpose and order.');return fail(['Light begins the forming row.','The luminaries fill the first realm.','Begin with days 1 and 4.'][r.findIndex(Boolean)])}r[i]=(r[i]+1)%3;if(l===2&&i<2)r[i+1]=(r[i+1]+1)%3;draw()}
}else if(g===7){
let days=['Light','Sky and sea','Land and plants','Heavenly lights','Birds and fish','Animals and humans','Sabbath'],ids=[arr(3),[3,4,5,6],arr(7)][l],flipped=[]
deck=shuffle([...ids,...ids.map(i=>i+7)]);task('Uncover a day and its creation partner. Study misses before turning another tile.')
draw=()=>show(row(deck.map((x,i)=>key(done.includes(x%7)||flipped.includes(i)?x<7?'Day '+(x+1):days[x-7]:'✦ '+(i+1),i,done.includes(x%7)?'ok':flipped.includes(i)?'gold':'back')),l===0?3:4)+'<p>'+moves+' turns · '+done.length+' / '+ids.length+' pairs</p>')
act=i=>{if(done.includes(deck[i]%7))return;if(flipped.length===2)flipped=[];if(flipped.includes(i))return;flipped.push(i)
if(flipped.length===2){moves++;let x=deck[i]%7;if(x===deck[flipped[0]]%7){done.push(x);flipped=[];note('Day '+(x+1)+' · '+days[x]);if(done.length===ids.length)return win(ids.map(j=>(j+1)+' · '+days[j]).join(' / '))}else fail('Remember these positions. Turn another tile.')}draw()}
}else if(g===10){
let n=l+2,img=['level1','helping_cross_street','jesus'][l],r=arr(n*n).map(()=>Math.floor(Math.random()*4)),preview=false
r[0]=1
task(['The Creator grounds the moral order.','Love your neighbor as yourself (Gal 5:14).','Jesus shows us how to live in love.'][l]+' Rotate each tile upright. '+(l?'Turns also rotate the tile on the right. Work left to right.':''))
draw=()=>show('<div class=mosaic style="--n:'+n+'">'+r.map((v,i)=>'<button aria-label="Rotate tile '+(i+1)+'" onclick="act('+i+')" style="background-image:url('+img+'.webp);background-position:'+i%(n)*100/(n-1)+'% '+Math.floor(i/n)*100/(n-1)+'%;transform:rotate('+(preview?0:v*90)+'deg)"></button>').join('')+'</div>'+key(preview?'Back to puzzle':'View original',-1)+key('Hint',-2)+' '+moves+' turns')
act=i=>{if(i===-1){preview=!preview;return draw()}if(i===-2)return note('Tile '+(r.findIndex(x=>x%4)+1)+' needs another turn.');if(preview)return; moves++;r[i]++;if(l&&i%n<n-1)r[i+1]++;let tiles=board.querySelectorAll('.mosaic button');tiles.forEach((e,j)=>e.style.transform='rotate('+r[j]*90+'deg)');tiles[0].parentElement.nextSibling.nextSibling.nextSibling.textContent=' '+moves+' turns'
if(r.every(x=>!(x%4))){act=()=>{};let t=setTimeout(()=>win(['Freedom lets us choose the good. We cannot invent good and evil for ourselves.','The law of love takes shape in concrete acts of care.','Christ draws us into a restored relationship with God and neighbor.'][l]),600);stop=()=>clearTimeout(t)}}
}else if(g===13){
let events=[
['Campusminister','Chapel','Sit with a grieving friend','Presence can proclaim God’s goodness.'],
['Coach2','Gym','Speak up for a mocked player','Every player has dignity.'],
['Labdirector','Lab','Organize a recycling station','Stewardship protects creation.'],
['Office','Office','Recruit pantry volunteers','Service meets a community need.'],
['MusicDirector','Studio','Invite songs from different cultures','Listening welcomes diversity.'],
['Cafeteria','Lunch','Welcome a new classmate','An invitation builds community.'],
['STEMMentor','Workshop','Help a team learn from a failed design','Reflection supports lifelong learning.']]
let ids=[[0,1,5],[2,3,4,6],arr(7)][l],order=shuffle(ids),agenda=shuffle(ids),budget=ids.length+Math.max(0,Math.floor((ids.length-1)/2)-1),plan=[]
task('Build a service route. Match each Hallmark to a stop in order. Changing floors costs one extra period. Choose when to use your one free elevator ride.')
let floors=Object.fromEntries(agenda.map((v,i)=>[v,Math.floor(i/2)%2])),lift=false,used=false
draw=()=>show('<p><b>'+budget+' periods left · Stop '+(plan.length+1)+' / '+ids.length+'</b><br>'+HALLMARKS[agenda[plan.length]]+'</p>'+row(order.map(i=>key(pic(events[i][0])+'<em>'+events[i][1]+' · Floor '+(floors[i]+1)+'</em>'+events[i][2],i,plan.includes(i)?'ok':'npc')),4)+(used?'Elevator used':key(lift?'Elevator ready ✓':'Reserve elevator',-1,lift?'gold':''))+key('Undo stop',-2))
act=i=>{if(i===-1){lift=!lift;return draw()}if(i===-2){if(plan.length){let j=plan.pop();budget+=j.cost;if(j.lift)used=false}return draw()}
if(i!==agenda[plan.length])return fail(events[i][3]+' Find the closest fit for this Hallmark.')
let change=plan.length>0&&floors[i]!==floors[plan[plan.length-1].id],cost=1+Number(change&&!lift)
if(budget<cost)return fail('Undo a stop and save a period on a floor change.')
plan.push({id:i,cost,lift:change&&lift});if(change&&lift){used=true;lift=false}budget-=cost
if(plan.length===ids.length)return win(plan.map(x=>events[x.id][3]).join(' '));draw();note(events[i][3])}
}else{
const names=['J · Yahwist','E · Elohist','D · Deuteronomist','P · Priestly'],info=[['YHWH, humanlike imagery','A garden and a God who walks','Southern setting, Judah'],['Elohim, indirect encounters','Dreams or angelic messengers','Northern Israel'],['Covenant and law','One central sanctuary','Moses addresses Israel'],['Ritual and genealogy','Ordered days and Sabbath','Priestly concern for holiness']]
let solution=mix(arr(4)),slots=arr(4).map(()=>-1),reveals=0
task('Classical Documentary Hypothesis · Assign each proposed source once. Select two scrolls to exchange their labels. These are scholarly models, not established authors.')
draw=()=>show(row(slots.map((x,i)=>key('<small>Scroll '+(i+1)+'</small><em>'+info[solution[i]][l]+'</em>'+(reveals>i?info[solution[i]][(l+1)%3]+'<br>':'')+(x<0?'?':names[x]),i,i===sel?'gold':done.includes(i)?'ok':'')),2)+row(names.map((s,i)=>key(s,i+4,slots.includes(i)?'dim':'')),4)+key('Reveal another clue',8)+key('Check sources',9,'gold'))
act=i=>{if(i===8){reveals=Math.min(4,reveals+1);return draw()}if(i===9){done=arr(4).filter(j=>slots[j]===solution[j]);if(done.length===4)return win(names.map((s,j)=>s+' · '+info[j][l]).join(' / '));draw();return fail(done.length+' correct. Compare vocabulary, setting and theological interests.')}
if(sel<0){if(i>=4)return fail('Pick a scroll first.');sel=i}else{let j=i<4?i:slots.indexOf(i-4),old=slots[sel];slots[sel]=i<4?slots[i]:i-4;if(j>=0&&j!==sel)slots[j]=old;sel=-1;done=[]}draw()}
}
draw()
}
