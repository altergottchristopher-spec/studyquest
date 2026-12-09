// Interactive cell for the Biology pages: a microscope-slide view of an animal or plant cell.
// CELL.html() is the explorer under the units; CELL.forChapter(i) is a smaller player of that chapter's processes;
// CELL.tree(s,tile) lays the chapter tiles out as leaves on a tree. Each .cellx block keeps its own state.
(()=>{
// key → [name, where, what it does, chapter number]
const O={
 membrane:['Plasma membrane','All cells','A phospholipid bilayer studded with proteins. It is selectively permeable: it decides what enters and leaves, and its proteins handle transport, signaling and cell adhesion.',5],
 nucleus:['Nucleus','Eukaryotic cells','Holds most of the cell\'s DNA as chromatin. A double-membrane nuclear envelope with nuclear pores surrounds it; mRNA is transcribed here and leaves through the pores.',4],
 nucleolus:['Nucleolus','Inside the nucleus','A dense region where rRNA is made and ribosomal subunits are assembled before being exported to the cytosol.',4],
 rer:['Rough ER','Eukaryotic cells','ER membranes covered with ribosomes. Proteins meant for secretion, membranes or lysosomes enter it while still being translated, and glycosylation begins here.',4],
 ser:['Smooth ER','Eukaryotic cells','ER without ribosomes. It makes lipids, detoxifies drugs (abundant in liver cells), stores Ca²⁺ (in muscle) and helps with carbohydrate metabolism.',4],
 golgi:['Golgi apparatus','Eukaryotic cells','A stack of flattened sacs. Its cis face receives vesicles from the ER; proteins are modified, sorted and shipped from the trans face to their destinations.',4],
 ribo:['Ribosomes','All cells','Made of rRNA and protein, they translate mRNA into polypeptides. Free ribosomes make cytosolic proteins; bound ribosomes on the ER make secreted and membrane proteins.',12],
 mito:['Mitochondria','Nearly all eukaryotic cells','The cell\'s ATP factories. The citric acid cycle runs in the matrix; the electron transport chain and ATP synthase sit in the folded inner membrane (cristae). They have their own DNA, a clue to their bacterial origin.',7],
 lyso:['Lysosomes','Mainly animal cells','Acidic sacs (pH about 4.8) of hydrolytic enzymes that digest macromolecules taken in by endocytosis or the cell\'s own worn-out parts (autophagy).',4],
 perox:['Peroxisome','Eukaryotic cells','Breaks down hydrogen peroxide with catalase and metabolizes fatty acids and amino acids. It forms by budding from the ER.',4],
 vesicle:['Vesicles','Eukaryotic cells','Small membrane bubbles that carry cargo from the ER to the Golgi and on to the plasma membrane, where they release it by exocytosis.',5],
 centro:['Centrosome','Animal cells','The main microtubule-organizing center, with a pair of centrioles. It organizes the mitotic spindle when the cell divides.',16],
 cyto:['Cytoskeleton','All eukaryotic cells','Microtubules, intermediate filaments and actin filaments. They give the cell its shape, move organelles along tracks and power cell movement.',4],
 cytosol:['Cytosol','All cells','The fluid between organelles. Glycolysis, many signaling steps and the start of protein synthesis happen here.',7],
 chloro:['Chloroplasts','Plants and algae','Sites of photosynthesis. Light reactions run in the stacked thylakoids (grana); the Calvin cycle runs in the stroma. Like mitochondria, they have their own DNA.',8],
 vacuole:['Central vacuole','Plant cells','Can fill up to 90% of the cell. It stores water, ions and pigments, and its water pressure (turgor) keeps the plant firm.',4],
 wall:['Cell wall','Plants, fungi, bacteria','A layer outside the membrane; in plants it is mostly cellulose. It gives strength and stops the cell from bursting in hypotonic surroundings.',10]
};
const ONLY={plant:['chloro','vacuole','wall'],animal:['lyso','centro']};

// Processes: each step = [organelle lit, [x,y] in the 900×600 drawing, what the traveler is now, caption]
const P={
 express:{n:'Gene expression',ch:12,kind:'animal',steps:[
  ['nucleus',[310,300],'DNA','In the nucleus, RNA polymerase reads the template strand of a gene and builds a pre-mRNA.'],
  ['nucleus',[360,300],'pre-mRNA','The pre-mRNA is processed: a 5′ cap and poly-A tail are added and introns are spliced out.'],
  ['nucleus',[418,290],'mRNA','The mature mRNA leaves through a nuclear pore.'],
  ['ribo',[520,250],'polypeptide','A ribosome reads the codons; tRNAs bring the matching amino acids, joined by peptide bonds.'],
  ['cytosol',[575,290],'protein','At the stop codon the polypeptide is released and folds into a working protein.']]},
 secretion:{n:'Protein secretion',ch:4,kind:'animal',steps:[
  ['nucleus',[330,290],'gene','A gene for a secreted protein (such as insulin) is transcribed into mRNA in the nucleus.'],
  ['nucleus',[410,250],'mRNA','The mRNA leaves through a nuclear pore.'],
  ['rer',[465,222],'polypeptide','A ribosome docks on the rough ER; the growing polypeptide is threaded inside and folds.'],
  ['vesicle',[530,165],'protein','A transport vesicle buds off and carries it to the cis face of the Golgi.'],
  ['golgi',[600,205],'protein','The Golgi adds sugars, then sorts and packages the protein at its trans face.'],
  ['vesicle',[690,190],'protein','A secretory vesicle carries it toward the cell surface.'],
  ['membrane',[735,175],'protein','The vesicle fuses with the plasma membrane: exocytosis.'],
  ['membrane',[805,120],'secreted','The protein is released outside the cell.']]},
 endo:{n:'Endocytosis',ch:5,kind:'animal',steps:[
  ['membrane',[860,330],'LDL','An LDL particle carrying cholesterol arrives at the cell.'],
  ['membrane',[789,330],'LDL + receptor','It binds LDL receptors clustered in a clathrin-coated pit.'],
  ['vesicle',[735,350],'vesicle','The pit pinches off as a vesicle: receptor-mediated endocytosis.'],
  ['lyso',[675,375],'digesting','The vesicle fuses with a lysosome; acid hydrolases break the particle down.'],
  ['cytosol',[600,320],'cholesterol','Cholesterol is released into the cytosol.'],
  ['ser',[240,430],'cholesterol','The smooth ER uses it to build membranes and other lipids.']]},
 resp:{n:'Cellular respiration',ch:7,kind:'animal',steps:[
  ['membrane',[50,330],'glucose','Glucose arrives from the blood.'],
  ['membrane',[121,330],'glucose','A GLUT transporter lets it in by facilitated diffusion.'],
  ['cytosol',[160,280],'2 pyruvate','Glycolysis in the cytosol splits glucose into 2 pyruvate, netting 2 ATP and 2 NADH.'],
  ['mito',[200,222],'acetyl CoA','Pyruvate enters a mitochondrion and becomes acetyl CoA, releasing CO₂.'],
  ['mito',[212,210],'NADH, FADH₂','The citric acid cycle in the matrix releases more CO₂ and loads NADH and FADH₂.'],
  ['mito',[222,205],'≈30 ATP','The electron transport chain pumps H⁺; ATP synthase makes about 30 ATP, and O₂ becomes water.'],
  ['membrane',[175,185],'CO₂','CO₂ diffuses out across the plasma membrane.'],
  ['membrane',[95,120],'CO₂','It leaves in the blood and is breathed out.']]},
 photo:{n:'Photosynthesis',ch:8,kind:'plant',steps:[
  ['wall',[270,8],'light','Sunlight reaches the leaf cell.'],
  ['chloro',[262,150],'light','Light passes the wall and is absorbed by chlorophyll in the thylakoids.'],
  ['chloro',[270,150],'ATP + NADPH','Light reactions: water is split (releasing O₂), and ATP and NADPH are made.'],
  ['chloro',[280,150],'G3P','Calvin cycle in the stroma: rubisco fixes CO₂, and ATP and NADPH turn it into G3P.'],
  ['cytosol',[240,215],'sucrose','G3P is exported and built into sucrose, starch and cellulose.'],
  ['mito',[205,215],'ATP','Plant mitochondria break the sugar down for ATP: plants respire too.']]},
 signal:{n:'Cell signaling',ch:9,kind:'animal',steps:[
  ['membrane',[870,445],'EGF','A growth factor (EGF) arrives at the cell.'],
  ['membrane',[740,415],'receptor','It binds a receptor tyrosine kinase; two receptors pair and phosphorylate each other.'],
  ['cytosol',[660,425],'Ras-GTP','Relay proteins switch on Ras by swapping its GDP for GTP.'],
  ['cytosol',[560,345],'MAPK','A kinase cascade (Raf → MEK → MAPK) amplifies the signal.'],
  ['nucleus',[405,305],'MAPK','MAPK enters the nucleus and activates transcription factors.'],
  ['nucleus',[330,290],'genes on',"Genes for cell division switch on: the cell's response."]]}
};
const BYCH={3:['secretion','endo'],4:['endo','secretion'],6:['resp'],7:['photo','resp'],8:['signal'],11:['express','secretion'],13:['signal','express']};

const C=(cx,cy,r,cls='')=>`<circle class="${cls}" cx="${cx}" cy="${cy}" r="${r}"/>`;
const mito=(x,y,a)=>`<g transform="translate(${x} ${y}) rotate(${a})"><ellipse rx="48" ry="22" class="mo"/><path class="mi" d="M-36 0 l8 -14 l8 26 l8 -26 l8 26 l8 -26 l8 26 l8 -14"/></g>`;
const chl=(x,y,a)=>`<g transform="translate(${x} ${y}) rotate(${a})"><ellipse rx="44" ry="24" class="co"/>${[-22,-6,10,26].map(d=>`<rect x="${d-6}" y="-10" width="12" height="20" rx="3" class="gr"/>`).join('')}</g>`;
const arcs=(rs,a0,a1,cx,cy)=>rs.map(r=>{const p=a=>[cx+r*Math.cos(a*Math.PI/180),cy+r*Math.sin(a*Math.PI/180)].map(Math.round).join(' ');return `<path d="M${p(a0)} A${r} ${r} 0 0 1 ${p(a1)}"/>`}).join('');
const dotsOn=(rs,a0,a1,cx,cy,n)=>rs.flatMap(r=>Array.from({length:n},(_,i)=>{const a=(a0+(a1-a0)*(i+.5)/n)*Math.PI/180;return C(Math.round(cx+(r+6)*Math.cos(a)),Math.round(cy+(r+6)*Math.sin(a)),3,'rb')})).join('');
// Invisible click zone (stroke width in drawing units) drawn under each organelle so near-misses still count; none for the cytosol background
const HW={membrane:14,wall:30,nucleus:14,nucleolus:8,rer:18,ser:22,golgi:22,vesicle:22,mito:28,chloro:26,lyso:22,perox:26,centro:26,ribo:18,vacuole:14,cyto:14};
// Open curves and outlines only count near their line, not the area they enclose
const EDGE=['membrane','wall','cyto','rer','ser','golgi'];
const G=(k,body,i=0)=>`<g class="org${ONLY.plant.includes(k)?' p-only':''}${ONLY.animal.includes(k)?' a-only':''}" data-k="${k}" tabindex="0" role="button" aria-label="${O[k][0]}"><g class="drift" style="--dl:${-i*1.3}s">${HW[k]?`<g class="halo${EDGE.includes(k)?' edge':''}" style="--hw:${HW[k]}px" aria-hidden="true">${body}</g>`:''}${body}</g></g>`;
const blob='M120,300 C110,150 260,70 450,75 C640,80 800,140 790,300 C780,470 640,535 450,530 C250,525 130,450 120,300Z';

function svg(){return `<svg class="cell-svg" viewBox="0 0 900 600" aria-label="Diagram of a eukaryotic cell">
<defs><filter id="glow"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
${G('wall','<rect x="92" y="52" width="716" height="496" rx="50" class="wl"/>')}
${G('cytosol',`<path class="cy a-shape" d="${blob}"/><rect class="cy p-shape" x="110" y="70" width="680" height="460" rx="38"/>`)}
${G('cyto',`<path class="ck" d="M150 260 Q300 200 460 120 M170 400 Q340 360 520 520 M620 100 Q700 260 760 420 M300 520 Q520 400 760 300"/>`)}
${G('vacuole','<ellipse cx="610" cy="410" rx="150" ry="92" class="vc"/>')}
${G('ser',`<path class="se" d="M170 430 q20 -30 45 -5 t45 0 t45 -5 M185 465 q25 -25 50 0 t50 0 M200 395 q20 -22 40 0 t40 -2"/>`,2)}
${G('rer',`<g class="re">${arcs([112,128,144],-105,70,330,290)}</g>${dotsOn([112,128,144],-105,70,330,290,9)}`,1)}
${G('nucleus',`<circle cx="330" cy="290" r="92" class="nu"/><circle cx="330" cy="290" r="84" class="nuin"/>${Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return C(Math.round(330+88*Math.cos(a)),Math.round(290+88*Math.sin(a)),3.5,'pore')}).join('')}<path class="chr" d="M270 260 q20 -25 40 0 t40 5 M285 330 q25 15 50 -5 t45 10 M300 300 q10 -8 20 0"/>`)}
${G('nucleolus','<circle cx="350" cy="275" r="28" class="nl"/>')}
${G('golgi',`<g class="gg">${[0,1,2,3,4].map(i=>`<path d="M${545+i*3} ${185+i*14} Q600 ${160+i*14} ${655-i*3} ${185+i*14}"/>`).join('')}</g>`,3)}
${G('vesicle',[[675,250,9],[700,290,7],[530,165,7],[720,175,8],[650,140,6]].map(([x,y,r])=>C(x,y,r,'ve')).join(''),4)}
${G('mito',mito(205,215,-25)+mito(425,470,12)+mito(705,215,40),5)}
${G('chloro',chl(190,370,20)+chl(270,150,-15)+chl(470,170,8),6)}
${G('lyso',[[600,420,16],[675,375,12],[560,470,11]].map(([x,y,r])=>C(x,y,r,'ly')+C(x-4,y-3,3,'lyd')+C(x+4,y+4,2.5,'lyd')).join(''),7)}
${G('perox',C(505,345,15,'px')+`<rect x="499" y="339" width="12" height="12" class="pxc" transform="rotate(45 505 345)"/>`,8)}
${G('centro','<g transform="translate(520 400)"><rect x="-6" y="-20" width="12" height="34" rx="3" class="ce"/><rect x="-2" y="2" width="34" height="12" rx="3" class="ce"/></g>',9)}
${G('ribo',[[160,300],[240,520],[520,250],[600,520],[760,360],[440,110],[150,180],[700,470],[500,520],[630,300]].map(([x,y])=>C(x,y,4,'rb')).join(''),10)}
${G('membrane',`<path class="mb a-shape" d="${blob}"/><rect class="mb p-shape" x="110" y="70" width="680" height="460" rx="38"/>`)}
<path class="trailpath" d=""/>
<g class="trav" transform="translate(-99 -99)"><circle r="9"/><text y="-16" text-anchor="middle"></text></g>
</svg>`}

