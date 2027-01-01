const garonne=[["capitole", "Toulouse", "La roue du Capitole", "Code secret", "jeune logique", "Place du Capitole, les colonnes de marbre rose cachent la clé d’un message.", "#102952", "#2355A0", "Compte les lettres de CAPITOLE. Tu obtiens le nombre de cases à reculer sur la roue. Sur place, tu peux aussi compter les grandes colonnes roses au centre de la façade.", [["Combien de colonnes as-tu comptées ?", "8"], ["Pars du K. Recule du nombre de cases trouvé. J est le premier pas, I le deuxième. Où arrives-tu ?", "C"], ["Fais de même pour chaque lettre de K I X Q B W C T. Quel titre portait un ancien magistrat de Toulouse ?", "CAPITOUL"]], "Chaque colonne représente un des huit capitouls. En reculant de huit lettres, K donne C, I donne A, X donne P, Q donne I, B donne T, W donne O, C donne U et T donne L."], ["reynerie", "Toulouse", "Les deux noms de la Reynerie", "Observation", "lettres magazine", "Deux hommes ont marqué l’histoire du château. La façade côté jardin cache leurs noms."], ["canal", "Occitanie", "De ville en ville", "Mot caché", "lettres magazine", "Cinq étapes en Occitanie. Leurs initiales vous mettront sur la voie d’un ouvrage de Pierre-Paul Riquet.", "#102952", "#2355A0", "Écrivez le nom de chaque ville. Prenez la première lettre de chaque réponse, de haut en bas. Écrivez le mot obtenu sur la dernière ligne.", [["Ma Cité aux deux enceintes domine l’Aude.", "CARCASSONNE"], ["Toulouse-Lautrec est né chez moi, au bord du Tarn.", "ALBI"], ["La Robine longe mon palais des Archevêques.", "NARBONNE"], ["Mon escalier monumental accueille d’Artagnan, dans le Gers.", "AUCH"], ["Bernadette priait dans ma grotte de Massabielle.", "LOURDES"], ["Le … du Midi", "CANAL"]], "Les initiales C, A, N, A et L donnent CANAL. Les cinq villes forment un acrostiche, pas un itinéraire. Le canal du Midi relie Toulouse à l’étang de Thau."], ["pont-neuf", "Toulouse", "Sous quelle arche ?", "Déduction", "jeune logique", "Au bord de la Garonne, trois équipages se donnent rendez-vous sous le Pont-Neuf.", "#102952", "#2355A0", "Numérote les grandes arches de gauche à droite, en commençant par 1. Ignore les petits trous. Écris le numéro de l’arche sous laquelle passe chaque bateau.", [["Le bateau à voile passe sous l’arche du milieu. Quel numéro ?", "4"], ["Une arche sépare la barque du voilier. La barque est à sa gauche. Quel est son numéro ?", "2"], ["Le canoë est à droite du voilier. Il a quatre arches de plus à sa gauche qu’à sa droite. Quel est son numéro ?", "6"]], "Sur sept arches, la quatrième est au milieu. La troisième sépare la barque du voilier. À droite du voilier, seule la sixième laisse cinq arches à gauche et une à droite."]];
function river(){
 if(id===22)return garden()
 const [slug,city,name,kind,grp,desc,ink,accent,rule,qs,ex]=garonne[id-21]
 box.className='river';box.style.setProperty('--etch',ink)
 let art=el(box,'img');art.src='detail'+id+'.webp'
 art.alt=['Alphabet en cercle, de A à Z dans le sens horaire.','Places en cercle dans le sens horaire : Peinture, 2, Architecture, 4, 5, 6.','Une péniche sous un pont, entre deux rangées d’arbres.','Sept grandes arches et six ouvertures étroites.'][id-21]
 let form=el(box,'form');el(form,'p','instruction',rule)
 const fields=qs.map(([question,answer],i)=>{
  let label=el(form,'label');el(label,'span','',question)
  let col=el(label,'div'), input=el(col,'input');input.autocomplete='off';input.spellcheck=false
  input.maxLength=answer.length; input.style.width=Math.max(3,answer.length*1.1+1)+'em'
  input.value=s[i]||''; if(/^\d+$/.test(answer))input.inputMode='numeric'
  let mark=el(col,'small','',answer.length>1?answer.length+' lettres':'')
  input.oninput=()=>{s[i]=input.value;mark.textContent=answer.length>1?answer.length+' lettres':'';input.removeAttribute('aria-invalid');why.hidden=true;say('')}
  return {input,mark,answer}
 })
 let submit=el(form,'button','','Vérifier');submit.type='submit'
 let why=el(form,'p','reason',ex);why.hidden=true
 form.onsubmit=e=>{e.preventDefault();let miss
 for(let {input,answer,mark} of fields){
  let ok=norm(input.value)===answer
  input.setAttribute('aria-invalid',!ok);mark.textContent=ok?'Juste':input.value?'À revoir':'À compléter'
  if(!ok&&!miss)miss=input
 }
 why.hidden=!!miss;say(miss?'Regarde les réponses signalées.':'Tout juste !');if(miss)miss.focus()
 }
}

