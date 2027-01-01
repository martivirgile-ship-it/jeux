const unitGames=[{"slug": "rencontre", "city": "Montpellier", "place": "MUSÉE FABRE", "name": "Prendre la…", "kind": "Mot caché", "note": "Quatre détails de La Rencontre, peinte par Gustave Courbet en 1854.", "rule": "Retrouve chaque détail dans le dessin. Écris son nom sur les tirets. Recopie la lettre sur le trait épais dans la case de droite. Lis les quatre cases de haut en bas.", "rows": ["Je quitte la tête pour saluer.", "Je touche le sol à chaque pas.", "Je porte le matériel du peintre.", "Je marche à quatre pattes."], "choices": ["CHAPEAU", "BÂTON", "SAC", "CHIEN"], "ans": [3, 3, 0, 3], "why": "Le P de chapeau, le O de bâton, le S de sac et le E de chien donnent POSE. Dans le tableau, Courbet s’est peint lui-même, son matériel sur le dos.", "hint": ["On le soulève pour dire bonjour.", "Le marcheur s’appuie dessus.", "Il se porte sur le dos.", "C’est le seul animal du dessin."], "source": "Musée Fabre · Gustave Courbet, La Rencontre", "url": "https://www.museefabre.fr/sites/default/files/2022-07/fiche_pedagogique_xixecourbet_la_rencontre.pdf", "extra": "Devant le tableau, cherche qui tient à la fois un chapeau et un bâton."}, {"slug": "drapiers", "city": "Gourdon", "place": "CITÉ MÉDIÉVALE", "name": "Chez le drapier", "kind": "Suites de motifs", "note": "Dans les rues de Gourdon, les drapiers vendaient des étoffes.", "rule": "Pars de la gauche. Sur chaque tissu, les mêmes dessins reviennent dans le même ordre. Quel dessin remplace le point d’interrogation ? Entoure-le sur la ligne du même numéro.", "rows": ["Tissu 1", "Tissu 2", "Tissu 3", "Tissu 4"], "choices": ["Losange", "Fleur", "Chevrons"], "ans": [0, 2, 1, 2], "why": "Sur le premier tissu, une fleur alterne avec un losange. Sur le deuxième, les chevrons vont par deux. Sur le troisième, la fleur vient après les chevrons. Sur le dernier, deux losanges précèdent les chevrons.", "hint": ["Après chaque fleur vient la même forme.", "Regarde les trois premiers dessins. Combien de fois vois-tu les chevrons ?", "Reprends les trois premiers motifs dans le même ordre.", "Montre les quatre premiers dessins. Lequel vient après deux losanges ?"], "source": "Pays de Gourdon · La cité médiévale", "url": "https://www.tourisme-gourdon.com/offres/cite-medievale-de-gourdon-gourdon-fr-5847540/", "extra": "À deux, inventez une nouvelle suite. Cachez-en un morceau avec le doigt."}, {"slug": "empreinte", "city": "Rodez", "place": "MUSÉE SOULAGES", "name": "De l’autre côté du toit", "kind": "Jeu de miroir", "note": "Une maison gravée sur une plaque, trois tirages possibles.", "rule": "Imagine que tu regardes la grande maison dans un miroir. La gauche et la droite s’échangent. Entoure le côté où se retrouvera chaque détail. Puis entoure la lettre du bon tirage.", "rows": ["La cheminée sera…", "La porte sera…", "La lune sera…", "Quel est le bon tirage ?"], "choices": [["À gauche", "À droite"], ["À gauche", "À droite"], ["À gauche", "À droite"], ["A", "B", "C"]], "ans": [1, 0, 0, 2], "why": "La cheminée passe à droite, la porte et la lune passent à gauche. C’est le tirage C. En A, la porte n’a pas changé de côté. En B, c’est la cheminée qui est restée en place.", "hint": ["Sur la plaque, la cheminée est à gauche. Change de côté.", "La porte est sous la lune. Elles changent de côté ensemble.", "Regarde de quel côté se trouve le disque bleu sur la plaque.", "Vérifie la porte en A et la cheminée en B."], "source": "Musée Soulages · Gravure et motif de la maison", "url": "https://musee-soulages-rodez.fr/fr/fiche/agenda/mes-vacances-de-noel-au-musee-soulages-rodez_TFO12202-FMA-20261130154502305/", "extra": "Pour vérifier, regarde le dessin dans un miroir en cachant les petits tirages."}, {"slug": "tessons", "city": "Lattes", "place": "LATTARA", "name": "Les pots cassés", "kind": "Observation", "note": "À la fin du banquet, on a retrouvé quatre morceaux de poterie.", "rule": "Compare chaque morceau aux quatre vases. Regarde le motif du milieu et les marques juste en dessous. Entoure la lettre du vase qui porte les deux mêmes décors. Utilise chaque lettre une fois.", "rows": ["Morceau 1", "Morceau 2", "Morceau 3", "Morceau 4"], "choices": ["A", "B", "C", "D"], "ans": [3, 2, 0, 1], "why": "Le premier morceau porte des losanges et des points comme D. Les chevrons du deuxième viennent de C. Le troisième a les losanges et les traits de A. Les fleurs du dernier appartiennent à B.", "hint": ["A et D ont des losanges. Lequel a des points en dessous ?", "Cherche les doubles flèches.", "Sous les losanges, cherche les petits traits inclinés.", "Le motif du milieu ressemble à une fleur."], "source": "Lattara · Banquets méditerranéens", "url": "https://museelattara.fr/jeune-public/en-famille-0", "extra": "Un morceau de poterie cassée s’appelle un tesson. Les décors sont inventés."}];
function solo(){
 const v=unitGames[id-39],word=id===39, arr=s.solo??=v.rows.map(()=>word?'':null),keys=[]
 box.className='garden excursion carnet solo'
 const img=el(box,'img');img.src='detail'+id+'.webp';img.alt=[
 'Quatre dessins. Un chapeau à ruban, un sac à dos, un bâton et un chien.',
 '1. Fleur, losange, fleur, losange, fleur, losange, fleur. 2. Chevrons, chevrons, fleur, chevrons, chevrons, fleur, chevrons. 3. Losange, chevrons, fleur, losange, chevrons, fleur, losange, chevrons. 4. Fleur, losange, losange, chevrons, fleur, losange, losange, chevrons, fleur, losange, losange.',
 'Plaque avec cheminée à gauche, porte et lune à droite. Sur les tirages, la lune est à gauche. A a sa porte et sa cheminée à droite. B a les deux à gauche. C a la porte à gauche et la cheminée à droite.',
 'A losanges et traits, B fleurs et points, C chevrons et traits, D losanges et points. Morceau 1 losanges et points, 2 chevrons et traits, 3 losanges et traits, 4 fleurs et points.'
 ][id-39]
 el(box,'p','',word?'Écris le nom de chaque dessin en face de sa devinette. Les lettres du mot caché apparaissent en bas. Quel mot complète le titre ?':v.rule.replaceAll('Entoure','Choisis').replaceAll('entoure','choisis'))
 let result
 v.rows.forEach((q,i)=>{
  const row=el(box,'div','stage'),group=el(row,'div')
  row.insertBefore(el(row,'span','',q),group)
  if(word){
   const f=el(group,'input');f.autocomplete='off';f.spellcheck=false;f.maxLength=v.choices[i].length;f.placeholder=f.maxLength+' lettres';f.value=arr[i];f.setAttribute('aria-label',q+' '+f.placeholder)
   f.oninput=()=>{arr[i]=f.value.trim();paint();say('')};keys.push(f)
  }else{
   group.setAttribute('role','group');group.setAttribute('aria-label',q)
   keys.push((id===41?v.choices[i]:v.choices).map((label,j)=>{
    let k=btn(group,label,()=>{arr[i]=arr[i]===j?null:j;paint();say('')})
    if(id===40){let pic=el(k,'img');pic.alt='';pic.src='motif'+j+'.webp';k.prepend(pic)}
    return k
   }))
  }
 })
 if(word){let l=el(box,'div','surname');el(l,'span','','Prendre la…');result=el(l,'strong')}
 const check=btn(box,'Vérifier',()=>{
  let err=arr.findIndex((x,i)=>word?norm(x)!==norm(v.choices[i]):x!==v.ans[i])
  say(err<0?'Bravo ! '+v.why:'À revoir · ligne '+(err+1)+'. '+v.hint[err])
 });check.className='gardenCheck'
 el(box,'p','apart',v.extra)
 function paint(){
  if(word)result.textContent=arr.map((x,i)=>norm(x)[v.ans[i]]||'_').join('')
  else keys.forEach((r,i)=>r.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===arr[i]))))
  check.disabled=arr.some(x=>x===null||x==='');save()
 }
 paint()
}
