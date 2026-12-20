const GROUPS={
 '2a':[
  {title:'Les quatre conditions de la soucca',he:'משנה',from:1,to:2,figure:'conditions'},
  {title:'Pourquoi dire « invalide » ?',he:'לשון המשנה',from:3,to:6},
  {title:'Vingt coudées : voir le toit, recevoir son ombre',he:'למעלה מעשרים אמה',from:7,to:11},
  {title:'Une demeure provisoire',he:'דירת עראי',from:12,to:14,figure:'amoraim'}
 ],
 '2b':[
  {title:'Pourquoi les autres Amoraïm ne suivent-ils pas ces lectures ?',he:'במאי קמיפלגי',from:1,to:3},
  {title:'Trois traditions transmises au nom de Rav',he:'שלוש שיטות',from:4,to:8,figure:'rav'},
  {title:'La soucca de la reine Hélène',he:'סוכתה של הילני המלכה',from:9,to:12}
 ],
 '3a':[
  {title:'Une grande soucca et ses compartiments',he:'קיטוניות',from:1,to:3,figure:'helene'},
  {title:'La tête, le corps et la table',he:'ראשו ורובו ושולחנו',from:4,to:12,figure:'table'},
  {title:'Quand un bâtiment est-il une maison ?',he:'בית שאין בו ארבע אמות',from:13,to:14}
 ]
};
function commentaryHebrew(r,vowels){const he=(vowels??state.nikud==='yes')&&r.heNikud?r.heNikud:r.he;if(he.includes('<b>')||he.includes('<strong>'))return he;const separator=r.ref.startsWith('Rashi')?' - ':'. ';const at=he.indexOf(separator);return at>0&&at<160?'<strong>'+he.slice(0,at)+'</strong>'+he.slice(at):he}
function sourceComment(r,vowels){return `<div class="source-comment"><div class="hebrew comment-he" lang="he" dir="rtl">${commentaryHebrew(r,vowels)}</div><div class="french comment-fr">${r.fr}</div><a class="comment-source" href="${link(r.ref)}" target="_blank" rel="noopener noreferrer">${esc(r.ref.replace(' on Sukkah',''))} ↗</a></div>`}
function commentaryBlock(s,type){if(!s.sources[type].length)return '';return `<details class="inline-commentary" open><summary><span>${type==='rashi'?'Rachi':'Tossafot'}</span><span lang="he" dir="rtl">${type==='rashi'?'רש״י':'תוספות'}</span></summary><div class="commentary-body">${s.sources[type].map(sourceComment).join('')}</div></details>`}
function studySegment(s){return `<article class="segment" id="seg-${s.id}" data-id="${s.id}" aria-label="Soucca ${s.refLabel}"><div class="segment-meta"><span class="segment-ref">${s.type==='MISHNA'?'Michna':'Guémara'}<b>${s.refLabel}</b></span><button class="icon-btn bookmark ${state.saved.includes(s.id)?'saved':''}" data-action="bookmark" data-id="${s.id}" aria-label="${state.saved.includes(s.id)?'Retirer':'Enregistrer'} le passage ${s.refLabel}" aria-pressed="${state.saved.includes(s.id)}">${ICONS.bookmark}</button></div><div class="main-copy"><div class="hebrew main-he" lang="he" dir="rtl"><span class="text-label">${s.type==='MISHNA'?'מתני׳':'גמ׳'}</span>${highlightHe(s.hebrew)}</div><div class="french main-fr">${s.french}</div></div><div class="mobile-commentaries">${commentaryBlock(s,'rashi')}${commentaryBlock(s,'tosafot')}</div><div class="segment-links"><a href="${link(s.ref)}" target="_blank" rel="noopener noreferrer">Sefaria ↗</a>${s.rashi.length||s.tosafot.length||s.originalFrench?`<button data-action="comments" data-id="${s.id}" data-type="notes">Notes complémentaires ${ICONS.chevron}</button>`:''}</div></article>`}
function studyAside(segments,type){const rows=segments.flatMap(s=>s.sources[type]);return `<aside class="study-aside ${type==='rashi'?'rashi-col':'tos-col'}"><h3><span lang="he" dir="rtl">${type==='rashi'?'רש״י':'תוספות'}</span>${type==='rashi'?'Rachi':'Tossafot'}</h3><p class="commentary-caption">Texte original · explication française</p>${rows.length?rows.map(sourceComment).join(''):'<p class="absence">Aucun commentaire rattaché à ces passages dans cette édition.</p>'}</aside>`}
function studyPage(d){return GROUPS[state.daf].map((g,i)=>{const segs=d.segments.filter(s=>s.num>=g.from&&s.num<=g.to);return `<section class="study-section"><header class="section-heading"><span class="section-number">${String(i+1).padStart(2,'0')}</span><h2>${g.title}</h2><span class="section-he" lang="he" dir="rtl">${g.he}</span></header><div class="study-columns">${studyAside(segs,'tosafot')}<div class="study-center"><h3 class="column-title">${state.daf==='2a'&&i===0?'Michna':'Guémara'} <span lang="he" dir="rtl">${state.daf==='2a'&&i===0?'משנה':'גמרא'}</span></h3>${segs.map(studySegment).join('')}</div>${studyAside(segs,'rashi')}</div>${g.figure?FIGURES[g.figure]:''}</section>`}).join('')+synthesis(state.daf)}
function framedFigure(title,kicker,body,caption=''){return `<figure class="study-figure"><figcaption><span>${kicker}</span><h3>${title}</h3></figcaption>${body}${caption?`<p class="figure-note">${caption}</p>`:''}</figure>`}
const FIGURES={
 conditions:framedFigure('Quatre repères pour lire la Michna','Schéma · 2a:1–2',`<div class="conditions-grid">
 <div><svg viewBox="0 0 200 130" role="img" aria-label="La hauteur maximale de la soucca est de vingt coudées selon les Sages"><path d="M43 103V30H143V103M32 103H157"/><path class="roof" d="M35 27H151"/><path class="measure" d="M175 30V103M169 30H181M169 103H181"/><text x="94" y="67">20 coudées</text><text class="small" x="94" y="85">au maximum</text></svg><h4>La hauteur maximale</h4><p>Au-delà de vingt coudées : invalide selon les Sages ; Rabbi Yehouda autorise.</p></div>
 <div><svg viewBox="0 0 200 130" role="img" aria-label="La hauteur minimale est de dix tefahim"><path d="M35 103V53H150V103M25 103H161"/><path class="roof" d="M28 50H158"/><path class="measure" d="M175 53V103M169 53H181M169 103H181"/><text x="94" y="80">10 tefa’him</text><text class="small" x="94" y="97">au minimum</text></svg><h4>La hauteur minimale</h4><p>Moins de dix tefa’him : la soucca est invalide.</p></div>
 <div><svg viewBox="0 0 200 130" role="img" aria-label="Vue de dessus schématique de trois parois"><path class="wall" d="M46 105V28H154V105"/><path class="measure" d="M46 105H154"/><text x="100" y="65">Trois parois</text><text class="small" x="100" y="84">vue de dessus</text></svg><h4>Les parois</h4><p>La Michna requiert trois parois. Leurs dimensions seront précisées plus loin.</p></div>
 <div><svg viewBox="0 0 200 130" role="img" aria-label="L’ombre doit être majoritaire par rapport au soleil"><rect class="shade" x="25" y="30" width="95" height="73"/><rect class="sun" x="120" y="30" width="55" height="73"/><text x="73" y="72">Ombre</text><text class="small" x="148" y="72">Soleil</text></svg><h4>L’ombre du sekhakh</h4><p>Si le soleil l’emporte sur l’ombre, la soucca est invalide.</p></div></div>`, 'Les dessins illustrent les principes ; ils ne sont pas à l’échelle.'),
 amoraim:framedFigure('Trois façons de comprendre les vingt coudées','Le raisonnement · 2a:8–14',`<div class="principle-grid"><div><span class="principle-he" lang="he">ידיעה</span><h4>Rabba · voir</h4><p>Percevoir le sekhakh, pour avoir conscience d’habiter une soucca.</p></div><div><span class="principle-he" lang="he">צל</span><h4>Rabbi Zeïra · l’ombre</h4><p>Recevoir l’ombre du toit, pas seulement celle des hauts murs.</p></div><div><span class="principle-he" lang="he">עראי</span><h4>Rava · le provisoire</h4><p>Une hauteur qui permet une construction temporaire, même si les murs sont solides.</p></div></div>`),
 rav:framedFigure('Les traditions au nom de Rav','Mettre en regard · 2b:5–13',`<div class="comparison-list"><p><b>Rabbi Yochia</b><span>Lorsque les parois atteignent le sekhakh, les Sages autorisent aussi.</span><em>Le regard · Rabba</em></p><p><b>Rav Houna</b><span>Au-delà de quatre coudées sur quatre, ils autorisent aussi.</span><em>L’ombre · Rabbi Zeïra</em></p><p><b>Rav ‘Hanan bar Rabba</b><span>Ils autorisent dès que la surface dépasse la tête, le corps et la table.</span><em>Aucune des trois raisons précédentes</em></p></div>`, 'La Guémara distingue ici plusieurs transmissions de la position de Rav.'),
 helene:framedFigure('Où étaient assis les fils de la reine ?','Deux lectures du récit · 3a:1–3',`<div class="helene-grid"><div><h4>Selon les Sages</h4><div class="palace"><span>Grande soucca<br><b>Les fils</b></span><span class="chamber">Compartiment<br><b>La reine</b></span></div><p>Les fils résident dans l’espace valide. La reine s’isole dans le compartiment.</p></div><div><h4>Selon Rabbi Yehouda</h4><div class="palace"><span>Grande soucca</span><span class="chamber">Compartiment<br><b>La reine et ses fils</b></span></div><p>Les fils sont avec elle. L’absence de remarque des Sages devient une preuve.</p></div></div>`, 'Disposition schématique : la Guémara décrit des compartiments, sans fournir de plan architectural.'),
 table:framedFigure('Deux questions à distinguer','Conclusion du débat · 3a:12',`<div class="helene-grid"><div><h4>1. La dimension de la soucca</h4><svg viewBox="0 0 300 170" role="img" aria-label="La petite soucca doit-elle contenir également la table ?"><rect class="shade" x="42" y="17" width="216" height="134"/><circle cx="98" cy="65" r="15"/><path d="M98 82V115M79 96H117"/><rect x="153" y="57" width="72" height="54"/><text class="small" x="188" y="89">Table</text><text class="small" x="98" y="137">Tête et corps</text></svg><p>Faut-il prévoir de la place pour la table ? Beit Shammaï l’exige ; Beit Hillel se contente de la tête et de la majeure partie du corps.</p></div><div><h4>2. La place de la table</h4><svg viewBox="0 0 300 170" role="img" aria-label="Une personne dans une grande soucca et sa table dans la maison"><rect class="shade" x="17" y="17" width="148" height="134"/><rect class="sun" x="165" y="17" width="118" height="134"/><circle cx="111" cy="72" r="14"/><path d="M111 88V116M93 99H130"/><rect x="192" y="63" width="64" height="46"/><text class="small" x="88" y="41">Soucca</text><text class="small" x="225" y="41">Maison</text><text class="small" x="224" y="91">Table</text></svg><p>Même dans une grande soucca, Beit Shammaï craint que l’on suive sa table à l’intérieur de la maison. Beit Hillel ne retient pas ce décret.</p></div></div>`)
};
const SUMMARIES={
 '2a':[
 ['Hauteur supérieure à 20 coudées','<span class="ruling negative">Invalide</span> selon les Sages','Rabbi Yehouda autorise. Trois explications sont examinées dans la Guémara.','2a:1'],
 ['Hauteur inférieure à 10 tefa’him','<span class="ruling negative">Invalide</span>','L’espace intérieur est trop bas.','2a:2'],
 ['Moins de trois parois ou soleil majoritaire','<span class="ruling negative">Invalide</span>','La Michna énonce les conditions de base.','2a:2'],
 ['Parois solides, jusqu’à 20 coudées','<span class="ruling positive">Permis</span> dans l’explication de Rava','La construction doit pouvoir être provisoire ; elle peut être réalisée solidement.','2a:14']
 ],
 '2b':[
 ['Parois atteignant le sekhakh','Accord pour autoriser selon Rabbi Yochia','Le regard suit les parois jusqu’au toit.','2b:5-6'],
 ['Surface supérieure à 4 × 4 coudées','Accord pour autoriser selon Rav Houna','Une soucca plus large reçoit l’ombre du sekhakh.','2b:7-8'],
 ['Enfant n’ayant plus besoin de sa mère','Éducation à la mitsva','Obligation rabbinique invoquée dans le récit de la reine Hélène.','2b:17-18']
 ],
 '3a':[
 ['Petite soucca : place pour la table','Beit Shammaï l’exige','Rav Chemouel bar Yits’hak retient la tête, la majeure partie du corps et la table.','3a:4-5'],
 ['Grande soucca, table dans la maison','Désaccord entre Beit Shammaï et Beit Hillel','Beit Shammaï craint que l’on soit entraîné à suivre sa table.','3a:12'],
 ['Maison de moins de 4 × 4 coudées','Plusieurs règles de la maison ne s’appliquent pas','Mezouza, parapet, affections des maisons… La Baraïta se poursuit en 3b.','3a:13-14']
 ]
};
function synthesis(daf){return `<section class="study-summary"><div class="summary-heading"><span class="eyebrow">Pour retenir</span><h2>Tableau de synthèse · ${daf}</h2></div><table><thead><tr><th>Cas</th><th>Position dans la souguia</th><th>Raison / précision</th></tr></thead><tbody>${SUMMARIES[daf].map(([a,b,c,ref])=>`<tr><th scope="row">${a}<a href="${link('Sukkah '+ref)}" target="_blank" rel="noopener noreferrer">Soucca ${ref} ↗</a></th><td data-label="Position">${b}</td><td data-label="Précision">${c}</td></tr>`).join('')}</tbody></table></section>`}