function garden(){
 box.className='garden'
 el(box,'p','','Commencez par la fenêtre de gauche. Si le haut est plat, prenez la lettre du haut dans la première colonne. S’il est arrondi, prenez celle du bas. Continuez vers la droite, une lettre par ouverture.')
 const im=el(box,'img');im.src='detail22.webp';im.alt='Deux fenêtres à sommet plat, trois portes cintrées sur la rotonde, deux fenêtres à sommet plat.'
 const rows=['REBARER','DUYNIRY'], keys=[], a=s.windows??=Array(7).fill(null)
 for(let j=0;j<2;j++){
  let row=el(box,'div','openings')
  el(row,'span',j?'arch':'flat').title=j?'Sommet arrondi':'Sommet plat'
  Array.from(rows[j]).forEach((letter,i)=>{
   let b=btn(row,letter,()=>{a[i]=a[i]===j?null:j;paint();say('')})
   b.setAttribute('aria-label','Ouverture '+(i+1)+(j?', arrondi, ':', sommet plat, ')+letter)
   keys.push(b)
  })
 }
 let names=['Origine du nom du domaine','Commanditaire du château'].map(v=>{let line=el(box,'div','surname');el(line,'span','',v);return el(line,'strong')})
 el(box,'p','','Les lettres choisies forment le premier nom. Celles qui restent donnent le second.')
 let verify=btn(box,'Vérifier',()=>{let good=a.join('')==='0011100';say(good?'Bravo ! Reynier est mentionné en 1548. Guillaume Dubarry achète le domaine en 1781.':'Observez de nouveau le sommet des ouvertures '+a.flatMap((x,i)=>x!==Number(i>=2&&i<=4)?[i+1]:[]).join(', ')+'.')})
 verify.className='gardenCheck'
 function paint(){
  keys.forEach((b,k)=>b.setAttribute('aria-pressed',a[k%7]===Math.floor(k/7)))
  names.forEach((v,j)=>v.textContent=a.map((x,i)=>x===null?'_':rows[x^j][i]).join(''))
  verify.disabled=a.includes(null);save()
 }
 paint()
}
function courtyard(){
 const m=id===26, a=s.picks??=m?Array(5).fill(null):[], buttons=[],pairs=['ST','EL','PA'],rows=['OLALE','PCUCI']
 box.className='garden'
 el(box,'p','',m?'Observe les cinq petites fenêtres sous le toit, de gauche à droite. Pour chacune, touche la lettre du haut si elle est ronde, celle du bas si elle est carrée.':'Chaque dessin montre le haut d’une colonne. Touche les lettres sous les dessins dans cet ordre : pierre sans décor, spirales, puis feuilles. Quel nom de plante obtiens-tu ?')
 const im=el(box,'img');im.src='detail'+id+'.webp';im.alt=m?'Sous le toit, une fenêtre ronde, deux carrées, une ronde et une carrée.':'À gauche deux spirales, au centre des feuilles et à droite une pierre sans décor.'
 for(let j=0;j<(m?2:1);j++){
  const row=el(box,'div','courRow');row.style.setProperty('--count',m?5:3)
  if(m)row.style.marginInline='8%'
  Array.from(m?rows[j]:pairs).forEach((v,i)=>{
   let k=btn(row,v,()=>{
    if(m)a[i]=a[i]===j?null:j
    else if(a.includes(i))a.splice(a.indexOf(i),1)
    else a.push(i)
    paint();say('')
   })
   k.setAttribute('aria-label',m?'Arcade '+(i+1)+(j?', carrée, ':', ronde, ')+v:'Chapiteau '+(i+1)+', '+v)
   buttons.push(k)
  })
 }
 el(box,'p','',m?'Lis tes lettres de gauche à droite. Les lettres restantes complètent le nom de la … Nationale. La façade a été recomposée pour le jeu.':'En bas, le chapiteau est tout simple. Au premier étage, il porte deux spirales. Tout en haut, il se couvre de feuilles. Pour retirer une paire, touche-la à nouveau.')
 const out=(m?['Fenêtres rondes','Lieu à compléter']:['La plante mystère']).map(t=>{let l=el(box,'div','surname');el(l,'span','',t);return el(l,'strong')})
 const check=btn(box,'Vérifier',()=>say(a.join('')===(m?'01101':'201')?(m?'Bravo ! Oculi est le pluriel latin d’oculus. Sous les arcades de la place Nationale se cachent deux galeries.':'Bravo ! Les teinturiers tiraient du bleu des feuilles du pastel. Pierre d’Assézat faisait commerce de cette plante.'):(m?'Regarde encore sous le toit, au-dessus des arcades '+a.flatMap((v,i)=>v!==Number('01101'[i])?[i+1]:[]).join(', ')+'.':'Repars du chapiteau le plus simple, puis cherche les spirales.')))
 check.className='gardenCheck'
 function paint(){
 buttons.forEach((v,k)=>v.setAttribute('aria-pressed',m?a[k%5]===Math.floor(k/5):a.includes(k)))
 out.forEach((v,j)=>v.textContent=m?a.map((x,i)=>x===null?'_':rows[x^j][i]).join(''):a.map(x=>pairs[x]).join('').padEnd(6,'_'))
 check.disabled=m?a.includes(null):a.length<3;save()
 }
 paint()
}


