// Figures for notes and questions, all from Wikimedia Commons under free licenses; each shows its author and license as a credit line.
// F: key → [Commons file name, caption, author, license]. Images load from Commons, so they need an internet connection.
(()=>{const S=SUBJECTS.find(s=>s.id==='chem130');if(!S)return;const F={
gold:['Rutherford gold foil experiment results.svg','Top: what the plum-pudding model predicted (alpha particles pass straight through). Bottom: what Rutherford saw — a few particles bounce sharply off a tiny, dense, positive nucleus.','Fastfission','Public domain'],
em:['EM Spectrum Properties edit.svg','The electromagnetic spectrum: as wavelength gets shorter (left to right), frequency and photon energy go up.','Inductiveload, NASA','CC BY-SA 3.0'],
hspec:['Emission spectrum-H labeled.svg','The visible lines of hydrogen\'s emission spectrum (410, 434, 486 and 656 nm).','Merikanto, Adrignola','CC0'],
flame:['Coloured flames of methanol solutions of metal salts and compounds.jpg','Flame colours, left to right: lithium, strontium, calcium, sodium, barium, boron, copper, cesium and potassium compounds.','Hegelrast','CC BY-SA 4.0'],
orb:['Atomic orbitals spdf m-eigenstates.png','Shapes of s, p, d and f orbitals (one row each). Colours show the sign of the wave function.','Geek3','CC BY-SA 4.0'],
vsepr:['VSEPR geometries.PNG','VSEPR chart: electron domains (rows) and lone pairs (columns) give the molecular shape.','Regina Frey, Washington University in St. Louis','Public domain'],
pbi2:['Lead (II) iodide precipitating out of solution.JPG','Yellow lead(II) iodide precipitates when potassium iodide is mixed with lead(II) nitrate.','PRHaney','CC BY-SA 3.0'],
cal:['Coffee cup calorimeter pic.jpg','A coffee-cup calorimeter: a foam cup of solution with a thermometer, at constant (atmospheric) pressure.','Community College Consortium for Bioscience Credentials','CC BY 3.0'],
hbond:['3D model hydrogen bonds in water.svg','Hydrogen bonds (1) between water molecules: a δ+ hydrogen on one molecule is attracted to a δ− oxygen lone pair on another.','Qwerter, Magasjukur2','Public domain'],
phase:['Phase-diag2.svg','A typical phase diagram. The dotted green line shows water\'s unusual solid–liquid line, which tilts left.','Wizard191, Hokanomono','CC BY-SA 3.0'],
sc:['Simple cubic unit cell.png','Simple cubic: 8 corners × ⅛ = 1 atom per cell.','Elnaz.gharehdaghi','CC0'],
bcc:['Body centered cubic unit cell.png','Body-centered cubic: 8 × ⅛ + 1 in the center = 2 atoms per cell.','Elnaz.gharehdaghi','CC0'],
fcc:['Face centered cubic unit cell.png','Face-centered cubic: 8 × ⅛ + 6 faces × ½ = 4 atoms per cell.','Elnaz.gharehdaghi','CC0'],
tyn:['Tyndall effect in air.jpg','Sunbeams made visible by tiny particles in the air scattering light — the Tyndall effect.','Saral Shots','CC0'],
cat:['Catalyst Energy Diagram.png','A catalyst lowers the activation energy (Eₐ) but leaves the energies of reactants and products unchanged.','Emma Ambrogi','CC BY-SA 4.0'],
titr:['Titration of weak acid with strong base.PNG','Titration curve of a weak acid with a strong base: a buffer region, then a steep rise through an equivalence point above pH 7.','Quantumkinetics','CC BY 3.0']};
// Notes: [chapter, section heading, figure keys]
for(const [c,h,ks] of [[1,'Discovering the parts of the atom',['gold']],[2,'Light and electromagnetic radiation',['em']],[2,'The Bohr model and line spectra',['hspec','flame']],
  [2,'Quantum mechanics and orbitals',['orb']],[3,'VSEPR: molecular shape',['vsepr']],[6,'Precipitation reactions and solubility rules',['pbi2']],[7,'Calorimetry',['cal']],
  [9,'Intermolecular forces',['hbond']],[9,'Phase diagrams',['phase']],[9,'Crystal lattices and unit cells',['sc','bcc','fcc']],[10,'Colloids',['tyn']],
  [11,'Mechanisms and catalysis',['cat']],[14,'Acid–base titrations',['titr']]]){
  const d=S.ch[c]&&S.ch[c].D&&S.ch[c].D.find(x=>x[0]===h);console.assert(d,'chem130-img.js: no section "'+h+'"');if(d)d[2]=ks.map(k=>F[k])}
// Questions: [chapter, question index, figure key, 'q' = show with the question, 'a' = show only with the answer, optional caption that gives nothing away]
const N=(c,t)=>S.ch[c].Q.findIndex(q=>q[0].startsWith(t)); // new picture questions are found by their wording, so their position never matters
for(const [c,i,k,w,cap] of [[1,2,'gold','a'],[3,3,'vsepr','a'],[3,9,'vsepr','a'],[6,3,'pbi2','a'],[7,7,'cal','q'],[9,3,'hbond','a'],[9,4,'fcc','a'],[9,5,'bcc','a'],
  [9,8,'phase','a'],[11,5,'cat','a'],[14,3,'titr','a'],[2,N(2,'The flames in this photo'),'flame','q'],[2,N(2,'These four lines'),'hspec','q'],
  [10,N(10,'In this photo, the light beams'),'tyn','q','Sunbeams in a dusty or misty room.']]){
  console.assert(S.ch[c].Q[i],'chem130-img.js: no question '+c+':'+i);(S.ch[c].QI=S.ch[c].QI||{})[i]={f:cap?[F[k][0],cap,F[k][2],F[k][3]]:F[k],w}}
})();
