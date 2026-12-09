// Interactive periodic table, shown under the chapter units. window.PTABLE.html() returns its markup; clicks are handled here.
// Each element: symbol, name, standard atomic weight ((n) = most stable isotope), category, Pauling electronegativity ('' = none/unknown).
(()=>{
const RAW=`H,Hydrogen,1.008,nm,2.20|He,Helium,4.0026,ng,|Li,Lithium,6.94,am,0.98|Be,Beryllium,9.0122,ae,1.57|B,Boron,10.81,md,2.04|C,Carbon,12.011,nm,2.55|N,Nitrogen,14.007,nm,3.04|O,Oxygen,15.999,nm,3.44|F,Fluorine,18.998,hg,3.98|Ne,Neon,20.180,ng,
|Na,Sodium,22.990,am,0.93|Mg,Magnesium,24.305,ae,1.31|Al,Aluminum,26.982,pt,1.61|Si,Silicon,28.085,md,1.90|P,Phosphorus,30.974,nm,2.19|S,Sulfur,32.06,nm,2.58|Cl,Chlorine,35.45,hg,3.16|Ar,Argon,39.95,ng,
|K,Potassium,39.098,am,0.82|Ca,Calcium,40.078,ae,1.00|Sc,Scandium,44.956,tm,1.36|Ti,Titanium,47.867,tm,1.54|V,Vanadium,50.942,tm,1.63|Cr,Chromium,51.996,tm,1.66|Mn,Manganese,54.938,tm,1.55|Fe,Iron,55.845,tm,1.83|Co,Cobalt,58.933,tm,1.88|Ni,Nickel,58.693,tm,1.91|Cu,Copper,63.546,tm,1.90|Zn,Zinc,65.38,tm,1.65|Ga,Gallium,69.723,pt,1.81|Ge,Germanium,72.630,md,2.01|As,Arsenic,74.922,md,2.18|Se,Selenium,78.971,nm,2.55|Br,Bromine,79.904,hg,2.96|Kr,Krypton,83.798,ng,3.00
|Rb,Rubidium,85.468,am,0.82|Sr,Strontium,87.62,ae,0.95|Y,Yttrium,88.906,tm,1.22|Zr,Zirconium,91.224,tm,1.33|Nb,Niobium,92.906,tm,1.6|Mo,Molybdenum,95.95,tm,2.16|Tc,Technetium,(98),tm,1.9|Ru,Ruthenium,101.07,tm,2.2|Rh,Rhodium,102.91,tm,2.28|Pd,Palladium,106.42,tm,2.20|Ag,Silver,107.87,tm,1.93|Cd,Cadmium,112.41,tm,1.69|In,Indium,114.82,pt,1.78|Sn,Tin,118.71,pt,1.96|Sb,Antimony,121.76,md,2.05|Te,Tellurium,127.60,md,2.1|I,Iodine,126.90,hg,2.66|Xe,Xenon,131.29,ng,2.60
|Cs,Cesium,132.91,am,0.79|Ba,Barium,137.33,ae,0.89|La,Lanthanum,138.91,ln,1.10|Ce,Cerium,140.12,ln,1.12|Pr,Praseodymium,140.91,ln,1.13|Nd,Neodymium,144.24,ln,1.14|Pm,Promethium,(145),ln,1.13|Sm,Samarium,150.36,ln,1.17|Eu,Europium,151.96,ln,1.2|Gd,Gadolinium,157.25,ln,1.20|Tb,Terbium,158.93,ln,1.1|Dy,Dysprosium,162.50,ln,1.22|Ho,Holmium,164.93,ln,1.23|Er,Erbium,167.26,ln,1.24|Tm,Thulium,168.93,ln,1.25|Yb,Ytterbium,173.05,ln,1.1|Lu,Lutetium,174.97,ln,1.27
|Hf,Hafnium,178.49,tm,1.3|Ta,Tantalum,180.95,tm,1.5|W,Tungsten,183.84,tm,2.36|Re,Rhenium,186.21,tm,1.9|Os,Osmium,190.23,tm,2.2|Ir,Iridium,192.22,tm,2.20|Pt,Platinum,195.08,tm,2.28|Au,Gold,196.97,tm,2.54|Hg,Mercury,200.59,tm,2.00|Tl,Thallium,204.38,pt,1.62|Pb,Lead,207.2,pt,1.87|Bi,Bismuth,208.98,pt,2.02|Po,Polonium,(209),pt,2.0|At,Astatine,(210),hg,2.2|Rn,Radon,(222),ng,
|Fr,Francium,(223),am,0.79|Ra,Radium,(226),ae,0.9|Ac,Actinium,(227),ac,1.1|Th,Thorium,232.04,ac,1.3|Pa,Protactinium,231.04,ac,1.5|U,Uranium,238.03,ac,1.38|Np,Neptunium,(237),ac,1.36|Pu,Plutonium,(244),ac,1.28|Am,Americium,(243),ac,1.13|Cm,Curium,(247),ac,1.28|Bk,Berkelium,(247),ac,1.3|Cf,Californium,(251),ac,1.3|Es,Einsteinium,(252),ac,1.3|Fm,Fermium,(257),ac,1.3|Md,Mendelevium,(258),ac,1.3|No,Nobelium,(259),ac,1.3|Lr,Lawrencium,(266),ac,1.3
|Rf,Rutherfordium,(267),tm,|Db,Dubnium,(268),tm,|Sg,Seaborgium,(269),tm,|Bh,Bohrium,(270),tm,|Hs,Hassium,(277),tm,|Mt,Meitnerium,(278),uk,|Ds,Darmstadtium,(281),uk,|Rg,Roentgenium,(282),uk,|Cn,Copernicium,(285),uk,|Nh,Nihonium,(286),uk,|Fl,Flerovium,(289),uk,|Mc,Moscovium,(290),uk,|Lv,Livermorium,(293),uk,|Ts,Tennessine,(294),uk,|Og,Oganesson,(294),uk,`;

// Grid position: period/group, with the lanthanides and actinides in two rows of their own (rows 9 and 10).
const pos=Z=>{if(Z>=57&&Z<=71)return [9,Z-54];if(Z>=89&&Z<=103)return [10,Z-86];
  const P=[[1,2],[3,10],[11,18],[19,36],[37,54],[55,86],[87,118]],p=P.findIndex(([a,b])=>Z>=a&&Z<=b)+1,[a]=P[p-1],i=Z-a;
  if(p===1)return [1,Z===1?1:18];if(p<=3)return [p,i<2?i+1:i+11];if(p<=5)return [p,i+1];return [p,i<2?i+1:Z-(p===6?68:100)]};

// Electron configuration by the aufbau order, with the known ground-state exceptions.
const ORD='1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s 4f 5d 6p 7s 5f 6d 7p'.split(' '),CAP={s:2,p:6,d:10,f:14},NG=[[86,'Rn'],[54,'Xe'],[36,'Kr'],[18,'Ar'],[10,'Ne'],[2,'He']];
const EXC={24:'[Ar] 4s¹ 3d⁵',29:'[Ar] 4s¹ 3d¹⁰',41:'[Kr] 5s¹ 4d⁴',42:'[Kr] 5s¹ 4d⁵',44:'[Kr] 5s¹ 4d⁷',45:'[Kr] 5s¹ 4d⁸',46:'[Kr] 4d¹⁰',47:'[Kr] 5s¹ 4d¹⁰',
  57:'[Xe] 6s² 5d¹',58:'[Xe] 6s² 4f¹ 5d¹',64:'[Xe] 6s² 4f⁷ 5d¹',78:'[Xe] 6s¹ 4f¹⁴ 5d⁹',79:'[Xe] 6s¹ 4f¹⁴ 5d¹⁰',89:'[Rn] 7s² 6d¹',90:'[Rn] 7s² 6d²',
  91:'[Rn] 7s² 5f² 6d¹',92:'[Rn] 7s² 5f³ 6d¹',93:'[Rn] 7s² 5f⁴ 6d¹',96:'[Rn] 7s² 5f⁷ 6d¹',103:'[Rn] 7s² 5f¹⁴ 7p¹'};
const SUP=n=>String(n).replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
function config(Z){if(EXC[Z])return EXC[Z];const core=NG.find(([z])=>z<Z);let e=Z,out=[],skip=core?core[0]:0;
  for(const o of ORD){if(!e)break;const k=Math.min(e,CAP[o[1]]);e-=k;if(skip>=k){skip-=k;continue}out.push(o+SUP(k))}
  return (core?'['+core[1]+'] ':'')+out.join(' ')}
console.assert(config(26)==='[Ar] 4s² 3d⁶'&&config(8)==='[He] 2s² 2p⁴'&&config(1)==='1s¹'&&config(35)==='[Ar] 4s² 3d¹⁰ 4p⁵','ptable config() self-check');

const EL=RAW.replace(/\n/g,'').split('|').map((r,i)=>{const [s,n,m,c,en]=r.split(','),Z=i+1,[row,col]=pos(Z);
  const block=row>=9?'f':col<=2||Z===2?'s':col<=12?'d':'p';
  const state=Z>=104?'uk':[1,2,7,8,9,10,17,18,36,54,86].includes(Z)?'gas':Z===35||Z===80?'liquid':'solid';
  const kind=c==='uk'?'uk':c==='md'?'md':['nm','hg','ng'].includes(c)?'non':'met';
  return {Z,s,n,m,c,en:en?+en:null,row,col,block,state,kind,group:row>=9?null:col,period:row===9?6:row===10?7:row}});
console.assert(EL.length===118&&EL[25].s==='Fe'&&EL[25].row===4&&EL[25].col===8&&EL[117].col===18&&EL[71].col===4&&EL[56].row===9,'ptable position self-check');

// Classifications for each view: key → [label, colour, explanation]
const MODES={
 cat:['Categories',{am:['Alkali metals','#ffb3a7','Group 1 (not H). Soft, shiny and very reactive; one valence electron, so they form +1 ions. React with water to give H₂ and a basic hydroxide.'],
  ae:['Alkaline earth metals','#ffd59a','Group 2. Two valence electrons, so they form +2 ions. Reactive, but less so than group 1; their oxides are basic.'],
  tm:['Transition metals','#f5e79e','Groups 3–12, the d block. Hard, high-melting metals with several oxidation states, colored compounds and many catalysts.'],
  pt:['Post-transition metals','#c8e6a8','Metals in the p block (Al, Ga, In, Sn, Tl, Pb, Bi, Po). Softer and lower-melting than transition metals; some form amphoteric oxides.'],
  md:['Metalloids','#9fe0cf','B, Si, Ge, As, Sb, Te, along the staircase line. Properties between metals and nonmetals; many are semiconductors.'],
  nm:['Reactive nonmetals','#a9d4ff','H, C, N, O, P, S, Se. Poor conductors that gain or share electrons, forming covalent compounds and acidic oxides.'],
  hg:['Halogens','#c6c2ff','Group 17. Seven valence electrons, so they gain one electron (−1 ions). Diatomic, strongly oxidizing; F₂ is the most reactive.'],
  ng:['Noble gases','#e6c2ff','Group 18. Full valence shells, so they are monatomic and very unreactive; only the heavier ones (Kr, Xe) form a few compounds.'],
  ln:['Lanthanides','#ffc2e0','Elements 57–71, filling the 4f subshell. Very similar to each other; used in strong magnets, lasers and phosphors.'],
  ac:['Actinides','#ffb8cf','Elements 89–103, filling the 5f subshell. All radioactive; thorium and uranium occur naturally, the rest are mostly made in reactors.'],
  uk:['Unknown properties','#d9dedd','Superheavy elements 109–118. Made only a few atoms at a time and decay within seconds, so their chemistry is predicted, not measured.']}],
 kind:['Metal · nonmetal · metalloid',{met:['Metals','#ffd0a1','About 80% of the elements. Shiny, malleable conductors that lose electrons to form cations; their oxides are basic.'],
  md:['Metalloids','#9fe0cf','Six elements on the staircase line (B, Si, Ge, As, Sb, Te) with in-between properties; semiconductors.'],
  non:['Nonmetals','#a9d4ff','Upper right, plus hydrogen. Poor conductors, often gases; they gain or share electrons and form acidic oxides.'],
  uk:['Not yet known','#d9dedd','Superheavy elements whose metallic or nonmetallic character has not been measured.']}],
 block:['Blocks (s p d f)',{s:['s block','#ffb3a7','Groups 1–2 plus helium: the last electron goes into an s orbital. Valence configuration ns¹ or ns².'],
  p:['p block','#a9d4ff','Groups 13–18: filling p orbitals, ns² np¹ to ns² np⁶. Holds all the nonmetals and metalloids.'],
  d:['d block','#f5e79e','Groups 3–12: filling (n−1)d orbitals. The transition metals.'],
  f:['f block','#ffc2e0','Lanthanides and actinides: filling (n−2)f orbitals. Usually drawn below the table to keep it narrow.']}],
 state:['State at 25 °C',{solid:['Solids','#d8c7a8','Most elements are solid at room temperature.'],
  liquid:['Liquids','#9fd0ff','Only bromine and mercury are liquids at 25 °C (gallium and cesium melt just above it).'],
  gas:['Gases','#e6f0ff','Eleven gases: H, N, O, F, Cl and the six noble gases.'],
  uk:['Unknown','#d9dedd','Superheavy elements: too few atoms have been made to measure a state.']}],
 en:['Electronegativity',null]};
const ENLO=0.7,ENHI=4;
const enCol=en=>en==null?'#d9dedd':`color-mix(in oklab, #ff8f7a ${Math.round(100*(en-ENLO)/(ENHI-ENLO))}%, #bfe0ff)`;
const keyOf=(e,m)=>m==='cat'?e.c:m==='kind'?e.kind:m==='block'?e.block:m==='state'?e.state:null;
const colOf=(e,m)=>m==='en'?enCol(e.en):MODES[m][1][keyOf(e,m)][1];

let mode='cat',focus=null,sel=null;
const esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const legend=()=>mode==='en'?`<div class="pt-grad"><span>Low (${ENLO})</span><i></i><span>High (${ENHI})</span></div><p class="pt-hint">Electronegativity rises across a period and up a group: fluorine (3.98) is highest, cesium and francium lowest. Grey = no value (most noble gases).</p>`
  :Object.entries(MODES[mode][1]).map(([k,[l,c]])=>`<button class="pt-leg" data-k="${k}" style="--c:${c}" aria-pressed="${focus===k}">${l}<b>${EL.filter(e=>keyOf(e,mode)===k).length}</b></button>`).join('');
const cards=()=>mode==='en'?'':Object.entries(MODES[mode][1]).map(([k,[l,c,d]],i)=>{const m=EL.filter(e=>keyOf(e,mode)===k);
  return `<div class="pt-card${focus===k?' on':''}" data-k="${k}" style="--c:${c};--i:${i}"><h4>${l} <span>${m.length}</span></h4><p>${d}</p><p class="pt-mem">${m.slice(0,14).map(e=>e.s).join(' ')}${m.length>14?' …':''}</p></div>`}).join('');
function detail(e){if(!e)return `<p class="pt-hint">Select an element to see its details. Pick a view above to color the table by a different classification, then select a group in the key to highlight it.</p>`;
  const lab=MODES.cat[1][e.c][0];
  return `<div class="pt-big" style="--c:${MODES.cat[1][e.c][1]}"><small>${e.Z}</small><b>${e.s}</b><span>${e.m}</span></div>
  <div class="pt-facts"><h3>${e.n} <small>${lab}</small></h3><dl>
  <div><dt>Group · period · block</dt><dd>${e.group??'—'} · ${e.period} · ${e.block}</dd></div><div><dt>Atomic mass</dt><dd>${e.m}${e.m.startsWith('(')?' (isotope)':''}</dd></div>
  <div><dt>Electronegativity</dt><dd>${e.en??'—'}</dd></div><div><dt>State at 25 °C</dt><dd>${{solid:'Solid',liquid:'Liquid',gas:'Gas',uk:'Unknown'}[e.state]}</dd></div>
  <div class="wide"><dt>Electron configuration</dt><dd>${config(e.Z)}${e.Z>=104?' (predicted)':''}</dd></div></dl></div>`}

function html(){return `<section class="band ptband" id="ptable"><div class="wrap">
  <h2>Interactive periodic table</h2>
  <div class="pt-modes" role="group" aria-label="Color the table by">${Object.entries(MODES).map(([k,[l]])=>`<button class="pt-mode" data-m="${k}" aria-pressed="${k===mode}">${l}</button>`).join('')}</div>
  <div class="pt-legend" aria-live="polite">${legend()}</div>
  <div class="pt-scroll"><div class="pt-grid${focus?' focus':''}" role="grid" aria-label="Periodic table">
  ${EL.map(e=>`<button class="pt-el${sel===e.Z?' sel':''}${focus&&keyOf(e,mode)===focus?' hit':''}" data-z="${e.Z}" style="grid-row:${e.row};grid-column:${e.col};--c:${colOf(e,mode)};--d:${(e.row+e.col)*14}ms" aria-label="${esc(e.n)}, ${e.s}, atomic number ${e.Z}"><small>${e.Z}</small><b>${e.s}</b><span>${e.n}</span></button>`).join('')}
  <div class="pt-gap" style="grid-row:6;grid-column:3">57–71</div><div class="pt-gap" style="grid-row:7;grid-column:3">89–103</div>
  <div class="pt-detail" style="grid-row:1/4;grid-column:3/13" aria-live="polite">${detail(EL[sel-1])}</div>
  </div></div>
  <div class="pt-cards">${cards()}</div>
  </div></section>`}

// Update the existing cells instead of re-rendering, so colors and highlights animate smoothly.
function apply(root){const g=root.querySelector('.pt-grid');g.classList.toggle('focus',!!focus);
  for(const b of g.querySelectorAll('.pt-el')){const e=EL[b.dataset.z-1];b.style.setProperty('--c',colOf(e,mode));b.classList.toggle('hit',!!focus&&keyOf(e,mode)===focus);b.classList.toggle('sel',sel===e.Z)}
  root.querySelector('.pt-legend').innerHTML=legend();root.querySelector('.pt-cards').innerHTML=cards();
  root.querySelectorAll('.pt-mode').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===mode))}
document.addEventListener('click',ev=>{const root=ev.target.closest('#ptable');if(!root)return;const t=ev.target;
  const m=t.closest('.pt-mode'),k=t.closest('.pt-leg,.pt-card'),el=t.closest('.pt-el');
  if(m){mode=m.dataset.m;focus=null;apply(root)}
  else if(k){focus=focus===k.dataset.k?null:k.dataset.k;apply(root);if(k.classList.contains('pt-card'))root.querySelector('.pt-grid').scrollIntoView({behavior:'smooth',block:'center'})}
  else if(el){sel=sel===+el.dataset.z?null:+el.dataset.z;apply(root);const d=root.querySelector('.pt-detail');d.innerHTML=detail(EL[sel-1]);d.classList.remove('swap');void d.offsetWidth;d.classList.add('swap')}});
window.PTABLE={html,EL,config};
})();