const ORIGINAL_HALAKHA=__HALAKHA__;
function originalHalakha(){return `<details class="legacy-halakhah"><summary>Repères halakhiques du document initial</summary><div class="legacy-body"><p class="help-note">Synthèse conservée du document fourni. Les conversions en centimètres sont indicatives et varient selon la mesure retenue.</p>${ORIGINAL_HALAKHA}</div></details>`}

/* Mode « Page du Talmud » : le daf comme dans le livre, hébreu seul ; toucher un passage ouvre sa traduction. */
let dafSel=null;
/* Mise en page exacte du daf de Vilna : bibliothèque daf-renderer (MIT, src/vendor).
   Guémara au centre, Rachi côté reliure (inner), Tossafot côté extérieur (outer) ; les commentaires
   entourent la Guémara puis la débordent dessous, comme sur la page imprimée. */
function dafPage(){return `<div class="daf"><p class="daf-hint">Touchez un passage de la Guémara, de Rachi ou de Tossafot pour lire sa traduction et ses commentaires.</p><div class="daf-scroll"><div class="daf-page" id="daf-page" lang="he" dir="rtl"></div></div></div>`}
function dafTexts(d){
 const on=(id)=>dafSel&&dafSel.id===id;
 const strip=(h)=>state.nikud==='no'?h.replace(NIKUD,''):h;
 let prev=null;
 const main=d.segments.map((s,n)=>{let he=highlightHe(s.hebrew);let tag='';
  if(d===DATA['2a']&&n===0)he=he.replace(/^\s*<big><strong>([^<]+)<\/strong><\/big>\s*/,'<span class="daf-open">$1</span><br>');
  else if(s.type==='MISHNA'&&prev!=='MISHNA')tag='<b class="daf-tag">מתני׳ </b>';
  prev=s.type;
  return `${tag}<span class="daf-seg${on(s.id)?' on':''}" id="seg-${s.id}" data-id="${s.id}" role="button" tabindex="0" data-action="daf-open" aria-label="Soucca ${s.refLabel} : voir la traduction">${he}</span> `}).join('');
 const side=(type)=>d.segments.flatMap(s=>s.sources[type].map((r,i)=>`<span class="daf-c${on(s.id)?' on':''}" data-action="daf-open" data-id="${s.id}" data-kind="${type}" data-i="${i}" role="button" tabindex="0" aria-label="${type==='rashi'?'Rachi':'Tossafot'} sur ${s.refLabel} : voir l’explication">${commentaryHebrew(r)}</span> `)).join('');
 return [strip(main),strip(side('rashi')),strip(side('tosafot'))];
}
let dafWidth=0;
function mountDaf(){
 const root=$('#daf-page');if(!root||typeof dafRenderer!=='function')return;
 const holder=root.parentElement,cs=getComputedStyle(holder);const box=holder.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);
 const W=Math.round(Math.max(300,Math.min(860,box)*state.scale));dafWidth=holder.clientWidth;
 root.innerHTML='';root.style.width=W+'px';
 const f=(k)=>Math.round(W*k*100)/100+'px';
 const sideFont=state.rashiScript==='no'?'"Frank Ruhl Libre","Times New Roman",serif':'"Noto Rashi Hebrew","Frank Ruhl Libre",serif';
 const r=dafRenderer(root,{contentWidth:W+'px',mainWidth:'46%',padding:{vertical:f(.016),horizontal:f(.026)},innerPadding:f(.007),outerPadding:f(.007),halfway:'50%',fontFamily:{main:'"Frank Ruhl Libre","Times New Roman",serif',inner:sideFont,outer:sideFont},direction:'rtl',fontSize:{main:f(.0262),side:f(.0186)},lineHeight:{main:f(.0318),side:f(.0252)}});
 const [main,inner,outer]=dafTexts(DATA[state.daf]);
 /* la bibliothèque ajoute son propre écouteur « resize » à chaque rendu : on le neutralise et on gère le redimensionnement nous-mêmes */
 const add=window.addEventListener;window.addEventListener=function(t,fn,o){if(t==='resize')return;return add.call(this,t,fn,o)};
 const log=console.log;console.log=()=>{};
 try{r.render(main,inner,outer,state.daf.endsWith('b')?'b':'a')}finally{window.addEventListener=add;console.log=log}
}
function dafOpen(id,kind,index,quiet){
 const s=byId[id];if(!s)return;dafSel={id};
 $$('.daf-seg.on,.daf-c.on').forEach(el=>el.classList.remove('on'));$$(`[data-action="daf-open"][data-id="${id}"]`).forEach(el=>el.classList.add('on'));
 const saved=state.saved.includes(s.id);
 const block=(type,label,he)=>s.sources[type].length?`<section class="daf-sheet-com"><h3>${label} <span lang="he" dir="rtl">${he}</span></h3>${s.sources[type].map((r,i)=>`<div id="dc-${type}-${i}" class="daf-sheet-item${kind===type&&String(i)===String(index)?' focus':''}">${sourceComment(r,true)}</div>`).join('')}</section>`:'';
 const panel=$('#daf-panel');
 $('#daf-panel-title').textContent=`Soucca ${s.refLabel} · ${s.type==='MISHNA'?'Michna':'Guémara'}`;
 $('#daf-panel-body').innerHTML=`<div class="daf-sheet"><div class="hebrew main-he" lang="he" dir="rtl">${highlightHe(s.hebrew)}</div><div class="french main-fr">${s.french}</div><div class="segment-links"><a href="${link(s.ref)}" target="_blank" rel="noopener noreferrer">Sefaria ↗</a><button class="icon-btn bookmark ${saved?'saved':''}" data-action="bookmark" data-id="${s.id}" aria-label="${saved?'Retirer':'Enregistrer'} le passage ${s.refLabel}" aria-pressed="${saved}">${ICONS.bookmark}</button></div>${block('rashi','Rachi','רש״י')}${block('tosafot','Tossafot','תוספות')}${s.sources.rashi.length||s.sources.tosafot.length?'<p class="nikud-note">Voyelles de Rachi et Tossafot ajoutées automatiquement (Nakdan de Dicta) : il peut rester des erreurs.</p>':''}${s.originalFrench?`<section class="daf-sheet-com"><h3>Explication du document initial</h3><div class="french">${s.originalFrench}</div></section>`:''}</div>`;
 const wasOpen=!panel.hidden;panel.hidden=false;document.body.classList.add('daf-panel-open');if(!wasOpen&&!quiet)remountDaf();
 const pb=$('#daf-panel-body');
 requestAnimationFrame(()=>{
  const el=kind?$(`#dc-${kind}-${index}`):null;pb.scrollTop=el?el.offsetTop-pb.offsetTop:0;
  if(quiet)return;
  /* si le passage touché passe sous le panneau, on remonte la page juste ce qu'il faut */
  const target=document.querySelector(kind?`.daf-c[data-id="${id}"][data-kind="${kind}"][data-i="${index}"]`:`#seg-${id}`);
  if(target){const r=target.getClientRects()[0]||target.getBoundingClientRect(),pr=panel.getBoundingClientRect(),limit=(pr.width<innerWidth*.9?innerHeight:pr.top)-16,top=$('.top-shell').getBoundingClientRect().bottom+12;if(r.bottom>limit||r.top<top)window.scrollBy({top:r.top-top-24,behavior:wasOpen?'smooth':'instant'})}
  if(!wasOpen)$('#daf-panel-close').focus({preventScroll:true});
 });
}

function closeDafPanel(){const panel=$('#daf-panel');if(!panel||panel.hidden)return;panel.hidden=true;document.body.classList.remove('daf-panel-open');remountDaf();$('#daf-panel-body').innerHTML='';const back=dafSel&&document.getElementById('seg-'+dafSel.id);if(back&&document.activeElement&&panel.contains(document.activeElement))back.focus({preventScroll:true})}
