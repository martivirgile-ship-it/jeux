const carnets=[{"alt": "Des calebasses suspendues à une liane, parmi des fleurs et des feuilles en cœur.", "intro": "Une calebasse a échoué sur une plage. Quel trajet a-t-elle suivi ? Compare chaque trajet aux trois indices. Entoure « Possible » si tout correspond et « Écarté » dès qu’un indice ne colle pas.", "notes": ["1. Le fruit a la même forme que les deux grands fruits du dessin.", "2. Il a parcouru plus de 4 000 km.", "3. Il a flotté moins de 300 jours."], "lines": ["A · Fruit rond, 4 800 km, 240 jours.", "B · Fruit en bouteille, 4 200 km, 280 jours.", "C · Fruit en bouteille, 3 600 km, 270 jours.", "D · Fruit en bouteille, 4 500 km, 310 jours.", "Peut-on être sûr que personne n’a transporté le fruit en bateau ?"], "opts": [["Possible", "Écarté"], ["Possible", "Écarté"], ["Possible", "Écarté"], ["Possible", "Écarté"], ["Oui", "Non"]], "answers": [1, 0, 1, 1, 1], "why": "Les fruits ont un col étroit. A est trop rond. C vient de trop près et D a dérivé trop longtemps. Seul B convient. Un voyage sur l’eau est plausible, mais des humains ont aussi pu transporter les graines.", "hint": "Un seul trajet respecte les trois indices. Est-ce une preuve ou une possibilité ?", "label": "", "offsets": [], "secret": "", "crops": [], "letters": "", "describe": [], "place": "JARDINS DU MUSÉUM", "source": "Muséum de Toulouse, La calebasse, la plante aux mille visages", "url": "https://museum.toulouse-metropole.fr/calebasse-la-plante-aux-mille-visages/"}, {"alt": "Maisons aux balcons de bois. De grosses pierres plates dépassent au bord du Lot.", "intro": "Observe les maisons au bord du Lot. Pour chaque devinette, entoure un mot. Recopie la lettre demandée dans la case du bas, de gauche à droite.", "notes": ["Les tanneurs lavaient des peaux sur de grandes dalles appelées gandouliers."], "lines": ["Je dépasse de la façade. On s’y accoude. Prends la 4ᵉ lettre.", "On me lavait dans le Lot. Garde ma dernière lettre.", "Les poutres sont faites de moi. Prends la 3ᵉ lettre.", "Je suis la matière des dalles au ras de l’eau. Prends la 4ᵉ lettre."], "opts": [["Toit", "Balcon"], ["Peau", "Drap"], ["Fer", "Bois"], ["Pierre", "Planche"]], "answers": [1, 0, 1, 0], "why": "Le C de balcon, le U de peau, le I de bois et le R de pierre donnent CUIR. Les maisons des tanneurs s’appellent ici des calquières. Repère les gandouliers qui dépassent sous les balcons.", "hint": "Compte les lettres du mot choisi à partir de la gauche.", "label": "La matière", "offsets": [3, 3, 2, 3], "secret": "CUIR", "crops": [], "letters": "", "describe": [], "place": "LES CALQUIÈRES", "source": "Terres d’Aveyron, Guide de visite d’Espalion, étape 14", "url": "https://www.terresdaveyron.com/app/uploads/terres-daveyron/2025/06/GV_Espalion_2025.pdf#page=4"}, {"alt": "Le hameau se niche au fond des gorges. Une prairie en croissant entoure une butte rocheuse.", "intro": "Suis du doigt le bord de la prairie sur le dessin. Réponds aux deux questions. Puis classe les trois étapes de la rivière de 1 (la plus ancienne) à 3 (la plus récente).", "notes": ["Indice    La Vis coulait autrefois dans la grande boucle appelée méandre."], "lines": ["Quelle forme dessine la prairie ?", "Que contourne cette boucle ?", "Une prairie occupe le lit abandonné.", "La Vis fait un grand détour.", "La rivière coupe la boucle au plus court."], "opts": [["Étoile", "Croissant"], ["Une butte", "Un lac"], ["1", "2", "3"], ["1", "2", "3"], ["1", "2", "3"]], "answers": [1, 0, 2, 0, 1], "why": "Le croissant de prairie contourne la butte. La Vis faisait un détour, puis elle a pris un raccourci il y a environ 6 000 ans. La prairie occupe son ancien lit. À vous de montrer les deux trajets dans le paysage.", "hint": "Chaque numéro ne sert qu’une fois. Où passait l’eau avant le raccourci ?", "label": "", "offsets": [], "secret": "", "crops": [], "letters": "", "describe": [], "place": "CIRQUE DE NAVACELLES", "source": "Office de tourisme du Lodévois et Larzac, Cirque de Navacelles", "url": "https://www.tourisme-lodevois-larzac.fr/decouvrir/cirque-de-navacelles"}, {"alt": "Le pont Valentré. À gauche, une rive boisée, puis des piles de pierre, une tour centrale et une rive rocheuse à droite.", "intro": "Retrouve les quatre petits dessins dans le grand. Quel détail vois-tu le plus à gauche ? Entoure sa lettre sur la première ligne. Continue vers la droite, une lettre par ligne.", "notes": [], "lines": ["Premier détail", "Deuxième détail", "Troisième détail", "Dernier détail"], "opts": [["U", "R", "O", "T"], ["U", "R", "O", "T"], ["U", "R", "O", "T"], ["U", "R", "O", "T"]], "answers": [3, 2, 0, 1], "why": "Tout à gauche, les arbres et la roche donnent T. La pointe de la pile donne O. Le passage de la tour centrale donne U. Les rochers de droite donnent R. Sur place, cherche le petit diable sculpté sur la tour du milieu.", "hint": "Regarde les contours de la pierre et des branches. Chaque lettre ne sert qu’une fois.", "label": "La cachette", "offsets": [0, 0, 0, 0], "secret": "TOUR", "crops": [[0.5, 0.585, 0.128], [0.935, 0.619, 0.128], [0.35, 0.61, 0.128], [0.065, 0.589, 0.128]], "letters": "UROT", "describe": ["Passage sous la tour centrale", "Rochers de la rive droite", "Pile de pierre à gauche du centre", "Arbres sur la rive gauche du dessin"], "place": "VALLÉE DU LOT", "source": "Office de tourisme Cahors Vallée du Lot, Une journée à Cahors", "url": "https://www.cahorsvalleedulot.com/explorer/visitez-la-vallee-du-lot/une-journee-a-cahors/"}];
function carnet(){
 const d=carnets[id-35],a=s.carnet??=d.answers.map(()=>null),keys=[]
 box.className='garden excursion carnet'
 let im=el(box,'img');im.src='detail'+id+'.webp';im.alt=d.alt
 el(box,'p','',[
 'On a trouvé une calebasse sur une plage. Lequel des quatre trajets correspond à ces trois indices ?',
 'Observe les maisons au bord du Lot. Choisis un mot par devinette. Le jeu prend la lettre demandée et écrit le mot secret en bas.',
 d.intro,
 'Retrouve les quatre détails dans le grand dessin. Sur la première ligne, choisis la lettre du détail le plus à gauche. Continue vers la droite, une lettre par ligne.'
 ][id-35])
 if(d.notes.length){const notes=el(box,'div','releves');for(const v of d.notes)el(notes,'div','',v)}
 if(id===35)el(box,'p','','Pour chaque trajet, choisis « Possible » si les trois indices correspondent. Sinon, choisis « Écarté ».')
 if(id===38){
 const fragments=el(box,'div','fragments')
 d.crops.forEach(([x,y,w],k)=>{
 const frame=el(fragments,'div'), art=el(frame,'div','zoomLot')
 art.style.backgroundImage='url("detail38.webp")'
 art.style.backgroundSize=100/w+'% auto'
 art.style.backgroundPosition=(x-w/2)*100/(1-w)+'% '+(y-w)*100/(1-2*w)+'%'
 art.setAttribute('role','img');art.setAttribute('aria-label',d.describe[k])
 el(frame,'strong','',d.letters[k])
 })
 }
 d.lines.forEach((v,i)=>{
 if(id===37&&i===2)el(box,'p','','1 = au début · 2 = ensuite · 3 = aujourd’hui. Utilise chaque numéro une fois.')
 const row=el(box,'div','stage'),q=el(row,'span','',v),group=el(row,'div')
 group.setAttribute('role','group');group.setAttribute('aria-label',v)
 keys.push(d.opts[i].map((x,j)=>btn(group,x,()=>{
 if(id===37&&i>=2||id===38){let old=a.indexOf(j,id===37?2:0);if(old!==-1&&old!==i)a[old]=null}
 a[i]=a[i]===j?null:j;paint();say('')
 })))
 })
 let output
 if(d.secret){let l=el(box,'div','surname');el(l,'span','',d.label);output=el(l,'strong')}
 let check=btn(box,'Vérifier',()=>{
 let err=a.flatMap((v,i)=>v===d.answers[i]?[]:[i+1])
 if(id===35&&err.length)return say('À revoir · '+['A · Regarde le haut des fruits. Sont-ils tout ronds ou ont-ils un col étroit ?','B · Vérifie les trois indices. 4 200 dépasse 4 000 et 280 est inférieur à 300.','C · Compare 3 600 km à la distance minimale de 4 000 km.','D · Le fruit a flotté 310 jours. Est-ce moins de 300 ?','Les indices disent-ils si le fruit a fait tout le voyage dans l’eau ?'][err[0]-1])
 say(err.length?'À revoir · '+(err.length===1?'ligne ':'lignes ')+err.join(', ')+'. '+d.hint:'Bravo ! '+d.why)
 });check.className='gardenCheck'
 function paint(){
 keys.forEach((r,i)=>r.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===a[i]))))
 if(output)output.textContent=a.map((j,i)=>j===null?'_':d.opts[i][j][d.offsets[i]].toUpperCase()).join('')
 check.disabled=a.includes(null);save()
 }
 paint()
}
