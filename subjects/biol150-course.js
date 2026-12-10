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
 ["Which of these bonds is the most polar?","O–H","C–H","C–C","H–H","Oxygen is far more electronegative than hydrogen; C–H, C–C and H–H share electrons about evenly."],
 ["Dish detergent lifts cooking oil off a pan. How does it work?","Its nonpolar end mixes into the oil and its polar end faces the water, so the oil is carried off in tiny droplets","It breaks the covalent bonds inside the oil","It turns the oil into a polar substance","It raises the surface tension of the water","Detergents are amphipathic: one end dissolves in fat, the other in water."],
 ["In liquid water, hydrogen bonds form mostly…","Between neighboring water molecules","Inside each water molecule, holding H to O","Only between water and dissolved ions","Nowhere; water has no hydrogen bonds","The O–H bonds within a molecule are polar covalent bonds. Hydrogen bonds are weaker attractions between the H of one molecule and the O of another."],
 ["Which electrons decide how an atom bonds with other atoms?","Its outermost (valence) electrons","The electrons closest to the nucleus","All electrons equally","None; protons decide bonding","Valence electrons are the ones shared or transferred when bonds form."],
 ["A single van der Waals attraction is tiny. How can these attractions still hold things together?","Many of them acting at once add up, as when a protein folds or a gecko clings to glass","They grow stronger than covalent bonds at close range","They are the bonds inside each water molecule","They alone hold DNA strands together","Weak attractions become significant when many atoms are close together."],
 ["Two atoms with very different electronegativities, such as K and Cl, usually…","Transfer an electron and form an ionic bond","Share electrons equally","Form a hydrogen bond","Form a nonpolar covalent bond","A big electronegativity gap means one atom takes the electron, leaving two oppositely charged ions."]]});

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
 ["When DNA is unzipped for copying, which bonds break?","Hydrogen bonds between paired bases","Phosphodiester bonds in the backbone","Peptide bonds","Glycosidic bonds between sugars","The backbones stay intact; only the base pairs come apart."],
 ["Starch, a protein and a DNA molecule are all…","Polymers built from monomers joined by dehydration reactions","Made from glycerol and fatty acids","Carriers of genetic information","Made only of carbon and hydrogen","All three are long chains of small subunits linked with the loss of water."],
 ["A hydrolysis reaction…","Uses water to split a polymer into smaller pieces","Releases water as it joins monomers","Happens only in lipids","Makes new peptide bonds","Hydrolysis means splitting with water, the reverse of dehydration."],
 ["Why do phospholipids form a bilayer in water?","Their hydrophobic tails avoid water while their hydrophilic heads face it","Their heads repel each other","Their tails are charged","They are held together by covalent bonds between molecules","Two sheets with tails inward keep the tails away from water on both sides."],
 ["Which bond joins two monosaccharides into a disaccharide?","Glycosidic bond","Peptide bond","Phosphodiester bond","Ester bond to glycerol","Sugars are linked by glycosidic bonds formed by dehydration."],
 ["A peptide bond links…","The carboxyl group of one amino acid to the amino group of the next","Two sugars","A phosphate to a sugar","Two fatty acids","Forming a peptide bond releases a water molecule."]]});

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
 ["Which organelle is part of the endomembrane system, exchanging material with the Golgi through vesicles?","Lysosome","Mitochondrion","Chloroplast","Ribosome","Ribosomes have no membrane, and mitochondria and chloroplasts are not linked to the ER and Golgi by vesicle traffic."],
 ["Why could a mitochondrion taken out of a cell not keep living and dividing?","Most of its proteins are encoded by nuclear genes and must be imported from the cytosol","It has no DNA at all","It cannot make ATP","It has no membranes","Over evolution most of the ancestral bacterium's genes moved to the nucleus."],
 ["Which observation supports the endosymbiosis theory?","Mitochondria and chloroplasts have circular DNA, bacteria-like ribosomes and divide by fission","They are made by the Golgi apparatus","All prokaryotes contain them","They are wrapped in a single membrane","These features match free-living bacteria, the proposed ancestors of both organelles."],
 ["A bacterium and a yeast cell both have…","Ribosomes and a plasma membrane","A nucleus","Mitochondria","An endoplasmic reticulum","Only eukaryotes such as yeast have a nucleus and membrane-bound organelles."],
 ["What does the signal recognition particle (SRP) do?","Binds an ER signal sequence, pauses translation and docks the ribosome on the ER","Cuts introns out of mRNA","Carries amino acids to the ribosome","Pumps finished proteins out of the cell","SRP links the growing protein to the ER membrane so translation can finish there."],
 ["Which proteins are sorted co-translationally into the rough ER?","Proteins headed for the ER, Golgi, lysosomes, plasma membrane or secretion","Proteins headed for mitochondria and chloroplasts","Proteins that stay in the cytosol","Proteins headed for the nucleus","Endomembrane, membrane and secreted proteins enter the ER as they are made; most others are finished in the cytosol first."],
 ["Which motor protein walks along microtubules toward their plus end?","Kinesin","Myosin","Actin","Tubulin","Kinesins usually move cargo toward the plus end; dyneins toward the minus end; myosins move along actin."]],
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
 ["Oxygen gas gets into a red blood cell mainly by…","Simple diffusion through the bilayer","Facilitated diffusion through a channel","Primary active transport","Endocytosis","O<sub>2</sub> is small and nonpolar, so it crosses the lipid bilayer on its own."],
 ["A plant cell is placed in salty water. What happens?","Water leaves, and the membrane pulls away from the cell wall (plasmolysis)","Water rushes in and the cell bursts","Nothing changes","The cell wall pumps salt out","In a hypertonic solution water leaves by osmosis; the wall stops the cell from collapsing completely."],
 ["What kind of amino acids line the part of a protein that crosses the bilayer?","Nonpolar (hydrophobic) amino acids","Charged amino acids","Polar amino acids","Hydrophilic amino acids","The interior of the bilayer is hydrophobic, so the stretch that crosses it is too."],
 ["Olive oil stays liquid in the fridge, while bacon fat turns solid. Why?","Olive oil has mostly unsaturated fatty acids with kinks; bacon fat has more saturated ones that pack tightly","Bacon fat has more unsaturated fatty acids","Olive oil contains more cholesterol","Bacon fat has shorter fatty acids","Kinked tails cannot pack closely, so they stay fluid, just as in membranes."],
 ["In a living membrane, a phospholipid can…","Move sideways quickly but rarely flip to the other layer","Flip between layers many times a second","Never move at all","Leave the membrane and dissolve in water","Lateral movement is fast; flipping across the bilayer needs special enzymes."],
 ["Bacteria moved to a colder place would most likely keep their membranes fluid by…","Using more unsaturated or shorter fatty acid tails","Using more saturated fatty acid tails","Removing their membrane proteins","Making their fatty acid tails longer","Shorter and kinked tails pack less tightly and stay fluid at low temperature."],
 ["A membrane lets both water and glucose through. Side 1 has 10% glucose and side 2 has 2% glucose. What happens?","Glucose moves from side 1 to side 2, and water moves from side 2 to side 1","Water moves from side 1 to side 2 only","Only glucose moves","Nothing moves","Each substance moves down its own concentration gradient until the sides even out."]],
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
 ["An inhibitor's effect disappears when lots of substrate is added. Where does it most likely bind?","The active site, competing with the substrate","An allosteric site, changing the enzyme's shape","The product","Nowhere; it destroys the enzyme","Only competition for the same site can be outweighed by more substrate."],
 ["Removing the last phosphate from ATP releases energy because…","The three negatively charged phosphates repel each other, and losing one relieves that strain","ATP contains a different sugar from ADP","The adenine base breaks apart","Phosphate is a high-energy element on its own","The products, ADP and phosphate, are more stable than ATP."],
 ["Which of these shows kinetic energy?","Ions flowing through an open channel","Glucose stored in a cell","An ion gradient across a membrane","The bonds of a fat molecule","Kinetic energy is energy of motion; the others are stored (potential) energy."],
 ["How does a noncompetitive (allosteric) inhibitor differ from a competitive one?","It binds a site other than the active site and changes the enzyme's shape, so extra substrate cannot undo it","It binds the active site directly","It speeds the reaction up","It is used up in the reaction","Because it does not compete for the active site, adding substrate does not help."],
 ["Which pairing is correct?","Catabolism releases energy that makes ATP; anabolism spends ATP to build molecules","Anabolism makes ATP; catabolism spends it","Both make ATP","Neither involves ATP","Breaking molecules down charges ATP; building molecules uses it."],
 ["The second law of thermodynamics says that in every energy transfer…","Some energy becomes heat and the entropy of the universe increases","Energy is created","Energy is destroyed","Entropy always decreases","No transfer is 100% efficient; disorder overall goes up."]],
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
 ["Besides glycolysis, which stage makes ATP by substrate-level phosphorylation?","The citric acid cycle","Pyruvate breakdown","The electron transport chain","Chemiosmosis","In both glycolysis and the citric acid cycle, an enzyme moves a phosphate from a substrate straight onto ADP."],
 ["What is the energy-investment phase of glycolysis for?","Adding phosphates that trap glucose in the cell and prime it to be split","Taking in oxygen","Making NADH directly","Releasing CO<sub>2</sub>","It spends 2 ATP; the payoff phase makes 4, for a net gain of 2."],
 ["Cyanide blocks complex IV, which passes electrons to oxygen. What stops?","Electron flow down the chain and oxidative phosphorylation","Only glycolysis","Only fermentation","Nothing; complex III takes over","With the last step blocked, electrons back up and no H<sup>+</sup> gradient is built."],
 ["Which molecule does acetyl CoA join to start the citric acid cycle, and is rebuilt by the end of each turn?","Oxaloacetate","Citrate","Pyruvate","NAD<sup>+</sup>","Acetyl CoA plus oxaloacetate gives citrate; regenerating oxaloacetate is what makes it a cycle."],
 ["Which process makes the largest share of the ATP from one glucose?","Oxidative phosphorylation by ATP synthase in the inner mitochondrial membrane","Glycolysis in the cytosol","The citric acid cycle in the matrix","Fermentation","Glycolysis and the citric acid cycle make only 2 ATP each."],
 ["How does the electron transport chain build an H<sup>+</sup> gradient?","Energy from electrons moving along complexes I, III and IV pumps H<sup>+</sup> from the matrix into the intermembrane space","ATP synthase pumps H<sup>+</sup> out using ATP","H<sup>+</sup> leaks in through the outer membrane","Glycolysis releases H<sup>+</sup> into the matrix","The gradient then flows back through ATP synthase, powering ATP production."],
 ["During respiration, which molecule ends up with the electrons that glucose loses?","Oxygen, which becomes water","Carbon dioxide","ATP","Pyruvate","NADH and FADH<sub>2</sub> carry the electrons to the chain, where O<sub>2</sub> is the final acceptor."]],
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
 ["In photosynthesis, where do the electrons that end up in sugar come from?","Water","Carbon dioxide","Glucose","Oxygen gas","Photosystem II strips electrons from water; through NADPH they reduce CO<sub>2</sub> in the Calvin cycle."],
 ["What happens when a chlorophyll molecule absorbs light?","One of its electrons is boosted to a higher energy level","It releases CO<sub>2</sub>","It splits into two molecules","It makes ATP directly","The excited energy is passed to the reaction center, where an electron is handed on."],
 ["The Calvin cycle slows soon after the lights go out because it needs…","ATP and NADPH from the light reactions","Oxygen from respiration","Glucose from the cytosol","Chlorophyll from the stroma","It does not use light directly, but it runs on the products of the light reactions."],
 ["How many G3P molecules does it take to build one glucose?","Two","One","Three","Six","Glucose has six carbons and each G3P has three."],
 ["Where does the O<sub>2</sub> released by plants come from?","Water split by photosystem II","Carbon dioxide","Glucose","The Calvin cycle","The oxygen atoms in O<sub>2</sub> come from water, not from CO<sub>2</sub>."],
 ["In a chloroplast, the H<sup>+</sup> gradient across the thylakoid membrane is used to…","Turn ATP synthase and make ATP","Split water","Fix CO<sub>2</sub>","Make chlorophyll","Mitochondria use the same chemiosmotic trick."]],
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
 ["What happens right after a ligand binds its receptor?","Signal transduction relays the message inside the cell","The cell divides","The ligand is made into a protein","The receptor leaves the cell","Receptor activation is followed by transduction, then the cellular response."],
 ["Cortisol, a steroid hormone, acts on its target cells by…","Crossing the membrane and binding a receptor inside the cell","Opening a ligand-gated ion channel","Binding a receptor tyrosine kinase","Staying outside and never entering","Small hydrophobic signals pass through the bilayer to intracellular receptors."],
 ["What switches an active G protein off?","It hydrolyzes its own GTP to GDP","The ligand binds more tightly","ATP binds to it","It is broken down after each use","Its built-in GTPase activity ends the signal."],
 ["Adrenaline from the adrenal glands travels in the blood and speeds up the heart. This is…","Endocrine signaling","Paracrine signaling","Autocrine signaling","Direct signaling","Hormones carried in the blood to distant cells are endocrine signals."],
 ["The same hormone makes liver cells release glucose but makes heart cells beat faster. Why?","The two cell types express different receptors and different signaling and response proteins","The hormone changes shape between them","One cell type has no DNA","The hormone is broken down in one of them","A response depends on which genes each cell expresses."],
 ["How is a signaling pathway switched off?","The ligand leaves the receptor, and enzymes such as phosphatases and phosphodiesterase reverse each step","The cell divides","It never is; receptors stay on","More ligand is added","Termination lets the cell respond again to new signals."]],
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
 ["A DNA sample is 30% adenine. What percent is guanine?","20%","30%","40%","70%","A = T = 30%, so G + C = 40% and G = 20%."],
 ["Which two pieces of evidence did Watson and Crick combine to build their model?","Franklin's X-ray images and Chargaff's base ratios","Mendel's pea crosses and Darwin's finches","Griffith's mice and Meselson and Stahl's results","Electron microscope photos of chromosomes","The images gave the helix dimensions; the ratios suggested A–T and G–C pairing."],
 ["DNA labeled with <sup>15</sup>N is copied twice in <sup>14</sup>N. What does the semiconservative model predict?","Half the DNA is intermediate density and half is light","All of it is heavy","All of it is intermediate","Half heavy and half light","Each original strand stays in one molecule; after two rounds two molecules are hybrid and two are all-light."],
 ["How do the two new strands differ at a replication fork?","One is made continuously toward the fork; the other is made in short fragments away from it, because polymerase only builds 5′→3′","One is DNA and the other is RNA","One is copied twice and the other not at all","They do not differ","The continuous strand is the leading strand; the fragments of the lagging strand are Okazaki fragments."],
 ["Which enzyme seals the gaps between Okazaki fragments?","DNA ligase","Primase","Helicase","Topoisomerase","Ligase forms the last phosphodiester bond in each gap."],
 ["Why does DNA replication need primase?","DNA polymerase can only add to an existing strand, so primase lays down a short RNA primer","Primase unwinds the helix","Primase proofreads mistakes","Primase joins the fragments","The RNA primers are later removed and replaced with DNA."],
 ["Why do telomeres in most body cells shorten over a lifetime?","The very end of the lagging strand cannot be fully copied, and these cells make little telomerase","Telomerase cuts them","They are digested by lysosomes","They are used to make ribosomes","Germ cells and many cancer cells keep telomerase active and so keep their telomeres."]],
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
 ["A template strand reads 5′-GGATCCATTGCA-3′. What RNA is made from it, written 5′→3′?","5′-UGCAAUGGAUCC-3′","5′-CCUAGGUAACGU-3′","5′-GGAUCCAUUGCA-3′","5′-ACGUUACCUAGG-3′","The RNA is complementary and antiparallel, so read the template from its 3′ end and pair each base (A→U, T→A, G→C, C→G)."],
 ["What is one job of the poly-A tail on a eukaryotic mRNA?","Protecting the mRNA from breakdown and helping it leave the nucleus","Marking where splicing starts","Coding for the last amino acids","Binding the TATA box","The tail and the 5′ cap both protect the mRNA and help start translation."],
 ["About how many different aminoacyl-tRNA synthetases does a typical cell have?","About 20, one for each amino acid","One for all amino acids","64, one for each codon","Several hundred","Each synthetase loads every tRNA that carries its amino acid."],
 ["As it translates, the ribosome moves along the mRNA toward…","Its 3′ end","Its 5′ cap","The nearest intron","The middle, from both ends","mRNA is read 5′ to 3′, from the start codon to a stop codon."],
 ["Why does a change in the third base of a codon often leave the protein unchanged?","The code is redundant: several codons, often differing only in the third base, code for the same amino acid","Third bases are never read","Ribosomes fix the mistake","The third base is spliced out","This redundancy buffers many point mutations."],
 ["Insulin is made to be secreted from the cell. Where is it translated?","On ribosomes bound to the rough ER","On free ribosomes, then released into the cytosol","Inside the nucleus","Inside mitochondria","Secreted and endomembrane proteins are made on ER-bound ribosomes."],
 ["Why can bacteria start translating an mRNA before it is fully made?","They have no nucleus, so ribosomes reach the mRNA while it is being transcribed","Their mRNA has no codons","They do not use ribosomes","Their mRNA is double-stranded","In eukaryotes the mRNA must be processed and exported first."]],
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
 ["Which kind of point mutation usually disturbs a gene's function the least?","A silent mutation","A nonsense mutation near the start","A one-base deletion","A one-base insertion","A silent change still codes for the same amino acid."],
 ["Deleting a single base early in a gene usually…","Shifts the reading frame and changes every codon after it","Changes only one amino acid","Has no effect","Adds an intron","Codons are read in fixed groups of three, so one missing base throws off the rest."],
 ["A sunburn causes a mutation in a skin cell. Can it be passed to the person's children?","No, it is a somatic mutation","Yes, always","Only to sons","Only if it is silent","Only germ-line mutations, in cells that make eggs or sperm, can be inherited."],
 ["Which statement about mutations is true?","Most are neutral, some are harmful and a few are helpful","All are harmful","All are helpful","They happen only in old cells","Mutations supply the variation that evolution acts on."],
 ["A tumor whose cells invade nearby tissue and can spread is called…","Malignant","Benign","Dormant","Recessive","Benign tumors stay in one place; malignant ones can metastasize."],
 ["What does p53 do when it detects DNA damage?","Pauses the cell cycle for repair and triggers apoptosis if repair fails","Speeds up division","Repairs the DNA itself","Makes the cell immortal","Without working p53, damaged cells keep dividing."],
 ["A point mutation hits a base far from any gene. The most likely effect is…","Little or none","Cancer","A change in every protein","A new chromosome","Much of the genome does not code for proteins."]],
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
 ["Which phase comes right after S phase?","G<sub>2</sub>","G<sub>1</sub>","M phase","G<sub>0</sub>","The cycle runs G<sub>1</sub> → S → G<sub>2</sub> → M."],
 ["At the G<sub>2</sub> checkpoint, the cell checks that…","DNA replication is complete and the DNA is undamaged","Chromosomes are attached to the spindle","The cell is big enough to start copying DNA","Cytokinesis is finished","Spindle attachment is checked later, at the metaphase checkpoint."],
 ["In which divisions do sister chromatids separate?","Mitosis and meiosis II","Only meiosis I","Only mitosis","Meiosis I and II but not mitosis","In meiosis I homologs separate; sister chromatids stay together until meiosis II."],
 ["A chiasma seen under the microscope is a sign that…","Crossing over has happened between homologous chromatids","Sister chromatids have separated","The spindle has failed","Cytokinesis is complete","Chiasmata appear in prophase I, where homologs pair up and swap segments."],
 ["During interphase, chromatin is loosely packed so that…","Genes can be transcribed and DNA replicated","It can be moved easily","The nucleus can disappear","Chromosomes can be counted","Chromosomes condense only for division."],
 ["In which stage do homologous pairs (bivalents) line up at the middle of the cell?","Metaphase I","Metaphase II","Metaphase of mitosis","Prophase II","In mitosis and metaphase II single chromosomes line up instead."],
 ["Why does the variety from sexual reproduction help a population?","Some individuals are more likely to survive when the environment changes","All offspring are identical","It needs only one parent","It is faster than asexual reproduction","Variation gives natural selection more to work with."]],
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
 ["In guinea pigs, black fur (B) is dominant to white (b). Two Bb guinea pigs mate. What fraction of the pups are expected to be white?","1/4","1/2","3/4","None","Bb × Bb gives 1 BB : 2 Bb : 1 bb."],
 ["What is a testcross used for?","Crossing a dominant-looking individual with a homozygous recessive one to learn its genotype","Crossing two recessives","Making a hybrid","Checking for X-linked traits only","Any recessive offspring show the tested parent was heterozygous."],
 ["A woman carries a recessive X-linked allele, and her husband is unaffected. What is the chance their son is affected?","1/2","1/4","0","1","A son gets his only X from his mother, who passes the allele half the time."],
 ["Human skin color shows a smooth range of shades. This suggests it is…","Polygenic, and also shaped by the environment","Controlled by one gene with two alleles","Codominant","X-linked","Many genes with small effects, plus sun exposure, give a continuous range."],
 ["Mendel's F<sub>2</sub> results argued against blending inheritance because…","The recessive trait reappeared unchanged in about a quarter of the plants","All F<sub>2</sub> plants looked the same","F<sub>2</sub> plants showed a new in-between trait","No F<sub>2</sub> plants grew","If traits blended, the hidden trait could not come back intact."],
 ["Purple flowers (P) are dominant to white (p) in peas. Which genotypes could a purple plant have?","PP or Pp","Only PP","Only Pp","pp","A dominant allele hides the recessive one, so two genotypes give the same phenotype."],
 ["Two Aa parents have two children. What is the chance both are aa?","1/16","1/4","1/8","1/2","Each child has a 1/4 chance; by the product rule, 1/4 × 1/4 = 1/16."],
 ["Which event of meiosis explains the law of segregation?","Homologous chromosomes, carrying the two alleles, separate into different cells in anaphase I","Sister chromatids separate in mitosis","DNA is replicated in S phase","The spindle forms","Each gamete gets one homolog, and so one allele, of each gene."]],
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