const other=k=>ONLY[k==='animal'?'plant':'animal'];
function card(st){if(!st.sel)return `<p class="cell-tag">Specimen · ${st.kind} cell</p><h3>${st.procs.length&&!st.full?'Watch it happen':'Select a structure'}</h3><p>${st.full?'Click any part of the cell, or pick one from the list. Switch between animal and plant cells, or play one of the processes to watch molecules move through the cell.':'Press a process to watch it play out step by step in the cell.'}</p>`;
  const [n,w,d,ch]=O[st.sel];return `<p class="cell-tag">${w}</p><h3>${n}</h3><p>${d}</p><a class="cell-ch" href="#biol150-${ch}">Study chapter ${ch} →</a>`}
const list=st=>Object.keys(O).filter(k=>!other(st.kind).includes(k)).map(k=>`<button class="cell-pill${st.sel===k?' on':''}" data-k="${k}">${O[k][0]}</button>`).join('');
const procBtns=st=>st.procs.map(p=>`<button class="cell-proc" data-p="${p}"><span>▶</span> ${P[p].n}</button>`).join('');

let uid=0;const ST={};
function block(procs,full){const id='cx'+(++uid);ST[id]={kind:P[procs[0]]?.kind&&!full?P[procs[0]].kind:'animal',sel:null,procs,full,run:0};const st=ST[id];
  return `<div class="cellx${full?' full':''}" data-id="${id}">
  <div class="cell-head"><div><p class="cell-kicker">${full?'Under the microscope':'See it in the cell'}</p><h2>${full?'Explore a eukaryotic cell':procs.map(p=>P[p].n).join(' · ')}</h2></div>
  <div class="cell-ctrls"><div class="cell-seg" role="group" aria-label="Cell type"><button data-kind="animal" aria-pressed="${st.kind==='animal'}">Animal</button><button data-kind="plant" aria-pressed="${st.kind==='plant'}">Plant</button></div>
  <button class="cell-btn" data-act="out">Zoom out</button></div></div>
  <div class="cell-procs" role="group" aria-label="Processes">${procBtns(st)}</div>
  <div class="cell-stage ${st.kind}"><div class="cell-lens">${svg()}<div class="cell-steps" aria-hidden="true"></div></div><aside class="cell-card" aria-live="polite">${card(st)}</aside></div>
  ${full?`<div class="cell-list">${list(st)}</div>`:''}</div>`}
