// Subject: General Chemistry I (CHEM 130, Atoms First), chapters 1–21 (17–21 in chem130-more.js). Format: see subjects/_template.js
SUBJECTS.push({id:'chem130',name:'General Chemistry I',course:'CHEM 130 · Atoms First · Chapters 1–21',
units:[['Atoms & bonding','#8fe3cf'],['Reactions & energy','#ffc48a'],['States of matter','#a9cfff'],['Rates & equilibrium','#ffb6c9'],['Electrochemistry, elements & beyond','#d7c2ff']],
ch:[
{t:"Essential Ideas of Chemistry",s:"Ms",u:0,
L:[
"<b>Matter</b> is anything that has mass and takes up space. Solids have fixed shape and volume, liquids have fixed volume but take the container's shape, gases have neither. Plasma exists at very high temperatures.",
"<b>Pure substances</b> are elements (one kind of atom, can't be broken down chemically) or compounds (two or more elements in a fixed ratio). <b>Mixtures</b> can be separated physically: homogeneous mixtures (solutions) are uniform, heterogeneous ones are not.",
"<b>Physical changes</b> (melting, dissolving, boiling) keep the composition the same. <b>Chemical changes</b> (rusting, burning) make new substances.",
"<b>Extensive</b> properties depend on how much matter there is (mass, volume, heat). <b>Intensive</b> properties don't (density, temperature, boiling point).",
"SI base units: kg, m, s, K, mol, A, cd. Prefixes: kilo 10<sup>3</sup>, centi 10<sup>−2</sup>, milli 10<sup>−3</sup>, micro 10<sup>−6</sup>, nano 10<sup>−9</sup>. Density = mass ÷ volume.",
"<b>Significant figures:</b> nonzero digits count; zeros between them count; leading zeros never count; trailing zeros count only if there is a decimal point. ×/÷ → fewest sig figs. +/− → fewest decimal places.",
"<b>Accuracy</b> is closeness to the true value; <b>precision</b> is how close repeated measurements are to each other.",
"Use <b>dimensional analysis</b> (unit conversion factors) to convert units. K = °C + 273.15 and °F = (9/5)°C + 32."
],
T:[["Matter","Anything that has mass and occupies space"],["Element","A pure substance made of only one type of atom"],["Compound","A pure substance of two or more elements chemically combined in a fixed ratio"],["Homogeneous mixture","A mixture with uniform composition throughout (a solution)"],["Heterogeneous mixture","A mixture whose composition varies from point to point"],["Intensive property","A property that does not depend on the amount of matter (e.g., density)"],["Extensive property","A property that depends on the amount of matter (e.g., mass)"],["Accuracy","How close a measurement is to the true or accepted value"],["Precision","How closely repeated measurements agree with each other"],["Hypothesis","A tentative, testable explanation for observations"],["Theory","A well-tested explanation of why nature behaves the way it does"],["Law","A statement summarizing a large number of observations, often as an equation"]],
Q:[
["How many significant figures are in 0.00450?","3","2","5","6","Leading zeros don't count; the trailing zero after the decimal does: 4, 5, 0."],
["4.52 × 2.1 = ? (correct sig figs)","9.5","9.49","9.492","9","Multiplication: keep the fewest sig figs (2.1 has two)."],
["12.11 + 18.0 + 1.013 = ? (correct sig figs)","31.1","31.12","31.123","31","Addition: keep the fewest decimal places (18.0 has one)."],
["Which is a chemical change?","Iron rusting","Ice melting","Sugar dissolving in water","Water boiling","Rusting forms a new substance (iron oxide). The others change only state or mixing."],
["Which property is intensive?","Density","Mass","Volume","Heat content","Density is the same for any sample size of a substance."],
["Sand stirred into water is a…","Heterogeneous mixture","Homogeneous mixture","Compound","Element","The sand doesn't dissolve, so the composition isn't uniform."],
["Convert 25 °C to kelvin.","298 K","248 K","77 K","323 K","K = °C + 273.15 = 298.15 K ≈ 298 K."],
["Darts land tightly clustered but far from the bullseye. The throws are…","Precise but not accurate","Accurate but not precise","Accurate and precise","Neither accurate nor precise","Clustered = precise; far from target = inaccurate."],
["A 10.0 cm³ block has a mass of 27.0 g. Its density is…","2.70 g/cm³","0.370 g/cm³","270 g/cm³","37.0 g/cm³","d = m/V = 27.0 g ÷ 10.0 cm³."],
["1 µm equals how many meters?","10<sup>−6</sup> m","10<sup>−3</sup> m","10<sup>−9</sup> m","10<sup>6</sup> m","Micro (µ) means 10<sup>−6</sup>."]
]},

{t:"Atoms, Molecules, and Ions",s:"Ao",u:0,
L:[
"<b>Dalton's atomic theory:</b> each element has its own kind of atom; atoms combine in small whole-number ratios; atoms are neither created nor destroyed in reactions (conservation of mass).",
"<b>Law of definite proportions:</b> a compound always has the same mass ratio of elements. <b>Law of multiple proportions:</b> when two elements form more than one compound, the masses of one that combine with a fixed mass of the other are in small whole-number ratios (e.g., CO and CO<sub>2</sub>).",
"Discoveries: <b>Thomson</b> (cathode rays → electrons), <b>Millikan</b> (oil drop → electron charge), <b>Rutherford</b> (gold foil → small, dense, positive nucleus), <b>Chadwick</b> (neutrons), <b>Soddy</b> (isotopes).",
"Proton: +1, 1.0073 amu. Neutron: 0, 1.0087 amu. Electron: −1, 0.00055 amu. 1 amu = 1/12 the mass of a carbon-12 atom.",
"<b>Atomic number Z</b> = number of protons (defines the element). <b>Mass number A</b> = protons + neutrons. <b>Isotopes</b> have the same Z but different numbers of neutrons. Ion charge = protons − electrons.",
"<b>Average atomic mass</b> = Σ(fractional abundance × isotope mass).",
"Periodic table: rows are <b>periods</b>, columns are <b>groups</b> (1–18). Group 1 alkali metals, 2 alkaline earth metals, 15 pnictogens, 16 chalcogens, 17 halogens, 18 noble gases.",
"<b>Molecular formula</b> = actual atoms; <b>empirical formula</b> = simplest whole-number ratio; <b>structural formula</b> shows bonds. <b>Isomers</b> share a molecular formula but differ in arrangement.",
"<b>1 mole</b> = 6.022 × 10<sup>23</sup> particles (Avogadro's number). <b>Molar mass</b> (g/mol) converts grams ↔ moles."
],
T:[["Atomic number (Z)","Number of protons in the nucleus; defines the element"],["Mass number (A)","Total number of protons and neutrons in a nucleus"],["Isotopes","Atoms of the same element with different numbers of neutrons"],["Atomic mass unit (amu)","1/12 of the mass of a carbon-12 atom"],["Empirical formula","Simplest whole-number ratio of atoms in a compound"],["Molecular formula","Actual number of each type of atom in a molecule"],["Isomers","Compounds with the same molecular formula but different structures"],["Mole","Amount containing 6.022 × 10²³ entities"],["Molar mass","Mass in grams of one mole of a substance"],["Halogens","Group 17 elements"],["Noble gases","Group 18 elements"],["Alkali metals","Group 1 elements (except hydrogen)"]],
Q:[
["How many neutrons are in chlorine-37 (Z = 17)?","20","17","37","54","Neutrons = A − Z = 37 − 17."],
["An ion has 26 protons and 23 electrons. It is…","Fe³⁺","Fe²⁺","V³⁻","Co³⁺","Z = 26 is iron; 26 − 23 = +3 charge."],
["Rutherford's gold foil experiment showed that atoms have…","A small, dense, positive nucleus","Electrons in fixed orbits","Neutral neutrons","Evenly spread positive charge","Most alpha particles passed through; a few bounced back off a tiny dense nucleus."],
["The empirical formula of glucose, C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>, is…","CH<sub>2</sub>O","C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>","C<sub>2</sub>H<sub>4</sub>O<sub>2</sub>","CHO","Divide all subscripts by 6."],
["An element is 20.0% isotope of mass 10.0 amu and 80.0% isotope of mass 11.0 amu. Its average atomic mass is…","10.8 amu","10.5 amu","10.2 amu","11.0 amu","0.200(10.0) + 0.800(11.0) = 2.00 + 8.80 = 10.8 amu."],
["How many moles are in 36.0 g of H<sub>2</sub>O (18.0 g/mol)?","2.00 mol","0.500 mol","18.0 mol","648 mol","36.0 g ÷ 18.0 g/mol."],
["How many atoms are in 0.500 mol of helium?","3.01 × 10²³","6.02 × 10²³","1.20 × 10²⁴","2.00","0.500 × 6.022 × 10²³."],
["Isotopes of an element differ in their number of…","Neutrons","Protons","Electrons in a neutral atom","Atomic number","Same Z, different A, so the neutron count differs."],
["Which pair illustrates the law of multiple proportions?","CO and CO<sub>2</sub>","NaCl and KCl","H<sub>2</sub>O and H<sub>2</sub>O","O<sub>2</sub> and O<sub>3</sub>","Same two elements; O mass per gram of C is in a 1:2 ratio."],
["The column containing F, Cl, Br and I is called the…","Halogens","Chalcogens","Noble gases","Pnictogens","Group 17 = halogens."]
]},

{t:"Electronic Structure and Periodic Properties",s:"Qn",u:0,
L:[
"Light travels at c = 2.998 × 10<sup>8</sup> m/s, and <b>c = λν</b>. Photon energy <b>E = hν = hc/λ</b>, with h = 6.626 × 10<sup>−34</sup> J·s. Higher frequency → shorter wavelength → more energy.",
"Light shows <b>wave–particle duality</b>. The blackbody problem, the photoelectric effect and atomic line spectra could not be explained classically and led to quantum theory.",
"<b>Bohr model</b> (H atom): electrons occupy orbits of fixed energy, E<sub>n</sub> = −2.179 × 10<sup>−18</sup> J × Z²/n². Falling to a lower n emits a photon; absorbing a photon raises n.",
"Electrons behave as waves. An <b>orbital</b> (wavefunction ψ) gives the probability (ψ²) of finding an electron in a region.",
"Quantum numbers: <b>n</b> (1, 2, 3… shell, size/energy), <b>l</b> (0 to n−1: s, p, d, f shape), <b>m<sub>l</sub></b> (−l…+l orientation), <b>m<sub>s</sub></b> (+½ or −½ spin). <b>Pauli:</b> no two electrons share all four.",
"Filling order (Aufbau): 1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s 4f 5d 6p. <b>Hund's rule:</b> fill degenerate orbitals singly before pairing. Exceptions: Cr = [Ar]4s¹3d⁵, Cu = [Ar]4s¹3d¹⁰.",
"<b>Trends:</b> atomic radius increases down a group and decreases across a period (higher effective nuclear charge). Ionization energy shows the opposite trend. Electron affinity grows more negative across a period.",
"Cations are smaller than their parent atoms; anions are larger. Metals lose electrons to reach the previous noble gas configuration; nonmetals gain electrons.",
"<b>Ionic compounds</b> usually form from a metal + nonmetal. <b>Covalent (molecular) compounds</b> usually form from two nonmetals."
],
T:[["Wavelength (λ)","Distance between consecutive peaks of a wave"],["Frequency (ν)","Number of wave cycles passing a point per second"],["Photon","A particle (quantum) of electromagnetic energy"],["Orbital","Region where an electron is most likely to be found, described by a wavefunction"],["Pauli exclusion principle","No two electrons in an atom can have the same four quantum numbers"],["Hund's rule","Electrons fill degenerate orbitals singly with parallel spins before pairing"],["Valence electrons","Electrons in the outermost shell, responsible for chemical behavior"],["Ionization energy","Energy required to remove an electron from a gaseous atom or ion"],["Electron affinity","Energy change when a gaseous atom gains an electron"],["Effective nuclear charge","Net positive charge felt by an electron after shielding"],["Cation","A positively charged ion"],["Anion","A negatively charged ion"]],
Q:[
["What is the frequency of light with λ = 500. nm?","6.00 × 10¹⁴ Hz","1.50 × 10¹⁴ Hz","6.00 × 10⁵ Hz","1.67 × 10⁻¹⁵ Hz","ν = c/λ = (2.998 × 10⁸ m/s)/(5.00 × 10⁻⁷ m)."],
["Compared with red light, a violet photon has…","Higher energy and shorter wavelength","Lower energy and shorter wavelength","Higher energy and longer wavelength","The same energy","E = hc/λ: shorter λ means larger E."],
["Which values of l are allowed when n = 3?","0, 1, 2","1, 2, 3","0, 1, 2, 3","0 only","l runs from 0 to n − 1."],
["Which set of quantum numbers (n, l, m<sub>l</sub>) is NOT allowed?","(2, 2, 0)","(2, 1, −1)","(3, 0, 0)","(4, 3, 2)","l must be less than n, so l = 2 is impossible for n = 2."],
["The ground-state electron configuration of sulfur (Z = 16) is…","1s²2s²2p⁶3s²3p⁴","1s²2s²2p⁶3s²3p⁶","1s²2s²2p⁶3s¹3p⁵","1s²2s²2p⁸3s²3p²","16 electrons fill 1s, 2s, 2p, 3s, then 4 go into 3p."],
["How many unpaired electrons does a ground-state N atom have?","3","1","2","5","2p³: Hund's rule puts one electron in each p orbital."],
["Which atom has the largest radius?","K","Na","Mg","Cl","Radius increases down a group and decreases across a period; K is lowest and furthest left."],
["Which atom has the highest first ionization energy?","F","O","Li","Na","IE increases up and to the right."],
["Chromium's ground-state configuration is…","[Ar]4s¹3d⁵","[Ar]4s²3d⁴","[Ar]3d⁶","[Ar]4s²4p⁴","A half-filled d subshell is extra stable."],
["Compared with a Na atom, a Na⁺ ion is…","Smaller","Larger","The same size","Heavier","Losing the 3s electron removes the outer shell."],
["An electron in a hydrogen atom drops from n = 3 to n = 2. The atom…","Emits a photon","Absorbs a photon","Ionizes","Gains a proton","Moving to a lower energy level releases the energy difference as light (656 nm, red)."],
["The flames in this photo come from different metal compounds. Why does each metal give its own colour?","Its electrons emit specific wavelengths when they drop to lower energy levels","Each metal burns at a different temperature","Each metal absorbs a different colour from the flame","Each metal reflects a different colour of light","Heat excites the electrons; each element has its own energy levels, so it emits its own set of wavelengths. That's how flame tests identify metals."],
["These four lines in hydrogen's visible emission spectrum come from electrons dropping to which level?","n = 2","n = 1","n = 3","n = 4","This is the Balmer series: n = 3, 4, 5, 6 → n = 2. Drops to n = 1 (the Lyman series) give ultraviolet light."]
]},

{t:"Chemical Bonding and Molecular Geometry",s:"Bd",u:0,
L:[
"<b>Ionic bonds</b> form by electron transfer (metal → nonmetal), giving ions held together by electrostatic attraction. <b>Covalent bonds</b> form by sharing electron pairs.",
"<b>Electronegativity</b> is an atom's pull on bonding electrons (F is highest). Equal sharing → nonpolar covalent; unequal sharing → polar covalent; very large difference → ionic.",
"<b>Naming ionic compounds:</b> metal + nonmetal root + <i>-ide</i> (K<sub>2</sub>O potassium oxide). Use Roman numerals for metals with variable charge: FeCl<sub>3</sub> = iron(III) chloride. Memorize polyatomic ions (NO<sub>3</sub>⁻ nitrate, SO<sub>4</sub>²⁻ sulfate, NH<sub>4</sub>⁺ ammonium…).",
"<b>Molecular compounds</b> use prefixes: mono-, di-, tri-, tetra-, penta-, hexa- (SF<sub>6</sub> sulfur hexafluoride, N<sub>2</sub>O<sub>4</sub> dinitrogen tetroxide).",
"<b>Acids:</b> binary → hydro-___-ic acid (HCl hydrochloric). Oxyacids: -ate → -ic acid (H<sub>2</sub>SO<sub>4</sub> sulfuric), -ite → -ous acid (HNO<sub>2</sub> nitrous).",
"<b>Lewis structures:</b> count valence electrons, connect atoms, complete octets on outer atoms, then the central atom, and add multiple bonds as needed. Exceptions: odd-electron (NO), electron-deficient (BF<sub>3</sub>), expanded octet (SF<sub>6</sub>).",
"<b>Formal charge</b> = valence e⁻ − lone-pair e⁻ − ½ bonding e⁻. The best structure has formal charges closest to zero. <b>Resonance</b>: the real structure is an average (hybrid) of the resonance forms.",
"<b>VSEPR:</b> 2 regions linear (180°), 3 trigonal planar (120°), 4 tetrahedral (109.5°), 5 trigonal bipyramidal, 6 octahedral. Lone pairs give bent, trigonal pyramidal, seesaw, T-shaped and square planar shapes.",
"A molecule is <b>polar</b> if its bond dipoles don't cancel. CO<sub>2</sub> (linear) is nonpolar; H<sub>2</sub>O (bent) is polar."
],
T:[["Ionic bond","Electrostatic attraction between oppositely charged ions"],["Covalent bond","A bond formed by sharing electron pairs between atoms"],["Electronegativity","Tendency of an atom to attract the electrons in a bond"],["Polar covalent bond","A bond in which electrons are shared unequally"],["Octet rule","Main-group atoms tend to have eight valence electrons around them"],["Lone pair","Two valence electrons not used in bonding"],["Formal charge","Hypothetical charge on an atom if bonding electrons were shared equally"],["Resonance","When two or more valid Lewis structures differ only in electron placement"],["VSEPR theory","Electron groups arrange to minimize repulsion, predicting shape"],["Electron-pair geometry","Arrangement of all electron regions (bonds and lone pairs) around a central atom"],["Molecular structure","Arrangement of only the atoms around a central atom"],["Dipole moment","Measure of the separation of positive and negative charge"]],
Q:[
["The name of FeCl<sub>3</sub> is…","Iron(III) chloride","Iron trichloride","Iron(II) chloride","Ferrous chloride","Iron has variable charge; 3 Cl⁻ means Fe³⁺, so iron(III)."],
["The name of N<sub>2</sub>O<sub>4</sub> is…","Dinitrogen tetroxide","Nitrogen(IV) oxide","Dinitrogen tetraoxygen","Nitrogen oxide","Molecular compound: use prefixes for both elements."],
["HNO<sub>2</sub>(aq) is named…","Nitrous acid","Nitric acid","Hydronitric acid","Hydronitrous acid","NO<sub>2</sub>⁻ is nitrite; -ite → -ous acid."],
["The molecular geometry of NH<sub>3</sub> is…","Trigonal pyramidal","Trigonal planar","Tetrahedral","Bent","4 electron regions, 1 lone pair → trigonal pyramidal."],
["The H–O–H bond angle in water is about…","104.5°","109.5°","120°","180°","Two lone pairs squeeze the angle below the tetrahedral 109.5°."],
["Which molecule is nonpolar?","CO<sub>2</sub>","H<sub>2</sub>O","NH<sub>3</sub>","HCl","Linear CO<sub>2</sub>: the two C=O dipoles cancel."],
["What is the formal charge on N in NH<sub>4</sub>⁺?","+1","0","−1","+4","5 − 0 − ½(8) = +1."],
["Which molecule has an incomplete octet on its central atom?","BF<sub>3</sub>","CH<sub>4</sub>","NF<sub>3</sub>","H<sub>2</sub>O","Boron has only 6 electrons around it in BF<sub>3</sub>."],
["Which bond is the most polar?","H–F","H–Cl","H–Br","H–I","F has the highest electronegativity."],
["The molecular shape of XeF<sub>4</sub> is…","Square planar","Tetrahedral","Seesaw","Octahedral","6 regions (4 bonds + 2 lone pairs) → square planar."],
["How many valence electrons are in SO<sub>4</sub>²⁻?","32","30","24","34","6 + 4(6) + 2 = 32."]
]},

{t:"Advanced Theories of Covalent Bonding",s:"Vb",u:0,
L:[
"<b>Valence bond theory:</b> a bond forms when orbitals on two atoms overlap and share an electron pair.",
"<b>σ (sigma) bonds</b> come from end-to-end overlap along the internuclear axis. <b>π (pi) bonds</b> come from side-by-side overlap of p orbitals and have a node along the axis.",
"<b>Hybrid orbitals</b> mix atomic orbitals: 2 electron regions → sp (linear), 3 → sp² (trigonal planar), 4 → sp³ (tetrahedral), 5 → sp³d, 6 → sp³d².",
"Single bond = 1σ. Double bond = 1σ + 1π. Triple bond = 1σ + 2π. π bonds use unhybridized p orbitals.",
"<b>Molecular orbital (MO) theory:</b> atomic orbitals combine into MOs that spread over the molecule. In-phase → <b>bonding</b> MO (lower energy); out-of-phase → <b>antibonding</b> MO (*, higher energy).",
"<b>Bond order</b> = ½(bonding e⁻ − antibonding e⁻). Higher bond order → stronger, shorter bond. Bond order 0 → the molecule doesn't exist (He<sub>2</sub>).",
"Unpaired electrons → <b>paramagnetic</b> (attracted to a magnet). All paired → <b>diamagnetic</b>. MO theory correctly predicts O<sub>2</sub> is paramagnetic (2 unpaired electrons in π*); Lewis structures can't.",
"For B<sub>2</sub>, C<sub>2</sub> and N<sub>2</sub>, the σ<sub>2p</sub> MO lies above π<sub>2p</sub> (s–p mixing); for O<sub>2</sub> and F<sub>2</sub> it lies below."
],
T:[["Sigma (σ) bond","Bond from end-to-end orbital overlap along the internuclear axis"],["Pi (π) bond","Bond from side-by-side p-orbital overlap, with a node on the bond axis"],["Hybridization","Mixing atomic orbitals to form new equivalent hybrid orbitals"],["sp³ hybrid","Hybrid set from one s and three p orbitals; tetrahedral"],["sp² hybrid","Hybrid set from one s and two p orbitals; trigonal planar"],["sp hybrid","Hybrid set from one s and one p orbital; linear"],["Bonding orbital","Lower-energy MO from in-phase combination; stabilizes the molecule"],["Antibonding orbital","Higher-energy MO from out-of-phase combination; destabilizes the molecule"],["Bond order","½(bonding electrons − antibonding electrons)"],["Paramagnetic","Has unpaired electrons; attracted by a magnetic field"],["Diamagnetic","All electrons paired; weakly repelled by a magnetic field"]],
Q:[
["What is the hybridization of carbon in CH<sub>4</sub>?","sp³","sp²","sp","sp³d","4 electron regions → sp³."],
["What is the hybridization of carbon in CO<sub>2</sub>?","sp","sp²","sp³","sp³d","2 electron regions (two double bonds) → sp."],
["What is the hybridization of each carbon in C<sub>2</sub>H<sub>4</sub>?","sp²","sp","sp³","sp³d²","3 regions around each C (C=C counts as one) → sp²."],
["The N≡N triple bond consists of…","1 σ and 2 π bonds","3 σ bonds","2 σ and 1 π bond","3 π bonds","Every multiple bond has exactly one σ bond."],
["How many σ and π bonds are in C<sub>2</sub>H<sub>4</sub>?","5 σ, 1 π","4 σ, 2 π","6 σ, 0 π","5 σ, 2 π","4 C–H σ + 1 C–C σ, plus 1 π in the C=C."],
["What is the bond order of O<sub>2</sub>?","2","1","2.5","3","(8 bonding − 4 antibonding)/2 = 2."],
["What is the bond order of He<sub>2</sub>?","0","1","½","2","2 bonding − 2 antibonding = 0, so He<sub>2</sub> is not stable."],
["Why is O<sub>2</sub> paramagnetic?","Two unpaired electrons in π* orbitals","It has a triple bond","All its electrons are paired","It has resonance structures","MO theory puts one electron in each degenerate π* orbital."],
["What is the hybridization of S in SF<sub>6</sub>?","sp³d²","sp³d","sp³","sp²","6 electron regions → octahedral → sp³d²."],
["A π bond forms from…","Side-by-side overlap of unhybridized p orbitals","End-to-end overlap of hybrid orbitals","Overlap of two s orbitals","Transfer of electrons","π bonds have electron density above and below the bond axis."]
]},

{t:"Stoichiometry of Chemical Reactions",s:"Sy",u:1,
L:[
"A <b>balanced equation</b> has the same number of each kind of atom on both sides. Change only the coefficients, never the subscripts.",
"<b>Molecular equation</b> shows full formulas; <b>complete ionic equation</b> shows dissolved strong electrolytes as ions; <b>net ionic equation</b> removes <b>spectator ions</b>.",
"Main reaction types: <b>precipitation</b> (insoluble product forms), <b>acid–base</b> (H⁺ transfer; neutralization gives salt + water), <b>redox</b> (electron transfer; oxidation numbers change), and <b>combustion</b> (with O<sub>2</sub>).",
"<b>Oxidation</b> is loss of electrons (oxidation number increases). <b>Reduction</b> is gain of electrons (oxidation number decreases). The <b>half-reaction method</b> balances redox equations.",
"<b>Stoichiometry path:</b> grams A → moles A (÷ molar mass) → moles B (mole ratio from coefficients) → grams B (× molar mass).",
"The <b>limiting reactant</b> runs out first and sets the maximum product. The other is in excess.",
"<b>Percent yield</b> = (actual yield ÷ theoretical yield) × 100%.",
"Quantitative analysis: <b>titration</b> (measured volume of titrant to the equivalence point), <b>gravimetric analysis</b> (weigh a precipitate), <b>combustion analysis</b> (weigh CO<sub>2</sub> and H<sub>2</sub>O to find the formula)."
],
T:[["Reactant","A substance consumed in a chemical reaction (left side)"],["Product","A substance formed in a chemical reaction (right side)"],["Coefficient","Number in front of a formula giving its relative amount in a reaction"],["Spectator ion","An ion present but unchanged in a reaction"],["Net ionic equation","Equation showing only the species that actually react"],["Oxidation","Loss of electrons; increase in oxidation number"],["Reduction","Gain of electrons; decrease in oxidation number"],["Limiting reactant","The reactant that is used up first and limits the product"],["Theoretical yield","Maximum product predicted from stoichiometry"],["Percent yield","(Actual yield ÷ theoretical yield) × 100%"],["Titration","Adding a solution of known concentration to react completely with a sample"],["Equivalence point","Point where stoichiometrically equal amounts of reactants have reacted"]],
Q:[
["Balance: C<sub>3</sub>H<sub>8</sub> + __O<sub>2</sub> → 3CO<sub>2</sub> + 4H<sub>2</sub>O. The O<sub>2</sub> coefficient is…","5","3","7","10","Right side has 6 + 4 = 10 O atoms → 5 O<sub>2</sub>."],
["N<sub>2</sub> + 3H<sub>2</sub> → 2NH<sub>3</sub>. How many moles of NH<sub>3</sub> form from 6 mol H<sub>2</sub>?","4 mol","6 mol","2 mol","9 mol","6 mol H<sub>2</sub> × (2 NH<sub>3</sub>/3 H<sub>2</sub>) = 4 mol."],
["2H<sub>2</sub> + O<sub>2</sub> → 2H<sub>2</sub>O with 4 mol H<sub>2</sub> and 1 mol O<sub>2</sub>. The limiting reactant is…","O<sub>2</sub>","H<sub>2</sub>","H<sub>2</sub>O","Neither","4 mol H<sub>2</sub> would need 2 mol O<sub>2</sub>; only 1 mol is present."],
["Theoretical yield 20.0 g, actual yield 15.0 g. The percent yield is…","75.0%","133%","25.0%","15.0%","15.0 ÷ 20.0 × 100%."],
["In AgNO<sub>3</sub>(aq) + NaCl(aq) → AgCl(s) + NaNO<sub>3</sub>(aq), the spectator ions are…","Na⁺ and NO<sub>3</sub>⁻","Ag⁺ and Cl⁻","Ag⁺ and NO<sub>3</sub>⁻","Na⁺ and Cl⁻","Ag⁺ and Cl⁻ form the precipitate; the others stay dissolved."],
["Complete combustion of 16.0 g CH<sub>4</sub> produces how much CO<sub>2</sub>?","44.0 g","16.0 g","22.0 g","88.0 g","16.0 g CH<sub>4</sub> = 1.00 mol → 1.00 mol CO<sub>2</sub> = 44.0 g."],
["The oxidation number of S in H<sub>2</sub>SO<sub>4</sub> is…","+6","+4","−2","+2","2(+1) + S + 4(−2) = 0 → S = +6."],
["In Zn + Cu²⁺ → Zn²⁺ + Cu, which species is oxidized?","Zn","Cu²⁺","Zn²⁺","Cu","Zn loses 2 electrons (0 → +2)."],
["The net ionic equation for HCl(aq) + NaOH(aq) is…","H⁺ + OH⁻ → H<sub>2</sub>O","Na⁺ + Cl⁻ → NaCl","HCl + OH⁻ → Cl⁻ + H<sub>2</sub>O","HCl + NaOH → NaCl + H<sub>2</sub>O","Strong acid + strong base: Na⁺ and Cl⁻ are spectators."],
["Which reaction type forms an insoluble solid from two solutions?","Precipitation","Combustion","Neutralization","Decomposition","The insoluble product is the precipitate."]
]},

{t:"Reactions in Aqueous Solution",s:"Aq",u:1,
L:[
"<b>Strong electrolytes</b> (soluble ionic compounds, strong acids) dissociate completely. <b>Weak electrolytes</b> (weak acids/bases) ionize partially. <b>Nonelectrolytes</b> (sugar, ethanol) give no ions.",
"<b>Solubility rules:</b> compounds of Group 1 ions, NH<sub>4</sub>⁺, NO<sub>3</sub>⁻ and acetate are soluble. Cl⁻, Br⁻, I⁻ are soluble except with Ag⁺, Pb²⁺, Hg<sub>2</sub>²⁺. Most sulfates are soluble (except Ba²⁺, Sr²⁺, Pb²⁺, Ca²⁺). Carbonates, phosphates, sulfides and hydroxides are mostly insoluble.",
"<b>Oxidation number rules:</b> elements = 0; monatomic ions = their charge; O is usually −2; H is usually +1; F is always −1; the sum equals the overall charge.",
"Balance redox reactions with <b>half-reactions</b>: balance atoms, then O with H<sub>2</sub>O, H with H⁺ (add OH⁻ in base), then charge with electrons.",
"<b>Molarity</b> M = moles solute ÷ liters of solution. <b>Dilution:</b> M<sub>1</sub>V<sub>1</sub> = M<sub>2</sub>V<sub>2</sub>.",
"Other units: <b>mass percent</b> = (g solute/g solution) × 100; <b>ppm</b> = g solute per 10⁶ g solution; <b>ppb</b> = per 10⁹ g.",
"<b>Percent composition</b> gives each element's mass %. To find an <b>empirical formula</b>: assume 100 g → grams → moles → divide by the smallest → whole numbers. Molecular formula = (molar mass ÷ empirical mass) × empirical formula.",
"<b>Solution stoichiometry:</b> moles = M × V. In a titration, use the mole ratio at the equivalence point."
],
T:[["Strong electrolyte","Substance that dissociates completely into ions in water"],["Weak electrolyte","Substance that only partially ionizes in water"],["Nonelectrolyte","Substance that dissolves without producing ions"],["Molarity","Moles of solute per liter of solution"],["Dilution","Lowering concentration by adding solvent"],["Solute","The component dissolved in a solution"],["Solvent","The component present in greatest amount that dissolves the solute"],["Precipitate","An insoluble solid that forms from a solution"],["Oxidation number","Charge an atom would have if all bonds were ionic"],["Oxidizing agent","Species that accepts electrons and is reduced"],["Reducing agent","Species that donates electrons and is oxidized"],["Percent composition","Mass percentage of each element in a compound"]],
Q:[
["What is the molarity of 0.500 mol NaCl in 250. mL of solution?","2.00 M","0.125 M","0.500 M","125 M","0.500 mol ÷ 0.250 L."],
["50.0 mL of 6.0 M HCl is diluted to 300. mL. The new concentration is…","1.0 M","36 M","0.50 M","3.0 M","M<sub>2</sub> = (6.0 × 50.0)/300."],
["Which compound is insoluble in water?","AgCl","NaNO<sub>3</sub>","KCl","NH<sub>4</sub>Br","Chlorides are soluble except with Ag⁺, Pb²⁺, Hg<sub>2</sub>²⁺."],
["Mixing Pb(NO<sub>3</sub>)<sub>2</sub>(aq) and KI(aq) gives which precipitate?","PbI<sub>2</sub>","KNO<sub>3</sub>","PbK<sub>2</sub>","No precipitate","Pb²⁺ is an exception to the soluble iodide rule."],
["What volume of 0.100 M NaOH neutralizes 25.0 mL of 0.200 M HCl?","50.0 mL","25.0 mL","12.5 mL","100. mL","mol HCl = 0.00500; V = 0.00500 ÷ 0.100 = 0.0500 L."],
["Which is a strong electrolyte?","KBr","Acetic acid","Sucrose","Ethanol","Soluble ionic compound → dissociates completely."],
["What is the oxidation number of Mn in MnO<sub>4</sub>⁻?","+7","+4","+6","−1","Mn + 4(−2) = −1 → Mn = +7."],
["A compound is 40.0% C, 6.7% H and 53.3% O by mass. Its empirical formula is…","CH<sub>2</sub>O","C<sub>2</sub>H<sub>4</sub>O","CHO","CH<sub>3</sub>O","3.33 mol C : 6.65 mol H : 3.33 mol O = 1 : 2 : 1."],
["What is the mass percent of H in H<sub>2</sub>O?","11.2%","5.6%","88.8%","66.7%","2(1.008) ÷ 18.02 × 100%."],
["1 ppm means…","1 g solute per 10⁶ g solution","1 g solute per 10⁶ L","1 mol per 10⁶ mol","1 mg per gram","Parts per million is a mass ratio × 10⁶."]
]},

{t:"Thermochemistry",s:"Dh",u:1,
L:[
"<b>Energy</b> is the capacity to supply heat or do work. Kinetic energy = ½mv²; potential energy comes from position or composition. <b>First law:</b> energy is conserved.",
"<b>Temperature</b> reflects average kinetic energy (intensive). <b>Heat (q)</b> is energy transferred because of a temperature difference. The SI unit is the joule (J).",
"<b>Endothermic:</b> absorbs heat (q &gt; 0, ΔH &gt; 0). <b>Exothermic:</b> releases heat (q &lt; 0, ΔH &lt; 0).",
"<b>q = m·c·ΔT</b>, with specific heat c of water = 4.184 J/g·°C. Heat capacity C = m·c.",
"<b>Calorimetry:</b> q<sub>reaction</sub> = −q<sub>solution</sub>. A coffee-cup calorimeter works at constant pressure (gives ΔH); a bomb calorimeter works at constant volume.",
"<b>Enthalpy change ΔH</b> = heat at constant pressure. Reverse a reaction → flip the sign of ΔH. Multiply coefficients → multiply ΔH.",
"<b>Hess's law:</b> ΔH of an overall reaction equals the sum of the ΔH values of its steps. ΔH°<sub>rxn</sub> = ΣnΔH°<sub>f</sub>(products) − ΣnΔH°<sub>f</sub>(reactants). ΔH°<sub>f</sub> of an element in its standard state = 0.",
"<b>Bond energies:</b> ΔH ≈ Σ(bonds broken) − Σ(bonds formed). Multiple bonds are stronger than single bonds.",
"<b>Lattice energy</b> (energy to separate an ionic solid into gaseous ions) increases with higher ion charges and smaller ions. It is found with the <b>Born–Haber cycle</b>."
],
T:[["Energy","Capacity to supply heat or do work"],["Kinetic energy","Energy of motion, ½mv²"],["Heat","Transfer of thermal energy between objects at different temperatures"],["Endothermic","Process that absorbs heat from the surroundings"],["Exothermic","Process that releases heat to the surroundings"],["Specific heat","Heat needed to raise 1 g of a substance by 1 °C"],["Calorimetry","Measuring heat transferred in a chemical or physical process"],["Enthalpy (H)","State function; its change equals heat at constant pressure"],["Standard enthalpy of formation","ΔH to form 1 mol of a substance from its elements in standard states"],["Hess's law","ΔH of an overall process equals the sum of ΔH of its steps"],["Bond energy","Energy required to break one mole of a particular bond in the gas phase"],["Lattice energy","Energy to separate one mole of an ionic solid into gaseous ions"]],
Q:[
["How much heat warms 100.0 g of water from 20.0 °C to 30.0 °C?","4.18 kJ","41.8 kJ","418 J","0.418 kJ","q = (100.0)(4.184)(10.0) = 4184 J."],
["An exothermic reaction has…","ΔH &lt; 0 and releases heat","ΔH &gt; 0 and releases heat","ΔH &lt; 0 and absorbs heat","ΔH = 0","Exothermic: heat leaves the system, so ΔH is negative."],
["A reaction has ΔH = −286 kJ. The reverse reaction has ΔH =","+286 kJ","−286 kJ","−572 kJ","0 kJ","Reversing flips the sign."],
["2H<sub>2</sub> + O<sub>2</sub> → 2H<sub>2</sub>O, ΔH = −572 kJ. For H<sub>2</sub> + ½O<sub>2</sub> → H<sub>2</sub>O, ΔH =","−286 kJ","−572 kJ","−1144 kJ","+286 kJ","Halving the coefficients halves ΔH."],
["The standard enthalpy of formation of O<sub>2</sub>(g) is…","0 kJ/mol","−286 kJ/mol","+498 kJ/mol","1 kJ/mol","An element in its standard state has ΔH°<sub>f</sub> = 0."],
["Which has the larger lattice energy?","MgO","NaCl","KCl","KBr","Mg²⁺/O²⁻ have higher charges and are small."],
["Using bond energies, ΔH<sub>rxn</sub> ≈","Σ(bonds broken) − Σ(bonds formed)","Σ(bonds formed) − Σ(bonds broken)","Σ(all bonds)","Σ(products) × Σ(reactants)","Breaking bonds costs energy; forming them releases energy."],
["In a coffee-cup calorimeter the solution's temperature rises. The reaction is…","Exothermic","Endothermic","Neither","At equilibrium","Heat flowed from the reaction into the solution."],
["Equal masses of Al (c = 0.897 J/g·°C) and water absorb the same heat. Which warms more?","Aluminum","Water","Both the same","Not enough information","Lower specific heat → larger ΔT for the same q."],
["Hess's law works because enthalpy is…","A state function","Always negative","Path-dependent","An intensive property","ΔH depends only on the start and end states."]
]},

{t:"Gases",s:"Pv",u:2,
L:[
"<b>Pressure</b> = force/area. 1 atm = 760 torr = 760 mmHg = 101.325 kPa; 1 bar = 100 kPa. Measure it with a barometer (atmosphere) or a manometer.",
"<b>Boyle:</b> P ∝ 1/V (constant T, n). <b>Charles:</b> V ∝ T. <b>Amontons/Gay-Lussac:</b> P ∝ T. <b>Avogadro:</b> V ∝ n. Always use kelvin.",
"<b>Ideal gas law:</b> PV = nRT, with R = 0.08206 L·atm/mol·K = 8.314 J/mol·K. At STP (273.15 K, 1 atm), 1 mol of an ideal gas occupies 22.4 L.",
"Rearranged forms: <b>density</b> d = PM/RT and <b>molar mass</b> M = dRT/P.",
"<b>Dalton's law:</b> P<sub>total</sub> = ΣP<sub>i</sub>, and P<sub>A</sub> = χ<sub>A</sub>P<sub>total</sub> (χ = mole fraction). Gas collected over water: subtract the vapor pressure of water.",
"<b>Graham's law:</b> rate<sub>1</sub>/rate<sub>2</sub> = √(M<sub>2</sub>/M<sub>1</sub>). Lighter gases effuse and diffuse faster.",
"<b>Kinetic-molecular theory:</b> gas particles have negligible volume, move randomly, collide elastically, have no attractions, and have average KE ∝ absolute T.",
"Real gases deviate from ideal behavior at <b>high pressure and low temperature</b>. The van der Waals equation corrects for particle volume (b) and attractions (a)."
],
T:[["Pressure","Force exerted per unit area"],["Boyle's law","At constant T, the volume of a gas is inversely proportional to pressure"],["Charles's law","At constant P, the volume of a gas is directly proportional to kelvin temperature"],["Avogadro's law","At constant T and P, volume is proportional to moles of gas"],["Ideal gas law","PV = nRT"],["STP","273.15 K and 1 atm"],["Partial pressure","Pressure a gas in a mixture would exert if it were alone"],["Mole fraction","Moles of one component ÷ total moles"],["Effusion","Gas escaping through a tiny hole into a vacuum"],["Diffusion","Gas spreading from high to low concentration"],["Graham's law","Effusion rate is inversely proportional to √(molar mass)"],["Kinetic-molecular theory","Model explaining gas behavior from the motion of particles"]],
Q:[
["A gas at 1.00 atm in 2.00 L is compressed to 0.500 L at constant T. The new pressure is…","4.00 atm","0.250 atm","2.00 atm","1.00 atm","P<sub>1</sub>V<sub>1</sub> = P<sub>2</sub>V<sub>2</sub> → 2.00/0.500."],
["What volume does 1.00 mol of an ideal gas occupy at STP?","22.4 L","1.00 L","24.5 L","8.31 L","V = nRT/P = (1)(0.08206)(273.15)/1."],
["At constant P, a gas is heated from 300 K to 600 K. Its volume…","Doubles","Halves","Stays the same","Quadruples","Charles: V ∝ T."],
["How many moles of gas occupy 5.00 L at 2.00 atm and 300. K?","0.406 mol","2.46 mol","0.0406 mol","4.06 mol","n = PV/RT = 10.0 ÷ (0.08206 × 300)."],
["A gas mixture at 1.00 atm is 25% O<sub>2</sub> by moles. The partial pressure of O<sub>2</sub> is…","0.25 atm","0.75 atm","1.00 atm","4.00 atm","P<sub>O₂</sub> = χ × P<sub>total</sub>."],
["Which gas effuses fastest?","H<sub>2</sub>","He","CH<sub>4</sub>","O<sub>2</sub>","Lowest molar mass → fastest."],
["H<sub>2</sub> effuses how many times faster than O<sub>2</sub>?","4","16","2","8","√(32/2) = √16 = 4."],
["Gases behave most ideally at…","High temperature and low pressure","Low temperature and high pressure","High temperature and high pressure","Low temperature and low pressure","Particles are far apart and moving fast, so volume and attractions matter less."],
["The average kinetic energy of gas particles depends only on…","Absolute temperature","Molar mass","Pressure","Volume","KMT: KE<sub>avg</sub> ∝ T."],
["2.00 atm equals…","1520 torr","760 torr","380 torr","202 torr","1 atm = 760 torr."]
]},

{t:"Liquids and Solids",s:"Lq",u:2,
L:[
"<b>Intermolecular forces (IMFs):</b> London dispersion (all molecules; stronger for larger, more polarizable ones) &lt; dipole–dipole (polar molecules) &lt; hydrogen bonding (H bonded to N, O or F). Ion–dipole forces act between ions and polar molecules.",
"Stronger IMFs → higher boiling point, higher viscosity, higher surface tension, lower vapor pressure.",
"<b>Cohesive forces</b> (like molecules) and <b>adhesive forces</b> (with a surface) explain wetting and <b>capillary action</b>.",
"Melting, vaporization and sublimation are <b>endothermic</b>. Freezing, condensation and deposition are <b>exothermic</b>. Temperature stays constant during a phase change (plateaus on a heating curve).",
"<b>Vapor pressure</b> rises with temperature; the <b>normal boiling point</b> is where vapor pressure = 1 atm. The Clausius–Clapeyron equation relates vapor pressure and T.",
"<b>Phase diagrams</b> show the stable phase at each P and T. <b>Triple point:</b> solid, liquid and gas coexist. Above the <b>critical point</b> you get a supercritical fluid. Water's solid–liquid line slopes backward (ice is less dense).",
"Crystalline solids: <b>ionic</b> (hard, brittle, high mp), <b>metallic</b> (conductive, malleable), <b>covalent network</b> (diamond, very hard), <b>molecular</b> (soft, low mp). Amorphous solids soften over a temperature range.",
"Unit cells: <b>simple cubic</b> 1 atom (CN 6), <b>body-centered cubic</b> 2 atoms (CN 8), <b>face-centered cubic/ccp</b> 4 atoms (CN 12); hcp also has CN 12. Cations fill tetrahedral, octahedral or cubic holes. X-ray diffraction: nλ = 2d sin θ."
],
T:[["London dispersion force","Attraction from temporary, induced dipoles; present in all molecules"],["Dipole–dipole attraction","Attraction between the partial charges of polar molecules"],["Hydrogen bond","Strong dipole attraction when H bonded to N, O or F meets a lone pair"],["Viscosity","A liquid's resistance to flow"],["Surface tension","Energy needed to increase a liquid's surface area"],["Capillary action","Liquid rising in a narrow tube due to adhesive and cohesive forces"],["Vapor pressure","Pressure of a vapor in equilibrium with its liquid or solid"],["Normal boiling point","Temperature at which vapor pressure equals 1 atm"],["Sublimation","Solid turning directly into gas"],["Triple point","T and P where solid, liquid and gas coexist"],["Critical point","T and P above which a liquid cannot exist"],["Unit cell","Smallest repeating unit of a crystal lattice"]],
Q:[
["The strongest IMF between H<sub>2</sub>O molecules is…","Hydrogen bonding","London dispersion","Ion–dipole","Covalent bonding","H bonded to O, with lone pairs on O."],
["The only IMF between CH<sub>4</sub> molecules is…","London dispersion","Hydrogen bonding","Dipole–dipole","Ion–dipole","CH<sub>4</sub> is nonpolar."],
["Which halogen has the highest boiling point?","I<sub>2</sub>","F<sub>2</sub>","Cl<sub>2</sub>","Br<sub>2</sub>","Largest, most polarizable → strongest dispersion forces."],
["Which molecule can form hydrogen bonds with itself?","CH<sub>3</sub>OH","CH<sub>4</sub>","CH<sub>3</sub>Cl","H<sub>2</sub>S","It has an O–H bond."],
["How many atoms are in a face-centered cubic unit cell?","4","1","2","8","8 corners × ⅛ + 6 faces × ½ = 4."],
["How many atoms are in a body-centered cubic unit cell?","2","1","4","9","8 × ⅛ + 1 center = 2."],
["Diamond is which type of solid?","Covalent network","Molecular","Ionic","Metallic","Each C is covalently bonded in a 3D network."],
["Which phase transition is exothermic?","Freezing","Melting","Sublimation","Vaporization","Forming IMFs releases energy."],
["At the triple point…","Solid, liquid and gas coexist","Only gas exists","Liquid and gas become identical","The substance boils at 1 atm","Three phase-boundary lines meet there."],
["Stronger IMFs make vapor pressure…","Lower","Higher","Unchanged","Equal to 1 atm","Fewer molecules escape into the gas phase."]
]},

{t:"Solutions and Colloids",s:"Cg",u:2,
L:[
"A <b>solution</b> is homogeneous at the molecular level. The <b>solvent</b> is the main component; <b>solutes</b> are dissolved in it. \"Like dissolves like\": polar with polar, nonpolar with nonpolar.",
"Dissolving can be endothermic or exothermic depending on solute–solute, solvent–solvent and solute–solvent attractions. Ionic solids dissolve through <b>ion–dipole</b> attractions with water.",
"<b>Saturated:</b> at the solubility limit. <b>Unsaturated:</b> below it. <b>Supersaturated:</b> above it (unstable). <b>Miscible</b> liquids mix in all proportions.",
"Gases become <b>less</b> soluble as T rises; most solids become <b>more</b> soluble. <b>Henry's law:</b> C<sub>gas</sub> = kP<sub>gas</sub>.",
"Concentration units: molarity (mol/L solution), <b>molality m</b> (mol solute/kg solvent), mole fraction χ, mass percent.",
"<b>Colligative properties</b> depend only on the number of solute particles: vapor pressure lowering (Raoult: P = χ<sub>solvent</sub>P°), boiling point elevation ΔT<sub>b</sub> = iK<sub>b</sub>m, freezing point depression ΔT<sub>f</sub> = iK<sub>f</sub>m, osmotic pressure Π = iMRT.",
"For water, K<sub>f</sub> = 1.86 °C/m and K<sub>b</sub> = 0.512 °C/m. The van't Hoff factor i: glucose 1, NaCl 2, CaCl<sub>2</sub> 3 (ideal). Real i is often smaller (ion pairing).",
"<b>Colloids</b> have dispersed particles 1–1000 nm that don't settle and scatter light (<b>Tyndall effect</b>). Examples: milk, fog, gelatin. Soaps act as emulsifying agents."
],
T:[["Solubility","Maximum amount of solute that dissolves at given conditions"],["Saturated solution","Solution containing the maximum dissolvable solute"],["Supersaturated solution","Solution holding more solute than its solubility; unstable"],["Miscible","Liquids that mix in all proportions"],["Henry's law","Gas solubility is proportional to its partial pressure"],["Molality","Moles of solute per kilogram of solvent"],["Colligative property","Property depending only on the number of solute particles"],["Raoult's law","Vapor pressure of solvent = mole fraction of solvent × pure vapor pressure"],["Osmotic pressure","Pressure needed to stop osmosis through a semipermeable membrane"],["van't Hoff factor (i)","Number of particles a solute produces per formula unit"],["Colloid","Mixture with dispersed particles larger than in a solution that don't settle"],["Tyndall effect","Scattering of a light beam by colloidal particles"]],
Q:[
["0.50 mol of solute is dissolved in 250 g of water. The molality is…","2.0 m","0.13 m","0.50 m","125 m","0.50 mol ÷ 0.250 kg."],
["At equal molality, which solute gives the largest freezing point depression?","CaCl<sub>2</sub>","NaCl","Glucose","KBr","i = 3, the most particles."],
["The freezing point of a 1.00 m aqueous glucose solution is…","−1.86 °C","−0.512 °C","+1.86 °C","−3.72 °C","ΔT<sub>f</sub> = (1)(1.86)(1.00)."],
["Gas solubility in water increases with…","Higher gas pressure and lower temperature","Lower pressure and higher temperature","Stirring only","Higher temperature only","Henry's law, plus gases are less soluble when hot."],
["Oil and water are…","Immiscible","Miscible","A solution","A colloid","Nonpolar oil and polar water don't mix."],
["A supersaturated solution…","Holds more solute than its solubility and is unstable","Holds exactly the solubility","Can dissolve more solute","Is always a colloid","Disturbing it causes crystallization."],
["A beam of light becomes visible passing through a mixture. It is likely a…","Colloid","True solution","Pure substance","Gas","Tyndall effect."],
["What is the osmotic pressure of 0.100 M glucose at 298 K?","2.45 atm","0.245 atm","24.5 atm","8.21 atm","Π = MRT = 0.100 × 0.08206 × 298."],
["Compared with pure solvent, a solution's vapor pressure is…","Lower","Higher","The same","Zero","Solute particles reduce the solvent's escaping tendency."],
["Ionic solids dissolve in water mainly because of…","Ion–dipole attractions","London forces","Covalent bonding","Hydrogen bonds between ions","Water's partial charges surround and stabilize the ions."],
["In this photo, the light beams are visible because small particles scatter light. When a beam shows up like this in a liquid, the liquid is a…","Colloid","True solution","Pure compound","Strong electrolyte","This is the Tyndall effect: colloid particles (about 1–1000 nm) are big enough to scatter light. In a true solution the particles are too small, so the beam stays invisible."]
]},

{t:"Chemical Kinetics",s:"Kn",u:3,
L:[
"<b>Reaction rate</b> = change in concentration over time. For aA → bB: rate = −(1/a)Δ[A]/Δt = (1/b)Δ[B]/Δt.",
"Rate depends on the nature of the reactants, concentration, temperature, surface area and catalysts.",
"<b>Rate law:</b> rate = k[A]<sup>m</sup>[B]<sup>n</sup>. Orders (m, n) come from experiments, <i>not</i> coefficients. Overall order = m + n. Use the method of initial rates.",
"<b>Zero order:</b> [A] = −kt + [A]<sub>0</sub>, t<sub>½</sub> = [A]<sub>0</sub>/2k. <b>First order:</b> ln[A] = −kt + ln[A]<sub>0</sub>, t<sub>½</sub> = 0.693/k (independent of concentration). <b>Second order:</b> 1/[A] = kt + 1/[A]<sub>0</sub>, t<sub>½</sub> = 1/(k[A]<sub>0</sub>).",
"Linear plots identify order: [A] vs t → zero; ln[A] vs t → first; 1/[A] vs t → second.",
"<b>Collision theory:</b> molecules must collide with enough energy (≥ <b>activation energy E<sub>a</sub></b>) and the correct orientation. <b>Arrhenius:</b> k = Ae<sup>−Ea/RT</sup>; ln(k<sub>2</sub>/k<sub>1</sub>) = (E<sub>a</sub>/R)(1/T<sub>1</sub> − 1/T<sub>2</sub>).",
"<b>Mechanisms</b> are sequences of elementary steps. An elementary step's rate law follows its molecularity. The slowest step is <b>rate-determining</b>. <b>Intermediates</b> form and are then consumed.",
"<b>Catalysts</b> speed reactions by providing a lower-E<sub>a</sub> pathway. They are not consumed and don't change ΔH or K. They can be homogeneous, heterogeneous or enzymes."
],
T:[["Reaction rate","Change in concentration of a reactant or product per unit time"],["Rate law","Equation relating rate to reactant concentrations: rate = k[A]<sup>m</sup>[B]<sup>n</sup>"],["Rate constant (k)","Proportionality constant in a rate law; depends on temperature"],["Reaction order","Exponent of a concentration term in a rate law"],["Half-life","Time for a reactant's concentration to fall to half its initial value"],["Activation energy","Minimum energy needed for a reaction to occur"],["Activated complex","High-energy transition state between reactants and products"],["Arrhenius equation","k = Ae<sup>−Ea/RT</sup>"],["Elementary reaction","A single step in a reaction mechanism"],["Rate-determining step","The slowest step, which limits the overall rate"],["Intermediate","Species produced in one step and consumed in a later step"],["Catalyst","Substance that speeds a reaction by lowering Ea without being consumed"]],
Q:[
["Doubling [A] quadruples the rate. The reaction is ___ order in A.","Second","First","Zero","Fourth","2<sup>m</sup> = 4 → m = 2."],
["A first-order reaction has k = 0.0693 s⁻¹. Its half-life is…","10.0 s","0.0693 s","6.93 s","100. s","t<sub>½</sub> = 0.693/k."],
["After 3 half-lives, what fraction of a first-order reactant remains?","1/8","1/3","1/6","1/9","(½)³."],
["The units of k for a second-order reaction are…","M⁻¹ s⁻¹","s⁻¹","M s⁻¹","M⁻² s⁻¹","Rate (M/s) = k × M²."],
["A plot of ln[A] vs. time is a straight line. The reaction is…","First order","Zero order","Second order","Third order","ln[A] = −kt + ln[A]<sub>0</sub>."],
["A catalyst increases rate by…","Lowering the activation energy","Raising ΔH","Increasing K","Being consumed","It provides an alternative pathway."],
["The rate law for the elementary step 2NO<sub>2</sub> → NO<sub>3</sub> + NO is…","rate = k[NO<sub>2</sub>]²","rate = k[NO<sub>2</sub>]","rate = k[NO<sub>3</sub>][NO]","Cannot be known","For an elementary step, orders equal the coefficients."],
["In 2N<sub>2</sub>O<sub>5</sub> → 4NO<sub>2</sub> + O<sub>2</sub>, N<sub>2</sub>O<sub>5</sub> disappears at 0.010 M/s. NO<sub>2</sub> forms at…","0.020 M/s","0.010 M/s","0.040 M/s","0.0050 M/s","Ratio 4:2 → twice as fast."],
["A reaction intermediate is…","Formed in one step and consumed in a later step","The same as a catalyst","The final product","The transition state","It doesn't appear in the overall equation."],
["Raising temperature speeds reactions mainly because…","More collisions have energy ≥ E<sub>a</sub>","E<sub>a</sub> decreases","ΔH becomes more negative","Molecules get bigger","The energy distribution shifts higher."]
]},

{t:"Chemical Equilibrium",s:"Eq",u:3,
L:[
"At <b>dynamic equilibrium</b>, forward rate = reverse rate. Concentrations stay constant, but they are not necessarily equal.",
"For aA + bB ⇌ cC + dD: <b>K<sub>c</sub> = [C]<sup>c</sup>[D]<sup>d</sup> / [A]<sup>a</sup>[B]<sup>b</sup></b>. The reaction quotient Q has the same form at any moment.",
"<b>Heterogeneous equilibria:</b> leave pure solids and liquids out of K.",
"<b>K<sub>p</sub> = K<sub>c</sub>(RT)<sup>Δn</sup></b>, where Δn = moles of gaseous products − moles of gaseous reactants.",
"<b>Q &lt; K</b> → shifts right (toward products). <b>Q &gt; K</b> → shifts left. <b>Q = K</b> → at equilibrium. Large K → products favored; small K → reactants favored.",
"Manipulating K: reverse the reaction → 1/K; multiply coefficients by n → K<sup>n</sup>; add reactions → multiply the K values.",
"Use <b>ICE tables</b> (Initial, Change, Equilibrium) to find equilibrium concentrations. If K is very small, assume x is negligible (then check the 5% rule).",
"<b>Le Châtelier:</b> a stressed system shifts to relieve the stress. Add reactant → shifts right. Decrease volume → shifts toward fewer gas moles. Heat acts as a reactant (endothermic) or product (exothermic). Only temperature changes K. Catalysts don't shift equilibrium."
],
T:[["Dynamic equilibrium","State where forward and reverse rates are equal"],["Equilibrium constant (K)","Ratio of product to reactant concentrations at equilibrium, raised to coefficients"],["Reaction quotient (Q)","Same expression as K but evaluated at any moment"],["Homogeneous equilibrium","All species in the same phase"],["Heterogeneous equilibrium","Species in more than one phase"],["Kp","Equilibrium constant written in partial pressures"],["Le Châtelier's principle","A system at equilibrium shifts to counteract an imposed change"],["ICE table","Initial–Change–Equilibrium table for solving equilibrium problems"],["Position of equilibrium","Relative amounts of reactants and products at equilibrium"]],
Q:[
["The K<sub>c</sub> expression for N<sub>2</sub> + 3H<sub>2</sub> ⇌ 2NH<sub>3</sub> is…","[NH<sub>3</sub>]² / [N<sub>2</sub>][H<sub>2</sub>]³","[N<sub>2</sub>][H<sub>2</sub>]³ / [NH<sub>3</sub>]²","2[NH<sub>3</sub>] / [N<sub>2</sub>]3[H<sub>2</sub>]","[NH<sub>3</sub>] / [N<sub>2</sub>][H<sub>2</sub>]","Products over reactants, each raised to its coefficient."],
["Q = 5 and K = 10. The reaction will…","Shift right, toward products","Shift left, toward reactants","Stay at equilibrium","Stop","Q &lt; K: more products are needed."],
["A reaction has K = 4.0. K for the reverse reaction is…","0.25","4.0","−4.0","16","Reverse → 1/K."],
["For CaCO<sub>3</sub>(s) ⇌ CaO(s) + CO<sub>2</sub>(g), K<sub>c</sub> =","[CO<sub>2</sub>]","[CaO][CO<sub>2</sub>]/[CaCO<sub>3</sub>]","1/[CO<sub>2</sub>]","[CaCO<sub>3</sub>]","Pure solids are left out."],
["Raising the temperature of an exothermic equilibrium…","Shifts it left and decreases K","Shifts it right and increases K","Has no effect","Shifts it right, K unchanged","Heat is a product; adding it pushes the reaction backward."],
["Decreasing the volume of N<sub>2</sub> + 3H<sub>2</sub> ⇌ 2NH<sub>3</sub> shifts it…","Right","Left","Nowhere","It depends on the catalyst","4 gas moles → 2 gas moles: toward fewer moles."],
["Adding a catalyst to a system at equilibrium…","Causes no shift","Shifts it right","Shifts it left","Increases K","It speeds both directions equally."],
["K<sub>p</sub> and K<sub>c</sub> are related by…","K<sub>p</sub> = K<sub>c</sub>(RT)<sup>Δn</sup>","K<sub>p</sub> = K<sub>c</sub>/RT","K<sub>p</sub> = K<sub>c</sub> always","K<sub>p</sub> = K<sub>c</sub> + Δn","Δn = gas moles of products − reactants."],
["K = 1 × 10⁻¹⁰ means that at equilibrium…","Reactants dominate","Products dominate","Equal amounts are present","The reaction is fast","A very small K favors reactants."],
["At equilibrium…","Forward and reverse rates are equal","All reactions stop","[Reactants] = [Products]","K = 0","It's dynamic: both directions still occur."]
]},

{t:"Acid-Base Equilibria",s:"Ph",u:3,
L:[
"<b>Brønsted–Lowry:</b> an acid donates H⁺; a base accepts H⁺. An acid minus H⁺ gives its <b>conjugate base</b>; a base plus H⁺ gives its <b>conjugate acid</b>. <b>Amphiprotic</b> species (H<sub>2</sub>O, HCO<sub>3</sub>⁻) can do both.",
"Water autoionizes: <b>K<sub>w</sub> = [H<sub>3</sub>O⁺][OH⁻] = 1.0 × 10<sup>−14</sup></b> at 25 °C.",
"<b>pH = −log[H<sub>3</sub>O⁺]</b>, pOH = −log[OH⁻], <b>pH + pOH = 14</b> at 25 °C. pH &lt; 7 acidic, = 7 neutral, &gt; 7 basic.",
"<b>Strong acids</b> (HCl, HBr, HI, HNO<sub>3</sub>, H<sub>2</sub>SO<sub>4</sub>, HClO<sub>4</sub>) and strong bases (Group 1 hydroxides; Ca, Sr, Ba hydroxides) ionize completely.",
"For weak acids, K<sub>a</sub> = [H<sub>3</sub>O⁺][A⁻]/[HA]; if x is small, [H<sub>3</sub>O⁺] ≈ √(K<sub>a</sub>C). For conjugate pairs, <b>K<sub>a</sub> × K<sub>b</sub> = K<sub>w</sub></b>. The stronger the acid, the weaker its conjugate base.",
"Percent ionization = [H<sub>3</sub>O⁺]<sub>eq</sub>/[HA]<sub>0</sub> × 100%. It increases as the solution is diluted.",
"<b>Trends:</b> binary acid strength increases left→right (CH<sub>4</sub> &lt; NH<sub>3</sub> &lt; H<sub>2</sub>O &lt; HF) and down a group (HF &lt; HCl &lt; HBr &lt; HI). Oxyacid strength increases with more O atoms / higher oxidation number and with a more electronegative central atom.",
"<b>Salts:</b> cations of weak bases (NH<sub>4</sub>⁺) and small highly charged metal ions (Al³⁺, Fe³⁺) are acidic. Anions of weak acids (F⁻, CH<sub>3</sub>COO⁻) are basic. Ions of strong acids/bases (Na⁺, Cl⁻, NO<sub>3</sub>⁻) are neutral.",
"<b>Polyprotic acids</b> lose protons one at a time with K<sub>a1</sub> &gt; K<sub>a2</sub> &gt; K<sub>a3</sub>."
],
T:[["Brønsted–Lowry acid","A proton (H⁺) donor"],["Brønsted–Lowry base","A proton (H⁺) acceptor"],["Conjugate base","Species left after an acid donates a proton"],["Conjugate acid","Species formed when a base accepts a proton"],["Amphiprotic","Able to act as both a proton donor and a proton acceptor"],["Autoionization of water","2H₂O ⇌ H₃O⁺ + OH⁻"],["Kw","Ion-product constant of water, 1.0 × 10⁻¹⁴ at 25 °C"],["pH","−log[H₃O⁺]"],["Ka","Acid ionization constant"],["Kb","Base ionization constant"],["Leveling effect","Strong acids/bases all appear equally strong in water"],["Polyprotic acid","Acid with more than one ionizable proton"]],
Q:[
["What is the pH of 0.010 M HCl?","2.00","1.00","12.00","0.010","Strong acid: [H<sub>3</sub>O⁺] = 0.010 M; −log(10⁻²) = 2."],
["A solution has pH 3.0. Its pOH is…","11.0","3.0","7.0","17.0","14 − 3.0."],
["If [H<sub>3</sub>O⁺] = 1.0 × 10⁻⁴ M, then [OH⁻] =","1.0 × 10⁻¹⁰ M","1.0 × 10⁻⁴ M","1.0 × 10⁻¹⁴ M","1.0 × 10⁴ M","K<sub>w</sub>/[H<sub>3</sub>O⁺]."],
["The conjugate base of H<sub>2</sub>PO<sub>4</sub>⁻ is…","HPO<sub>4</sub>²⁻","H<sub>3</sub>PO<sub>4</sub>","PO<sub>4</sub>³⁻","H<sub>2</sub>PO<sub>4</sub>","Remove one H⁺."],
["The conjugate acid of NH<sub>3</sub> is…","NH<sub>4</sub>⁺","NH<sub>2</sub>⁻","NH<sub>3</sub>⁺","N<sub>2</sub>H<sub>4</sub>","Add one H⁺."],
["A base has K<sub>b</sub> = 1.0 × 10⁻⁹. K<sub>a</sub> of its conjugate acid is…","1.0 × 10⁻⁵","1.0 × 10⁻⁹","1.0 × 10⁻²³","1.0 × 10⁵","K<sub>a</sub> = K<sub>w</sub>/K<sub>b</sub>."],
["What is the pH of 0.10 M acetic acid (K<sub>a</sub> = 1.8 × 10⁻⁵)?","2.87","1.00","4.74","5.74","[H<sub>3</sub>O⁺] = √(1.8 × 10⁻⁶) = 1.3 × 10⁻³."],
["An aqueous solution of NH<sub>4</sub>Cl is…","Acidic","Basic","Neutral","Amphiprotic","NH<sub>4</sub>⁺ is the conjugate acid of the weak base NH<sub>3</sub>."],
["An aqueous solution of NaF is…","Basic","Acidic","Neutral","Insoluble","F⁻ is the conjugate base of the weak acid HF."],
["Which is the strongest acid?","HClO<sub>4</sub>","HClO<sub>3</sub>","HClO<sub>2</sub>","HClO","More O atoms → higher oxidation number of Cl → stronger."],
["Which is the strongest binary acid?","HI","HF","HCl","HBr","Strength increases down the group as the H–X bond weakens."],
["Which species is amphiprotic?","HCO<sub>3</sub>⁻","Cl⁻","NH<sub>4</sub>⁺","Na⁺","It can gain H⁺ (→ H<sub>2</sub>CO<sub>3</sub>) or lose H⁺ (→ CO<sub>3</sub>²⁻)."]
]},

{t:"Equilibria of Other Reaction Classes",s:"Ks",u:3,
L:[
"<b>Common-ion effect:</b> adding an ion already in an equilibrium shifts it left. This suppresses weak acid ionization and lowers the solubility of salts.",
"A <b>buffer</b> (weak acid + its conjugate base, or weak base + conjugate acid) resists pH change. <b>Henderson–Hasselbalch:</b> pH = pK<sub>a</sub> + log([A⁻]/[HA]). It works best within pK<sub>a</sub> ± 1. Buffer capacity grows with concentration.",
"<b>Titrations:</b> strong acid + strong base → pH 7 at equivalence. Weak acid + strong base → pH &gt; 7 at equivalence. Weak base + strong acid → pH &lt; 7. At the <b>half-equivalence point</b>, pH = pK<sub>a</sub>.",
"Choose an <b>indicator</b> whose color change (pK<sub>In</sub>) falls near the equivalence point pH.",
"<b>Solubility product:</b> for M<sub>p</sub>X<sub>q</sub>(s) ⇌ pM<sup>m+</sup> + qX<sup>n−</sup>, K<sub>sp</sub> = [M]<sup>p</sup>[X]<sup>q</sup>. For molar solubility s: MX → K<sub>sp</sub> = s²; MX<sub>2</sub> → K<sub>sp</sub> = 4s³.",
"Precipitation happens when <b>Q &gt; K<sub>sp</sub></b>. Q &lt; K<sub>sp</sub> → unsaturated. Q = K<sub>sp</sub> → saturated.",
"<b>Lewis acid</b> = electron-pair acceptor (BF<sub>3</sub>, metal ions); <b>Lewis base</b> = electron-pair donor (NH<sub>3</sub>, H<sub>2</sub>O). Complex ions form from a metal (Lewis acid) and ligands (Lewis bases), with formation constant K<sub>f</sub>.",
"<b>Coupled equilibria:</b> salts with basic anions (CO<sub>3</sub>²⁻, OH⁻) dissolve better in acid. Complex formation (e.g., AgCl + NH<sub>3</sub>) also increases solubility."
],
T:[["Common-ion effect","Decrease in ionization or solubility caused by adding an ion already present"],["Buffer","Solution of a weak conjugate acid–base pair that resists pH change"],["Buffer capacity","Amount of acid or base a buffer can neutralize before pH changes a lot"],["Henderson–Hasselbalch equation","pH = pKa + log([A⁻]/[HA])"],["Titration curve","Plot of pH vs. volume of titrant added"],["Half-equivalence point","Point where pH = pKa during a weak acid titration"],["Acid-base indicator","Weak acid/base whose color changes with pH"],["Solubility product (Ksp)","Equilibrium constant for dissolving a slightly soluble ionic solid"],["Molar solubility","Moles of solute that dissolve per liter of saturated solution"],["Lewis acid","An electron-pair acceptor"],["Lewis base","An electron-pair donor"],["Ligand","Molecule or ion that donates an electron pair to a central metal"]],
Q:[
["In a buffer where [A⁻] = [HA], the pH equals…","pK<sub>a</sub>","7","pK<sub>b</sub>","14 − pK<sub>a</sub>","log(1) = 0."],
["A buffer has pK<sub>a</sub> = 4.74 and [A⁻]/[HA] = 10. Its pH is…","5.74","3.74","4.74","14.74","4.74 + log 10."],
["Which pair makes a buffer?","CH<sub>3</sub>COOH / CH<sub>3</sub>COONa","HCl / NaCl","NaOH / NaCl","HNO<sub>3</sub> / KNO<sub>3</sub>","A weak acid with its conjugate base."],
["At the equivalence point of a weak acid–strong base titration, the pH is…","Greater than 7","Exactly 7","Less than 7","Equal to pK<sub>a</sub>","The conjugate base present makes the solution basic."],
["AgCl has a molar solubility of 1.3 × 10⁻⁵ M. Its K<sub>sp</sub> is…","1.7 × 10⁻¹⁰","1.3 × 10⁻⁵","2.6 × 10⁻⁵","3.6 × 10⁻³","K<sub>sp</sub> = s² = (1.3 × 10⁻⁵)²."],
["The K<sub>sp</sub> expression for CaF<sub>2</sub> is…","[Ca²⁺][F⁻]²","[Ca²⁺][F⁻]","[Ca²⁺][2F⁻]","[CaF<sub>2</sub>]","Each coefficient becomes an exponent; solids are omitted."],
["An MX<sub>2</sub> salt has K<sub>sp</sub> = 4.0 × 10⁻¹². Its molar solubility is…","1.0 × 10⁻⁴ M","2.0 × 10⁻⁶ M","1.0 × 10⁻⁶ M","4.0 × 10⁻¹² M","4s³ = 4.0 × 10⁻¹² → s³ = 10⁻¹²."],
["Adding NaCl to a saturated AgCl solution makes AgCl solubility…","Decrease","Increase","Stay the same","Become infinite","Common-ion effect from Cl⁻."],
["Which is a Lewis acid?","BF<sub>3</sub>","NH<sub>3</sub>","H<sub>2</sub>O","F⁻","Boron has an empty orbital that accepts an electron pair."],
["A precipitate forms when…","Q &gt; K<sub>sp</sub>","Q &lt; K<sub>sp</sub>","Q = 0","K<sub>sp</sub> &gt; 1","The solution is supersaturated in those ions."],
["In [Cu(NH<sub>3</sub>)<sub>4</sub>]²⁺, NH<sub>3</sub> acts as a…","Lewis base (ligand)","Lewis acid","Spectator","Brønsted acid","N donates its lone pair to Cu²⁺."]
]},

{t:"Chemical Thermodynamics",s:"Dg",u:3,
L:[
"A <b>spontaneous process</b> happens without continuous outside energy input. Spontaneous doesn't mean fast (diamond → graphite is spontaneous but very slow).",
"<b>Entropy (S)</b> measures how energy and matter are dispersed: S = k ln W, where W is the number of microstates.",
"<b>Second law:</b> for any spontaneous process, ΔS<sub>universe</sub> = ΔS<sub>sys</sub> + ΔS<sub>surr</sub> &gt; 0. <b>Third law:</b> a perfect crystal at 0 K has S = 0.",
"Entropy increases: solid &lt; liquid &lt; gas; more moles of gas; higher temperature; usually dissolving; larger, more complex molecules.",
"ΔS°<sub>rxn</sub> = ΣnS°(products) − ΣnS°(reactants). ΔS<sub>surr</sub> = −ΔH<sub>sys</sub>/T.",
"<b>Gibbs free energy:</b> ΔG = ΔH − TΔS. ΔG &lt; 0 spontaneous; ΔG &gt; 0 nonspontaneous; ΔG = 0 at equilibrium.",
"Four cases: ΔH−, ΔS+ → spontaneous at all T. ΔH+, ΔS− → never spontaneous. ΔH−, ΔS− → spontaneous at low T. ΔH+, ΔS+ → spontaneous at high T. Crossover T = ΔH/ΔS.",
"ΔG°<sub>rxn</sub> = ΣnΔG°<sub>f</sub>(products) − ΣnΔG°<sub>f</sub>(reactants). ΔG = ΔG° + RT ln Q and <b>ΔG° = −RT ln K</b>: K &gt; 1 ↔ ΔG° &lt; 0."
],
T:[["Spontaneous process","Process that occurs without continuous external input"],["Entropy (S)","Measure of energy dispersal / number of microstates"],["Microstate","A specific arrangement of a system's particles and energy"],["Second law of thermodynamics","ΔS of the universe increases for spontaneous processes"],["Third law of thermodynamics","Entropy of a perfect crystal at 0 K is zero"],["Gibbs free energy (G)","G = H − TS; ΔG predicts spontaneity at constant T and P"],["Standard free energy of formation","ΔG to form 1 mol of a compound from elements in standard states"],["ΔG° = −RT ln K","Links standard free energy change to the equilibrium constant"],["Crossover temperature","T = ΔH/ΔS, where spontaneity changes"]],
Q:[
["A reaction with ΔH &lt; 0 and ΔS &gt; 0 is spontaneous…","At all temperatures","Only at high T","Only at low T","Never","ΔG = ΔH − TΔS is always negative."],
["A reaction with ΔH &gt; 0 and ΔS &gt; 0 is spontaneous…","Only at high temperatures","At all temperatures","Only at low temperatures","Never","The −TΔS term must outweigh the positive ΔH."],
["Which process has ΔS &lt; 0?","Water freezing","Ice melting","Salt dissolving","Water evaporating","Liquid → solid reduces disorder."],
["ΔH = −100 kJ and ΔS = −0.200 kJ/K at 300 K. ΔG is…","−40 kJ","−160 kJ","+40 kJ","−100 kJ","−100 − 300(−0.200) = −100 + 60."],
["ΔH = +50.0 kJ and ΔS = +0.100 kJ/K. Above what temperature is it spontaneous?","500 K","50 K","5000 K","0.002 K","T = ΔH/ΔS."],
["If ΔG° &lt; 0, then K is…","Greater than 1","Less than 1","Equal to 1","Zero","ΔG° = −RT ln K."],
["At equilibrium, ΔG =","0","ΔG°","−RT","Positive","No net driving force remains."],
["Which has the highest molar entropy?","H<sub>2</sub>O(g)","H<sub>2</sub>O(l)","H<sub>2</sub>O(s)","They are equal","Gases have far more microstates."],
["The third law states that a perfect crystal at 0 K has…","Zero entropy","Zero enthalpy","Maximum entropy","Negative entropy","Only one microstate: W = 1, ln 1 = 0."],
["For 2NO<sub>2</sub>(g) → N<sub>2</sub>O<sub>4</sub>(g), ΔS is…","Negative","Positive","Zero","Undefined","2 gas moles → 1 gas mole."]
]}
]});
