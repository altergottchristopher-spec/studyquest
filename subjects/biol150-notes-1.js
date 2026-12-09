// In-depth notes for BIOL 150 chapters 1–9. D(i, [[heading, body]]): same markup as the chemistry notes
// ($ equation | legend, ! warning, Ex:/→/= worked example, • bullet, _2 subscript, ^{2+} superscript).
(()=>{const S=SUBJECTS.find(s=>s.id==='biol150');if(!S)return;const D=(i,d)=>{if(S.ch[i])S.ch[i].D=d};

D(0,[
['Levels of organization and the properties of life',`
Biology studies life at every scale, and each level builds on the one below:
• <b>Atoms and molecules</b> → <b>macromolecules</b> (proteins, nucleic acids, carbohydrates, lipids)
• <b>Cells</b>, the smallest units of life
• <b>Tissues</b> → <b>organs</b> → <b>organ systems</b> → <b>organisms</b>
• <b>Populations</b> (one species in one area) → <b>communities</b> (all species there) → <b>ecosystems</b> (community + physical environment) → the <b>biosphere</b>
Living things share a set of properties: they are made of cells, use energy (metabolism), respond to their environment, maintain a stable internal state (homeostasis), grow and develop, reproduce, and evolve over generations.
At each level, <b>emergent properties</b> appear that the parts alone don't have: a single neuron can't think, but a brain can.
`],
['The five core concepts',`
The <i>Vision and Change</i> report organizes biology around five ideas that come back in every chapter:
• <b>Evolution</b>: all life shares common ancestry and changes over time.
• <b>Structure and function</b>: a molecule's or organ's shape fits its job (an enzyme's active site, a leaf's flat surface).
• <b>Information flow, exchange and storage</b>: DNA stores information; cells pass and use it; cells signal each other.
• <b>Pathways and transformations of energy and matter</b>: photosynthesis captures energy, respiration releases it, nutrients cycle.
• <b>Systems</b>: parts interact to produce the whole, from gene networks to ecosystems.
`],
['Evolution: vertical descent and horizontal transfer',`
In <b>vertical evolution</b>, species change through descent with modification: mutations arise, are passed to offspring, and <b>natural selection</b> favors individuals with greater reproductive success. Over many generations this can produce new species. New structures usually come from modifying old ones, not from scratch.
<b>Horizontal gene transfer</b> moves genes between organisms that are not parent and offspring. It is common in bacteria (how antibiotic resistance spreads) and was important early in life's history, so the history of life looks more like a web than a simple tree.
Comparing <b>genomes</b> (all of an organism's DNA) and <b>proteomes</b> (all of its proteins) reveals how organisms are related and how molecular differences produce different traits.
Ex: How did researchers produce tame foxes in a few decades?
→ Each generation, only the tamest foxes were allowed to breed (artificial selection).
→ Alleles affecting tameness became more common in the population.
= After many generations the foxes behaved much like friendly dogs. Selection by people works the same way as selection by nature, only faster and toward a chosen goal.
`],
['Classifying life',`
<b>Taxonomy</b> groups species by evolutionary relatedness. From broadest to narrowest:
$ Domain → Supergroup → Kingdom → Phylum → Class → Order → Family → Genus → Species | the book adds "supergroup" for eukaryotes
The three domains are <b>Bacteria</b> and <b>Archaea</b> (both prokaryotic) and <b>Eukarya</b> (protists, plants, fungi and animals).
<b>Binomial nomenclature</b> gives each species a two-part Latin name: the genus (capitalized) and the species epithet (lowercase), both italicized, as in <i>Homo sapiens</i>. The genus may be abbreviated after first use: <i>H. sapiens</i>.
`],
['How science works',`
Biology is studied both by <b>discovery-based science</b> (collecting large amounts of data without a starting hypothesis, such as sequencing genomes) and by <b>hypothesis testing</b> (the scientific method):
• Make observations and ask a question.
• Propose a <b>hypothesis</b>: a testable explanation.
• Make a prediction and design an experiment with a <b>control group</b> and an <b>experimental group</b> that differ in only one variable.
• Collect and analyze data; accept or reject the hypothesis.
• Share results through <b>peer review</b> and publication.
A <b>theory</b> is not a guess: it is a broad explanation supported by many lines of evidence, such as the theory of evolution or the cell theory.
Ex: Cystic fibrosis research used both approaches.
→ Discovery-based: researchers mapped and sequenced DNA from families to find the CF gene, without guessing what it did.
→ Hypothesis testing: they then proposed the gene encodes a chloride-ion transporter, and tested that by measuring Cl^− movement in normal and CF cells.
= The CFTR protein is a chloride channel; faulty transport causes thick mucus.
! In biology, "sex" refers to a physical characteristic linked to the type of gametes produced; human females are usually XX and males usually XY.
`]]);

D(1,[
['Atoms and isotopes',`
An atom has a nucleus of <b>protons</b> (+1) and <b>neutrons</b> (0), surrounded by <b>electrons</b> (−1) in orbitals. Electrons in the outer shell (valence electrons) decide how an atom bonds.
$ mass number = protons + neutrons | atomic number = protons
<b>Isotopes</b> have the same number of protons but different numbers of neutrons. Unstable <b>radioisotopes</b> emit radiation; they are used as tracers (³²P in Hershey–Chase), in dating fossils (¹⁴C) and in medical imaging.
Ex: How many protons, neutrons and electrons are in a neutral atom of phosphorus-32? (P has atomic number 15)
→ protons = atomic number = 15; electrons = 15 (neutral)
= neutrons = 32 − 15 = 17
About 95% of the mass of living things is C, H, O and N. Others (Ca, P, K, S, Na, Cl, Mg) are needed in smaller amounts, and <b>trace elements</b> (Fe, Zn, I, Cu) in tiny amounts.
`],
['Chemical bonds',`
• <b>Nonpolar covalent bond</b>: electrons shared equally (C–H, C–C, O=O).
• <b>Polar covalent bond</b>: shared unequally because one atom is more <b>electronegative</b> (O–H, N–H). The O or N gets a partial negative charge (δ^−), the H a partial positive (δ^+).
• <b>Ionic bond</b>: one atom gives electrons to another, forming ions held by opposite charges (Na^+Cl^−).
• <b>Hydrogen bond</b>: weak attraction between a δ^+ H and a δ^− O or N on another molecule or another part of the same molecule. Individually weak, but thousands together hold DNA's two strands and shape proteins.
• <b>Van der Waals forces</b>: very weak attractions from temporary charge shifts; important when many atoms are close together.
A molecule's shape decides how it interacts with other molecules: receptors recognize signals because their shapes fit.
`],
['Water: the solvent of life',`
Water is polar and bent, and each molecule can form up to four hydrogen bonds. That explains its unusual properties:
• <b>Solvent</b>: ions and polar (<b>hydrophilic</b>) molecules dissolve, surrounded by a hydration shell. Nonpolar (<b>hydrophobic</b>) molecules clump together instead. <b>Amphipathic</b> molecules have both parts and form membranes and micelles.
• <b>Cohesion</b> (water sticking to water) creates <b>surface tension</b>, letting insects walk on ponds; with <b>adhesion</b> (sticking to other surfaces) it pulls water up plant xylem.
• <b>High specific heat</b>: water absorbs a lot of heat before its temperature rises, keeping organisms and coastlines stable.
• <b>High heat of vaporization</b>: evaporating sweat carries away heat.
• <b>Ice floats</b>: hydrogen bonds lock ice into an open lattice less dense than liquid water, so lakes freeze from the top and life survives below.
Concentration is often given in <b>molarity</b>:
$ molarity (M) = [[moles of solute // liters of solution]] | 1 mole = 6.022 × 10^{23} molecules = molecular mass in grams
`],
['pH and buffers',`
Water splits slightly into H^+ and OH^−. Acids release H^+; bases lower H^+ (often by releasing OH^−).
$ pH = −log[H^+] | pure water: [H^+] = 10^{−7} M, pH 7
• pH below 7: acidic; 7: neutral; above 7: basic (alkaline).
• Each unit is a <b>10-fold</b> change in [H^+].
Ex: Stomach acid is about pH 2 and blood is about pH 7.4. Roughly how much more H^+ does stomach acid have?
→ difference ≈ 7.4 − 2 = 5.4 pH units
= 10^{5.4} ≈ 250,000 times more H^+
<b>Buffers</b> resist pH change by taking up or releasing H^+. Blood uses the bicarbonate buffer:
$ CO_2 + H_2O ⇌ H_2CO_3 ⇌ HCO_3^− + H^+ | extra H^+ is absorbed by HCO_3^−; too little H^+ is replaced by H_2CO_3
! Proteins are very sensitive to pH: a small change can alter their charges and shape, which is why buffers matter so much in cells.
`]]);

D(2,[
['Carbon and functional groups',`
Carbon has four valence electrons, so it forms four covalent bonds: chains, branches and rings, with single or double bonds. This makes an enormous variety of molecules possible.
Functional groups attached to the carbon skeleton give molecules their behavior:
• <b>Hydroxyl</b> –OH: polar (alcohols, sugars)
• <b>Carbonyl</b> C=O: in sugars; aldehydes and ketones
• <b>Carboxyl</b> –COOH: acidic, gives up H^+ (amino acids, fatty acids)
• <b>Amino</b> –NH_2: basic, picks up H^+ (amino acids)
• <b>Phosphate</b> –PO_4: negative charge, stores energy (ATP, DNA backbone)
• <b>Sulfhydryl</b> –SH: forms disulfide bridges in proteins
• <b>Methyl</b> –CH_3: nonpolar; methylation of DNA affects gene expression
<b>Isomers</b> share a formula but differ in structure. <b>Structural isomers</b> differ in bonding; <b>stereoisomers</b> differ in 3D arrangement: cis–trans isomers and <b>enantiomers</b> (mirror images, like left and right hands). Cells usually use only one enantiomer, such as L-amino acids and D-sugars.
`],
['Building and breaking macromolecules',`
Most macromolecules are <b>polymers</b> of repeating <b>monomers</b>:
$ monomer + monomer → dimer + H_2O | dehydration (condensation) reaction: builds polymers
$ polymer + H_2O → smaller pieces | hydrolysis: breaks polymers apart (digestion)
• Carbohydrates: monosaccharides → polysaccharides (glycosidic bonds)
• Proteins: amino acids → polypeptides (peptide bonds)
• Nucleic acids: nucleotides → DNA or RNA (phosphodiester bonds)
! Lipids are not true polymers: a triglyceride is glycerol plus three fatty acids, joined by ester bonds.
`],
['Carbohydrates and lipids',`
<b>Carbohydrates</b> have the general formula (CH_2O)_{n}.
• <b>Monosaccharides</b>: glucose (C_6H_12O_6), fructose, galactose; ribose and deoxyribose in nucleic acids.
• <b>Disaccharides</b>: sucrose (glucose + fructose), lactose (glucose + galactose), maltose (two glucose).
• <b>Polysaccharides</b>: starch (plant energy storage, α linkages), glycogen (animal storage, highly branched), cellulose (plant cell walls, β linkages that most animals can't digest), chitin (insect exoskeletons, fungal walls).
<b>Lipids</b> are mostly nonpolar and hydrophobic:
• <b>Triglycerides (fats)</b>: glycerol + 3 fatty acids; store twice as much energy per gram as carbohydrate. <b>Saturated</b> fatty acids have no C=C and pack tightly (solid butter); <b>unsaturated</b> ones have kinked double bonds (liquid oils). Trans fats are artificially straightened unsaturated fats linked to heart disease.
• <b>Phospholipids</b>: glycerol + 2 fatty acids + a phosphate head; amphipathic, so they form bilayers.
• <b>Steroids</b>: four fused rings; cholesterol (membranes) and hormones like estrogen and testosterone.
• <b>Waxes</b>: waterproof coatings on leaves and feathers.
`],
['Proteins',`
Proteins do most of the cell's work: enzymes, transporters, receptors, structure, motors, hormones, antibodies.
They are built from 20 <b>amino acids</b>, each with an amino group, a carboxyl group, an H and a variable <b>R group</b> (side chain). R groups may be nonpolar, polar, acidic (−) or basic (+).
Four levels of structure:
• <b>Primary</b>: the amino-acid sequence, set by the gene.
• <b>Secondary</b>: α helices and β pleated sheets, held by H bonds between backbone atoms.
• <b>Tertiary</b>: the overall 3D fold, from R-group interactions: H bonds, ionic bonds, hydrophobic clustering in the core, and covalent <b>disulfide bridges</b>.
• <b>Quaternary</b>: several polypeptides together, such as the four chains of hemoglobin.
Ex: Why does one amino-acid change cause sickle-cell disease?
→ In β-globin, a polar glutamate is replaced by nonpolar valine (a change in primary structure).
→ The new hydrophobic patch makes hemoglobin molecules stick together into fibers.
= Red blood cells become sickle-shaped and block small blood vessels: primary structure determines shape, and shape determines function.
<b>Chaperones</b> help proteins fold. Heat, extreme pH or salts <b>denature</b> proteins by breaking the weak bonds. Many proteins are made of distinct <b>domains</b>, each with its own function.
`],
['Nucleic acids',`
DNA and RNA are polymers of <b>nucleotides</b>: a phosphate, a five-carbon sugar and a nitrogenous base. Nucleotides join by <b>phosphodiester bonds</b> between the 5′ phosphate of one and the 3′ OH of the next, giving each strand a direction (5′ → 3′).
• <b>DNA</b>: deoxyribose; bases A, T, G, C; usually a double helix with A–T and G–C pairs. Stores genetic information.
• <b>RNA</b>: ribose; bases A, U, G, C; usually single-stranded. Carries information (mRNA), builds ribosomes (rRNA), brings amino acids (tRNA), and has many regulatory roles.
Purines (A, G) have two rings; pyrimidines (C, T, U) have one. Each base pair is one purine plus one pyrimidine, which keeps the helix the same width.
`]]);

D(3,[
['How life may have begun',`
Life likely arose in four overlapping stages:
• <b>Stage 1, organic molecules</b>: simple molecules such as amino acids and nucleotides formed. Hypotheses: a reducing atmosphere with lightning (Miller–Urey), delivery from space (meteorites), or deep-sea hydrothermal vents.
• <b>Stage 2, polymers</b>: monomers linked into polymers, perhaps on clay surfaces that concentrate and catalyze.
• <b>Stage 3, protobionts</b>: polymers enclosed by a boundary (such as lipid vesicles), keeping an internal environment.
• <b>Stage 4, cell-like properties</b>: self-replication and catalysis inside the boundary.
In the <b>RNA world</b> hypothesis, RNA did both jobs: it stores information and can act as an enzyme (<b>ribozyme</b>). Bartel and Szostak showed experimentally that RNAs able to catalyze bond formation can be selected from random pools. Later, DNA (more stable) took over storage and proteins (more versatile) took over catalysis.
`],
['Microscopy',`
Three key ideas: <b>magnification</b> (how much bigger), <b>resolution</b> (how close two points can be and still be seen as separate) and <b>contrast</b> (how different a structure looks from its background; stains help).
• <b>Light microscopes</b>: resolution about 0.2 µm; can view living cells; fluorescence and confocal microscopes highlight specific molecules.
• <b>Transmission electron microscope (TEM)</b>: electrons pass through thin slices; best resolution (about 2 nm); shows internal structure.
• <b>Scanning electron microscope (SEM)</b>: electrons bounce off the surface; shows 3D surfaces.
! Electron microscopes need dead, specially prepared samples. Only light microscopes show living cells.
`],
['Prokaryotic and eukaryotic cells',`
Every cell has a plasma membrane, cytoplasm, DNA and ribosomes. Cell structure depends on <b>matter</b>, <b>energy</b>, <b>organization</b> and <b>information</b> (the genome and the proteins it encodes).
<b>Prokaryotes</b> (bacteria and archaea):
• No nucleus; DNA is in a <b>nucleoid</b> region
• Usually a cell wall and often a sticky <b>glycocalyx</b> (capsule)
• May have flagella and pili
• Small: typically 1–10 µm
<b>Eukaryotes</b> (protists, fungi, plants, animals):
• A nucleus and many membrane-bound <b>organelles</b>, dividing the cell into compartments with different conditions
• Larger: typically 10–100 µm
Why are cells small? As a cell grows, its volume increases faster than its surface area:
$ surface area ∝ r^2 &nbsp;&nbsp; volume ∝ r^3 | a big cell has too little membrane to exchange materials for its volume
Ex: Compare surface area/volume for cubes 1 µm and 4 µm on a side.
→ 1 µm cube: SA = 6 µm², V = 1 µm³, ratio 6
→ 4 µm cube: SA = 96 µm², V = 64 µm³, ratio 1.5
= The larger cell has a quarter of the surface per volume, so exchange is much slower.
`],
['The cytosol, cytoskeleton and nucleus',`
The <b>cytosol</b> is where many metabolic pathways (such as glycolysis) and protein synthesis start. The <b>cytoskeleton</b> organizes it:
• <b>Microtubules</b> (tubulin, 25 nm): hollow tubes for cell shape, tracks for motor proteins (kinesin, dynein), the mitotic spindle, and the 9 + 2 core of cilia and flagella. They grow from the centrosome.
• <b>Intermediate filaments</b> (10 nm): rope-like; give mechanical strength (keratin in skin; lamins in the nucleus).
• <b>Actin filaments</b> (microfilaments, 7 nm): support the plasma membrane, cell crawling, muscle contraction with myosin, and cytokinesis in animal cells.
The <b>nucleus</b> organizes and expresses genetic material. Its double-membrane <b>nuclear envelope</b> has <b>nuclear pores</b> for traffic in and out. The <b>nuclear matrix</b> and lamina support it, and the <b>nucleolus</b> assembles ribosomal subunits.
`],
['The endomembrane system',`
These membranes are connected directly or by vesicles:
• <b>Rough ER</b>: ribosomes on its surface; proteins for secretion, membranes and lysosomes enter during translation; folding and the start of glycosylation.
• <b>Smooth ER</b>: detoxification (lots in liver), carbohydrate metabolism, Ca^{2+} storage (muscle), lipid synthesis.
• <b>Golgi apparatus</b>: stacks of cisternae with a cis (receiving) and trans (shipping) face; <b>processing</b> (glycosylation), <b>sorting</b> and <b>secretion</b>.
• <b>Lysosomes</b>: acidic sacs of hydrolases; digest material taken in by endocytosis and the cell's own parts by <b>autophagy</b>.
• <b>Vacuoles</b>: central vacuole (plants: storage, turgor), contractile vacuole (freshwater protists: pump out water), food vacuoles.
• <b>Peroxisomes</b>: break down H_2O_2 and fatty acids; form by budding from the ER.
• <b>Plasma membrane</b>: transport, signaling and cell adhesion.
Ex: Palade's pulse-chase experiment.
→ Pancreatic cells were given radioactive amino acids briefly (pulse), then unlabeled ones (chase).
→ Over time the label appeared first in the rough ER, then the Golgi, then secretory vesicles, then outside the cell.
= Secreted proteins travel ER → Golgi → vesicles → plasma membrane.
`],
['Semiautonomous organelles and protein sorting',`
<b>Mitochondria</b> make most of the cell's ATP and also build and break down molecules; in brown fat they generate heat. <b>Chloroplasts</b> carry out photosynthesis in plants and algae. Both are <b>semiautonomous</b>: they have their own circular DNA and ribosomes and divide by binary fission, but depend on the nucleus for most of their proteins.
The <b>endosymbiosis theory</b>: mitochondria came from aerobic bacteria (relatives of α-proteobacteria) and chloroplasts from cyanobacteria that were engulfed by early eukaryotic cells and kept.
Proteins reach the right place using <b>sorting signals</b> (short amino-acid sequences):
• <b>Cotranslational sorting</b>: an ER signal sequence sends the ribosome to the ER while translation is happening, for proteins of the ER, Golgi, lysosomes, plasma membrane and secretion.
• <b>Post-translational sorting</b>: proteins made fully in the cytosol, then imported into the nucleus, mitochondria, chloroplasts or peroxisomes.
<b>Systems biology</b> views the cell as four interacting parts: nucleus, cytosol, endomembrane system and semiautonomous organelles.
`]]);

D(4,[
['Membrane structure',`
The <b>fluid-mosaic model</b>: a fluid phospholipid bilayer with a mosaic of proteins that can move sideways.
• Phospholipid heads face the water on both sides; tails form the hydrophobic core.
• About half the mass of many membranes is protein.
• <b>Transmembrane (integral) proteins</b> span the bilayer, often as α helices of hydrophobic amino acids.
• <b>Lipid-anchored proteins</b> are attached by a covalently linked lipid.
• <b>Peripheral proteins</b> attach loosely to other proteins or lipid heads.
• Membranes are <b>asymmetric</b>: the two leaflets differ, and carbohydrates (on glycolipids and glycoproteins) face only the outside, where they act in recognition.
`],
['Fluidity and membrane synthesis',`
Lipids move sideways freely but rarely flip between leaflets (flippases help). Fluidity depends on:
• <b>Tail length</b>: shorter tails, more fluid.
• <b>Saturation</b>: double bonds kink tails, so unsaturated tails make membranes more fluid.
• <b>Cholesterol</b>: stabilizes fluidity, restraining movement at high temperature and preventing tight packing at low temperature.
• <b>Temperature</b>: warmer, more fluid.
Ex: A fish moves from warm to cold water. How do its cells keep membranes working?
→ Cold makes membranes more rigid.
→ The cells make more unsaturated fatty acids, whose kinks stop tight packing.
= Fluidity is restored. Plants and bacteria adjust membranes the same way.
Some proteins are fixed in place by the cytoskeleton or the ECM. Most membrane lipids are made at the cytosolic side of the ER membrane, then delivered by vesicles or lipid exchange proteins. <b>Glycosylation</b> of proteins starts in the ER and is finished in the Golgi.
`],
['Diffusion, osmosis and tonicity',`
The bilayer is <b>selectively permeable</b>. In order of how easily molecules cross: gases (O_2, CO_2) and small nonpolar molecules > small polar molecules (water, urea) > large polar molecules (glucose) > ions (Na^+, Cl^−), which almost can't cross without proteins.
A <b>concentration gradient</b> drives diffusion from high to low. For ions there's also an electrical gradient; together they form the <b>electrochemical gradient</b>.
<b>Osmosis</b> is water moving across a membrane toward the side with more solute (less free water).
• <b>Isotonic</b>: equal solute; no net water movement.
• <b>Hypertonic</b> outside: water leaves the cell; animal cells shrink (crenation), plant cells undergo <b>plasmolysis</b>.
• <b>Hypotonic</b> outside: water enters; animal cells may burst (lysis); plant cells become firm (turgid), held by the cell wall.
! "Hyper" and "hypo" compare solute, not water. A hypertonic solution has more solute and less free water.
<b>Aquaporins</b> are water channels that greatly speed osmosis in cells such as kidney cells.
`],
['Transport proteins',`
<b>Passive transport</b> (no energy, down the gradient):
• Simple diffusion through the bilayer
• <b>Facilitated diffusion</b> through <b>channels</b> (open pores, often gated by ligands or voltage) or <b>transporters</b> (carriers that bind and change shape, like the glucose transporter GLUT)
<b>Active transport</b> (uses energy, against the gradient):
• <b>Primary active transport</b>: pumps use ATP directly. The Na^+/K^+-ATPase moves 3 Na^+ out and 2 K^+ in per ATP, keeping Na^+ high outside and K^+ high inside.
• <b>Secondary active transport</b>: uses the energy of an existing gradient. A <b>symporter</b> moves two solutes the same way (Na^+ and glucose into intestinal cells); an <b>antiporter</b> moves them in opposite directions.
$ uniporter: 1 solute &nbsp;&nbsp; symporter: 2 solutes, same direction &nbsp;&nbsp; antiporter: 2 solutes, opposite directions | transporter types
`],
['Exocytosis and endocytosis',`
Large molecules and particles cross in vesicles:
• <b>Exocytosis</b>: a vesicle from the Golgi fuses with the plasma membrane and releases its contents (hormones, neurotransmitters, digestive enzymes). It also adds membrane to the cell surface.
• <b>Receptor-mediated endocytosis</b>: specific molecules bind receptors that cluster in clathrin-coated pits, which pinch off as vesicles. Example: cells take in LDL cholesterol this way; a defective LDL receptor causes familial hypercholesterolemia.
• <b>Pinocytosis</b> ("cell drinking"): nonspecific uptake of fluid in small vesicles.
• <b>Phagocytosis</b> ("cell eating"): engulfing large particles such as bacteria; the phagosome fuses with a lysosome. Macrophages and amoebae do this.
`]]);

D(5,[
['Energy and the laws of thermodynamics',`
<b>Energy</b> is the ability to do work. <b>Kinetic energy</b> is energy of motion (including heat and light); <b>potential energy</b> is stored, such as in chemical bonds or gradients across a membrane.
• <b>First law</b>: energy cannot be created or destroyed, only converted.
• <b>Second law</b>: every energy transfer increases the <b>entropy</b> (disorder) of the universe; some energy is always lost as heat.
Cells stay highly ordered by constantly taking in energy and releasing heat and disorder to their surroundings.
`],
['Free energy and ATP',`
Whether a reaction can happen on its own depends on the change in free energy:
$ ΔG = ΔH − TΔS | H = enthalpy (total energy), T = temperature in K, S = entropy
• <b>Exergonic</b>: ΔG < 0; spontaneous; releases energy (breaking down glucose).
• <b>Endergonic</b>: ΔG > 0; needs energy input (building proteins).
"Spontaneous" says nothing about speed; many exergonic reactions are extremely slow without a catalyst.
Cells power endergonic reactions by <b>coupling</b> them to ATP hydrolysis:
$ ATP + H_2O → ADP + P_{i} &nbsp;&nbsp; ΔG = −7.3 kcal/mol | standard conditions; often more negative in cells
Ex: Glutamate + NH_3 → glutamine has ΔG = +3.4 kcal/mol. Can it be driven by ATP?
→ Coupled reaction: ΔG = +3.4 + (−7.3)
= ΔG = −3.9 kcal/mol, so the coupled reaction is spontaneous.
`],
['Enzymes',`
<b>Enzymes</b> are catalysts: they speed reactions without being used up. They lower the <b>activation energy</b> (the energy barrier to reach the transition state) but do not change ΔG or the final equilibrium. Most are proteins; some RNAs (<b>ribozymes</b>) also catalyze, such as the rRNA that forms peptide bonds in the ribosome.
How they work:
• The <b>substrate</b> binds the <b>active site</b>; the enzyme changes shape slightly to grip it (<b>induced fit</b>).
• Bonds are strained, reactants are positioned together, or the chemical environment changes.
• Many need helpers: <b>cofactors</b> (metal ions such as Mg^{2+}, Zn^{2+}) or <b>coenzymes</b> (organic molecules, often vitamins, such as NAD^+ and FAD).
Enzyme kinetics: as substrate rises, the rate levels off at <b>V_{max}</b> (all enzymes busy). <b>K_{M}</b> is the substrate concentration at half V_{max}; a low K_{M} means high affinity.
• <b>Competitive inhibitors</b> bind the active site; they raise K_{M}, but V_{max} can still be reached with lots of substrate.
• <b>Noncompetitive inhibitors</b> bind elsewhere; they lower V_{max}.
Temperature and pH each have an optimum; too far off and the enzyme denatures.
`],
['Metabolism and its control',`
<b>Metabolism</b> is all the chemical reactions in a cell, organized into pathways where each product is the next substrate.
• <b>Catabolic</b> pathways break down molecules and release energy (often captured as ATP and NADH).
• <b>Anabolic</b> pathways build molecules and use energy.
Many reactions are <b>redox</b> reactions: oxidation is loss of electrons, reduction is gain ("OIL RIG"). Electron carriers like NAD^+ pick up electrons (and H) to become NADH, which later donates them.
Pathways are controlled in three main ways:
• <b>Gene regulation</b>: making more or less of an enzyme.
• <b>Cell signaling</b>: hormones trigger changes, often by phosphorylating enzymes.
• <b>Feedback inhibition</b>: the final product binds an <b>allosteric site</b> on an early enzyme and shuts it off, preventing overproduction (isoleucine inhibits threonine deaminase).
`],
['Recycling the cell\'s molecules',`
Cells continuously break down and rebuild their molecules, so they can adjust to change and remove damaged parts.
• <b>mRNA</b> is degraded by exonucleases; each mRNA has a characteristic lifetime.
• <b>Proteins</b> targeted for destruction are tagged with chains of <b>ubiquitin</b> and degraded by the <b>proteasome</b>, a barrel-shaped protease complex.
• <b>Organelles</b> and large structures are digested by <b>autophagy</b>: they are wrapped in a double membrane (autophagosome) that fuses with a lysosome.
The released monomers (amino acids, nucleotides) are reused to build new molecules.
`]]);

D(6,[
['Overview: four stages',`
Cellular respiration releases the energy in glucose and stores it as ATP:
$ C_6H_12O_6 + 6O_2 → 6CO_2 + 6H_2O &nbsp;&nbsp; ΔG = −686 kcal/mol | glucose is oxidized; O_2 is reduced
• <b>Glycolysis</b> (cytosol): glucose → 2 pyruvate
• <b>Pyruvate breakdown</b> (mitochondrial matrix): pyruvate → acetyl CoA + CO_2
• <b>Citric acid cycle</b> (matrix): acetyl groups → CO_2
• <b>Oxidative phosphorylation</b> (inner mitochondrial membrane): NADH and FADH_2 deliver electrons to the electron transport chain, and ATP synthase makes most of the ATP
Two ways to make ATP: <b>substrate-level phosphorylation</b> (an enzyme moves a phosphate from a substrate straight onto ADP) and <b>chemiosmosis</b> (driven by an H^+ gradient).
`],
['Glycolysis, pyruvate breakdown and the citric acid cycle',`
<b>Glycolysis</b>, 10 steps in three phases:
• Energy investment: 2 ATP are used to phosphorylate glucose.
• Cleavage: the six-carbon sugar splits into two three-carbon G3P.
• Energy liberation: each G3P makes 1 NADH and 2 ATP.
$ glucose + 2 NAD^+ + 2 ADP + 2 P_{i} → 2 pyruvate + 2 NADH + 2 ATP (net) | no O_2 needed
<b>Pyruvate breakdown</b>: each pyruvate enters the mitochondrion and is converted to acetyl CoA by pyruvate dehydrogenase, releasing 1 CO_2 and making 1 NADH.
<b>Citric acid cycle</b> (Krebs cycle): acetyl (2C) joins oxaloacetate (4C) to make citrate (6C); the cycle removes 2 CO_2 and regenerates oxaloacetate.
$ per acetyl CoA: 3 NADH + 1 FADH_2 + 1 ATP (or GTP) + 2 CO_2 | two turns per glucose
Ex: Tally the products from one glucose before oxidative phosphorylation.
→ Glycolysis: 2 ATP, 2 NADH
→ Pyruvate breakdown (×2): 2 NADH, 2 CO_2
→ Citric acid cycle (×2): 2 ATP, 6 NADH, 2 FADH_2, 4 CO_2
= Total: 4 ATP, 10 NADH, 2 FADH_2, 6 CO_2. All six carbons of glucose leave as CO_2.
`],
['Oxidative phosphorylation and ATP synthase',`
The <b>electron transport chain</b> (complexes I–IV plus ubiquinone and cytochrome c) sits in the inner mitochondrial membrane.
• NADH gives electrons to complex I; FADH_2 to complex II (so FADH_2 yields less ATP).
• As electrons move to lower energy, complexes I, III and IV pump H^+ from the matrix into the intermembrane space.
• Complex IV gives the electrons to <b>O_2</b>, the final acceptor, forming water.
The H^+ gradient is the <b>proton-motive force</b>. H^+ flows back into the matrix through <b>ATP synthase</b>, a rotary machine: the flow spins the c-ring and γ subunit, which changes the shape of the β subunits so they bind ADP + P_{i}, make ATP and release it. Boyer proposed this binding-change mechanism; Yoshida and Kinosita filmed the rotation.
$ about 30–34 ATP per glucose in total | each NADH ≈ 2.5–3 ATP, each FADH_2 ≈ 1.5–2 ATP
! Without O_2 to accept electrons, the chain backs up, no H^+ is pumped and ATP synthesis by oxidative phosphorylation stops. Poisons such as cyanide block complex IV for the same reason.
`],
['Connections and alternatives',`
Respiration is a hub: other fuels enter at different points.
• <b>Carbohydrates</b>: other sugars enter glycolysis.
• <b>Proteins</b>: amino acids are deaminated (the amino group becomes urea) and their carbon skeletons enter as pyruvate, acetyl CoA or citric acid cycle intermediates.
• <b>Fats</b>: glycerol enters glycolysis; fatty acids are cut into acetyl CoA by <b>β-oxidation</b>, yielding lots of ATP.
Intermediates are also drawn off to build amino acids, fatty acids and other molecules.
Without O_2:
• <b>Anaerobic respiration</b> (some prokaryotes) uses another final acceptor, such as NO_3^− or SO_4^{2−}.
• <b>Fermentation</b> just regenerates NAD^+ so glycolysis can continue, making only 2 ATP per glucose:
$ pyruvate + NADH → lactate + NAD^+ | lactic acid fermentation: muscle cells, bacteria in yogurt
$ pyruvate → acetaldehyde + CO_2; acetaldehyde + NADH → ethanol + NAD^+ | alcoholic fermentation: yeast in bread and beer
`]]);

D(7,[
['Overview and the chloroplast',`
Photosynthesis converts light energy into chemical energy in sugar and releases O_2:
$ 6CO_2 + 12H_2O + light → C_6H_12O_6 + 6O_2 + 6H_2O | CO_2 is reduced; H_2O is oxidized
Photosynthesis feeds nearly all life and produced the oxygen in our atmosphere. It happens mainly in leaf <b>mesophyll</b> cells, which take in CO_2 through <b>stomata</b>.
The <b>chloroplast</b> has an outer and inner membrane around the <b>stroma</b> (fluid); inside are flattened <b>thylakoids</b>, stacked into <b>grana</b>, enclosing the thylakoid lumen.
• <b>Light reactions</b> (thylakoid membrane): capture light, split water, make ATP and NADPH, release O_2.
• <b>Calvin cycle</b> (stroma): uses ATP and NADPH to fix CO_2 into sugar.
`],
['Light and pigments',`
Light travels as photons; shorter wavelengths carry more energy. Pigments absorb certain wavelengths:
• <b>Chlorophyll a</b>: main pigment; absorbs violet-blue and red.
• <b>Chlorophyll b</b> and <b>carotenoids</b>: accessory pigments that broaden the absorbed range; carotenoids also protect against too much light.
Leaves look green because green light is reflected. An <b>action spectrum</b> (rate of photosynthesis at each wavelength) closely matches the absorption spectrum of the pigments.
When a pigment absorbs a photon, an electron jumps to a higher energy level. In a photosystem that energy is passed along to the reaction center instead of being lost as heat or fluorescence.
`],
['The light reactions',`
Two photosystems work in series (the Z scheme), each with a <b>light-harvesting complex</b> funneling energy to a <b>reaction center</b>:
• <b>Photosystem II</b> (P680): light excites an electron, which goes to the primary acceptor. P680^+ is the strongest biological oxidant: it pulls electrons from water.
$ 2H_2O → 4H^+ + 4e^− + O_2 | water splitting in the lumen: the source of the O_2 we breathe
• Electrons pass through plastoquinone, the cytochrome b_6f complex (which pumps H^+ into the lumen) and plastocyanin to <b>photosystem I</b>.
• <b>Photosystem I</b> (P700) is excited again by light; electrons pass to ferredoxin, then NADP^+ reductase makes <b>NADPH</b>.
• The H^+ gradient drives <b>ATP synthase</b> as H^+ flows from the lumen to the stroma: <b>photophosphorylation</b>.
In <b>cyclic electron flow</b>, electrons from PSI return to the cytochrome complex, pumping more H^+ and making ATP without NADPH. This tops up ATP, since the Calvin cycle needs more ATP than NADPH.
! In the chloroplast, H^+ is pumped INTO the thylakoid lumen; in mitochondria it is pumped OUT of the matrix. In both, ATP is made as H^+ flows back.
`],
['The Calvin cycle',`
The Calvin cycle (Calvin, Benson and Bassham traced it with radioactive ^{14}CO_2) runs in the stroma in three phases:
• <b>Carbon fixation</b>: <b>rubisco</b> attaches CO_2 to the five-carbon RuBP; the product splits into two 3-phosphoglycerate (3PG).
• <b>Reduction</b>: ATP and NADPH convert 3PG into G3P.
• <b>Regeneration</b>: most G3P is rearranged, using more ATP, to rebuild RuBP.
$ 3 CO_2 + 9 ATP + 6 NADPH → 1 G3P (net) + 9 ADP + 6 NADP^+ | the cycle must turn 3 times for one net G3P
Ex: How many turns, ATP and NADPH to make one glucose?
→ Glucose has 6 carbons = 2 G3P, so 6 turns (6 CO_2)
→ ATP: 9 × 2 = 18; NADPH: 6 × 2 = 12
= 6 turns, 18 ATP and 12 NADPH per glucose.
G3P is used to make glucose, sucrose (transported around the plant), starch (stored) and cellulose.
`],
['Photorespiration, C₄ and CAM plants',`
Rubisco can also bind O_2 instead of CO_2. This <b>photorespiration</b> wastes energy and releases CO_2 without making sugar. It increases when it is hot and dry, because plants close their stomata to save water, so O_2 builds up and CO_2 drops inside the leaf.
Two adaptations reduce it:
• <b>C_4 plants</b> (corn, sugarcane): in mesophyll cells, PEP carboxylase (which never binds O_2) fixes CO_2 into a four-carbon acid. It moves to <b>bundle-sheath cells</b>, releases CO_2 at high concentration, and rubisco runs the Calvin cycle there. A separation in <b>space</b>.
• <b>CAM plants</b> (cacti, pineapple): open stomata only at <b>night</b>, store CO_2 as organic acids in vacuoles, and release it to the Calvin cycle during the day with stomata closed. A separation in <b>time</b>.
Most plants, such as wheat and rice, are <b>C_3 plants</b>: their first product is the three-carbon 3PG.
`]]);

D(8,[
['Why and how cells communicate',`
Cells respond to their environment and coordinate with each other using signals (light, temperature, chemicals). Signaling between cells can be:
• <b>Direct intercellular</b>: through gap junctions or plasmodesmata
• <b>Contact-dependent</b>: membrane-bound signals touch receptors on a neighbor (important in development and immunity)
• <b>Autocrine</b>: a cell signals itself
• <b>Paracrine</b>: signals act on nearby cells (growth factors, neurotransmitters at synapses)
• <b>Endocrine</b>: <b>hormones</b> travel in the blood (animals) or the vascular system and air (plants) to distant targets
Every signaling event has three stages: <b>receptor activation</b>, <b>signal transduction</b> and the <b>cellular response</b> (changes in enzyme activity, structural proteins, transport, or gene expression).
`],
['Receptors',`
A signal (<b>ligand</b>) binds its <b>receptor</b> noncovalently and reversibly, changing the receptor's shape. Binding follows from affinity: the dissociation constant K_{d} is the ligand concentration at which half the receptors are occupied; a low K_{d} means high affinity.
Cell-surface receptors (for hydrophilic signals):
• <b>Enzyme-linked receptors</b>: binding activates an enzyme activity, often a kinase. Example: <b>receptor tyrosine kinases</b>.
• <b>G-protein-coupled receptors (GPCRs)</b>: seven transmembrane helices; activate a G protein inside.
• <b>Ligand-gated ion channels</b>: open to let ions through (at synapses).
<b>Intracellular receptors</b> bind hydrophobic signals that cross the membrane, such as steroid hormones. The estrogen receptor, for example, moves to the nucleus and acts as a transcription factor.
`],
['Signal transduction pathways',`
<b>Receptor tyrosine kinase pathway</b> (epidermal growth factor):
• EGF binds two receptors, which <b>dimerize</b> and phosphorylate each other's tyrosines.
• Relay proteins bind, activating <b>Ras</b> (a G protein: active with GTP).
• Ras starts a <b>kinase cascade</b> (Raf → MEK → MAPK).
• MAPK enters the nucleus and activates transcription factors for cell-division genes.
! Mutations that lock Ras in its active, GTP-bound form are found in many cancers: the cell keeps receiving a "divide" signal.
<b>GPCR / cAMP pathway</b> (epinephrine in liver cells):
• Ligand binding makes the G protein swap GDP for GTP; its α subunit separates.
• G_{α} activates <b>adenylyl cyclase</b>, which makes cyclic AMP (<b>cAMP</b>) from ATP.
• cAMP activates <b>protein kinase A</b>, which phosphorylates target proteins: in liver, enzymes that break down glycogen into glucose.
• Other <b>second messengers</b>: IP_3 (releases Ca^{2+} from the ER), DAG and Ca^{2+} itself.
Ex: Why can a tiny amount of epinephrine release a huge amount of glucose?
→ One epinephrine–receptor complex activates many G proteins; each adenylyl cyclase makes many cAMP; each PKA phosphorylates many enzymes.
= Each step multiplies the signal (<b>amplification</b>), so a few hormone molecules mobilize millions of glucose molecules.
Signals are switched off by GTP hydrolysis, <b>phosphodiesterase</b> (breaks down cAMP), and <b>protein phosphatases</b> (remove phosphates). Caffeine inhibits phosphodiesterase, which prolongs cAMP signaling.
`],
['Hormones in multicellular organisms',`
The same hormone can trigger different responses depending on which receptors and relay proteins a cell has. Epinephrine:
• liver cells: break down glycogen and release glucose
• heart muscle: beats faster and harder
• smooth muscle of blood vessels in the gut: constrict, sending blood to the muscles
Plant hormones such as ethylene (fruit ripening) and auxin (growth toward light) work the same way: a receptor, a transduction pathway, and a response.
`],
['Apoptosis',`
<b>Apoptosis</b> is programmed cell death: a cell dismantles itself in an orderly way without spilling contents or causing inflammation. It shapes development (separating fingers in the embryo), removes damaged or infected cells, and protects against cancer.
Main steps: the cell shrinks, its chromatin condenses and DNA is cut into pieces, the membrane forms blebs, and fragments are eaten by phagocytes.
<b>Caspases</b> (proteases) carry it out. Two routes start them:
• <b>Extrinsic pathway</b>: an external death ligand binds a death receptor, activating initiator caspases.
• <b>Intrinsic pathway</b>: internal damage (such as DNA damage) makes mitochondria release <b>cytochrome c</b>, which forms the apoptosome and activates caspases. Bcl-2 family proteins control this release.
Both converge on <b>executioner caspases</b> that cut hundreds of proteins.
`]]);
})();