const html=()=>`<section class="band cellband" id="cellx">${'<div class="wrap">'+block(Object.keys(P),true)+'</div>'}</section>`;
const forChapter=i=>BYCH[i]?`<div class="cellband inch">${block(BYCH[i],false)}</div>`:'';

const reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const W=ms=>new Promise(r=>setTimeout(r,ms));
function zoomTo(s,box){cancelAnimationFrame(s._a);const from=(s._vb||[0,0,900,600]).slice(),to=box||[0,0,900,600],t0=performance.now(),D=reduce()?1:650;
  const step=t=>{const k=Math.min(1,(t-t0)/D),e=1-Math.pow(1-k,3);s._vb=from.map((v,i)=>v+(to[i]-v)*e);s.setAttribute('viewBox',s._vb.join(' '));if(k<1)s._a=requestAnimationFrame(step)};s._a=requestAnimationFrame(step)}
function boxOf(g){const b=g.getBBox(),pad=60,ar=1.5;let w=Math.max(b.width+pad*2,240),h=Math.max(b.height+pad*2,160);if(w/h>ar)h=w/ar;else w=h*ar;
  return [b.x+b.width/2-w/2,b.y+b.height/2-h/2,w,h]}
function update(root,zoom){const st=ST[root.dataset.id],s=root.querySelector('.cell-svg');root.querySelector('.cell-stage').className='cell-stage '+st.kind+(st.sel?' picked':'');
  s.querySelectorAll('.org').forEach(g=>g.classList.toggle('sel',g.dataset.k===st.sel));
  root.querySelector('.cell-card').innerHTML=card(st);const l=root.querySelector('.cell-list');if(l)l.innerHTML=list(st);
  root.querySelectorAll('[data-kind]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.kind===st.kind));
  const c=root.querySelector('.cell-card');c.classList.remove('in');void c.offsetWidth;c.classList.add('in');
  if(zoom)zoomTo(s,st.sel&&!['cytosol','membrane','cyto','wall'].includes(st.sel)?boxOf(s.querySelector(`.org[data-k="${st.sel}"]`)):null)}
function stopRun(root){const st=ST[root.dataset.id],s=root.querySelector('.cell-svg');st.run++;s.classList.remove('tracing');s.querySelector('.trav').setAttribute('transform','translate(-99 -99)');
  s.querySelectorAll('.lit').forEach(g=>g.classList.remove('lit'));root.querySelectorAll('.cell-proc').forEach(b=>b.classList.remove('on'));root.querySelector('.cell-steps').innerHTML=''}

async function play(root,key){const st=ST[root.dataset.id],pr=P[key],s=root.querySelector('.cell-svg');stopRun(root);const run=++st.run;
  st.kind=pr.kind;st.sel=null;update(root,true);root.querySelector(`.cell-proc[data-p="${key}"]`).classList.add('on');
  const pts=pr.steps.map(x=>x[1]),path=s.querySelector('.trailpath'),tv=s.querySelector('.trav'),lab=tv.querySelector('text'),dots=root.querySelector('.cell-steps');
  path.setAttribute('d','M'+pts.map(p=>p.join(' ')).join(' L'));s.classList.add('tracing');
  dots.innerHTML=pr.steps.map((_,i)=>`<i data-i="${i}"></i>`).join('');
  const at=p=>tv.setAttribute('transform',`translate(${p[0]} ${p[1]})`);
  for(let i=0;i<pr.steps.length;i++){if(st.run!==run)return;const [k,p,t,say]=pr.steps[i];
    if(i){const a=pts[i-1],L=Math.hypot(p[0]-a[0],p[1]-a[1]),D=reduce()?0:Math.max(350,L*5),t0=performance.now();
      await new Promise(res=>{const f=now=>{if(st.run!==run)return res();const e=Math.min(1,D?(now-t0)/D:1),q=e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2;at([a[0]+(p[0]-a[0])*q,a[1]+(p[1]-a[1])*q]);e<1?requestAnimationFrame(f):res()};requestAnimationFrame(f)})}
    else at(p);
    if(st.run!==run)return;lab.textContent=t;tv.classList.remove('hop');void tv.getBBox();tv.classList.add('hop');
    s.querySelectorAll('.org').forEach(g=>g.classList.toggle('lit',g.dataset.k===k));
    dots.querySelectorAll('i').forEach((d,j)=>d.className=j<i?'done':j===i?'now':'');
    const c=root.querySelector('.cell-card');c.innerHTML=`<p class="cell-tag">${pr.n} · step ${i+1} of ${pr.steps.length}</p><h3>${O[k][0]}</h3><p>${say}</p>${i===pr.steps.length-1?`<a class="cell-ch" href="#biol150-${pr.ch}">Study chapter ${pr.ch} →</a>`:''}`;
    c.classList.remove('in');void c.offsetWidth;c.classList.add('in');
    await W(Math.max(2200,say.length*38))}
  if(st.run===run){root.querySelector(`.cell-proc[data-p="${key}"]`).classList.remove('on');s.classList.remove('tracing')}}

function act(ev){const root=ev.target.closest?.('.cellx');if(!root)return;const st=ST[root.dataset.id],t=ev.target;
  const pb=t.closest('.cell-proc'),o=t.closest('.org,.cell-pill'),k=t.closest('[data-kind]'),a=t.closest('[data-act]');
  if(pb)return pb.classList.contains('on')?stopRun(root):play(root,pb.dataset.p);
  if(!(k||a||o))return;stopRun(root);
  if(k){st.kind=k.dataset.kind;if(st.sel&&other(st.kind).includes(st.sel))st.sel=null;update(root,true)}
  else if(a){st.sel=null;update(root,true)}
  else{st.sel=st.sel===o.dataset.k?null:o.dataset.k;update(root,true)}}
document.addEventListener('click',act);
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.closest?.('.cellx .org')){e.preventDefault();act(e)}});

