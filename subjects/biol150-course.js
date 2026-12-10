// Extra BIOL 150 study material, written in our own words from the course's study guides and exam topics:
// a study-guide checklist per chapter (added as the last in-depth section), more practice questions and terms
// (appended, so saved progress keyed by position is untouched), and optional videos per chapter (c.V).
// Loaded after the other biol150 files.
(()=>{const S=SUBJECTS.find(s=>s.id==='biol150');if(!S)return;
const add=(i,o)=>{const c=S.ch[i];if(!c)return console.assert(false,'biol150-course: no chapter '+i);
  if(o.T)c.T.push(...o.T);if(o.Q)c.Q.push(...o.Q);if(o.V)c.V=o.V;
  c.D=[...(c.D||[]),...(o.D||[]),...(o.goals?[['Study-guide checklist','By the end of this chapter you should be able to:\n'+o.goals.map(g=>'• '+g).join('\n')]]:[])]};

add(1,{goals:[
 'Describe the parts of an atom (protons, neutrons, electrons) and where each is found.',
 'Explain what orbitals and electron shells are.',
 'Use the periodic table to find an element\'s number of valence electrons.',
 'Explain how one element can exist as several isotopes.',
 'Compare ionic, covalent and hydrogen bonds.',
 'Use electronegativity to decide whether a covalent bond is polar or nonpolar.',
 'List the properties of water that make life possible.',
 'Tell hydrophilic from hydrophobic substances and link both to polarity.'],
T:[['Chemical equilibrium','The point at which a reaction\'s forward and reverse rates are equal, so the amounts of reactants and products stop changing.']],
Q:[
 ['Carbon and hydrogen have nearly the same electronegativity. The C–H bonds in a hydrocarbon are…','Nonpolar covalent','Polar covalent','Ionic','Hydrogen bonds','Atoms that pull on shared electrons about equally share them evenly, so the bond is nonpolar.'],
 ['How does soap help wash grease off your hands?','Its nonpolar tails mix into the grease while its polar heads face the water, so the grease is carried off in tiny droplets','It breaks the covalent bonds inside grease molecules','It turns grease molecules into polar molecules','It raises the surface tension of water so grease floats away','Soap is amphipathic: one end dissolves in fat, the other in water.'],
 ['In liquid water, hydrogen bonds form mostly…','Between neighboring water molecules','Inside each water molecule, holding H to O','Only between water and dissolved ions','Nowhere; water has no hydrogen bonds','The O–H bonds within a molecule are polar covalent bonds. Hydrogen bonds are weaker attractions between the H of one molecule and the O of another.'],
 ['Why are valence electrons so important?','They are the electrons that take part in chemical bonds','They set the mass of the atom','They sit in the nucleus and define the element','They decide how many isotopes an element has','An atom\'s outer-shell electrons are the ones shared or transferred when bonds form.'],
 ['Van der Waals forces are each very weak. Why do they still matter in living things?','Many of them acting together can hold molecules or surfaces together, as in protein folding or a gecko clinging to a wall','They become stronger than covalent bonds when molecules touch','They are the bonds that hold each water molecule together','They alone hold the two strands of DNA together','Weak attractions add up when many atoms are close together.'],
 ['Two atoms with very different electronegativities, such as Na and Cl, usually…','Transfer an electron and form an ionic bond','Share electrons equally','Form a hydrogen bond','Form a nonpolar covalent bond','A big electronegativity gap means one atom takes the electron, leaving two oppositely charged ions.']]});

add(2,{goals:[
 'Define an organic molecule.',
 'Recognize the common functional groups.',
 'Explain how dehydration reactions build polymers and hydrolysis breaks them down.',
 'Name the four main classes of macromolecules and compare their structures.',
 'Describe what carbohydrates do in cells.',
 'List the main classes of lipids and what each does.',
 'Give examples of protein functions.',
 'Draw the general structure of an amino acid and show how a peptide bond joins two of them.',
 'Tell a polypeptide from a protein, and describe the four levels of protein structure.',
 'Name the three parts of a nucleotide and compare DNA with RNA.',
 'Explain the role of hydrogen bonds in nucleic acids.'],
T:[['Complementary base pairing','The pairing rule in nucleic acids: A with T (or U in RNA) and G with C, held together by hydrogen bonds.']],
Q:[
 ['What holds the two strands of a DNA double helix to each other?','Hydrogen bonds between complementary bases','Phosphodiester bonds','Peptide bonds','Disulfide bridges','Phosphodiester bonds form the backbone within each strand; the two strands pair through hydrogen bonds.'],
 ['What do proteins, polysaccharides and nucleic acids have in common?','Each is a polymer built from monomers by dehydration reactions','Each monomer contains nitrogen','Each is built from glycerol and fatty acids','Each stores genetic information','All three are made by linking many small subunits and releasing water.'],
 ['What part does water play when a polymer is broken into its monomers?','Water is added to split each bond (hydrolysis)','Water is released as each bond breaks','Water plays no part','Water holds the monomers together with hydrogen bonds','Hydrolysis means "splitting with water", the reverse of dehydration.'],
 ['In a phospholipid bilayer, the hydrophilic heads…','Face the watery fluid inside and outside the cell','Face each other in the middle of the membrane','Are buried with the tails','Point in random directions','The hydrophobic tails hide from water in the interior; the heads face water on both sides.'],
 ['Which bond joins two monosaccharides into a disaccharide?','Glycosidic bond','Peptide bond','Phosphodiester bond','Ester bond to glycerol','Sugars are linked by glycosidic bonds formed by dehydration.'],
 ['Which macromolecule contains peptide bonds?','Proteins','Carbohydrates','Lipids','Nucleic acids','Peptide bonds link amino acids, the monomers of proteins.']]});

add(3,{goals:[
 'Compare the general features of prokaryotic and eukaryotic cells.',
 'Describe the three kinds of cytoskeletal filaments.',
 'Explain how motor proteins use microtubules or actin filaments to move things.',
 'Describe each part of the endomembrane system and tell rough ER from smooth ER.',
 'Describe the structure and job of mitochondria and chloroplasts.',
 'Weigh the evidence for the endosymbiosis theory.',
 'Say which proteins are sorted during translation and which after, and outline both routes.'],
T:[
 ['Co-translational sorting','Sorting in which a ribosome making an ER-bound protein docks on the rough ER, so the protein enters the ER while it is being made. Used for proteins of the ER, Golgi, lysosomes, plasma membrane and for secreted proteins.'],
 ['Post-translational sorting','Sorting in which a protein is finished in the cytosol and then sent to its destination, such as the nucleus, mitochondria, chloroplasts or peroxisomes.'],
 ['Signal recognition particle (SRP)','A particle that binds the ER signal sequence of a growing polypeptide, pauses translation and brings the ribosome to the ER membrane.'],
 ['Plasmodesmata','Channels through plant cell walls that join the cytoplasm of neighboring cells.']],
Q:[
 ['Which proteins are sorted co-translationally into the rough ER?','Proteins headed for the ER, Golgi, lysosomes, plasma membrane or secretion','Proteins headed for mitochondria and chloroplasts','Proteins that stay in the cytosol','Proteins headed for the nucleus','Endomembrane, membrane and secreted proteins enter the ER as they are made; most others are finished in the cytosol first.'],
 ['What does the signal recognition particle (SRP) do?','Binds an ER signal sequence, pauses translation and docks the ribosome on the ER','Cuts introns out of mRNA','Carries amino acids to the ribosome','Pumps finished proteins out of the cell','SRP links the growing protein to the ER membrane so translation can finish there.'],
 ['Which of these is NOT part of the endomembrane system?','Mitochondrion','Golgi apparatus','Lysosome','Smooth ER','Mitochondria make most of their own membrane components and are not connected to the ER and Golgi by vesicle traffic.'],
 ['Mitochondria have their own DNA and ribosomes. Why can\'t they live outside a cell today?','Most of their proteins are now encoded by nuclear genes and imported from the cytosol','They have no membranes','They cannot make ATP','Their DNA is the same as the nuclear DNA','Over evolution most of the original bacterium\'s genes moved to the nucleus.'],
 ['Which observation supports the endosymbiosis theory?','Mitochondria and chloroplasts have circular DNA, bacteria-like ribosomes and divide by fission','They are made by the Golgi apparatus','All prokaryotes contain them','They are wrapped in a single membrane','These features match free-living bacteria, the proposed ancestors of both organelles.'],
 ['Which features do prokaryotic and eukaryotic cells share?','A plasma membrane, cytoplasm, ribosomes and DNA','A nucleus and mitochondria','An endoplasmic reticulum','Membrane-bound organelles','Only eukaryotes have a nucleus and membrane-bound organelles.'],
 ['Which motor protein walks along microtubules toward their plus end?','Kinesin','Myosin','Actin','Tubulin','Kinesins usually move cargo toward the plus end; dyneins toward the minus end; myosins move along actin.']],
V:[['Cytoskeleton structure and function','YTv9ItGd050'],['A day in the life of a motor protein','tMKlPDBRJ1E'],['The nucleus','URUJD5NEXC8']]});

add(4,{goals:[
 'List three important jobs of the plasma membrane.',
 'Describe the fluid-mosaic model of membrane structure.',
 'Predict how changes in lipid makeup affect membrane fluidity.',
 'Compare simple diffusion, facilitated diffusion, passive transport and active transport.',
 'Describe osmosis and how it changes a cell\'s shape.',
 'Name three kinds of membrane proteins.',
 'Explain the difference between primary and secondary active transport.'],
T:[
 ['Liposome','A small artificial vesicle enclosed by a phospholipid bilayer.']],
Q:[
 ['A small nonpolar molecule such as caffeine most likely enters cells by…','Simple diffusion through the bilayer','Facilitated diffusion through a channel','Primary active transport','Exocytosis','Small nonpolar molecules dissolve in the lipid bilayer and cross on their own.'],
 ['A red blood cell is put into a solution far saltier than its cytoplasm. What happens?','Water leaves and the cell shrivels (crenation)','Water enters and the cell bursts','Nothing changes','Its cell wall keeps it from changing','In a hypertonic solution water moves out of the cell by osmosis.'],
 ['What kind of amino acids line the part of a protein that crosses the bilayer?','Nonpolar (hydrophobic) amino acids','Charged amino acids','Polar amino acids','Hydrophilic amino acids','The interior of the bilayer is hydrophobic, so the stretch that crosses it is too.'],
 ['Butter is solid at room temperature and canola oil is liquid. Why?','Butter has more saturated fatty acids, which pack tightly; oil has more unsaturated ones with kinks','Butter has more unsaturated fatty acids','Oil has more cholesterol','Butter has shorter fatty acids','Kinked unsaturated tails cannot pack closely, so they stay fluid, just as in membranes.'],
 ['What does "fluid" mean in the fluid-mosaic model?','Lipids and many proteins can move sideways within the membrane','The membrane is made of liquid water','Lipids flip between the two layers constantly','Proteins dissolve out of the membrane','Lateral movement is fast; flipping across the bilayer is rare.'],
 ['Bacteria moved to a colder place would most likely keep their membranes fluid by…','Using more unsaturated or shorter fatty acid tails','Using more saturated fatty acid tails','Removing their membrane proteins','Making their fatty acid tails longer','Shorter and kinked tails pack less tightly and stay fluid at low temperature.'],
 ['A membrane lets water and small ions through. Side A holds pure water and side B holds 5% NaCl. Which way do things move?','Water moves from A to B; Na<sup>+</sup> and Cl<sup>−</sup> move from B to A','Water moves from B to A; the ions stay put','Only the ions move','Nothing moves','Each substance moves down its own concentration gradient.']],
V:[['Membrane fluidity','wnBTZ02wnAE'],['Electrochemical gradients','wbWL2wfvsM8'],['Cell membrane transport','AcrqIxt8am8'],['Diffusion and osmosis','PRi6uHDKeW4']]});

add(5,{goals:[
 'Define energy and tell potential energy from kinetic energy.',
 'Apply the first and second laws of thermodynamics to metabolism.',
 'Tell exergonic from endergonic reactions using ΔG.',
 'Explain how cells use ATP to drive endergonic reactions.',
 'Tell catabolic from anabolic reactions.',
 'Explain how enzymes speed up reactions, and why they are specific.',
 'Compare competitive and noncompetitive (allosteric) inhibition.'],
T:[
 ['Autotroph','An organism that makes its own organic molecules from inorganic carbon, using light (photoautotroph) or chemical energy (chemoautotroph).'],
 ['Heterotroph','An organism that must get organic molecules by eating other organisms or their products.']],
Q:[
 ['A compound slows an enzyme, but adding more substrate restores the normal rate. The compound is most likely…','A competitive inhibitor that binds the active site','An allosteric activator','An allosteric inhibitor','A second enzyme','When substrate and inhibitor compete for the same site, flooding the reaction with substrate wins.'],
 ['Why does ATP hold more potential energy than ADP?','ATP has a third phosphate; packing three negative phosphates together stores energy that is released when one is removed','ATP contains deoxyribose and ADP contains ribose','ATP contains adenine and ADP does not','ATP has only one phosphate group','Hydrolyzing the last phosphate relieves the repulsion and releases free energy.'],
 ['Which is an example of kinetic energy?','A contracting muscle','A glucose molecule in a leaf','Starch stored in a potato','Fat stored in a seed','Kinetic energy is energy of motion; the others are stored chemical (potential) energy.'],
 ['How does a noncompetitive (allosteric) inhibitor differ from a competitive one?','It binds a site other than the active site and changes the enzyme\'s shape, so extra substrate cannot undo it','It binds the active site directly','It speeds the reaction up','It is used up in the reaction','Because it does not compete for the active site, adding substrate does not help.'],
 ['Which describes the ATP cycle?','Catabolic reactions release energy that makes ATP from ADP and P<sub>i</sub>; ATP hydrolysis then powers anabolic reactions','Anabolic reactions make ATP; catabolic reactions use it','ATP is made only by anabolism and never broken down','ATP is used up and must be eaten in food','Breaking molecules down charges ATP; building molecules spends it.'],
 ['The second law of thermodynamics says that in every energy transfer…','Some energy becomes heat and the entropy of the universe increases','Energy is created','Energy is destroyed','Entropy always decreases','No transfer is 100% efficient; disorder overall goes up.']],
V:[['Gibbs free energy','huKBuShAa1w'],['Redox reactions','5rtJdjas-mY'],['Entropy','ZsY4WcQOrfk'],['Enzymes','rlH1ym916Fo'],['Enzyme inhibition','99Xlu3pTQ0s']]});

add(6,{goals:[
 'Name the four pathways that break glucose down to CO<sub>2</sub> and water, and say where in the cell each happens.',
 'Give the inputs and outputs of each pathway.',
 'Describe the two ways cells make ATP: substrate-level and oxidative phosphorylation.',
 'Explain oxidation and reduction in terms of electrons.',
 'Outline the three phases of glycolysis and its net products.',
 'Give the products of pyruvate breakdown and of one turn of the citric acid cycle, and explain what makes it a cycle.',
 'Explain how the electron transport chain builds an H<sup>+</sup> gradient and how ATP synthase uses it.'],
T:[
 ['Coenzyme A (CoA)','A carrier molecule that picks up the two-carbon acetyl group from pyruvate, forming acetyl CoA.'],
 ['Cristae','The folds of the inner mitochondrial membrane, which hold the electron transport chain and ATP synthase.'],
 ['Amphibolic pathway','A pathway, such as the citric acid cycle, that serves both breakdown (catabolism) and building (anabolism).'],
 ['Coenzyme Q (ubiquinone)','A small lipid-soluble electron carrier in the inner membrane that passes electrons from complexes I and II to complex III.'],
 ['Cytochrome c','A small protein on the outer face of the inner membrane that carries electrons from complex III to complex IV.']],
Q:[
 ['In which two stages of cellular respiration is ATP made by substrate-level phosphorylation?','Glycolysis and the citric acid cycle','Pyruvate breakdown and oxidative phosphorylation','Only the electron transport chain','Glycolysis and pyruvate breakdown','In both, an enzyme moves a phosphate from a substrate straight onto ADP.'],
 ['Why does glycolysis spend 2 ATP at the start?','To add phosphates that trap glucose in the cell and prime it to be split','To pay for taking in oxygen','To make NADH directly','Because glucose is too small to split','The preparatory phase invests 2 ATP; the payoff phase makes 4, for a net gain of 2.'],
 ['If no oxygen is available, which part of respiration stops first?','The electron transport chain, because it has no final electron acceptor','Glycolysis in the cytosol','The uptake of glucose','ATP hydrolysis','Without O<sub>2</sub> electrons back up in the chain, so oxidative phosphorylation stops; cells must ferment to keep glycolysis going.'],
 ['What would happen if a cell ran out of oxaloacetate?','Acetyl CoA could not enter the citric acid cycle, so the cycle would stop','Glycolysis would stop immediately','More ATP would be made','Pyruvate would be made into glucose','Acetyl CoA joins oxaloacetate to form citrate; the cycle regenerates oxaloacetate each turn.'],
 ['Where is most of the ATP from one glucose made?','By ATP synthase in the inner mitochondrial membrane','In the cytosol during glycolysis','In the matrix by the citric acid cycle','In the outer mitochondrial membrane','Oxidative phosphorylation makes most of the ATP; glycolysis and the citric acid cycle make only 2 each.'],
 ['How does the electron transport chain build an H<sup>+</sup> gradient?','Energy from electrons moving along complexes I, III and IV pumps H<sup>+</sup> from the matrix into the intermembrane space','ATP synthase pumps H<sup>+</sup> out using ATP','H<sup>+</sup> leaks in through the outer membrane','Glycolysis releases H<sup>+</sup> into the matrix','The gradient then flows back through ATP synthase, powering ATP production.'],
 ['In C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6O<sub>2</sub> → 6CO<sub>2</sub> + 6H<sub>2</sub>O, what is oxidized and what is reduced?','Glucose is oxidized to CO<sub>2</sub>; oxygen is reduced to water','Oxygen is oxidized; glucose is reduced','Water is oxidized; CO<sub>2</sub> is reduced','Nothing; no electrons move','Glucose loses electrons (and H) while oxygen gains them.']],
V:[['Respiration','2f7YwCtHcgk'],['Cellular respiration','Gh2P5CmCC0M'],['ATP synthase','CSrtewCJbpg']]});

add(7,{goals:[
 'Write the overall equation for photosynthesis and relate it to cellular respiration.',
 'Describe the structure of a chloroplast.',
 'Compare the light reactions with the Calvin cycle, including where each takes place.',
 'Describe the basic properties of light and how pigments absorb it.',
 'Outline how photosystems II and I make O<sub>2</sub>, ATP and NADPH.',
 'Explain how ATP is made in the chloroplast.',
 'Outline the three phases of the Calvin cycle.'],
D:[['Calvin cycle by the numbers',`For every <b>3 CO_2</b> that enter the cycle:
• <b>Fixation</b>: rubisco joins each CO_2 to RuBP (5 carbons). The unstable 6-carbon product splits at once, giving 6 molecules of 3-phosphoglycerate.
• <b>Reduction</b>: 6 ATP and 6 NADPH turn those into 6 G3P. ATP adds a phosphate first; NADPH then supplies the electrons.
• <b>Regeneration</b>: 5 of the 6 G3P are rearranged, using 3 more ATP, back into 3 RuBP. Only 1 G3P leaves as the net gain.
One G3P therefore costs 9 ATP and 6 NADPH. A glucose (6 carbons) needs two G3P: 6 turns of the cycle, 18 ATP and 12 NADPH.
! The direct product of the Calvin cycle is G3P, not glucose. It is the same 3-carbon sugar made when glycolysis splits glucose.`]],
T:[
 ['3-Phosphoglycerate (3PG)','The three-carbon molecule formed when rubisco adds CO<sub>2</sub> to RuBP; two form for each CO<sub>2</sub> fixed.'],
 ['RuBP (ribulose bisphosphate)','The five-carbon sugar that accepts CO<sub>2</sub> in the first step of the Calvin cycle and is rebuilt at the end.'],
 ['Antenna complex','Pigment molecules around a reaction center that absorb light and pass the energy inward.'],
 ['Grana','Stacks of thylakoids inside a chloroplast.']],
Q:[
 ['In photosynthesis, what is oxidized and what is reduced?','Water is oxidized to O<sub>2</sub>; CO<sub>2</sub> is reduced to sugar','CO<sub>2</sub> is oxidized; water is reduced','Glucose is oxidized; O<sub>2</sub> is reduced','Nothing; no electrons move','Electrons stripped from water end up, through NADPH, in sugar: the reverse of respiration.'],
 ['Where are chlorophyll and the other pigments, and what do they do?','In the thylakoid membranes, absorbing light energy','In the stroma, fixing CO<sub>2</sub>','In the outer membrane, making glucose','In the cytosol, storing starch','Pigments sit in the photosystems in the thylakoid membranes.'],
 ['A chemical blocks photosystem II. What follows?','Water is not split, so O<sub>2</sub>, the H<sup>+</sup> gradient, ATP and NADPH all fall and the Calvin cycle slows','Only the Calvin cycle stops; the light reactions carry on','More NADPH is made','Nothing, since photosystem I takes over completely','PSII is where electrons enter the chain from water; without it the linear flow stops.'],
 ['How many turns of the Calvin cycle make the carbon for one glucose?','Six, fixing one CO<sub>2</sub> each','One','Three','Twelve','Glucose has six carbons, and each turn fixes one.'],
 ['Why is there oxygen in Earth\'s atmosphere?','Photosynthetic organisms release it when they split water','Cellular respiration releases it','Sunlight breaks CO<sub>2</sub> apart','Volcanoes give it off','The O<sub>2</sub> comes from water, not from CO<sub>2</sub>.'],
 ['Respiration and photosynthesis both build an H<sup>+</sup> gradient. What is it for?','Driving ATP synthase to make ATP','Splitting water','Fixing CO<sub>2</sub>','Moving glucose out of the cell','In both organelles, H<sup>+</sup> flowing back through ATP synthase powers ATP production.']],
V:[['Photosynthesis (part 1)','g78utcLQrJ4'],['Photosynthesis (part 2)','sQK3Yr4Sc_k'],['The Calvin cycle (part 1)','dAF5FngVa7A'],['The Calvin cycle (part 2)','0UzMaoaXKaM'],['A photosynthesis song','xMSNBlCX8LA']]});

add(8,{goals:[
 'Give the two general reasons cells signal: responding to the environment and talking to other cells.',
 'Compare the ways cells signal based on distance: direct contact, autocrine, paracrine, synaptic and endocrine.',
 'Outline the three stages of cell signaling: receptor activation, signal transduction and cellular response.',
 'Compare ligand-gated ion channels, receptor kinases and G-protein-coupled receptors.',
 'Describe intracellular receptors, using the estrogen receptor as an example.',
 'Explain why a cell\'s response depends on the genes it expresses.',
 'Trace the receptor tyrosine kinase and GPCR pathways to a response, and explain second messengers such as cAMP.'],
T:[
 ['Quorum sensing','Bacteria detecting their own population density through a signal they release, so they act together once their numbers are high.'],
 ['Direct (juxtacrine) signaling','Signaling between cells in contact, through gap junctions or signals held on the cell surface.'],
 ['Synaptic signaling','A nerve cell releasing a neurotransmitter across a synapse to a neighboring cell.'],
 ['Ligand-gated ion channel','A receptor that opens a channel for ions when its ligand binds.'],
 ['Intracellular receptor','A receptor inside the cell, such as the estrogen receptor, for signals that cross the membrane; it often acts on genes directly.']],
Q:[
 ['Which order describes cell signaling?','Receptor activation → signal transduction → cellular response','Cellular response → receptor activation → signal transduction','Signal transduction → receptor activation → cellular response','Receptor activation → cellular response → signal transduction','The signal binds a receptor, the message is relayed inside, then the cell responds.'],
 ['A cell with all its surface proteins removed still responds to a signal. The signal is most likely…','A small hydrophobic molecule, such as a steroid, that binds a receptor inside the cell','A large protein hormone','A neurotransmitter that opens an ion channel','A ligand for a receptor tyrosine kinase','Only signals that can cross the membrane can reach intracellular receptors.'],
 ['Which statement about G proteins is true?','They are active with GTP bound and switch themselves off by hydrolyzing it to GDP','They are active with GDP bound','They make cAMP directly from ATP on their own','They span the membrane seven times','The GPCR swaps GDP for GTP; the G protein\'s own GTPase activity ends the signal.'],
 ['After a meal, the pancreas releases insulin, which travels in the blood to muscle cells. This is…','Endocrine signaling','Paracrine signaling','Autocrine signaling','Direct signaling','Hormones carried in the blood to distant cells are endocrine signals.'],
 ['Why can two cell types respond differently to the same hormone?','They express different receptors and different signaling and response proteins','The hormone changes shape between them','One cell type has no DNA','Hormones only work on one cell type','A response depends on which genes each cell expresses.'],
 ['How is a signaling pathway switched off?','The ligand leaves the receptor, and enzymes such as phosphatases and phosphodiesterase reverse each step','The cell divides','It never is; receptors stay on','More ligand is added','Termination lets the cell respond again to new signals.']],
V:[['Receptors in under five minutes','i7_VTkhR3UI'],['G-protein-linked receptors','Glu_T6DQuLU'],['Cell signaling (full length)','89W6uACEb7M'],['Signal transduction pathways','qOVkedxDqQo'],['Receptor kinases','D4QXR8Exzjo']]});

add(10,{goals:[
 'Explain the experiments that showed DNA is the genetic material.',
 'Describe nucleotides, a DNA strand and the double helix, and compare DNA with RNA.',
 'Explain what Franklin, Chargaff, and Watson and Crick each contributed.',
 'Interpret the Meselson–Stahl experiment and explain semiconservative replication using the AT/GC rule.',
 'Describe how replication starts at an origin of replication.',
 'Give the job of helicase, topoisomerase, single-strand binding protein, primase, DNA polymerase and ligase.',
 'Compare leading- and lagging-strand synthesis.',
 'Describe eukaryotic chromosome structure, telomeres and telomerase.'],
T:[
 ['Topoisomerase','An enzyme that relieves the over-twisting (supercoiling) of DNA ahead of the replication fork.'],
 ['Single-strand binding protein','A protein that coats separated DNA strands so they do not pair up again before they are copied.'],
 ['Proofreading','DNA polymerase removing a wrongly paired nucleotide just after adding it, using its 3′→5′ exonuclease activity.']],
Q:[
 ['Chargaff measured the bases in DNA from many species and found that…','The amount of A equals T, and the amount of G equals C','All four bases are always equal','A equals G, and T equals C','The base amounts are random','These ratios became the AT/GC base-pairing rule.'],
 ['Rosalind Franklin\'s X-ray images of DNA showed that…','DNA is a helix with a regular, repeating structure','DNA is made of amino acids','A pairs with T','DNA replicates semiconservatively','Her images gave Watson and Crick the helix dimensions.'],
 ['Bacteria grown in heavy <sup>15</sup>N were moved to <sup>14</sup>N for one round of replication. All the DNA had intermediate density. Which model did this rule out?','Conservative replication','Semiconservative replication','Dispersive replication','None of them','A conservative model would give one heavy and one light band, not a single intermediate band.'],
 ['DNA polymerase can only build 5′→3′, yet the strands are antiparallel. How are both copied?','One strand is made continuously toward the fork; the other in short Okazaki fragments away from it','Each strand uses a different polymerase that runs 3′→5′','Only one strand is copied','The helix turns around halfway','That is the difference between the leading and lagging strands.'],
 ['What would happen without DNA ligase?','Okazaki fragments on the lagging strand could not be joined','Helicase could not unwind DNA','No primers would be made','Replication would be faster','Ligase seals the gaps in the sugar-phosphate backbone.'],
 ['Does RNA take part in DNA replication?','Yes: primase makes short RNA primers that DNA polymerase extends','No, never','Yes: RNA replaces the lagging strand','Yes: RNA unwinds the helix','DNA polymerase cannot start a strand from nothing, so it needs a primer.'],
 ['How is telomerase linked to aging?','Most body cells make little telomerase, so telomeres shorten each division and limit how often cells can divide','Telomerase causes mutations as we age','Telomeres get longer with age','Telomerase only works in old cells','Germ cells and many cancer cells keep telomerase active.']],
V:[['DNA structure and replication','8kK2zwjRV0M'],['DNA replication in 3D','TNKWgcFPHqw']]});

add(11,{goals:[
 'Give a molecular definition of a gene and state the central dogma.',
 'Describe the three stages of transcription and compare them in bacteria and eukaryotes.',
 'Explain why genes on one chromosome can be transcribed in different directions.',
 'Write the mRNA made from a DNA template strand.',
 'Describe the three ways eukaryotic pre-mRNA is modified: 5′ cap, poly-A tail and splicing.',
 'Explain how the genetic code links codons to amino acids, and why it is redundant.',
 'Describe tRNA, aminoacyl-tRNA synthetases and ribosomes.',
 'Translate an mRNA and describe the three stages of translation.',
 'Explain how alternative splicing makes more than one protein from a gene.'],
T:[
 ['Polycistronic mRNA','One mRNA carrying the code for several proteins; common in bacteria.'],
 ['Initiation factors','Proteins that help bring the ribosome, the mRNA and the first tRNA together at the start codon.'],
 ['Elongation factors','Proteins that deliver charged tRNAs to the A site and help move the ribosome along the mRNA.'],
 ['TATA box','A DNA sequence in many eukaryotic promoters where the general transcription factors start to assemble.'],
 ['Reading frame','The grouping of mRNA bases into codons, set by the start codon.'],
 ['A, P and E sites','The three tRNA sites of a ribosome: A takes in charged tRNA, P holds the tRNA with the growing chain, E is where the empty tRNA leaves.']],
Q:[
 ['A template strand reads 5′-ACTTTCAGCGAT-3′. What RNA is made from it, written 5′→3′?','5′-AUCGCUGAAAGU-3′','5′-UGAAAGUCGCUA-3′','5′-ACUUUCAGCGAU-3′','5′-UAGCGACUUUCA-3′','The RNA is complementary and antiparallel, so read the template from its 3′ end and pair each base (A→U, T→A, G→C, C→G).'],
 ['If a poly-A tail were not added to an mRNA, the mRNA would…','Break down quickly and be exported and translated poorly','Be translated forever','Lose its introns','Stay double-stranded','The tail protects the mRNA and helps it leave the nucleus and start translation.'],
 ['What happens to a tRNA after it leaves the ribosome empty?','An aminoacyl-tRNA synthetase loads it with its amino acid again','It is broken down at once','It becomes mRNA','It moves into the nucleus for good','tRNAs are reused many times.'],
 ['In which direction does the ribosome read mRNA?','5′ to 3′','3′ to 5′','Either way','From the poly-A tail inward','The ribosome starts near the 5′ cap and moves toward the 3′ end.'],
 ['Why are there 64 codons for only 20 amino acids?','Four bases read three at a time give 4×4×4 = 64 combinations, so most amino acids have several codons','Each amino acid needs exactly three codons','Each codon codes for three amino acids','Only 20 codons are used; the rest are random','The code is redundant (degenerate), which buffers some mutations.'],
 ['Ribosomes on the rough ER would finish making which protein?','A protein that will be secreted from the cell','An enzyme of glycolysis that stays in the cytosol','A protein of the mitochondrial matrix','A histone for the nucleus','Secreted and endomembrane proteins are made on ER-bound ribosomes.'],
 ['Which is a difference between bacterial and eukaryotic gene expression?','In bacteria translation can begin while transcription is still going; in eukaryotes mRNA is processed in the nucleus first','Bacteria have no ribosomes','Eukaryotes do not use mRNA','Bacteria splice introns out of most genes','Without a nucleus, bacterial transcription and translation are coupled.']],
V:[['DNA transcription (basics)','5MfSYnItYvg'],['From DNA to RNA','DKgJPhvCDU8'],['From DNA to protein','bKIpDtJdK8Q'],['Protein synthesis (translation)','kmrUzDYAmEI'],['Rough ER and protein translocation','HUY3dSSthfE'],['Protein trafficking','PlRZtrSSiwY']]});

add(14,{goals:[
 'List ways a mutation can change a polypeptide: silent, missense, nonsense and frameshift.',
 'Give examples of mutations that cause human genetic diseases.',
 'Compare mutations in somatic cells with those in germ-line cells.',
 'Describe the main DNA repair systems.',
 'Outline how cancer develops in steps.',
 'Explain what proto-oncogenes do and how they become oncogenes.',
 'Give the two general jobs of tumor-suppressor proteins, such as p53.'],
T:[
 ['Benign tumor','A tumor that stays in one place and does not invade other tissues.'],
 ['Malignant tumor','A tumor whose cells invade nearby tissue and can spread (metastasize).'],
 ['p53','A tumor-suppressor protein that senses DNA damage, pauses the cell cycle for repair, and triggers apoptosis if the damage is too great.'],
 ['Carcinogen','An agent that causes cancer, usually by causing mutations.']],
Q:[
 ['Which kind of point mutation usually disturbs a gene\'s function the least?','A silent mutation','A nonsense mutation near the start','A one-base deletion','A one-base insertion','A silent change still codes for the same amino acid.'],
 ['Why do insertions and deletions cause frameshifts, but substitutions do not?','Adding or removing a base shifts every codon after it; a substitution changes just one codon','Substitutions change every codon','Insertions never change the protein','Deletions only affect introns','Codons are read in fixed groups of three from the start codon.'],
 ['A mutation arises in a skin cell, and another in a cell that makes sperm. Which can be inherited by offspring?','Only the mutation in the sperm-making (germ-line) cell','Only the skin-cell mutation','Both','Neither','Somatic mutations affect only the individual; germ-line mutations can pass on.'],
 ['Are all mutations harmful?','No: most are neutral, a few help, and they supply the variation evolution acts on','Yes, every mutation causes disease','Yes, but only in somatic cells','No, mutations never change proteins','Harmful, neutral and beneficial mutations all occur.'],
 ['When is a cancer called metastatic?','When its cells spread from the original tumor to other parts of the body','When it first forms','When it is benign','When it stops growing','Metastasis is the spread of malignant cells.'],
 ['Why is a working p53 gene so important for preventing cancer?','It stops damaged cells from dividing and triggers apoptosis if repair fails','It speeds up cell division','It repairs every mutation by itself','It makes cells immortal','Losing p53 lets cells with damaged DNA keep dividing.'],
 ['A mutation in noncoding DNA between genes most often…','Has little or no effect','Always causes cancer','Changes every protein in the cell','Creates a new chromosome','Much of the genome does not code for proteins, so changes there are often neutral.']],
V:[['Why is it so hard to cure cancer?','h2rR77VsF5c']]});

add(15,{goals:[
 'Describe the phases of the eukaryotic cell cycle.',
 'Explain how cyclins and cyclin-dependent kinases move a cell through the cycle.',
 'Describe what each cell-cycle checkpoint checks.',
 'Explain how replication produces sister chromatids.',
 'Describe the mitotic spindle and the events of each phase of mitosis.',
 'Describe synapsis and crossing over, and the phases of meiosis.',
 'Compare mitosis and meiosis, and give an advantage of sexual reproduction.',
 'Tell apart diploid-dominant, haploid-dominant and alternation-of-generations life cycles.'],
T:[
 ['G<sub>1</sub> phase','The first growth phase of interphase, before DNA is replicated.'],
 ['G<sub>2</sub> phase','The growth phase after DNA replication, when the cell gets ready for mitosis.'],
 ['G<sub>0</sub> phase','A non-dividing state a cell can enter by leaving G<sub>1</sub>.'],
 ['Kinetochore','A protein complex on each centromere where spindle microtubules attach.'],
 ['Centrosome','The main microtubule-organizing center in animal cells; it duplicates and forms the two spindle poles.'],
 ['Bivalent','A pair of synapsed homologous chromosomes (four chromatids) in prophase I.'],
 ['Chiasma','A visible point where crossing over has happened between homologous chromatids.'],
 ['Alternation of generations','A life cycle with both a multicellular diploid stage and a multicellular haploid stage, as in plants.'],
 ['Cyclin-dependent kinase (cdk)','A kinase that is active only when bound to a cyclin; it phosphorylates proteins that push the cell into the next phase.']],
Q:[
 ['Which order of cell-cycle phases is correct?','G<sub>1</sub> → S → G<sub>2</sub> → M','S → G<sub>1</sub> → G<sub>2</sub> → M','G<sub>1</sub> → G<sub>2</sub> → S → M','M → S → G<sub>1</sub> → G<sub>2</sub>','Growth, DNA synthesis, more growth, then division.'],
 ['Which checkpoint makes sure all the DNA has been replicated before division?','The G<sub>2</sub> checkpoint','The G<sub>1</sub> checkpoint','The metaphase checkpoint','There is no such checkpoint','At G<sub>2</sub> the cell checks that replication is complete and the DNA is undamaged.'],
 ['How are mitosis and meiosis II alike?','In both, sister chromatids separate','In both, homologous chromosomes pair up','Both make four diploid cells','Both include crossing over','Meiosis II works like a mitotic division of a haploid cell.'],
 ['Which events in meiosis increase genetic variation in gametes?','Crossing over and the independent assortment of homologs','DNA replication and cytokinesis','Sister chromatids separating in meiosis II','Spindle formation','Both reshuffle which alleles end up together.'],
 ['Why is DNA not condensed during interphase?','Genes must stay accessible to be transcribed and replicated','Condensing would destroy DNA','The cell has no histones then','DNA is only in the nucleolus then','Chromosomes condense only for division, to be moved safely.'],
 ['Metaphase of mitosis is most like which stage of meiosis?','Metaphase II, because chromosomes line up singly','Metaphase I, because homologs line up in pairs','Prophase I','Telophase I','In metaphase I bivalents line up; in mitosis and metaphase II single chromosomes do.'],
 ['What is an advantage of sexual reproduction?','Offspring are genetically varied, which helps populations adapt to change','Offspring are identical to the parent','It needs only one parent','It is faster than asexual reproduction','Variation gives natural selection more to work with.']],
V:[['Mitosis','f-ldPgEfAHI'],['Chromosomes and karyotypes','mBq1ULWJp_M'],['Meiosis','VzDMG7ke69g']]});

add(16,{goals:[
 'Describe Mendel\'s pea experiments and what they showed about inheritance.',
 'Define allele, tell dominant from recessive, and tell genotype from phenotype.',
 'Predict crosses with a Punnett square.',
 'State the laws of segregation and independent assortment, and link each to meiosis.',
 'Calculate inheritance probabilities with the product and sum rules.',
 'Explain X-linked inheritance and why X-linked recessive traits show up more in males.',
 'Relate dominant and recessive traits to protein function.',
 'Describe pleiotropy, incomplete dominance, codominance, polygenic traits and the role of the environment.'],
T:[
 ['True-breeding','A line that always gives offspring with the same trait when bred among itself (homozygous).'],
 ['F<sub>1</sub> generation','The first generation of offspring from crossing two parent (P) lines.'],
 ['F<sub>2</sub> generation','The offspring of F<sub>1</sub> individuals crossed with each other.'],
 ['Reciprocal cross','A pair of crosses that swaps which parent has which trait, to test whether the parent\'s sex matters.'],
 ['Sum rule','The chance that one of two mutually exclusive outcomes happens is the sum of their separate chances.'],
 ['Pleiotropy','One gene affecting several different traits.'],
 ['Polygenic trait','A trait shaped by many genes, such as height, so it varies smoothly across a range.'],
 ['Blending inheritance','The disproven idea that offspring traits are a permanent mix of the parents\' traits.']],
Q:[
 ['Freckles (F) are dominant to no freckles (f). An Ff parent has children with an ff parent. What fraction of the children are expected to have no freckles?','1/2','1/4','3/4','None','Ff × ff gives Ff and ff in equal numbers.'],
 ['A tall Tt plant is crossed with a dwarf tt plant. What phenotype ratio is expected?','1 tall : 1 dwarf','3 tall : 1 dwarf','All tall','1 : 2 : 1','This is a testcross; half the offspring get the T allele.'],
 ['Why are X-linked recessive traits more common in males?','Males have one X, so a single recessive allele is enough to show the trait','Males have two X chromosomes','The Y chromosome carries the dominant allele','Females cannot inherit X-linked alleles','Females usually need two copies, one on each X.'],
 ['Human height varies smoothly from short to tall because…','It is polygenic and also shaped by the environment','It is controlled by one dominant allele','It shows codominance','It is X-linked','Many genes, each with a small effect, plus nutrition and health, give a continuous range.'],
 ['Which observation argues against blending inheritance?','A trait hidden in the F<sub>1</sub> generation reappears unchanged in the F<sub>2</sub>','F<sub>1</sub> plants look like one parent','All offspring are identical','Traits never change','If traits blended, the hidden trait could not come back intact.'],
 ['Can two individuals have the same phenotype but different genotypes?','Yes: AA and Aa both show the dominant trait','No, never','Only if they are clones','Only for X-linked traits','A dominant allele hides the recessive one in a heterozygote.'],
 ['Two Aa parents have two children. What is the chance both are aa?','1/16','1/4','1/8','1/2','Each child has a 1/4 chance; by the product rule, 1/4 × 1/4 = 1/16.'],
 ['Which event of meiosis explains the law of segregation?','Homologous chromosomes, carrying the two alleles, separate into different cells in anaphase I','Sister chromatids separate in mitosis','DNA is replicated in S phase','The spindle forms','Each gamete gets one homolog, and so one allele, of each gene.']],
V:[['Mendelian genetics','NWqgZUnJdAY'],['Genetics (part 2)','NR3779ef9yQ']]});

// Study habits shared on the course page, shown on the Biology subject page
S.tips={h:'Study smarter',p:[
 'Test yourself instead of rereading. Pulling an answer out of memory strengthens it far more than looking at notes again; the Quiz, Type it and Guided path modes are built for this.',
 'Space your study out. Short sessions over several days beat one long session the night before.',
 'Make flashcards that ask a question, cover one idea each, and make you explain in your own words.',
 'Draw concept maps: write the key terms and link them with labeled arrows that say how they relate.',
 'The Learning Scientists site (learningscientists.org) has concrete examples of these techniques.'],
 V:[['Studying less, studying smart','V2_2UGeGL9M'],['How not to take notes','CeEZJPJO474'],['Making effective flashcards (1)','gKIl-o6b1C0'],['Making effective flashcards (2)','mzCEJVtED0U'],['Using and creating concept maps','8XGQGhli0I0']]};

// self-check: every new question is complete and unique within its chapter, every term unique
console.assert(S.ch.every(c=>c.Q.every(q=>q.length===6&&q.every(x=>typeof x==='string'&&x))&&new Set(c.Q.map(q=>q[0])).size===c.Q.length&&new Set(c.T.map(t=>t[0].toLowerCase())).size===c.T.length&&(c.V||[]).every(v=>/^[\w-]{11}$/.test(v[1]))),'biol150-course self-check');
})();
