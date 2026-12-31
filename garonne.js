const garonne=[["capitole", "Toulouse", "La roue du Capitole", "Code secret", "jeune logique", "Place du Capitole, les colonnes de marbre rose cachent la clé d’un message.", "#102952", "#2355A0", "Face au Capitole, compte les grandes colonnes de marbre rose au centre de la façade. Si tu joues à la maison, trouve le nombre de lettres du mot CAPITOLE. C’est ta clé.", [["Combien de colonnes as-tu comptées ?", "8"], ["Sur la roue, pars de K et recule de cette valeur, dans le sens inverse des aiguilles d’une montre. Sur quelle lettre arrives-tu ?", "C"], ["Fais de même pour chaque lettre de K I X Q B W C T. Quel titre portait un ancien magistrat de Toulouse ?", "CAPITOUL"]], "Chaque colonne représente un des huit capitouls. En reculant de huit lettres, K donne C, I donne A, X donne P, Q donne I, B donne T, W donne O, C donne U et T donne L."], ["reynerie", "La Reynerie", "Le bal des saisons", "Placement", "logique magazine", "À la Reynerie, les personnages de six peintures s’invitent au bal du château.", "#102952", "#2355A0", "À la Reynerie, six peintures au-dessus des portes représentent les quatre saisons, la Peinture et l’Architecture. Imaginons leur bal. Placez les saisons aux places numérotées.", [["L’Hiver fait face à la Peinture. Quelle place occupe l’Hiver ?", "4"], ["Le Printemps est entre les deux arts, juste à côté de chacun. Quelle est sa place ?", "2"], ["L’Été fait face au Printemps. Où est-il ?", "5"], ["Quelle place reste à l’Automne ?", "6"]], "Face à la palette, l’Hiver prend le 4. Entre la palette et le compas, le Printemps prend le 2. En face, l’Été prend le 5. Reste le 6 pour l’Automne. Ce placement est inventé pour le jeu."], ["canal", "Occitanie", "De ville en ville", "Mot caché", "lettres magazine", "Cinq étapes en Occitanie. Leurs initiales vous mettront sur la voie d’un ouvrage de Pierre-Paul Riquet.", "#102952", "#2355A0", "Trouvez les cinq villes d’Occitanie. Lisez ensuite leurs initiales de haut en bas pour compléter le nom de la voie d’eau dessinée ici.", [["Ma Cité aux deux enceintes domine l’Aude.", "CARCASSONNE"], ["Toulouse-Lautrec est né chez moi, au bord du Tarn.", "ALBI"], ["La Robine longe mon palais des Archevêques.", "NARBONNE"], ["Mon escalier monumental accueille d’Artagnan, dans le Gers.", "AUCH"], ["Bernadette priait dans ma grotte de Massabielle.", "LOURDES"], ["Le … du Midi", "CANAL"]], "Les initiales C, A, N, A et L donnent CANAL. Les cinq villes forment un acrostiche, pas un itinéraire. Le canal du Midi relie Toulouse à l’étang de Thau."], ["pont-neuf", "Toulouse", "Sous quelle arche ?", "Déduction", "jeune logique", "Au bord de la Garonne, trois équipages se donnent rendez-vous sous le Pont-Neuf.", "#102952", "#2355A0", "Depuis le quai, compte les grandes arches du Pont-Neuf, de gauche à droite comme sur le dessin. Ignore les petites ouvertures dans les piles. Chaque bateau passe sous une arche différente.", [["Le bateau à voile passe sous l’arche du milieu. Quel numéro ?", "4"], ["Une arche sépare la barque du voilier. La barque est à sa gauche. Quel est son numéro ?", "2"], ["Le canoë est à droite du voilier. Il a quatre arches de plus à sa gauche qu’à sa droite. Quel est son numéro ?", "6"]], "Sur sept arches, la quatrième est au milieu. La troisième sépare la barque du voilier. À droite du voilier, seule la sixième laisse cinq arches à gauche et une à droite."]];
function river(){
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
