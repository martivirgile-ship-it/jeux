const $=s=>document.querySelector(s), modal=$('dialog'),play=$('#play'),mode=$('#mode'),pic=$('#solution')
const norm=s=>s.toUpperCase().replaceAll('Œ','OE').normalize('NFD').replace(/[^A-Z0-9]/g,'')
const el=(parent,tag,cls='',txt='')=>{let x=document.createElement(tag);x.className=cls;x.textContent=txt;parent.append(x);return x}
const btn=(p,label,fn)=>{let b=el(p,'button','',label);b.onclick=fn;return b}
const key='virgile-jeux-1'
let memory={},id,d,s,box,status,tab=0
try{memory=JSON.parse(localStorage.getItem(key))||{}}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify(memory))}catch{}}
function say(t){status.textContent=t;save()}
function grid(n,w){let x=el(box,'div','board');x.style.setProperty('--n',n);x.style.maxWidth=w+'px';return x}
function pos(x,i,n){x.style.gridArea=(1+Math.floor(i/n))+' / '+(i%n+1)}
function hint(t){el(box,'div','hint',t)}
function reveal(on){pic.hidden=!on;play.hidden=on;mode.textContent=on?'Revenir au jeu':'Voir le corrigé';modal.scrollTop=0}
document.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>{
 id=Number(b.dataset.id);d=games[id];tab=memory['tab'+id]||0
 $('#pdf').href=b.dataset.pdf;$('#titre').textContent=b.querySelector('.title').textContent
 modal.querySelector('p').textContent=b.dataset.note;pic.src=id+'-1.png';pic.alt='Corrigé de '+$('#titre').textContent
 reveal(false);render();modal.showModal();modal.scrollTop=0
})
mode.onclick=()=>reveal(pic.hidden)
$('#close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
function render(){
 play.replaceChildren()
 const labels=id===4?['Symboles','Cinéma','Chiffres']:id===3?['Le voilier','Mots fléchés']:[]
 if(labels.length){let bar=el(play,'div','tabs');labels.forEach((v,i)=>btn(bar,v,()=>{memory['tab'+id]=tab=i;render();save()}).setAttribute('aria-pressed',i===tab))}
 let k=id+'-'+tab;s=memory[k]??={}
 box=el(play,'div');let actions=el(play,'div','actions')
 status=el(actions,'output');status.setAttribute('aria-live','polite')
 let clear=btn(actions,'Recommencer',()=>{if(clear.textContent==='Tout effacer ?'){delete memory[k];save();render()}else{clear.textContent='Tout effacer ?';setTimeout(()=>clear.textContent='Recommencer',3000)}})
 if([0,1,7].includes(id)||id===3&&!tab)search()
 else if(id===2)maze()
 else if(id===4)sudoku()
 else if(id===6)dates()
 else if(id===8)cross()
 else clues()
}
function drag(board,start,move,finish){
 let down=false
 const hit=e=>{let x=document.elementFromPoint(e.clientX,e.clientY);return x&&board.contains(x)&&x.dataset.i!==undefined?+x.dataset.i:null}
 board.onpointerdown=e=>{if(board.classList.contains("tap"))return;let i=hit(e);if(i===null)return;e.preventDefault();board.setPointerCapture(e.pointerId);down=true;start(i)}
 board.onpointermove=e=>{let i=hit(e);if(down&&i!==null)move(i)}
 board.onpointerup=e=>{if(down)finish(hit(e));down=false}
 board.onpointercancel=()=>{down=false;finish(null)}
}
function search(){
 hint('Touchez la première puis la dernière lettre de chaque mot, ou glissez de l’une à l’autre.')
 const n=d.n,b=grid(n,n*32),cells={},words=Object.keys(d.words).sort((a,b)=>a.localeCompare(b,'fr')),list=el(box,'div','words'),found=s.found??=[]
 b.classList.add('search','shape'+id)
 const stage=el(box,'div','stage');stage.append(b)
 if(n===24){
  let zoom=btn(box,'Agrandir la grille',()=>{let on=stage.classList.toggle('zoom');zoom.textContent=on?'Taille normale':'Agrandir la grille';b.classList.toggle('tap',on)})
  box.insertBefore(zoom,stage);zoom.className='zoomLink'
 }
 const count=el(box,'div','count')
 let first=null,second=false
 Object.entries(d.grid).forEach(([i,l])=>{let x=btn(b,l,()=>{});cells[i]=x;x.dataset.i=i;pos(x,i,n);x.onclick=e=>{if(!e.detail){begin(+i);end(+i)}}})
 let tags=words.map(w=>el(list,'span','',w.replace('OE','Œ')))
 function paint(last){
  let used=new Set(found.flatMap(w=>d.words[w])),done=found.length===words.length
  for(let i in cells)cells[i].className=used.has(+i)?'found':done?'picked':''
  tags.forEach((x,i)=>x.classList.toggle('strike',found.includes(words[i])))
  if(first!=null){
   let dx=last%n-first%n,dy=Math.floor(last/n)-Math.floor(first/n)
   cells[first].classList.add('picked')
   if(last!=null&&(!dx||!dy||Math.abs(dx)===Math.abs(dy)))for(let j=1;j<=Math.max(Math.abs(dx),Math.abs(dy));j++)cells[first+j*(Math.sign(dx)+n*Math.sign(dy))]?.classList.add('picked')
  }
  count.textContent=done?'Bravo ! '+d.phrase:found.length+' / '+words.length+' mots';say(done?count.textContent:'')
 }
 function begin(i){second=first!=null;if(!second)first=i;paint(i)}
 function end(i){
  if(i===first&&!second)return
  let w=words.find(w=>{let a=d.words[w];return (a[0]===first&&a.at(-1)===i)||(a[0]===i&&a.at(-1)===first)})
  if(w&&!found.includes(w))found.push(w)
  first=null;paint();if(!w&&i!=null)say('Ce tracé ne correspond à aucun mot.')
 }
 drag(b,begin,paint,end)
 for(let i in cells)cells[i].onclick=e=>{if(!e.detail||b.classList.contains('tap')){begin(+i);end(+i)}}
 paint()
}
function maze(){
 hint('Partez du point rouge. Glissez, touchez un couloir ou utilisez les flèches. Revenez sur vos pas pour effacer.')
 let b=grid(21,490),nodes=[],path=s.route??=[4];b.classList.add('maze');b.tabIndex=0
 for(let i=0;i<462;i++){
  let x=el(b,'div','',d.letters[i]||'');nodes.push(x);x.dataset.i=i
  for(let [side,k] of [['Top',-21],['Right',1],['Bottom',21],['Left',-1]])if(!d.graph[i].includes(i+k)&&!(i===4&&k===-21)&&!(i===457&&k===21))x.style['border'+side]='1px solid'
 }
 function draw(){
  nodes.forEach((x,i)=>x.className=(path.includes(i)?'route ':'')+(path.at(-1)===i?'picked':i===457?'exit':''))
  say((path.at(-1)===457?'Bravo ! Le jardin du ':'Lettres traversées · ')+path.map(i=>d.letters[i]).join(''))
 }
 function step(i){
  let j=path.at(-1),delta=i-j
  if(path.includes(i))path.splice(path.indexOf(i)+1)
  else if(i%21===j%21||Math.floor(i/21)===Math.floor(j/21)){
   let k=Math.sign(delta)*(Math.abs(delta)>=21?21:1)
   while(j!==i&&d.graph[j].includes(j+k)){j+=k;if(path.includes(j))path.pop();else path.push(j)}
  }
  draw()
 }
 b.onkeydown=e=>{let k={ArrowRight:1,ArrowLeft:-1,ArrowDown:21,ArrowUp:-21}[e.key];if(k){e.preventDefault();step(path.at(-1)+k)}}
 drag(b,i=>{b.focus({preventScroll:true});step(i)},step,()=>{});btn(box,'Retour d’une case',()=>{if(path.length>1)path.pop();draw()});draw()
}
function mark(x,v){
 const art=['<path d="M12 1l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z"/>','<path fill-rule="evenodd" d="M12 1a11 11 0 1 1 0 22 11 11 0 1 1 0-22M12 4a2 2 0 1 0 .01 0M6 9a2 2 0 1 0 .01 0M18 9a2 2 0 1 0 .01 0M8 15a2 2 0 1 0 .01 0M16 15a2 2 0 1 0 .01 0"/>','<path d="M1 5h14v14H1zm15 5 7-5v14l-7-5z"/>','<path d="M2 11h20v10H2zM1 7l19-6 1 4-19 6z"/><path stroke="white" stroke-width="2" d="M5 11l2 4m4-4 2 4m4-4 2 4"/>']
 const names=['Étoile','Bobine','Caméra','Clap']
 if(!v){x.textContent='';return}
 x.innerHTML='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">'+art[v-1]+'</svg>'
 x.setAttribute('aria-label',names[v-1])
}
function sudoku(){
 const [a,z]=d[tab],n=Math.sqrt(a.length),w=n===4?2:3,h=n/w,chars=['★◉▣▰','CINÉMA','123456789'][tab],cells=[]
 hint('Une seule fois par ligne, colonne et bloc. Sélectionnez une case puis un signe.')
 let b=grid(n,Math.min(390,n*65)),cursor=z.findIndex(v=>!v)
 b.classList.add('sudoku')
 function draw(){
  cells.forEach((x,i)=>{if(tab===0)mark(x,z[i]||s[i]);else x.textContent=chars[(z[i]||s[i])-1]||'';x.className=z[i]?'fixed':cursor===i?'picked':'entry'})
  let full=a.every((v,i)=>z[i]||s[i])
  say(full?(a.every((v,i)=>v===(z[i]||s[i]))?'Bravo ! Grille résolue.':'Il reste des erreurs.'):'')
 }
 function put(v){s[cursor]=v;draw()}
 z.forEach((v,i)=>{let x=btn(b,'',()=>{cursor=i;draw()});cells.push(x);x.disabled=!!v;x.setAttribute('aria-label','Ligne '+(1+Math.floor(i/n))+', colonne '+(i%n+1));if(i%w===0)x.style.borderLeftWidth='2px';if(Math.floor(i/n)%h===0)x.style.borderTopWidth='2px'})
 let keys=el(box,'div','keys');[...chars].forEach((l,i)=>{let key=btn(keys,l,()=>put(i+1));if(!tab)mark(key,i+1)});btn(keys,'⌫',()=>put(0))
 box.onkeydown=e=>{let j=norm(chars).indexOf(norm(e.key));if(['Backspace','Delete'].includes(e.key))put(0);else if(/^[1-9]$/.test(e.key)&&+e.key<=n)put(+e.key);else if(j>=0&&norm(e.key))put(j+1)}
 btn(box,'Vérifier',()=>{let m=0;a.forEach((v,i)=>{if(s[i]&&s[i]!==v){cells[i].classList.add('bad');m++}});if(m||a.some((v,i)=>!z[i]&&!s[i]))say(m?'Cases à revoir · '+m:'Aucune erreur pour le moment.')});draw()
}
function verify(items,win,read=x=>norm(x.value)){
 function check(show=false){
  let wrong=0,empty=0
  for(let [x,v] of items){
   let val=read(x);if(!val)empty++;else if(val!==v)wrong++
   x.classList.toggle('bad',!!(show&&val&&val!==v))
  }
  say(!wrong&&!empty?'Bravo ! '+win:show?(wrong?'À revoir · '+wrong:'À compléter · '+empty):'')
 }
 btn(box,'Vérifier',()=>check(true));box.addEventListener('input',()=>check());check()
}
function dates(){
 hint('Associez chaque événement à une année. Dans l’ordre chronologique, les lettres donnent le nom du premier maire.')
 let years=[1878,1885,1893,1896,1897,1903],items=[]
 for(let i of [4,0,5,2,1,3]){
  let row=el(box,'label','date');el(row,'b','','THOMAS'[i]);el(row,'span','',d[i])
  let x=el(row,'select');x.add(new Option('Année',''));years.forEach(y=>x.add(new Option(y,y)));x.value=s[i]||'';items.push([x,String(years[i])]);x.oninput=()=>{s[i]=x.value;show()}
 }
 let code=el(box,'div','code')
 function show(){code.textContent=years.map(y=>{let keys=Object.keys(s).filter(k=>+s[k]===y);return keys.length===1?'THOMAS'[keys[0]]:'·'}).join(' ')}
 show();verify(items,'Eugène Désiré Thomas.')
}
function field(parent,key,name){
 let x=el(parent,'input');x.autocomplete='off';x.spellcheck=false;x.setAttribute('aria-label',name);x.value=s[key]||'';x.oninput=()=>{s[key]=x.value};return x
}
function clues(){
 hint('Complétez les lignes sans accents. Lisez les cases teintées de haut en bas.')
 let groups=id===5?[d]:d.groups.map(g=>g.map(([a,c])=>[a,a.length-4,c])),items=[]
 groups.forEach((g,k)=>{
  let section=el(box,'div','definitions')
  g.forEach(([w,j,c],i)=>{
   let row=el(section,'div','definition');el(row,'span','',c)
   let r=el(row,'div','slots');r.style.paddingLeft=(3-j)*1.95+'em'
   let inputs=[...w].map((l,t)=>{
    let x=field(r,k+'-'+i+'-'+t,c+', lettre '+(t+1));x.maxLength=1;if(t===j)x.className='tint'
    x.onfocus=()=>x.select()
    x.oninput=()=>{x.value=norm(x.value).slice(0,1);s[k+'-'+i+'-'+t]=x.value;if(x.value)inputs[t+1]?.focus()}
    x.onkeydown=e=>{if(e.key==='Backspace'&&!x.value)inputs[t-1]?.focus()}
    items.push([x,l]);return x
   })
  })
 })
 verify(items,id===5?'Tony Ferret.':'Étang et voile.')
}
function cross(){
 hint('Choisissez une définition, puis écrivez dans la grille. Touchez deux fois une intersection pour changer de sens.')
 const b=grid(11,410),cells={},items=[],nums=[...new Set(d.map(x=>x[2][0]))].sort((a,b)=>a-b),links=[]
 let current=d[0]
 const clue=el(box,'p','current')
 function choose(row){
  current=row;clue.textContent=caption(row)
  for(let i in cells)cells[i].classList.toggle('tint',row[2].includes(+i))
  links.forEach(([x,r])=>x.classList.toggle('chosen',r===row))
 }
 function caption(row){return (nums.indexOf(row[2][0])+1)+'. '+row[1]}
 for(let row of d){
  row[2].forEach((i,j)=>{
   if(cells[i])return
   let holder=el(b,'div','square');pos(holder,i,11)
   if(nums.includes(i))el(holder,'small','',nums.indexOf(i)+1)
   let x=field(holder,i,'Case '+(i+1));cells[i]=x;items.push([x,row[0][j]]);x.maxLength=1
   let possible=d.filter(r=>r[2].includes(i))
   x.onfocus=()=>{if(!current[2].includes(i))choose(possible[0]);x.select()}
   x.onpointerdown=()=>{if(document.activeElement===x&&possible.length>1)choose(possible.find(r=>r!==current))}
   x.onclick=()=>x.select()
   function advance(k){cells[current[2][current[2].indexOf(i)+k]]?.focus({preventScroll:true})}
   x.oninput=()=>{x.value=norm(x.value).slice(0,1);s[i]=x.value;if(x.value)advance(1)}
   x.onkeydown=e=>{if(e.key==='Backspace'&&!x.value)advance(-1)}
  })
 }
 let cols=el(box,'div','cols')
 for(let [step,name] of [[1,'Horizontalement'],[11,'Verticalement']]){
  let col=el(cols,'div');el(col,'b','',name)
  for(let row of d.filter(r=>r[2][1]-r[2][0]===step).sort((a,b)=>a[2][0]-b[2][0])){
   let x=btn(col,caption(row),()=>{choose(row);cells[row[2][0]].focus({preventScroll:true});b.scrollIntoView({block:'center'})});if(['CARTES','DIAGNOSTIC','ATELIER','PADD','FRESQUE','PLU'].includes(row[0]))x.style.fontWeight='bold';links.push([x,row])
  }
 }
 choose(d[0]);verify(items,'Grille complète.')
}