const albumData=[{"rows": [["C", "H", "A", "U", "V", "E", "-", "S", "O", "U", "R", "I", "S"], ["L", "Y", "N", "X"], ["C", "H", "O", "U", "E", "T", "T", "E"]], "answer": [14, 5, 20, 16], "label": "Les quatre lettres", "intro": "Lis l’indice, trouve le bon animal et touche la lettre demandée dans son nom. Un nouvel indice apparaît après chaque choix.", "clues": ["Deuxième lettre du seul animal sans ailes.", "Sixième lettre de celui qui vole sans plumes.", "Quatrième lettre de l’oiseau.", "Dernière lettre du félin."], "why": "Le lynx donne Y et X, la chauve-souris donne E et la chouette donne U. Dans la gravure de Goya, le lynx reste aux aguets aux pieds du dormeur.", "alt": "De gauche à droite, une chauve-souris, un lynx et une chouette.", "bird": "Chouette"}, {"rows": [["C", "J", "O", "A", "N", "N", "T", "E", "R", "A"], ["E", "V", "B", "A", "R", "S", "I", "S", "L", "E"]], "answer": [1, 3, 4, 7, 9, 11, 14, 16, 18], "label": "L’instrument", "intro": "Touche le J, puis le premier A après ce J. Continue ainsi pour barrer JANE AVRIL. Passe à la deuxième ligne sans revenir en arrière. Les lettres qui restent donnent le nom d’un instrument.", "clues": ["Lis les lettres restantes dans le même sens.", "Sur le dessin, retrouve la main qui tient l’instrument."], "why": "Une fois JANE AVRIL barré, il reste CONTR sur la première ligne et EBASSE sur la seconde. Dans l’affiche de 1893, Lautrec se sert du manche de la contrebasse pour encadrer la danseuse.", "alt": "Une danseuse lève la jambe. À droite, une main serre un long manche à cordes terminé par une volute.", "bird": "Chouette"}, {"rows": [["AS", "ON", "AC", "IL", "ES", "OU", "IS"], ["AR", "TI", "AU", "OS", "ER", "AN", "PI"], ["GA", "LE", "LU", "RO", "MI", "CA", "BA"]], "answer": [16, 13, 2], "label": "Le village natal", "intro": "Commence sur la ligne du bas. Compte les groupes de deux lettres depuis la gauche et touche le troisième. Sur la ligne du milieu, prends le septième. Sur celle du haut, le troisième.", "clues": ["En bas, prends la 3ᵉ paire en partant de la gauche.", "Au milieu, prends la 7ᵉ paire depuis la gauche.", "En haut, prends la 3ᵉ paire depuis la gauche."], "why": "De bas en haut, on lit LU, PI, puis AC. Charles de Batz, dit d’Artagnan, est né au château de Castelmore, à Lupiac. À Auch, sa statue en bronze veille sur l’escalier.", "alt": "Évocation de la statue de d’Artagnan devant les volées de l’escalier et les deux tours de la cathédrale.", "bird": "Chouette"}];
function album(){
 const g=id===27,l=id===28, data=albumData[id-27], {rows,clues,answer,why,alt}=data, a=s.trail??=[], keys=[]
 box.className='garden album'
 let img=el(box,'img');img.src='detail'+id+'.webp';img.alt=alt
 el(box,'p','',data.intro)
 const cue=el(box,'div','cue')
 let k=0
 rows.forEach((v,j)=>{
 let row=el(box,'div','courRow');row.style.setProperty('--count',v.length)
 v.forEach((letter,i)=>{
 let index=k++,b=btn(row,letter,()=>{
 if(a.includes(index))a.splice(a.indexOf(index))
 else if(a.length<answer.length)a.push(index)
 paint();say('')
 })
 b.setAttribute('aria-label',(g?['Chauve-souris','Lynx',data.bird][j]:l?'Ligne '+(j+1):'Palier '+(3-j))+', position '+(i+1)+', '+letter)
 keys.push(b)
 })
 })
 const line=el(box,'div','surname');el(line,'span','',data.label);let word=el(line,'strong')
 let undo=btn(box,'Annuler le dernier choix',()=>{a.pop();paint();say('')});undo.className='unpick'
 let check=btn(box,'Vérifier',()=>{let x=a.findIndex((v,i)=>v!==answer[i]);say(x<0?'Bravo ! '+why:l?'Reprends à la lettre '+(x+1)+' de JANE AVRIL. Prends la première occurrence disponible après ton dernier bon choix.':'Revois l’indice '+(x+1)+' puis reprends à partir de là.')});check.className='gardenCheck'
 function paint(){
 keys.forEach((v,k)=>v.setAttribute('aria-pressed',String(a.includes(k))))
 word.textContent=l?rows.flat().filter((v,i)=>!a.includes(i)).join(''):a.map(i=>rows.flat()[i]).join('').padEnd(g?4:6,'_')
 cue.textContent=a.length===answer.length?'Lis ta réponse puis vérifie-la.':l?'Barre le '+('JANEAVRIL'[a.length])+' de JANE AVRIL ('+(a.length+1)+'/9).':(a.length+1)+' / '+answer.length+'   '+clues[a.length]
 undo.disabled=!a.length;check.disabled=a.length!==answer.length;save()
 }
 paint()
}
