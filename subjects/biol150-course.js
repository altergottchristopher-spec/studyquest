// Extra BIOL 150 study material, written in our own words from the course's study guides and exam topics:
// a study-guide checklist per chapter (added as the last in-depth section), more practice questions and terms
// (appended, so saved progress keyed by position is untouched), and optional videos per chapter (c.V).
// Loaded after the other biol150 files.
(()=>{const S=SUBJECTS.find(s=>s.id==='biol150');if(!S)return;
const add=(i,o)=>{const c=S.ch[i];if(!c)return console.assert(false,'biol150-course: no chapter '+i);
  if(o.T)c.T.push(...o.T);if(o.Q)c.Q.push(...o.Q);if(o.V)c.V=o.V;
  if(o.goals)c.D=[...(c.D||[]),['Study-guide checklist','By the end of this chapter you should be able to:\n'+o.goals.map(g=>'• '+g).join('\n')]]};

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
