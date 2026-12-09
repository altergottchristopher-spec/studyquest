// Chapters 17–21: the rest of the Atoms First textbook (electrochemistry, main-group elements, transition metals, nuclear and organic chemistry).
// Same format as subjects/chem130.js. Appended after chapter 16, so saved progress on chapters 1–16 is untouched.
(()=>{const S=SUBJECTS.find(s=>s.id==='chem130');if(!S)return;S.ch.push(

{t:"Electrochemistry",s:"Ec",u:4,
L:[
"<b>Balancing redox in acid:</b> split into half-reactions; balance atoms other than O and H, then O with H<sub>2</sub>O, H with H⁺, and charge with electrons; multiply so electrons cancel, then add. In base, finish by adding OH⁻ to both sides to turn H⁺ into H<sub>2</sub>O.",
"A <b>galvanic (voltaic) cell</b> turns a spontaneous redox reaction into electricity. Oxidation happens at the <b>anode</b> and reduction at the <b>cathode</b> (\"an ox, red cat\"). Electrons flow through the wire from anode to cathode.",
"The <b>salt bridge</b> lets ions flow so each half-cell stays electrically neutral. Cell notation lists the anode first: Zn(s) | Zn²⁺(aq) || Cu²⁺(aq) | Cu(s).",
"<b>Standard reduction potentials</b> (E°) are measured against the standard hydrogen electrode (SHE, 0 V). The more positive E°, the stronger the oxidizing agent. <b>E°<sub>cell</sub> = E°<sub>cathode</sub> − E°<sub>anode</sub></b>; never multiply E° by coefficients.",
"A positive E°<sub>cell</sub> means a spontaneous reaction: <b>ΔG° = −nFE°<sub>cell</sub></b> and E°<sub>cell</sub> = (0.0592 V/n) log K at 25 °C. F = 96,485 C per mole of electrons.",
"The <b>Nernst equation</b> gives the voltage away from standard conditions: <b>E = E° − (0.0592 V/n) log Q</b> at 25 °C. A <b>concentration cell</b> has the same electrode in both halves and runs only because the concentrations differ.",
"<b>Batteries:</b> primary cells (alkaline, dry cell) can't be recharged; secondary cells (lead–acid, lithium-ion) can. <b>Fuel cells</b> run on a continuous supply of fuel, such as H<sub>2</sub> and O<sub>2</sub>.",
"<b>Corrosion</b> is the unwanted oxidation of metals; iron rusts when both O<sub>2</sub> and water are present. It is prevented by coatings, <b>galvanizing</b> (a zinc layer) or a <b>sacrificial anode</b> of a more easily oxidized metal such as Mg.",
"<b>Electrolysis</b> uses electrical energy to drive a nonspontaneous reaction. The anode is still where oxidation happens (now the + terminal). Moles of electrons = current × time ÷ F."
],
T:[["Oxidation","Loss of electrons; oxidation number increases"],["Reduction","Gain of electrons; oxidation number decreases"],["Oxidizing agent","The species that is reduced, taking electrons from another"],["Reducing agent","The species that is oxidized, giving electrons to another"],["Half-reaction","The oxidation or reduction part of a redox reaction written on its own"],["Galvanic cell","Electrochemical cell that produces electricity from a spontaneous reaction"],["Electrolytic cell","Electrochemical cell that uses electricity to drive a nonspontaneous reaction"],["Anode","Electrode where oxidation occurs"],["Cathode","Electrode where reduction occurs"],["Salt bridge","Ion-conducting connection that keeps both half-cells electrically neutral"],["Standard hydrogen electrode","Reference electrode assigned E° = 0 V"],["Standard reduction potential","Voltage of a reduction half-reaction under standard conditions, measured against the SHE"],["Faraday constant","Charge of one mole of electrons, 96,485 C/mol"],["Nernst equation","E = E° − (RT/nF) ln Q; cell voltage at nonstandard conditions"],["Concentration cell","Galvanic cell with identical electrodes, driven by a concentration difference"],["Sacrificial anode","More active metal attached to a structure so it corrodes instead"],["Galvanizing","Coating iron or steel with zinc to prevent corrosion"]],
Q:[
["In a galvanic cell, oxidation takes place at the…","Anode","Cathode","Salt bridge","External wire","\"An ox, red cat\": oxidation at the anode, reduction at the cathode."],
["In the external wire of a galvanic cell, electrons flow from…","Anode to cathode","Cathode to anode","Salt bridge to anode","Cathode to salt bridge","Electrons are released by oxidation at the anode and used by reduction at the cathode."],
["E°(Cu²⁺/Cu) = +0.34 V and E°(Zn²⁺/Zn) = −0.76 V. The standard voltage of a Zn–Cu cell is…","+1.10 V","+0.42 V","−1.10 V","−0.42 V","Cu²⁺ is reduced (cathode): 0.34 − (−0.76) = 1.10 V."],
["A cell with a positive E°<sub>cell</sub> has…","ΔG° &lt; 0 and K &gt; 1","ΔG° &gt; 0 and K &lt; 1","ΔG° &lt; 0 and K &lt; 1","ΔG° = 0 and K = 1","ΔG° = −nFE°, so positive E° means negative ΔG° and a large K."],
["When MnO<sub>4</sub>⁻ is reduced to Mn²⁺ in acid, each Mn gains…","5 electrons","3 electrons","2 electrons","7 electrons","Mn goes from +7 to +2."],
["The job of the salt bridge is to…","Let ions flow so each half-cell stays neutral","Carry electrons between the electrodes","Supply the reactants","Raise the cell voltage","Without it, charge builds up and the current stops almost at once."],
["A Zn–Cu cell (E° = 1.10 V) has [Zn²⁺] = 1.0 M and [Cu²⁺] = 0.010 M at 25 °C. Its voltage is…","1.04 V","1.16 V","1.10 V","0.98 V","Q = [Zn²⁺]/[Cu²⁺] = 100; E = 1.10 − (0.0592/2) log 100 = 1.10 − 0.059."],
["For a cell with n = 2 and E° = +1.10 V, ΔG° is about…","−212 kJ","+212 kJ","−106 kJ","−2.12 kJ","ΔG° = −nFE° = −2 × 96,485 × 1.10 J."],
["Which metal makes the best sacrificial anode for an iron pipe?","Magnesium","Copper","Silver","Gold","It must be oxidized more easily than iron (more negative E°)."],
["A current of 2.00 A runs for 965 s through a Cu²⁺ solution. How many moles of Cu plate out?","0.0100 mol","0.0200 mol","0.00500 mol","0.193 mol","1930 C ÷ 96,485 = 0.0200 mol e⁻; Cu²⁺ needs 2 e⁻ each."],
["In an electrolytic cell, the anode is…","Positive, and oxidation happens there","Negative, and oxidation happens there","Positive, and reduction happens there","Negative, and reduction happens there","Oxidation is always at the anode; in electrolysis the power supply makes it the + terminal."],
["Which is the strongest oxidizing agent?","F<sub>2</sub>","Li⁺","Zn²⁺","Na⁺","F<sub>2</sub> has the most positive reduction potential (+2.87 V)."]
]},

{t:"Representative Metals, Metalloids, and Nonmetals",s:"Rm",u:4,
L:[
"Metallic character decreases across a period and increases down a group. <b>Metalloids</b> (B, Si, Ge, As, Sb, Te) sit on the staircase line, have in-between properties and are often <b>semiconductors</b>.",
"<b>Alkali metals</b> (group 1) are soft and very reactive, form +1 ions, and react with water to give a hydroxide and H<sub>2</sub>: 2Na + 2H<sub>2</sub>O → 2NaOH + H<sub>2</sub>. They are made by electrolysis of their molten salts.",
"<b>Alkaline earth metals</b> (group 2) form +2 ions and are less reactive. Ca²⁺ and Mg²⁺ cause hard water; limestone is CaCO<sub>3</sub>.",
"Aluminum is protected by a thin Al<sub>2</sub>O<sub>3</sub> layer; Al<sub>2</sub>O<sub>3</sub> is <b>amphoteric</b> (reacts with acids and bases). Al is made by the Hall–Héroult electrolysis of Al<sub>2</sub>O<sub>3</sub> dissolved in molten cryolite.",
"Carbon has several <b>allotropes</b> (diamond, graphite, fullerenes, graphene). Silicon forms SiO<sub>2</sub> and silicates. Down group 14 the lower oxidation state becomes more stable (Pb²⁺ over Pb⁴⁺): the <b>inert pair effect</b>.",
"Hydrogen forms ionic hydrides (H⁻) with active metals and covalent compounds with nonmetals. It is made mainly by steam reforming: CH<sub>4</sub> + H<sub>2</sub>O → CO + 3H<sub>2</sub>.",
"N<sub>2</sub> is very unreactive because of its triple bond; the <b>Haber process</b> fixes it as ammonia: N<sub>2</sub> + 3H<sub>2</sub> ⇌ 2NH<sub>3</sub>. Nitrogen ranges from −3 (NH<sub>3</sub>) to +5 (HNO<sub>3</sub>).",
"Oxygen's allotropes are O<sub>2</sub> and ozone (O<sub>3</sub>). Metal oxides are basic, nonmetal oxides are acidic. Sulfuric acid is made by the <b>contact process</b> (S → SO<sub>2</sub> → SO<sub>3</sub> → H<sub>2</sub>SO<sub>4</sub>).",
"<b>Halogens</b> (group 17) are diatomic oxidizing agents; F<sub>2</sub> is the strongest. Oxyacid strength rises with the number of O atoms: HClO &lt; HClO<sub>2</sub> &lt; HClO<sub>3</sub> &lt; HClO<sub>4</sub>. <b>Noble gases</b> are mostly unreactive, though Xe forms compounds such as XeF<sub>2</sub> and XeF<sub>4</sub>."
],
T:[["Metalloid","Element with properties between metals and nonmetals (B, Si, Ge, As, Sb, Te)"],["Semiconductor","Material whose electrical conductivity is between a metal's and an insulator's"],["Alkali metal","Group 1 metal; soft, very reactive, forms +1 ions"],["Alkaline earth metal","Group 2 metal; forms +2 ions"],["Amphoteric","Able to react as either an acid or a base"],["Allotropes","Different structural forms of the same element"],["Inert pair effect","Tendency of heavier group 13–15 elements to keep their ns² electrons, favoring the lower oxidation state"],["Hall–Héroult process","Electrolysis of Al₂O₃ in molten cryolite to make aluminum"],["Haber process","Industrial synthesis of ammonia from N₂ and H₂"],["Contact process","Industrial production of sulfuric acid via SO₃"],["Ozone","O₃, an allotrope of oxygen"],["Hydride","Compound of hydrogen with another element; ionic hydrides contain H⁻"],["Halogen","Group 17 element (F, Cl, Br, I)"],["Noble gas","Group 18 element; very unreactive"],["Oxyacid","Acid containing hydrogen, oxygen and another element, such as HClO₄"]],
Q:[
["Which element is a metalloid?","Silicon","Sodium","Sulfur","Calcium","Si lies on the metal–nonmetal staircase."],
["Sodium reacts with water to give…","NaOH and H<sub>2</sub>","NaH and O<sub>2</sub>","Na<sub>2</sub>O and H<sub>2</sub>","NaOH and O<sub>2</sub>","2Na + 2H<sub>2</sub>O → 2NaOH + H<sub>2</sub>."],
["Alkaline earth metals form ions with charge…","+2","+1","−2","+3","They lose their two s electrons."],
["Al<sub>2</sub>O<sub>3</sub> reacts with both acids and bases. It is…","Amphoteric","Only acidic","Only basic","Neutral and unreactive","Amphoteric oxides sit between metal (basic) and nonmetal (acidic) oxides."],
["Diamond and graphite are…","Allotropes of carbon","Isotopes of carbon","Structural isomers","Different elements","Same element, different bonding arrangements."],
["The Haber process produces…","Ammonia","Sulfuric acid","Nitric acid","Methanol","N<sub>2</sub> + 3H<sub>2</sub> ⇌ 2NH<sub>3</sub>."],
["Which oxide gives an acidic solution in water?","SO<sub>3</sub>","Na<sub>2</sub>O","CaO","MgO","Nonmetal oxides are acidic: SO<sub>3</sub> + H<sub>2</sub>O → H<sub>2</sub>SO<sub>4</sub>."],
["Which is the strongest acid?","HClO<sub>4</sub>","HClO","HClO<sub>2</sub>","HClO<sub>3</sub>","More O atoms pull electron density from the O–H bond and stabilize the anion."],
["Which halogen is the strongest oxidizing agent?","F<sub>2</sub>","Cl<sub>2</sub>","Br<sub>2</sub>","I<sub>2</sub>","Oxidizing strength decreases down the group."],
["Lead forms Pb²⁺ more readily than Pb⁴⁺. This is called…","The inert pair effect","The lanthanide contraction","The common-ion effect","Electron shielding","Heavy p-block elements tend to keep their ns² pair."],
["Most known noble gas compounds contain…","Xenon bonded to fluorine or oxygen","Helium bonded to hydrogen","Neon bonded to chlorine","Argon bonded to sodium","Only the larger noble gases, mainly Xe, react, and only with the most electronegative elements."],
["Hard water contains mainly…","Ca²⁺ and Mg²⁺","Na⁺ and K⁺","Cl⁻ and NO<sub>3</sub>⁻","H⁺ and OH⁻","These ions form scale and precipitate soap."]
]},

{t:"Transition Metals and Coordination Chemistry",s:"Tm",u:4,
L:[
"<b>Transition metals</b> (d block) have partly filled d subshells, several oxidation states, colored compounds, and are often paramagnetic. Their ions lose ns electrons before (n−1)d: Fe is [Ar]4s²3d⁶, Fe²⁺ is [Ar]3d⁶.",
"<b>Metallurgy</b> gets metals from ores: concentrate, roast, reduce (in a blast furnace Fe<sub>2</sub>O<sub>3</sub> + 3CO → 2Fe + 3CO<sub>2</sub>), then refine.",
"A <b>coordination compound</b> has a central metal bonded to <b>ligands</b>, Lewis bases that donate electron pairs. The <b>complex ion</b> goes in square brackets; counter-ions sit outside.",
"The <b>coordination number</b> is the number of donor atoms bonded to the metal: 2 is linear, 4 is tetrahedral or square planar, 6 is octahedral.",
"<b>Chelating ligands</b> bind through more than one atom: ethylenediamine (en) is bidentate, EDTA⁴⁻ is hexadentate. H<sub>2</sub>O, NH<sub>3</sub>, Cl⁻, CN⁻ and CO are monodentate.",
"<b>Naming:</b> cation first; ligands in alphabetical order before the metal, with di-, tri-, tetra-; anionic ligands end in -o (chlorido, cyanido); an anionic complex ends in -ate (ferrate, cuprate); oxidation state in Roman numerals. [Co(NH<sub>3</sub>)<sub>6</sub>]Cl<sub>3</sub> is hexaamminecobalt(III) chloride.",
"<b>Geometric isomers</b> (cis/trans) occur in square planar and octahedral complexes. <b>Optical isomers</b> are non-superimposable mirror images.",
"<b>Crystal field theory:</b> in an octahedral field the d orbitals split into a lower t<sub>2g</sub> set and a higher e<sub>g</sub> set, separated by Δ<sub>oct</sub>. The <b>spectrochemical series</b>, weak to strong field: I⁻ &lt; Br⁻ &lt; Cl⁻ &lt; F⁻ &lt; H<sub>2</sub>O &lt; NH<sub>3</sub> &lt; en &lt; CN⁻ &lt; CO.",
"Strong-field ligands give a large Δ and <b>low-spin</b> complexes; weak-field ligands give <b>high-spin</b> ones. A complex absorbs light of energy Δ and shows the complementary color; unpaired electrons make it paramagnetic."
],
T:[["Transition metal","d-block element with a partly filled d subshell"],["Coordination compound","Compound containing a complex ion of a metal bonded to ligands"],["Complex ion","Central metal ion bonded to surrounding ligands"],["Ligand","Molecule or ion that donates an electron pair to a central metal"],["Donor atom","The atom in a ligand that bonds to the metal"],["Coordination number","Number of donor atoms bonded to the central metal"],["Chelate","Complex formed by a ligand that binds through two or more donor atoms"],["Bidentate ligand","Ligand that bonds through two donor atoms, like ethylenediamine"],["Geometric isomers","Isomers differing in cis/trans arrangement of ligands"],["Optical isomers","Non-superimposable mirror-image isomers"],["Crystal field splitting energy","Energy gap Δ between d-orbital sets caused by ligands"],["Spectrochemical series","Ligands ranked by how strongly they split d orbitals"],["High-spin complex","Electrons spread out to maximize unpaired spins; small Δ"],["Low-spin complex","Electrons pair in lower orbitals; large Δ"],["Paramagnetic","Attracted to a magnetic field because of unpaired electrons"],["Diamagnetic","All electrons paired; weakly repelled by a magnetic field"]],
Q:[
["The electron configuration of Fe²⁺ is…","[Ar]3d⁶","[Ar]4s²3d⁴","[Ar]4s²3d⁶","[Ar]3d⁵","Transition metals lose their 4s electrons first."],
["The coordination number of Co in [Co(NH<sub>3</sub>)<sub>6</sub>]³⁺ is…","6","3","1","18","Six NH<sub>3</sub> donor atoms."],
["The oxidation state of Pt in [PtCl<sub>4</sub>]²⁻ is…","+2","+4","−2","0","x + 4(−1) = −2."],
["A coordination number of 6 usually gives which geometry?","Octahedral","Tetrahedral","Square planar","Trigonal bipyramidal","Six ligands point along ±x, ±y, ±z."],
["Ethylenediamine (en) is…","A bidentate ligand","A monodentate ligand","A hexadentate ligand","Not a ligand","Both N atoms donate lone pairs, forming a chelate ring."],
["The name of K<sub>3</sub>[Fe(CN)<sub>6</sub>] is…","Potassium hexacyanidoferrate(III)","Potassium hexacyanidoferrate(II)","Potassium hexacyanidoiron(III)","Potassium ferrous cyanide","3(+1) + x + 6(−1) = 0, so Fe is +3; anionic complex → -ate. Older books write hexacyanoferrate(III)."],
["Which ligand causes the largest crystal field splitting?","CN⁻","I⁻","Cl⁻","H<sub>2</sub>O","CN⁻ is near the strong-field end of the spectrochemical series."],
["A strong-field ligand tends to produce…","A low-spin complex","A high-spin complex","No d-orbital splitting","Only tetrahedral complexes","A large Δ makes pairing cheaper than promotion."],
["High-spin [Fe(H<sub>2</sub>O)<sub>6</sub>]²⁺ (d⁶) has how many unpaired electrons?","4","0","2","6","t<sub>2g</sub>⁴ e<sub>g</sub>²: one pair, four singles."],
["A complex absorbs orange light. It appears…","Blue","Orange","Red","Yellow","We see the complementary color of the light absorbed."],
["Which complex can have cis and trans isomers?","Square planar [Pt(NH<sub>3</sub>)<sub>2</sub>Cl<sub>2</sub>]","Tetrahedral [Zn(NH<sub>3</sub>)<sub>2</sub>Cl<sub>2</sub>]","Linear [Ag(NH<sub>3</sub>)<sub>2</sub>]⁺","Octahedral [Co(NH<sub>3</sub>)<sub>6</sub>]³⁺","In a square, two identical ligands can be adjacent (cis) or opposite (trans)."],
["Zn²⁺ compounds are usually colorless because…","Zn²⁺ is d¹⁰, so no d–d transitions are possible","Zn²⁺ has no electrons","Zinc is not a metal","Zn²⁺ cannot bind ligands","A full d subshell has no empty d orbital to absorb into."]
]},

{t:"Nuclear Chemistry",s:"Nu",u:4,
L:[
"The nucleus holds protons and neutrons (<b>nucleons</b>) together by the strong nuclear force. A nucleus weighs less than its separate nucleons; this <b>mass defect</b> is the <b>binding energy</b>, E = mc². Binding energy per nucleon peaks near ⁵⁶Fe.",
"Stable nuclei lie in the <b>band of stability</b>: neutron-to-proton ratio near 1 for light elements, up to about 1.5 for heavy ones. Every nucleus with Z &gt; 83 is radioactive.",
"<b>Decay types:</b> alpha (⁴₂He; A − 4, Z − 2), beta (⁰₋₁e; a neutron becomes a proton, Z + 1), positron emission (⁰₊₁e; Z − 1), electron capture (Z − 1) and gamma (γ; energy only).",
"Neutron-rich nuclei (above the band) undergo beta decay; proton-rich nuclei undergo positron emission or electron capture; very heavy nuclei undergo alpha decay.",
"In a balanced nuclear equation, the mass numbers and the atomic numbers each add up to the same total on both sides.",
"Radioactive decay is first order: <b>t<sub>½</sub> = 0.693/k</b>, independent of the amount. Radiocarbon dating uses ¹⁴C (t<sub>½</sub> = 5730 years).",
"<b>Transmutation</b> turns one element into another by bombarding nuclei with particles; all transuranium elements were made this way. Natural decay series, such as ²³⁸U → ²⁰⁶Pb, go through many steps.",
"<b>Fission</b> splits a heavy nucleus (²³⁵U + n) into smaller ones plus neutrons and energy, which can start a <b>chain reaction</b> once there is a critical mass. <b>Fusion</b> joins light nuclei and powers the stars.",
"Penetrating power: α &lt; β &lt; γ, but α is the most harmful once inside the body. Activity is measured in becquerels (1 decay/s); absorbed dose in grays; biological dose in <b>sieverts</b>."
],
T:[["Nucleon","A proton or neutron"],["Nuclide","A nucleus with a specific number of protons and neutrons"],["Mass defect","Difference between the mass of a nucleus and the total mass of its nucleons"],["Binding energy","Energy needed to separate a nucleus into its nucleons"],["Band of stability","Region of neutron/proton ratios where stable nuclei are found"],["Alpha particle","Helium-4 nucleus emitted in alpha decay"],["Beta particle","Electron emitted when a neutron becomes a proton"],["Positron","Particle with the mass of an electron and a +1 charge"],["Electron capture","Nucleus absorbs an inner electron, turning a proton into a neutron"],["Gamma ray","High-energy photon emitted by a nucleus"],["Half-life","Time for half of a radioactive sample to decay"],["Radiometric dating","Finding an object's age from the decay of a radioactive isotope"],["Nuclear fission","Splitting of a heavy nucleus into lighter nuclei"],["Nuclear fusion","Joining of light nuclei into a heavier nucleus"],["Chain reaction","Self-sustaining series of fissions driven by released neutrons"],["Critical mass","Smallest mass of fissile material that sustains a chain reaction"],["Transmutation","Conversion of one element into another by a nuclear reaction"],["Sievert","Unit of radiation dose that accounts for biological effect"]],
Q:[
["Alpha decay of ²³⁸U produces…","²³⁴Th","²³⁴U","²³⁸Np","²³⁰Ra","A − 4 = 234 and Z − 2 = 90 (thorium)."],
["Beta decay of ¹⁴C produces…","¹⁴N","¹⁴B","¹³C","¹⁵C","A neutron becomes a proton: Z goes from 6 to 7."],
["In positron emission…","A proton becomes a neutron and Z decreases by 1","A neutron becomes a proton and Z increases by 1","The mass number decreases by 4","Only energy is released","The mass number stays the same; Z drops by one."],
["Which radiation is the least penetrating?","Alpha","Beta","Gamma","X-rays","Alpha particles are stopped by a sheet of paper or skin."],
["What fraction of a sample remains after 3 half-lives?","1/8","1/3","1/6","1/9","½ × ½ × ½."],
["¹³¹I has a half-life of 8.0 days. How much of an 80 mg sample is left after 24 days?","10 mg","20 mg","40 mg","27 mg","24 days = 3 half-lives: 80 → 40 → 20 → 10."],
["A nucleus with too many neutrons for stability will most likely undergo…","Beta decay","Positron emission","Electron capture","Fusion","Beta decay converts a neutron into a proton, lowering n/p."],
["Which statement describes fusion?","Light nuclei combine into a heavier one","A heavy nucleus splits into two","An electron is captured by the nucleus","A photon is emitted with no change","Fusion powers the Sun: hydrogen nuclei combine into helium."],
["The mass defect is related to binding energy by…","E = mc²","E = hν","PV = nRT","ΔG = ΔH − TΔS","The missing mass appears as energy."],
["Which nucleus has about the highest binding energy per nucleon?","⁵⁶Fe","¹H","²³⁸U","⁴He","Iron-56 is near the top of the binding-energy curve."],
["²³⁵U + ¹n → ¹⁴¹Ba + ⁹²Kr + ? neutrons","3","1","2","4","Mass: 236 = 141 + 92 + 3."],
["Which unit measures radiation dose by its biological effect?","Sievert","Becquerel","Gray","Curie","Sieverts = grays × a factor for the type of radiation."]
]},

{t:"Organic Chemistry",s:"Or",u:4,
L:[
"<b>Organic chemistry</b> is the chemistry of carbon compounds. Carbon forms four bonds and builds chains, branches and rings, with single, double or triple bonds.",
"<b>Alkanes</b> (C<sub>n</sub>H<sub>2n+2</sub>) are saturated hydrocarbons with sp³ carbons and 109.5° angles. Prefixes: meth-, eth-, prop-, but-, pent-, hex-, hept-, oct-, non-, dec-. Name by the longest chain, numbered to give substituents the lowest numbers.",
"<b>Structural isomers</b> share a formula but differ in connectivity: butane and 2-methylpropane are both C<sub>4</sub>H<sub>10</sub>.",
"<b>Alkenes</b> (C=C, sp², 120°) and <b>alkynes</b> (C≡C, sp, 180°) are unsaturated. There is no rotation about C=C, so alkenes can have cis/trans isomers. Both undergo <b>addition reactions</b> (H<sub>2</sub>, X<sub>2</sub>, H<sub>2</sub>O) and alkenes form polymers such as polyethylene.",
"<b>Aromatic</b> compounds such as benzene (C<sub>6</sub>H<sub>6</sub>) have delocalized π electrons; they prefer substitution to addition, which would destroy the ring's stability.",
"<b>Functional groups:</b> alcohol R–OH, ether R–O–R′, aldehyde R–CHO, ketone R–CO–R′, carboxylic acid R–COOH, ester R–COO–R′, amine R–NH<sub>2</sub>, amide R–CONH<sub>2</sub>.",
"Alcohols hydrogen-bond, so they boil higher than ethers of the same formula. Oxidation: primary alcohol → aldehyde → carboxylic acid; secondary → ketone; tertiary resists oxidation.",
"Carboxylic acids are weak acids. Acid + alcohol → ester + water (<b>esterification</b>, a condensation reaction); esters often smell fruity and can be hydrolyzed back.",
"<b>Amines</b> are weak bases because of the lone pair on N. A carboxylic acid and an amine join into an <b>amide</b>; amide (peptide) bonds link amino acids in proteins."
],
T:[["Hydrocarbon","Compound of only carbon and hydrogen"],["Alkane","Saturated hydrocarbon with only C–C single bonds, CₙH₂ₙ₊₂"],["Alkene","Hydrocarbon with at least one C=C double bond"],["Alkyne","Hydrocarbon with at least one C≡C triple bond"],["Aromatic hydrocarbon","Hydrocarbon with a benzene-like ring of delocalized π electrons"],["Saturated","Containing only single bonds between carbon atoms"],["Structural isomers","Compounds with the same formula but different bonding connectivity"],["Functional group","Atom or group of atoms that gives a family of compounds its reactions"],["Alcohol","Compound with an –OH group on a carbon"],["Ether","Compound with an oxygen bonded to two carbon groups, R–O–R′"],["Aldehyde","Compound with a –CHO group at the end of a chain"],["Ketone","Compound with a C=O group bonded to two carbons"],["Carboxylic acid","Compound with a –COOH group"],["Ester","Compound with a –COO– group, made from an acid and an alcohol"],["Amine","Compound with nitrogen bonded to carbon groups, a weak base"],["Amide","Compound with a –CONH– group, made from an acid and an amine"],["Addition reaction","Atoms add across a multiple bond, which becomes a single bond"],["Substitution reaction","One atom or group replaces another on a molecule"]],
Q:[
["The formula of the alkane with five carbons is…","C<sub>5</sub>H<sub>12</sub>","C<sub>5</sub>H<sub>10</sub>","C<sub>5</sub>H<sub>8</sub>","C<sub>5</sub>H<sub>14</sub>","C<sub>n</sub>H<sub>2n+2</sub>."],
["The carbon atoms in ethene (C<sub>2</sub>H<sub>4</sub>) are…","sp² hybridized","sp³ hybridized","sp hybridized","sp³d hybridized","Three electron domains around each carbon: trigonal planar."],
["Which compound can exist as cis and trans isomers?","2-butene","1-butene","Butane","2-butyne","Each C=C carbon carries two different groups; the C≡C in 2-butyne is linear."],
["The IUPAC name of CH<sub>3</sub>CH(CH<sub>3</sub>)CH<sub>3</sub> is…","2-methylpropane","Butane","1-methylpropane","2-methylbutane","Longest chain: 3 carbons, with a methyl on carbon 2."],
["The –COOH group is found in a…","Carboxylic acid","Aldehyde","Ester","Ketone","Carbonyl plus hydroxyl on the same carbon."],
["Oxidizing a secondary alcohol gives a…","Ketone","Aldehyde","Carboxylic acid","Ether","The C–OH carbon has two carbon neighbors, so it can only become C=O inside the chain."],
["A carboxylic acid reacts with an alcohol to form…","An ester and water","An ether and water","An amide and water","A ketone and hydrogen","Esterification is a condensation reaction."],
["Benzene usually undergoes…","Substitution reactions","Addition reactions","Elimination reactions","No reactions at all","Substitution keeps the stable aromatic ring intact."],
["Ethanol boils much higher than dimethyl ether (same formula) because…","Ethanol molecules hydrogen-bond to each other","Dimethyl ether has a larger molar mass","Ethanol is ionic","Dimethyl ether is nonpolar","Only ethanol has an O–H bond."],
["Amines behave as…","Weak bases","Strong acids","Weak acids","Oxidizing agents","The lone pair on N accepts a proton."],
["C<sub>2</sub>H<sub>5</sub>OH and CH<sub>3</sub>OCH<sub>3</sub> are…","Structural isomers","Geometric isomers","The same compound","Optical isomers","Same formula, C<sub>2</sub>H<sub>6</sub>O, different connectivity."],
["Ethene + H<sub>2</sub> → ethane (with a Ni catalyst) is…","An addition reaction","A substitution reaction","A condensation reaction","A combustion reaction","H atoms add across the double bond."]
]}
);

const D=(i,d)=>{if(S.ch[i])S.ch[i].D=d};
D(16,[
['Balancing redox equations',`
Redox reactions transfer electrons. The <b>oxidizing agent</b> is reduced (gains electrons); the <b>reducing agent</b> is oxidized (loses electrons). Complicated redox equations are balanced with the <b>half-reaction method</b>:
• Split the reaction into an oxidation half and a reduction half.
• Balance all atoms except O and H.
• Balance O by adding H_2O; balance H by adding H^+.
• Balance charge by adding electrons (e^−).
• Multiply each half so the electrons match, then add and cancel.
• In basic solution, add OH^− to both sides to neutralize every H^+, forming water.
Ex: Balance Fe^{2+} + MnO_4^− → Fe^{3+} + Mn^{2+} in acid.
→ Oxidation: Fe^{2+} → Fe^{3+} + e^−
→ Reduction: MnO_4^− + 8H^+ + 5e^− → Mn^{2+} + 4H_2O
→ Multiply the oxidation by 5 so electrons cancel
= 5Fe^{2+} + MnO_4^− + 8H^+ → 5Fe^{3+} + Mn^{2+} + 4H_2O
`],
['Galvanic cells',`
A <b>galvanic (voltaic) cell</b> separates the two halves of a spontaneous redox reaction so the electrons must travel through a wire, doing electrical work.
• <b>Anode:</b> oxidation; the negative electrode in a galvanic cell; it slowly dissolves.
• <b>Cathode:</b> reduction; the positive electrode; metal may plate onto it.
• Electrons flow through the wire from anode to cathode.
• The <b>salt bridge</b> (e.g., KNO_3 gel) lets anions drift toward the anode and cations toward the cathode, keeping both halves neutral.
<b>Cell notation</b> writes the anode on the left, a single line | for a phase boundary and a double line || for the salt bridge:
Example: Zn(s) │ Zn^{2+}(aq) ‖ Cu^{2+}(aq) │ Cu(s), with the anode on the left and the cathode on the right.
An inert electrode (Pt or graphite) is used when no solid metal takes part, as in Fe^{3+}/Fe^{2+}.
`],
['Standard reduction potentials',`
Each half-reaction has a <b>standard reduction potential</b> E° (1 M, 1 atm, 25 °C), measured against the <b>standard hydrogen electrode</b>, 2H^+ + 2e^− → H_2, set to exactly 0 V.
• The more positive E°, the more easily the species is reduced: a strong oxidizing agent (F_2, +2.87 V).
• The more negative E°, the more easily the reverse happens: a strong reducing agent (Li, −3.04 V).
$ E°_{cell} = E°_{cathode} − E°_{anode} | both values as reduction potentials from the table
! Do not multiply E° by the coefficients used to balance electrons. E° is an intensive property, like temperature.
Ex: Find E°_{cell} for a Zn–Cu cell. E°(Cu^{2+}/Cu) = +0.34 V, E°(Zn^{2+}/Zn) = −0.76 V.
→ Cu^{2+} has the higher E°, so it is reduced: Cu is the cathode, Zn the anode
= E°_{cell} = 0.34 − (−0.76) = +1.10 V, spontaneous
`],
['Free energy, equilibrium and the Nernst equation',`
Cell voltage connects directly to free energy and the equilibrium constant. n is the moles of electrons transferred; F = 96,485 C/mol e^−.
$ ΔG° = −nFE°_{cell} | E° > 0 → ΔG° < 0 → spontaneous
$ E°_{cell} = [[0.0592 V // n]] log K | at 25 °C; E° > 0 means K > 1
Away from standard concentrations, use the <b>Nernst equation</b>:
$ E = E° − [[0.0592 V // n]] log Q | at 25 °C; as the cell runs, Q rises and E falls until E = 0 at equilibrium (a dead battery)
Ex: A Zn–Cu cell has [Zn^{2+}] = 1.0 M and [Cu^{2+}] = 0.010 M. Find E at 25 °C.
→ Q = [Zn^{2+}]/[Cu^{2+}] = 1.0/0.010 = 100, and n = 2
→ E = 1.10 − (0.0592/2)(log 100) = 1.10 − 0.0592
= E = 1.04 V
A <b>concentration cell</b> uses the same half-reaction on both sides (E° = 0); the voltage comes only from the concentration difference.
`],
['Batteries, fuel cells and corrosion',`
• <b>Primary batteries</b> are used once: the alkaline cell (Zn anode, MnO_2 cathode, about 1.5 V).
• <b>Secondary batteries</b> are rechargeable: the lead–acid car battery (Pb and PbO_2 in H_2SO_4, 2 V per cell) and the lithium-ion battery.
• <b>Fuel cells</b> are fed continuously; the hydrogen fuel cell runs 2H_2 + O_2 → 2H_2O and produces only water.
<b>Corrosion</b> is an unwanted galvanic cell. On iron, one spot acts as the anode (Fe → Fe^{2+} + 2e^−) while O_2 is reduced in water elsewhere; the iron ions end up as rust, Fe_2O_3·xH_2O. Salt speeds it up by making the water more conductive.
• Paint or plating blocks O_2 and water.
• <b>Galvanizing</b> coats iron with zinc, which corrodes first.
• A <b>sacrificial anode</b> of a more active metal (Mg, Zn) is wired to the iron and is oxidized instead.
`],
['Electrolysis',`
In an <b>electrolytic cell</b>, an outside power supply forces a nonspontaneous reaction to run. Oxidation is still at the anode, but here the anode is the positive terminal.
Uses: producing Na and Cl_2 from molten NaCl, aluminum from Al_2O_3, electroplating, and splitting water into H_2 and O_2.
The amount of product follows from the charge passed:
$ moles e^− = [[I × t // F]] | I in amperes, t in seconds, F = 96,485 C/mol
Ex: How many grams of Cu plate out when 2.00 A flows for 965 s through CuSO_4?
→ charge = 2.00 × 965 = 1930 C, so mol e^− = 1930/96,485 = 0.0200 mol
→ Cu^{2+} + 2e^− → Cu, so mol Cu = 0.0100 mol
= mass = 0.0100 × 63.55 = 0.636 g Cu
`]]);

D(17,[
['Periodicity and the main-group elements',`
The <b>representative (main-group) elements</b> are groups 1, 2 and 13–18. Their chemistry follows the periodic trends from chapter 3:
• Metallic character increases down a group and decreases across a period.
• Metals lose electrons to form cations and have basic oxides; nonmetals gain or share electrons and have acidic oxides.
• <b>Metalloids</b> (B, Si, Ge, As, Sb, Te) lie along the staircase line, have intermediate properties, and are often <b>semiconductors</b>, the basis of computer chips.
! The first element of each group is often unusual (H, Li, Be, B, C, N, O, F): it is small, has high electronegativity, and has no d orbitals to expand its octet.
`],
['Alkali and alkaline earth metals',`
<b>Alkali metals</b> (Li, Na, K, Rb, Cs) have one valence electron, form +1 ions, are soft enough to cut, and react vigorously with water, more violently down the group:
$ 2M(s) + 2H_2O(l) → 2MOH(aq) + H_2(g) | M = any alkali metal
They are too reactive to be found free; they are made by electrolysis of molten salts (Na from NaCl in the Downs cell) and stored under oil.
<b>Alkaline earth metals</b> (Be, Mg, Ca, Sr, Ba) form +2 ions and are harder and less reactive. Magnesium is used in light alloys; calcium carbonate is limestone, marble and chalk.
• Heating limestone gives lime: CaCO_3 → CaO + CO_2
• <b>Hard water</b> contains Ca^{2+} and Mg^{2+}, which form scale and precipitate soap.
`],
['Groups 13 and 14',`
<b>Boron</b> is a metalloid that forms electron-deficient compounds such as BF_3, a Lewis acid. <b>Aluminum</b> is the most abundant metal in Earth's crust. Though reactive, it is protected by a tough Al_2O_3 surface layer.
Al_2O_3 is <b>amphoteric</b>, dissolving in both acids and bases. Aluminum is made by the <b>Hall–Héroult process</b>, electrolysis of Al_2O_3 dissolved in molten cryolite (Na_3AlF_6), which uses a great deal of electricity.
<b>Carbon</b> has several <b>allotropes</b>:
• diamond: each C bonded to four others in a 3D network; very hard, an insulator
• graphite: sheets of sp² carbon that slide; conducts electricity
• fullerenes (C_{60}) and graphene (a single graphite sheet)
<b>Silicon</b> forms SiO_2 (quartz, sand) and silicate minerals built from SiO_4 tetrahedra. Tin and lead are metals; down the group the lower oxidation state becomes more stable (Pb^{2+} rather than Pb^{4+}), the <b>inert pair effect</b>.
`],
['Hydrogen and nitrogen',`
<b>Hydrogen</b> fits no group well. With active metals it forms <b>ionic hydrides</b> containing H^− (NaH, CaH_2); with nonmetals it forms covalent compounds (H_2O, NH_3, CH_4). Most H_2 is made by steam reforming:
$ CH_4(g) + H_2O(g) → CO(g) + 3H_2(g) | at high temperature with a nickel catalyst
<b>Nitrogen</b> makes up 78% of air. The N≡N triple bond is very strong, so N_2 is unreactive. The <b>Haber process</b> fixes nitrogen for fertilizers:
$ N_2(g) + 3H_2(g) ⇌ 2NH_3(g) | ΔH < 0; high pressure, about 450 °C, iron catalyst
Nitrogen shows every oxidation state from −3 (NH_3) to +5 (HNO_3). <b>Phosphorus</b> exists as white P_4 (very reactive, stored under water) and the more stable red phosphorus; phosphates are essential in fertilizers and DNA.
`],
['Oxygen, sulfur and the halogens',`
Oxygen's allotropes are O_2 and <b>ozone</b>, O_3, which shields Earth from UV light. Oxides follow a pattern:
• Metal oxides are basic: Na_2O + H_2O → 2NaOH
• Nonmetal oxides are acidic: SO_3 + H_2O → H_2SO_4
• Some, such as Al_2O_3, are amphoteric
<b>Sulfur</b> is burned to SO_2, oxidized to SO_3 over a V_2O_5 catalyst, then absorbed to make sulfuric acid: the <b>contact process</b>. H_2SO_4 is the most-produced industrial chemical.
<b>Halogens</b> (F, Cl, Br, I) exist as diatomic molecules and are strong oxidizing agents; oxidizing power falls down the group (F_2 > Cl_2 > Br_2 > I_2). Chlorine forms a series of <b>oxyacids</b> whose strength rises with the number of oxygens:
$ HClO < HClO_2 < HClO_3 < HClO_4 | more O atoms pull electron density from O–H and stabilize the anion
`],
['The noble gases',`
The <b>noble gases</b> (He, Ne, Ar, Kr, Xe, Rn) have full valence shells and are very unreactive. Helium is used in balloons and for cooling; neon and argon fill lights and protect welds.
The heavier ones have lower ionization energies, so xenon can react with the most electronegative elements, forming XeF_2 (linear), XeF_4 (square planar), XeF_6 and XeO_3. Their shapes follow VSEPR, counting the lone pairs on Xe.
`]]);

D(18,[
['Properties of transition metals',`
The <b>transition metals</b> fill the d block. Compared with main-group metals they:
• have several common oxidation states (Fe^{2+}/Fe^{3+}, Cu^+/Cu^{2+}, Mn from +2 to +7)
• form colored compounds and complex ions
• are often paramagnetic because of unpaired d electrons
• are good catalysts (Fe in the Haber process, Pt and Pd in catalytic converters)
! When transition metals form ions, they lose their ns electrons before their (n−1)d electrons, even though 4s filled first.
Ex: Write the electron configuration of Fe^{3+}.
→ Fe is [Ar]4s^2 3d^6
→ remove the two 4s electrons, then one 3d electron
= Fe^{3+} is [Ar]3d^5
Across the 4d and 5d rows, the <b>lanthanide contraction</b> makes 5d metals almost the same size as the 4d metals above them, so pairs such as Zr and Hf are very similar.
`],
['Metallurgy',`
<b>Metallurgy</b> is getting metals from their ores:
• Concentration: separate the mineral from rock (flotation).
• Roasting: heat sulfide ores in air to form oxides, e.g. 2ZnS + 3O_2 → 2ZnO + 2SO_2.
• Reduction: turn the oxide into metal, using carbon or CO for iron, or electrolysis for active metals.
• Refining: purify, for example electrolytic refining of copper.
In a <b>blast furnace</b>, coke burns to CO, which reduces iron ore:
$ Fe_2O_3(s) + 3CO(g) → 2Fe(l) + 3CO_2(g) | limestone removes silica impurities as slag
`],
['Coordination compounds',`
A <b>coordination compound</b> contains a <b>complex ion</b>: a central metal (a Lewis acid) bonded to <b>ligands</b> (Lewis bases), each giving a lone pair through a <b>donor atom</b>. The complex is written in square brackets with counter-ions outside:
$ [Co(NH_3)_6]Cl_3 | complex cation [Co(NH_3)_6]^{3+}, three Cl^− counter-ions
The <b>coordination number</b> counts the donor atoms around the metal and sets the geometry:
• 2: linear ([Ag(NH_3)_2]^+)
• 4: tetrahedral ([Zn(NH_3)_4]^{2+}) or square planar ([Pt(NH_3)_2Cl_2], common for d^8)
• 6: octahedral, the most common
Ligands that bind through several donor atoms are <b>chelating</b>: ethylenediamine (en, H_2NCH_2CH_2NH_2) is bidentate; EDTA^{4−} is hexadentate and wraps around a metal ion. Chelates are especially stable, which is why EDTA is used to treat lead poisoning.
To find the metal's oxidation state, set the charges equal to the total: for K_3[Fe(CN)_6], 3(+1) + x + 6(−1) = 0, so x = +3.
`],
['Naming and isomers',`
Naming rules:
• Name the cation first, then the anion, as for any salt.
• Within the complex, list ligands alphabetically before the metal, ignoring number prefixes.
• Number prefixes: di-, tri-, tetra-, penta-, hexa- (bis-, tris- for ligands with complicated names).
• Neutral ligands: aqua (H_2O), ammine (NH_3), carbonyl (CO). Anionic ligands end in -o: chlorido, cyanido, hydroxido.
• If the complex is an anion, the metal ends in -ate: ferrate (Fe), cuprate (Cu), argentate (Ag), plumbate (Pb).
• Give the metal's oxidation state in Roman numerals.
Ex: Name [Co(NH_3)_4Cl_2]Cl.
→ Co: x + 4(0) + 2(−1) = +1, so x = +3
= tetraamminedichloridocobalt(III) chloride
! Older textbooks write chloro, cyano and hydroxo instead of chlorido, cyanido and hydroxido.
<b>Isomers</b> have the same formula but different arrangements:
• <b>Geometric isomers</b>: cis (same ligands adjacent) and trans (opposite), possible in square planar and octahedral complexes, not tetrahedral.
• <b>Optical isomers</b>: non-superimposable mirror images (chiral), such as [Co(en)_3]^{3+}.
`],
['Crystal field theory, color and magnetism',`
<b>Crystal field theory</b> treats ligands as negative charges that repel the metal's d electrons. In an octahedral complex, the two d orbitals pointing at the ligands (e_{g}) rise in energy and the three pointing between them (t_{2g}) drop. The gap is the <b>crystal field splitting energy</b> Δ_{oct}.
The <b>spectrochemical series</b> ranks ligands by how much they split the d orbitals:
$ I^− < Br^− < Cl^− < F^− < H_2O < NH_3 < en < CN^− < CO | weak field → strong field
• Weak-field ligand, small Δ: electrons spread into e_{g} before pairing → <b>high spin</b>, more unpaired electrons.
• Strong-field ligand, large Δ: electrons pair in t_{2g} first → <b>low spin</b>.
Ex: How many unpaired electrons are in [Fe(CN)_6]^{4−} (Fe^{2+}, d^6)?
→ CN^− is strong field, so all six electrons pair in t_{2g}
= 0 unpaired: low spin and diamagnetic. With weak-field H_2O, the same d^6 ion has 4 unpaired electrons.
<b>Color:</b> a complex absorbs the light whose energy equals Δ and shows the complementary color; stronger-field ligands absorb shorter wavelengths. Ions with d^0 or d^{10} (Sc^{3+}, Zn^{2+}) have no d–d transitions, so they are usually colorless.
`]]);

D(19,[
['The nucleus and nuclear stability',`
A nucleus contains Z protons and N neutrons; the mass number A = Z + N. Nuclides are written with A as a superscript and Z as a subscript, as in ^{238}_{92}U, or simply uranium-238.
The <b>strong nuclear force</b> holds nucleons together over very short distances, overcoming the repulsion between protons. Stable nuclei fall in the <b>band of stability</b>:
• Light nuclei are stable with N/Z ≈ 1 (^{12}C, ^{16}O).
• Heavier nuclei need extra neutrons, up to N/Z ≈ 1.5.
• All nuclei with Z > 83 (beyond bismuth) are radioactive.
• Nuclei with even numbers of protons and neutrons, or "magic numbers" (2, 8, 20, 28, 50, 82, 126), are especially stable.
`],
['Mass defect and binding energy',`
A nucleus has less mass than its separate protons and neutrons. The missing mass, the <b>mass defect</b> Δm, was converted into the <b>binding energy</b> that holds the nucleus together:
$ E = Δm·c^2 | c = 3.00 × 10^8 m/s; use Δm in kg to get joules; 1 amu ↔ 931.5 MeV
Binding energy per nucleon measures stability. It rises steeply for light nuclei, peaks near ^{56}Fe, then slowly falls. That's why fusing light nuclei and splitting heavy ones both release energy: each moves toward iron.
Ex: The mass defect of ^4He is 0.0304 amu. Find its binding energy.
→ 0.0304 amu × 931.5 MeV/amu
= about 28.3 MeV, or 7.1 MeV per nucleon
`],
['Radioactive decay',`
Unstable nuclei decay toward the band of stability:
• <b>Alpha decay</b> (^4_2He): A drops by 4 and Z by 2; typical of heavy nuclei.
• <b>Beta decay</b> (^0_{−1}e): a neutron becomes a proton, Z rises by 1; typical of neutron-rich nuclei.
• <b>Positron emission</b> (^0_{+1}e): a proton becomes a neutron, Z drops by 1; proton-rich nuclei.
• <b>Electron capture</b>: the nucleus absorbs an inner electron, Z drops by 1; proton-rich nuclei.
• <b>Gamma emission</b> (γ): a high-energy photon; A and Z do not change.
To balance a nuclear equation, make the mass numbers add up on both sides, and the atomic numbers too.
Ex: Complete ^{238}_{92}U → ^4_2He + ?
→ A: 238 − 4 = 234; Z: 92 − 2 = 90
= ^{234}_{90}Th (thorium-234)
<b>Penetrating power:</b> α is stopped by paper, β by aluminum foil, γ needs thick lead or concrete. Inside the body the order of harm reverses, because α deposits all its energy in a tiny region.
`],
['Half-life and radiometric dating',`
Radioactive decay is <b>first order</b>, so the half-life does not depend on how much is present:
$ t_{1/2} = [[0.693 // k]] &nbsp;&nbsp;&nbsp; ln[[N_{t} // N_{0}]] = −kt | N = amount (or activity) remaining
After n half-lives, the fraction left is (½)^{n}.
<b>Radiocarbon dating:</b> living things keep a constant ^{14}C/^{12}C ratio; after death the ^{14}C decays with t_{1/2} = 5730 years. It works for objects up to about 50,000 years old. Rocks are dated with longer-lived nuclides such as ^{238}U (t_{1/2} = 4.5 × 10^9 years).
Ex: A wood sample has 25% of the ^{14}C of living wood. How old is it?
→ 25% = (½)^2, so two half-lives have passed
= 2 × 5730 = 11,460 years
`],
['Transmutation, fission and fusion',`
<b>Transmutation</b> changes one element into another by bombarding nuclei with particles, as in Rutherford's ^{14}N + ^4He → ^{17}O + ^1H. All elements beyond uranium were made this way in reactors and accelerators.
<b>Fission</b> splits a heavy nucleus after it absorbs a neutron:
$ ^{235}U + ^1n → ^{141}Ba + ^{92}Kr + 3 ^1n | each fission releases about 200 MeV and 2–3 neutrons
The released neutrons can trigger more fissions, a <b>chain reaction</b>, once the fuel exceeds the <b>critical mass</b>. A nuclear reactor controls the chain with control rods (neutron absorbers such as cadmium or boron), a moderator that slows the neutrons (water), and a coolant that carries the heat to make steam.
<b>Fusion</b> joins light nuclei, as in the Sun: ^2H + ^3H → ^4He + ^1n. It releases even more energy per gram than fission, but it needs temperatures of millions of degrees.
`],
['Uses and effects of radiation',`
• Medicine: technetium-99m for imaging, iodine-131 for thyroid treatment, cobalt-60 for cancer radiotherapy, PET scans using positron emitters such as ^{18}F.
• Tracers follow elements through chemical or biological pathways.
• Smoke detectors use americium-241; food irradiation kills bacteria.
Ionizing radiation knocks electrons out of molecules, forming reactive ions and radicals that can damage DNA.
• <b>Activity</b>: becquerel (Bq) = 1 decay per second; curie (Ci) = 3.7 × 10^{10} Bq.
• <b>Absorbed dose</b>: gray (Gy) = 1 J absorbed per kg of tissue.
• <b>Biological dose</b>: sievert (Sv) = Gy × a weighting factor for the type of radiation (higher for α).
`]]);

D(20,[
['Hydrocarbons and alkanes',`
<b>Organic chemistry</b> is the chemistry of carbon compounds. Carbon forms four covalent bonds and bonds strongly to itself, building chains, branches and rings: millions of compounds.
<b>Hydrocarbons</b> contain only C and H. <b>Alkanes</b> have only single bonds (saturated), with sp³ carbons and 109.5° angles:
$ C_{n}H_{2n+2} | methane CH_4, ethane C_2H_6, propane C_3H_8, butane C_4H_{10}
Chain prefixes: meth (1), eth (2), prop (3), but (4), pent (5), hex (6), hept (7), oct (8), non (9), dec (10).
Naming a branched alkane:
• Find the longest continuous carbon chain; it gives the parent name.
• Number the chain from the end that gives the substituents the lowest numbers.
• Name the substituents (methyl –CH_3, ethyl –C_2H_5) with their positions, alphabetically.
Ex: Name CH_3CH(CH_3)CH_2CH_3.
→ longest chain: 4 carbons (butane); methyl on carbon 2 counting from the left
= 2-methylbutane
Alkanes are fairly unreactive. They burn (combustion) and undergo substitution with halogens in light: CH_4 + Cl_2 → CH_3Cl + HCl.
`],
['Isomers',`
<b>Structural isomers</b> have the same molecular formula but different connectivity. C_4H_{10} is both butane (a straight chain) and 2-methylpropane (branched). Branched isomers have smaller surface areas, so weaker London forces and lower boiling points.
C_2H_6O can be ethanol (CH_3CH_2OH) or dimethyl ether (CH_3OCH_3): same formula, different functional groups, very different properties.
<b>Stereoisomers</b> have the same connectivity but a different 3D arrangement:
• cis/trans (geometric) isomers, from the lack of rotation about C=C
• optical isomers (enantiomers), from a carbon bonded to four different groups (a chiral center)
`],
['Alkenes, alkynes and aromatic compounds',`
<b>Alkenes</b> contain a C=C double bond (C_{n}H_{2n} for one double bond); the carbons are sp² with 120° angles. <b>Alkynes</b> contain C≡C (C_{n}H_{2n−2}); the carbons are sp, linear. Name them with -ene or -yne and the number of the first multiple-bond carbon: 2-butene, 1-propyne.
The π bond prevents rotation about C=C, so an alkene with two different groups on each double-bond carbon has <b>cis</b> (same side) and <b>trans</b> (opposite sides) isomers.
Unsaturated hydrocarbons undergo <b>addition reactions</b> across the multiple bond:
• hydrogenation: CH_2=CH_2 + H_2 → CH_3CH_3 (Ni or Pt catalyst)
• halogenation: CH_2=CH_2 + Br_2 → CH_2BrCH_2Br (the red-brown Br_2 color disappears: a test for unsaturation)
• hydration: CH_2=CH_2 + H_2O → CH_3CH_2OH (acid catalyst)
• polymerization: many ethylene units → polyethylene
<b>Aromatic</b> hydrocarbons contain a benzene ring, C_6H_6, with six delocalized π electrons (resonance). The ring is unusually stable, so benzene undergoes <b>substitution</b> (C_6H_6 + Br_2 → C_6H_5Br + HBr, with FeBr_3) instead of addition.
`],
['Functional groups',`
A <b>functional group</b> is the reactive part of a molecule; R stands for the rest of the carbon chain.
• <b>Alcohol</b> R–OH: ethanol. Hydrogen bonding gives high boiling points; small alcohols mix with water.
• <b>Ether</b> R–O–R′: diethyl ether. No O–H, so no hydrogen bonding between molecules.
• <b>Aldehyde</b> R–CHO (C=O at the end of a chain): formaldehyde, HCHO.
• <b>Ketone</b> R–CO–R′ (C=O within the chain): acetone, CH_3COCH_3.
• <b>Carboxylic acid</b> R–COOH: acetic acid in vinegar; a weak acid.
• <b>Ester</b> R–COO–R′: fruity smells and flavors.
• <b>Amine</b> R–NH_2: a weak base, often fishy-smelling.
• <b>Amide</b> R–CONH_2: the link in proteins and nylon.
Alcohols are primary, secondary or tertiary depending on how many carbons are attached to the C–OH carbon. That decides how they oxidize:
• primary → aldehyde → carboxylic acid
• secondary → ketone
• tertiary → no reaction under normal conditions
`],
['Reactions of acids, esters, amines and amides',`
<b>Carboxylic acids</b> are weak acids: CH_3COOH ⇌ CH_3COO^− + H^+ (K_{a} = 1.8 × 10^{−5}). They react with bases to form salts.
<b>Esterification</b> is a condensation reaction: an acid and an alcohol join and release water.
$ CH_3COOH + CH_3CH_2OH ⇌ CH_3COOCH_2CH_3 + H_2O | acid catalyst; the product is ethyl acetate
Esters can be hydrolyzed back to an acid and an alcohol. Hydrolysis of fats with NaOH, called saponification, makes soap.
<b>Amines</b> are weak bases because the lone pair on nitrogen accepts a proton, just as in ammonia: CH_3NH_2 + H_2O ⇌ CH_3NH_3^+ + OH^−.
A carboxylic acid and an amine condense into an <b>amide</b>. In proteins these amide (<b>peptide</b>) bonds join amino acids into long chains; nylon is a synthetic polyamide.
`]]);
})();