// [1,2,3,5,6] → "1–3, 5, 6": runs of three or more become a range
const runs=A=>{const out=[];for(let i=0;i<A.length;){let j=i;while(A[j+1]===A[j]+1)j++;out.push(j-i>=2?A[i]+'–'+A[j]:A.slice(i,j+1).join(', '));i=j+1}return out.join(', ')};
console.assert(runs([1,2,3])==='1–3'&&runs([4,5,9,10])==='4, 5, 9, 10'&&runs([16,17])==='16, 17'&&runs([1,2,3,5])==='1–3, 5','runs() self-check');
// Chapter tiles as leaves on a tree: one branch per unit, roots (unit 1) at the bottom, crown at the top.
function tree(s,tile){const n=s.units.length;return `<nav class="tree" aria-label="Chapters" style="grid-template-rows:repeat(${n+1},auto) auto"><div class="trunk" aria-hidden="true" style="grid-row:1/${n+2}"></div>
  ${s.units.map((u,ui)=>{const chs=s.ch.map((c,i)=>[c,i]).filter(([c])=>c.u===ui);return `<section class="branch ${ui%2?'r':'l'}" style="--c:${u[1]};--b:${ui};grid-row:${n-ui}/span 2">
   <h3 class="bud"><span>${ui===0?'Roots':ui===n-1?'Crown':'Branch '+ui} · ${chs.length>1?"Chapters":"Chapter"} ${runs(chs.map(([,i])=>i+1))}</span>${u[0]}</h3><div class="twig" aria-hidden="true"></div>
   <div class="leaves">${chs.map(([,i],j)=>tile(s,i,1).replace('class="tile"','class="tile leaf"').replace('style="--c:','style="--j:'+j+';--c:')).join('')}</div></section>`}).join('')}
  <div class="soil" aria-hidden="true" style="grid-row:${n+2}"></div></nav>`}

console.assert(Object.values(O).every(v=>v.length===4)&&Object.values(P).every(p=>p.steps.every(x=>O[x[0]]&&x[1].length===2)),'cell data self-check');
window.CELL={html,forChapter,tree};
})();
