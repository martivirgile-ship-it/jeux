const $=s=>document.querySelector(s), modal=document.documentElement,play=$('#play'),mode=$('#mode'),pic=$('#solution')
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
function startGame(b){
 id=Number(b.dataset.id);d=games[id];tab=memory['tab'+id]||0
 $('#pdf').href=b.dataset.pdf;$('#titre').textContent=b.querySelector('.title').textContent
 $('.inside>p').textContent=b.dataset.note;pic.src=id+'-1.png';pic.alt='Corrigé de '+$('#titre').textContent
 reveal(false);render();modal.scrollTop=0
}
mode.onclick=()=>reveal(pic.hidden)


function render(){
 play.replaceChildren()
 const labels=id===9?['1. Les prix','2. Les promos','3. Le partage']:id===4?['Symboles','Cinéma','Chiffres']:id===3?['Le voilier','Mots fléchés']:[]
 if(labels.length){let bar=el(play,'div','tabs');labels.forEach((v,i)=>btn(bar,v,()=>{memory['tab'+id]=tab=i;render();save()}).setAttribute('aria-pressed',i===tab))}
 let k=(id===22?'garden':id===9?'glaces2':id)+'-'+tab;s=memory[k]??={}
 box=el(play,'div');let actions=el(play,'div','actions')
 status=el(actions,'output');status.setAttribute('aria-live','polite')
 let clear=btn(actions,'Recommencer',()=>{if(clear.textContent==='Tout effacer ?'){delete memory[k];save();render()}else{clear.textContent='Tout effacer ?';setTimeout(()=>clear.textContent='Recommencer',3000)}})
 if([0,1,7,11,14].includes(id)||id===3&&!tab)search()
 else if(id===2||id===15)maze()
 else if(id===16)weekend()
 else if(id===4||id===18)sudoku()
 else if(id>=39&&id<=42)solo()
 else if(id>=35&&id<=38)carnet()
 else if(id>=30&&id<=34)excursion()
 else if(id>=27&&id<=29)album()
 else if(id===25||id===26)courtyard()
 else if(id>=21)river()
 else if(id===17)charades()
 else if(id===19)clues()
 else if(id===6)dates()
 else if(id===8||id===10||id===20)cross()
 else if(id===9)glaces()
 else if(id===13)toulouse()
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
 const direction={0:'dans les huit sens',1:'vers la droite, vers le bas ou en diagonale vers le bas à gauche',3:'vers la droite, vers le bas ou en diagonale vers le bas',7:'vers la droite, à la verticale ou en diagonale',11:'dans les deux sens, même en diagonale',14:'vers la droite ou vers le bas'}[id]
 hint((id===14||id===3?'Cherche':'Cherchez')+' les mots de la liste '+direction+'. '+(id===14||id===3?'Touche':'Touchez')+' la première lettre du mot, puis la dernière.'+([0,7,11,14].includes(id)?' À la fin, les lettres restantes se lisent ligne par ligne, de gauche à droite.':''))
 const n=d.n,b=grid(n,n*32),cells={},words=Object.keys(d.words).sort((a,b)=>a.localeCompare(b,'fr')),list=el(box,'div','words'),found=s.found??=[]
 b.classList.add('search','shape'+id)
 const stage=el(box,'div','stage')
 if(id===1){const flower=el(stage,'img','bloom');flower.src='detail1.webp';flower.alt=''}
 stage.append(b)
 if(n===24){
  let zoom=btn(box,'Agrandir la grille',()=>{let on=stage.classList.toggle('zoom');zoom.textContent=on?'Taille normale':'Agrandir la grille';b.classList.toggle('tap',on)})
  box.insertBefore(zoom,stage);zoom.className='zoomLink'
 }
 const count=el(box,'div','count')
 let first=null,second=false
 Object.entries(d.grid).forEach(([i,l])=>{let x=btn(b,l,()=>{});cells[i]=x;x.dataset.i=i;pos(x,i,n)
  if(id===3)x.dataset.boat=i>=180?(i>=195&&i<210?'port':'keel'):i%15===7?'keel':i%15<7?'port':'sail'
  if(id===7)x.dataset.tile=i%2;x.onclick=e=>{if(!e.detail){begin(+i);end(+i)}}})
 let tags=words.map(w=>el(list,'span','',id===11&&w==='ARRIVEE'?'ARRIVÉE':w.replace('OE','Œ')))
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
 const city=id===15,width=city?20:21,target=city?79:457,start=city?80:4,entrance=city?-1:-21
 hint('Pars '+(city?'de la gauche et rejoins la sortie à droite.':'du haut et rejoins la sortie en bas.')+' Suis les couloirs avec ton doigt ou les flèches du clavier. Lis les lettres sur ton chemin. Pour effacer, reviens en arrière.')
 let b=grid(width,490),nodes=[],path=s.route??=[start];b.classList.add('maze');b.tabIndex=0;b.setAttribute('aria-label','Labyrinthe, déplacement avec les flèches')
 const size=Object.keys(d.graph).length;for(let i=0;i<size;i++){
  let x=el(b,'div','',d.letters[i]||'');nodes.push(x);x.dataset.i=i
  for(let [side,k] of [['Top',-width],['Right',1],['Bottom',width],['Left',-1]])if(!d.graph[i].includes(i+k)&&!(i===start&&k===entrance)&&!(i===target&&k===-entrance))x.style['border'+side]='1px solid'
 }
 function draw(){
  nodes.forEach((x,i)=>x.className=(path.includes(i)?'route ':'')+(path.at(-1)===i?'picked':i===target?'exit':''))
  if(city&&path.at(-1)===target)return say('Bravo ! Le mot secret est TRÉSOR.')
  say((path.at(-1)===target?'Bravo ! Le jardin du ':'Lettres traversées · ')+path.map(i=>d.letters[i]).join(''))
 }
 function step(i){
  let j=path.at(-1),delta=i-j;if(i<0||i>=nodes.length)return
  if(path.includes(i))path.splice(path.indexOf(i)+1)
  else if(i%width===j%width||Math.floor(i/width)===Math.floor(j/width)){
   let k=Math.sign(delta)*(Math.abs(delta)>=width?width:1)
   while(j!==i&&d.graph[j].includes(j+k)){j+=k;if(path.includes(j))path.pop();else path.push(j)}
  }
  draw()
 }
 b.onkeydown=e=>{let k={ArrowRight:1,ArrowLeft:-1,ArrowDown:width,ArrowUp:-width}[e.key];if(k){e.preventDefault();step(path.at(-1)+k)}}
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
 const [a,z]=d[tab],n=Math.sqrt(a.length),w=n===4?2:3,h=n/w,chars=id===18?'BRUCHE':['★◉▣▰','CINÉMA','123456789'][tab],cells=[]
 hint('Touchez une case vide, puis choisissez '+(id===18||tab===1?'une lettre':tab===2?'un chiffre':'un symbole')+' sous la grille. Chaque ligne, chaque colonne et chaque bloc doit contenir les '+n+' signes sans répétition.')
 let b=grid(n,Math.min(390,n*65)),cursor=z.findIndex(v=>!v)
 b.classList.add('sudoku')
 function draw(){
  cells.forEach((x,i)=>{if(tab===0&&id!==18)mark(x,z[i]||s[i]);else x.textContent=chars[(z[i]||s[i])-1]||'';x.className=z[i]?'fixed':cursor===i?'picked':'entry'})
  let full=a.every((v,i)=>z[i]||s[i])
  say(full?(a.every((v,i)=>v===(z[i]||s[i]))?(id===18?'Bravo ! La troisième ligne donne BRUCHE.':'Bravo ! Grille résolue.'):'Il reste des erreurs.'):'')
 }
 function put(v){s[cursor]=v;draw()}
 z.forEach((v,i)=>{let x=btn(b,'',()=>{cursor=i;draw()});cells.push(x);x.disabled=!!v;x.setAttribute('aria-label','Ligne '+(1+Math.floor(i/n))+', colonne '+(i%n+1));if(i%w===0)x.style.borderLeftWidth='2px';if(Math.floor(i/n)%h===0)x.style.borderTopWidth='2px'})
 let keys=el(box,'div','keys');[...chars].forEach((l,i)=>{let key=btn(keys,l,()=>put(i+1));if(!tab&&id!==18)mark(key,i+1)});btn(keys,'⌫',()=>put(0))
 box.onkeydown=e=>{let j=e.key.length===1?norm(chars).indexOf(norm(e.key)):-1;if(['Backspace','Delete'].includes(e.key))put(0);else if(/^[1-9]$/.test(e.key)&&+e.key<=n)put(+e.key);else if(j>=0&&norm(e.key))put(j+1)}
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
 const years=[1878,1885,1893,1896,1897,1903],items=[],fields=[]
 hint('Associez chaque événement à une année différente. Sa lettre se place sous la date choisie. Lisez les six lettres de gauche à droite.')
 const list=el(box,'div','timeline')
 for(const i of [4,0,5,2,1,3]){
  const row=el(list,'label','date')
  el(row,'b','','THOMAS'[i]);el(row,'span','event',d[i])
  const pick=el(row,'span','yearPick'),x=el(pick,'select')
  x.setAttribute('aria-label','Année — '+d[i])
  x.add(new Option('Année',''))
  years.forEach(y=>x.add(new Option(y,y)))
  x.value=s[i]||'';items.push([x,String(years[i])]);fields[i]=x
  x.oninput=()=>{s[i]=x.value;show()}
 }
 const code=el(box,'div','chronology')
 const slots=years.map(y=>{
  const slot=el(code,'div')
  el(slot,'span','',String(y));return el(slot,'strong')
 })
 function show(){
  for(const x of fields){
   x.classList.toggle('filled',!!x.value)
   for(const option of x.options)option.disabled=!!option.value&&fields.some(other=>other!==x&&other.value===option.value)
  }
  slots.forEach((slot,k)=>{
   const indices=fields.map((x,i)=>+x.value===years[k]?i:-1).filter(i=>i>=0)
   slot.textContent=indices.length===1?'THOMAS'[indices[0]]:indices.length?'?':''
  })
 }
 show();verify(items,'Eugène Désiré Thomas.')
}
function field(parent,key,name){
 let x=el(parent,'input');x.autocomplete='off';x.spellcheck=false;x.setAttribute('aria-label',name);x.value=s[key]||'';x.oninput=()=>{s[key]=x.value};return x
}
function clues(){
 hint('Trouvez un mot par définition. Écrivez une lettre par case, sans accent. Lisez ensuite les cases colorées de haut en bas.')
 if(id===3)hint('Première grille · Il s’étend entre Sète et Marseillan. Seconde grille · Le vent la gonfle au-dessus du pont.')
 let groups=id===5||id===12||id===19?[d]:d.groups.map(g=>g.map(([a,c])=>[a,a.length-4,c])),items=[]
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
 verify(items,id===19?'La roche de Solutré.':id===12?'Le mot caché est CHAPITRE.':id===5?'Tony Ferret.':'Étang et voile.')
}
function cross(){
 hint((id===10?'Écrivez Œ en deux cases, O puis E. ':'')+'Choisissez une définition et tapez le mot dans la grille. À un croisement, touchez de nouveau la case pour changer de sens.')
 const b=grid(id===20?8:11,410),cells={},items=[],nums=[...new Set(d.map(x=>x[2][0]))].sort((a,b)=>a-b),links=[]
 let current=d[0]
 const navigatorRow=el(box,'div','clueNav')
 function stepClue(direction){
  const next=links[(links.findIndex(pair=>pair[1]===current)+direction+links.length)%links.length][1]
  choose(next)
  cells[next[2][0]].focus({preventScroll:true})
 }
 const prev=btn(navigatorRow,'',()=>stepClue(-1))
 prev.setAttribute('aria-label','Définition précédente')
 const clue=el(navigatorRow,'p','current')
 clue.setAttribute('aria-live','polite')
 const next=btn(navigatorRow,'',()=>stepClue(1))
 next.setAttribute('aria-label','Définition suivante')
 for(const arrow of [prev,next])arrow.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24"><path d="M3 12H21M14 5L21 12L14 19" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>'
 function choose(row){
  current=row;clue.textContent=caption(row)
  for(let i in cells)cells[i].classList.toggle('tint',row[2].includes(+i))
  links.forEach(([x,r])=>x.classList.toggle('chosen',r===row))
 }
 function caption(row){return (nums.indexOf(row[2][0])+1)+'. '+row[1]}
 for(let row of d){
  row[2].forEach((i,j)=>{
   if(cells[i])return
   let holder=el(b,'div','square');pos(holder,id===20?Math.floor(i/11)*8+i%11-2:i,id===20?8:11)
   if(nums.includes(i))el(holder,'small','',nums.indexOf(i)+1)
   let x=field(holder,i,'Case '+(i+1));cells[i]=x;items.push([x,row[0][j]]);x.maxLength=1
   let possible=d.filter(r=>r[2].includes(i))
   x.onfocus=()=>{if(!current[2].includes(i))choose(possible[0]);x.select()}
   x.onpointerdown=()=>{if(document.activeElement===x&&possible.length>1)choose(possible.find(r=>r!==current))}
   x.onclick=()=>x.select()
   function advance(k){cells[current[2][current[2].indexOf(i)+k]]?.focus({preventScroll:true})}
   x.oninput=()=>{x.value=norm(x.value).slice(0,1);s[i]=x.value;if(x.value)advance(1)}
   x.onkeydown=e=>{
    if(e.key==='Backspace'&&!x.value)advance(-1)
    if(e.key==='Enter'){e.preventDefault();stepClue(e.shiftKey?-1:1)}
    const offset={ArrowLeft:-1,ArrowRight:1,ArrowUp:-11,ArrowDown:11}[e.key]
    if(offset){
     e.preventDefault()
     const target=possible.find(r=>r[2].includes(i+offset))
     if(target){choose(target);cells[i+offset].focus({preventScroll:true})}
    }
   }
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

function glaces(){
 const page=el(box,'form','glaces'), fields=[]
 const money=n=>n.toLocaleString('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2})+' €'
 const note=text=>el(page,'div','context',text)
 const line=(label,key,cents,tip,unit='€')=>{
  const row=el(page,'label','price')
  el(row,'span','',label)
  const field=el(row,'input')
  field.inputMode='decimal';field.autocomplete='off';field.maxLength=6
  field.value=s[key]||'';field.placeholder='…'
  field.oninput=()=>{s[key]=field.value;refresh()}
  el(row,'span','',unit)
  fields.push({field,cents,tip})
 }
 const icon=pot=>'<svg aria-hidden="true" viewBox="0 0 42 54">'+(pot?
 '<g stroke="#102952" stroke-width="1.5"><circle cx="13" cy="24" r="10" fill="#bfdafa"/><circle cx="29" cy="24" r="10" fill="white"/><circle cx="21" cy="14" r="10" fill="#2355a0"/><path fill="white" d="M3 26h36l-5 21H8Z"/></g><path fill="#2355a0" d="M9 27h6l1 19h-4zm10 0h5v19h-5zm9 0h6l-4 19h-4z"/>':
 '<path d="M9 20h24L21 51z" fill="#bfdafa" stroke="#102952" stroke-width="1.5"/><path d="M12 27l15 7m-12-2 12 6m3-11-15 7m12-2-10 6" fill="none" stroke="#102952"/><path d="M7 20C6-2 36-2 35 20Q38 27 27 24Q22 28 16 24Q4 28 7 20Z" fill="#2355a0" stroke="#102952" stroke-width="1.5"/><path d="M12 15l4-5" stroke="white" stroke-width="2"/>')+'</svg>'
 el(page,'h3','',['Le prix a fondu','Quelle promo choisir ?','Et si on n’a pas bu ?'][tab])
 let choice
 if(tab===0){
  note('Sur la deuxième addition, une coupe remplace un cornet. Calculez la différence entre les deux totaux. De combien la coupe est-elle plus chère ? Utilisez cet écart pour trouver les deux prix.')
  for(let j of [0,1]){
   const row=el(page,'div','ticket')
   row.setAttribute('role','img');row.setAttribute('aria-label',j?'Un cornet et deux coupes coûtent 11 euros':'Deux cornets et une coupe coûtent 10 euros')
   row.innerHTML=icon(false)+' + '+icon(j)+' + '+icon(true)+' <span>= '+(10+j)+' €</span>'
  }
  line('Un cornet','cornet',300,'Si vous remplacez un cornet par une coupe, le total augmente de 1 €. Retirez cet euro de la première addition, puis divisez par trois.')
  line('Une coupe','coupe',400,'Une coupe coûte un euro de plus qu’un cornet.')
  line('Avec 20 € pour six glaces sans promo, combien de coupes peut-on prendre au maximum ?','max',200,'Commencez par six cornets. Combien reste-t-il pour les remplacer par des coupes ?','')
 }else if(tab===1){
  note('Vous achetez six cornets à 3 €, soit 18 € avant remise. À première vue, quelle offre vous semble la moins chère ?')
  const bet=el(page,'div','bet')
  function poll(key,labels){
   let bar=el(bet,'div','votes')
   for(let label of labels){
    const option=btn(bar,label,()=>{s[key]=label;save();for(let x of bar.children)x.setAttribute('aria-pressed',x===option)})
    option.type='button';option.setAttribute('aria-pressed',s[key]===label)
   }
  }
  el(bet,'span','','Votre pari');poll('guess',['A','B','C'])
  note('Calculez les trois prix ou choisissez « Afficher les trois totaux ». Sélectionnez ensuite l’offre la moins chère en bas.')
  line('A. Deux cornets offerts sur six. Vous en payez quatre à 3 €.','a',1200,'Deux lots de trois, donc deux cornets gratuits.')
  line('B. 30 % de remise. Retirez 5,40 € du total de 18 €.','b',1260,'Soustrayez 5,40 € de 18 €.')
  line('C. Après 25 % de remise, il reste 13,50 €. Retirez encore 10 % (1,35 €).','c',1215,'Retirez 1,35 € de 13,50 €.')
  const help=el(page,'button','check','Afficher les trois totaux')
  help.type='button'
  help.onclick=()=>{for(const {field,cents} of fields){field.value=(cents/100).toFixed(2).replace('.',',');field.oninput()}save()}
  const r=el(page,'label','price');el(r,'span','','Quelle offre coûte le moins cher ?');choice=el(r,'select')
  for(let v of ['','A','B','C'])choice.add(new Option(v||'…',v))
  choice.value=s.choice||'';choice.onchange=()=>{s.choice=choice.value;refresh()}
 }else{
  note('Trois couples ont passé la journée ensemble. Lou a payé le pédalo (36 €), Sam les boissons (15 €) et Kim les glaces (12 €). Le couple de Kim n’a rien bu. Pour chaque partage, calculez la part de chaque couple. Retirez ce que Sam et Kim ont déjà payé pour trouver ce que chacun doit à Lou.')
  el(page,'strong','','1. Les trois couples partagent les 63 € à parts égales')
  line('Sam verse à Lou','sam',600,'Déduisez les 15 € déjà réglés par Sam de sa part.')
  line('Kim verse à Lou','kim',900,'Kim a déjà payé les glaces. Combien manque-t-il pour atteindre une part ?')
  el(page,'strong','','2. Même partage, sauf les boissons que Lou et Sam paient à deux')
  line('Sam verse à Lou','sam2',850,'Sam doit un tiers du pédalo et des glaces, plus la moitié des boissons. Il a déjà avancé 15 €.')
  line('Kim verse à Lou','kim2',400,'Kim doit un tiers des 48 € de pédalo et de glaces. Son couple a déjà payé 12 €.')
 }
 const check=el(page,'button','check','Vérifier'),ex=el(page,'div','explain')
 ex.setAttribute('aria-live','polite')
 function refresh(){ex.replaceChildren();fields.forEach(({field})=>field.removeAttribute('aria-invalid'));s.done=false;say('')}
 function bonus(){
  el(ex,'strong','','Et si la seconde remise passait à 12 % ?')
  el(ex,'div','','Déplacez le curseur de l’offre C. À partir de quel pourcentage passe-t-elle sous les 12 € de A ?')
  const label=el(ex,'label','rate','Seconde remise '), value=el(label,'b'), slider=el(label,'input')
  slider.type='range';slider.min=0;slider.max=20;slider.value=s.rate??10;slider.setAttribute('aria-label','Seconde remise en pourcentage')
  const read=el(ex,'div','compare')
  slider.oninput=()=>{
   s.rate=+slider.value;value.textContent=s.rate+' %'
   const c=Math.round(13.5*(100-s.rate))
   read.textContent='Offre C à '+money(c/100)+' · '+money(Math.abs(c-1200)/100)+(c<1200?' de moins que A.':' de plus que A.')
   save()
  };slider.oninput()
 }
 function validate(e){
  e?.preventDefault();ex.replaceChildren()
  for(let {field,cents,tip} of fields){
   let v=field.value.trim()
   if(!/^\d+([.,]\d{1,2})?$/.test(v)||Math.round(Number(v.replace(',','.'))*100)!==cents){
    field.setAttribute('aria-invalid','true');field.focus();ex.textContent=!v?'Complétez ce montant.':tip;return
   }
  }
  if(choice&&choice.value!=='A'){choice.focus();ex.textContent='Vos montants sont justes. Sélectionnez le prix le plus bas.';return}
  s.done=true;save()
  el(ex,'p','',['Exact ! Les six cornets coûtent 18 €. Chaque coupe à la place d’un cornet ajoute 1 €. Deux coupes et quatre cornets épuisent les 20 €.',''+(s.guess?(s.guess==='A'?'Pari gagné ! ':'Vous aviez parié sur '+s.guess+'. '):'')+'A coûte 12 €, soit 15 centimes de moins que C. Pourquoi ? Les 10 % de remise se calculent sur 13,50 € et non sur 18 €.','À parts égales, chacun paie 21 €. En partageant les boissons à deux, Kim paie 16 € et les autres 23,50 € chacun.'][tab])
  if(tab===1)bonus()
  if(tab===2){
   el(ex,'strong','','Et si le couple de Kim n’avait pas fait de pédalo ?')
   el(ex,'div','','Toujours sans boissons pour Kim. Choisissez une règle et comparez la dépense finale de chaque couple.')
   const menu=el(ex,'div','votes'),result=el(ex,'div','compare')
   function split(j){
    s.split=j;save()
    Array.from(menu.children).forEach((x,i)=>x.setAttribute('aria-pressed',j===i))
    result.textContent=j?'Lou et Sam : 29,50 € chacun. Kim : 4 €.':'Lou et Sam : 23,50 € chacun. Kim : 16 €.'
   }
   for(let [j,v] of ['Pédalo à trois','Pédalo à deux'].entries())btn(menu,v,()=>split(j)).type='button'
   split(s.split||0)
  }
  if(e)ex.scrollIntoView({block:'nearest'});const next=btn(ex,tab===2?'Revoir les trois solutions':'Jeu suivant →',()=>{if(tab===2)return reveal(true);memory.tab9=++tab;save();render();modal.scrollTop=0;box.querySelector('input').focus({preventScroll:true})})
  next.type='button'
 }
 page.onsubmit=validate
 if(s.done)validate()
}

function toulouse(){
 const page=el(box,'div','hunt')
 el(page,'p','prompt','Retrouve sur la façade le détail décrit dans chaque question. Touche le dessin qui lui ressemble. Les lettres apparaissent en bas.')
 const rows=[],tiles=[]
 for(const [i,[name,q,opts,letters,ans,tip]] of visite.entries()){
  const row=el(page,'section','stop'),text=el(row,'div')
  const h=el(text,'h3')
  el(h,'span','',String(i+1).padStart(2,'0'));h.append(name)
  el(text,'p','',q)
  const detail=el(text,'details')
  el(detail,'summary','','Un indice');el(detail,'p','',tip)
  const group=el(row,'div','proofs')
  group.setAttribute('role','group');group.setAttribute('aria-label',name)
  rows.push([...opts].map((opt,j)=>{
   const a=btn(group,'',()=>{s[i]=j;delete s.result;update()})
   const img=el(a,'img');img.src='detail-t'+i+j+'.webp';img.alt=''
   el(a,'span','',letters[j])
   a.setAttribute('aria-label',opt+['',' côtés',' médaillons',''][i]+' · '+letters[j])
   return a
  }))
 }
 const panel=el(page,'div','press')
 el(panel,'h3','','Le nom de l’imprimeur')
 const strip=el(panel,'div','strip')
 for(let i=0;i<4;i++)tiles.push(el(strip,'span'))
 el(panel,'p','','Lis de droite à gauche, lettre par lettre. Quel est le nom de l’imprimeur ?')
 const form=el(panel,'form'),answer=el(form,'input')
 answer.setAttribute('aria-label','Nom de l’imprimeur');answer.placeholder='9 lettres';answer.autocomplete='off';answer.spellcheck=false;answer.maxLength=14;answer.value=s.name||''
 const submit=el(form,'button','','Vérifier')
 const feedback=el(panel,'output');feedback.setAttribute('aria-live','polite')
 answer.oninput=()=>{s.name=answer.value;delete s.result;update()}
 form.onsubmit=e=>{e.preventDefault();s.result=true;update()}
 function update(){
  const blank=[],wrong=[]
  rows.forEach((row,i)=>{
   const v=s[i]
   row.forEach((a,j)=>a.setAttribute('aria-pressed',j===v))
   tiles[i].textContent=visite[i][3][v]||'·'.repeat(visite[i][3][0].length)
   if(v==null)blank.push(i+1);else if(v!==visite[i][4])wrong.push(i+1)
  })
  let msg=''
  if(s.result){
   if(blank.length)msg='Il reste à observer les détails suivants : '+blank.join(', ')+'.'
   else if(wrong.length)msg='Regarde à nouveau '+(wrong.length===1?'le détail ':'les détails ')+wrong.join(', ')+'.'
   else if(norm(answer.value)!=='GUTENBERG')msg='Tes dessins sont justes. Pars de la dernière lettre à droite et remonte jusqu’à la première.'
   else msg='Bravo, Gutenberg ! Vers 1455, à Mayence, il imprime une Bible avec des caractères mobiles en métal. Les médaillons de la porte racontent justement l’histoire de l’imprimerie.'
  }
  feedback.textContent=msg;save()
 }
 update()
}
function weekend(){
 hint('Qui a choisi chaque sortie ? Lis les trois indices, puis choisis un prénom et un lieu pour chaque jour. Utilise chaque prénom et chaque lieu une seule fois.')
 const places=['Chenonceau','Villandry','Le Clos Lucé'],names=['Lina','Noé','Zoé'],days=['Vendredi','Samedi','Dimanche']
 const panel=el(box,'div','weekend')
 const keys=el(panel,'dl')
 places.forEach((v,i)=>{el(keys,'dt','',v);el(keys,'dd','',['La galerie au-dessus du Cher','Le potager en carrés','Les machines de Léonard'][i])})
 const clues=el(panel,'ol')
 for(const v of ['Noé a choisi le potager.','Lina a choisi la sortie du samedi.','La famille a vu les machines le lendemain de sa visite au potager.'])el(clues,'li','',v)
 const answers=['Noé','Villandry','Lina','Le Clos Lucé','Zoé','Chenonceau'],inputs=[]
 days.forEach((day,i)=>{
  const row=el(panel,'div','outing');el(row,'strong','',day)
  ;[names,places].forEach((items,j)=>{
   const k=i*2+j,label=j?'Lieu':'Prénom',q=el(row,'select')
   q.setAttribute('aria-label',day+' · '+label)
   q.add(new Option(label,''))
   items.forEach(item=>q.add(new Option(item,item)))
   q.value=s[k]||'';inputs.push(q)
   q.onchange=()=>{s[k]=q.value;inputs.forEach(v=>v.removeAttribute('aria-invalid'));say('')}
  })
 })
 btn(panel,'Vérifier',()=>{
  let idx=inputs.findIndex(q=>!q.value)
  if(idx>=0){inputs[idx].focus();return say('Complétez la ligne du '+days[Math.floor(idx/2)].toLowerCase()+'.')}
  const errors=inputs.filter((q,k)=>q.value!==answers[k])
  inputs.forEach((q,k)=>q.setAttribute('aria-invalid',q.value!==answers[k]))
  say(errors.length?'À revoir · '+errors.map(q=>q.getAttribute('aria-label')).join(', '):'Bravo ! Vendredi, Noé a choisi le potager. Les machines viennent donc samedi, le jour de Lina. Il reste Chenonceau pour Zoé.')
 })
}
function charades(){
 hint('Par exemple, « scie » et « tronc » donnent « citron ». Écris le mot que tu entends sous chaque charade.')
 let items=[]
 d.forEach(([word,a,b,c,parts],i)=>{
  let group=el(box,'div','riddle')
  el(group,'strong','',String(i+1).padStart(2,'0'))
  let body=el(group,'div')
  for(let line of [a,b,c])el(body,'div','',line)
  let x=field(body,i,'Réponse à la charade '+(i+1))
  x.placeholder=word.length+' lettres'
  let out=el(body,'span')
  function show(){out.textContent=norm(x.value)===word?'✓ '+parts:''}
  x.addEventListener('input',show);show();items.push([x,word])
 })
 verify(items,'Les trois charades sont résolues.')
}
