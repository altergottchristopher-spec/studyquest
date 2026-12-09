// In-depth notes for BIOL 150 chapters 10–17. Same markup as biol150-notes-1.js.
(()=>{const S=SUBJECTS.find(s=>s.id==='biol150');if(!S)return;const D=(i,d)=>{if(S.ch[i])S.ch[i].D=d};

D(9,[
['The extracellular matrix',`
Animal cells secrete an <b>extracellular matrix</b> (ECM) of proteins and polysaccharides. It is abundant in connective tissue (cartilage, bone, tendons) and forms the <b>basal lamina</b> under epithelia. Its jobs: strength, structural support, organizing cells into tissues, and signaling (it affects cell shape, migration and division).
• <b>Collagen</b>: triple-helix fibers with great tensile strength (resists stretching). Different collagen types suit different tissues. Vitamin C is needed to make it; without it, scurvy.
• <b>Elastin</b>: stretches and snaps back (lungs, arteries, skin).
• <b>Fibronectin</b> and <b>laminin</b>: adhesive proteins linking cells to the ECM.
• <b>Proteoglycans</b> (glycosaminoglycans attached to a core protein): attract water and form a gel that resists compression (cartilage).
`],
['Plant cell walls',`
Plant cells are surrounded by a cell wall outside the plasma membrane:
• <b>Primary cell wall</b>: made while the cell grows; cellulose microfibrils in a matrix of hemicellulose, pectin and some proteins; flexible enough to expand.
• <b>Secondary cell wall</b>: laid down inside the primary wall after growth stops in some cells; thick and rigid, often with <b>lignin</b> (wood).
• <b>Middle lamella</b>: a pectin-rich layer that glues neighboring cells together.
The wall gives strength, prevents bursting when water rushes in, and determines cell shape.
`],
['Cell junctions',`
Animal cells:
• <b>Anchoring junctions</b> link the cytoskeleton of one cell to another cell or to the ECM. <b>Cadherins</b> join cells: adherens junctions (actin) and <b>desmosomes</b> (intermediate filaments). <b>Integrins</b> join cells to the ECM: focal adhesions (actin) and <b>hemidesmosomes</b> (intermediate filaments). Skin and heart muscle, which are stretched constantly, are rich in them.
• <b>Tight junctions</b>: rows of occludin and claudin proteins seal cells together, so substances must pass through the cells, not between them. In the intestine they make sure nutrients are taken up selectively. They also keep membrane proteins on the correct side of the cell.
• <b>Gap junctions</b>: channels made of connexons let ions and small molecules (under about 1000 Da) pass directly between cells, coordinating heart and smooth-muscle contraction.
Plant cells:
• <b>Plasmodesmata</b>: channels through the cell wall lined with plasma membrane, often with a strand of ER (desmotubule) in the middle. They allow water, ions, small molecules and even some proteins and RNA to move between cells.
! Plants lack anchoring and tight junctions; the cell wall and middle lamella hold them together instead.
`],
['Tissues',`
A <b>tissue</b> is a group of cells with a similar structure and function, plus the ECM around them. Six processes build tissues: cell division, cell growth, differentiation, migration, apoptosis and cell connections.
Animals have four main tissue types:
• <b>Epithelial</b>: sheets covering surfaces and lining cavities (skin, gut lining); cells tightly joined, polarized (apical vs basal side), attached to a basal lamina.
• <b>Connective</b>: few cells scattered in lots of ECM (bone, cartilage, tendons, blood, adipose).
• <b>Nervous</b>: neurons that send electrical and chemical signals, plus supporting glial cells.
• <b>Muscle</b>: contracts to produce movement (skeletal, cardiac, smooth).
Plants have three tissue systems:
• <b>Dermal</b>: epidermis covering the plant; cuticle, stomata, root hairs.
• <b>Vascular</b>: xylem (water and minerals up) and phloem (sugars both ways).
• <b>Ground</b>: everything else: photosynthesis, storage, support (parenchyma, collenchyma, sclerenchyma).
`]]);

D(10,[
['Finding the genetic material',`
The genetic material must store information, be copied accurately, be passed on, and allow variation (mutation).
Ex: How was DNA shown to be the genetic material?
→ Griffith (1928): heat-killed smooth (S, virulent) <i>Streptococcus</i> mixed with live rough (R, harmless) bacteria killed mice; something transformed the R cells into S cells.
→ Avery, MacLeod and McCarty (1944): purified the "transforming principle"; destroying DNA (with DNase) stopped transformation, while destroying RNA or protein did not.
→ Hershey and Chase (1952): phages labeled with ³⁵S (protein) or ³²P (DNA) infected bacteria; after blending, ³²P was inside the cells and ³⁵S stayed outside.
= DNA, not protein, carries genetic information. (Some viruses use RNA.)
`],
['DNA structure',`
DNA is built from nucleotides with deoxyribose, a phosphate and one of four bases: adenine and guanine (purines), cytosine and thymine (pyrimidines). The strand has a 5′ phosphate end and a 3′ hydroxyl end.
Key evidence for the double helix:
• <b>Chargaff's rule</b>: in any DNA, %A = %T and %G = %C.
• <b>Franklin</b> and Wilkins's X-ray diffraction showed a helix with a regular 10-base-pair repeat.
• <b>Watson and Crick</b> (1953) built the model:
• Two <b>antiparallel</b> strands twisted into a right-handed helix, 2 nm wide, with about 10 bp per turn.
• Sugar–phosphate backbones on the outside; bases paired inside: <b>A–T</b> (2 H bonds), <b>G–C</b> (3 H bonds).
• Major and minor grooves, where proteins such as transcription factors read the bases.
Ex: A DNA strand reads 5′-ATGCCA-3′. What is the complementary strand?
→ Pair each base: A–T, T–A, G–C, C–G, C–G, A–T, giving TACGGT
→ The new strand is antiparallel, so write it 5′ to 3′ by reversing
= 5′-TGGCAT-3′
`],
['Replication: the basics',`
Watson and Crick proposed that each strand serves as a template. <b>Meselson and Stahl</b> tested three models (conservative, semiconservative, dispersive) by growing <i>E. coli</i> in heavy ^{15}N, then light ^{14}N, and separating DNA by density:
• After 1 generation: all DNA was intermediate (rules out conservative).
• After 2 generations: half intermediate, half light (rules out dispersive).
= Replication is <b>semiconservative</b>: each new molecule has one parental and one new strand.
`],
['Replication: the machinery',`
• Replication starts at an <b>origin</b> (one in bacteria; many in eukaryotes), forming two replication forks moving in opposite directions.
• <b>Helicase</b> unwinds the helix; <b>single-strand binding proteins</b> keep the strands apart; <b>topoisomerase</b> (DNA gyrase) relieves the supercoiling ahead of the fork.
• <b>Primase</b> makes a short RNA primer.
• <b>DNA polymerase III</b> (bacteria) adds nucleotides to the 3′ end of the primer. It can only build 5′ → 3′, and it needs a primer.
• <b>Leading strand</b>: made continuously toward the fork.
• <b>Lagging strand</b>: made away from the fork in short <b>Okazaki fragments</b>, each with its own primer.
• <b>DNA polymerase I</b> replaces RNA primers with DNA; <b>DNA ligase</b> seals the gaps.
Accuracy: about one mistake per 100 million nucleotides, thanks to base pairing, the polymerase's 3′→5′ <b>proofreading</b> (exonuclease activity), and later mismatch repair.
! Because DNA polymerase can't fill the last gap at the 3′ end of a linear chromosome, chromosomes shorten each round. <b>Telomerase</b> carries its own RNA template and extends <b>telomeres</b> (TTAGGG repeats in humans). It is active in germ cells, stem cells and most cancer cells, but not most body cells.
`],
['Chromosome structure',`
Bacterial chromosomes are usually one circular DNA, compacted by loops and supercoiling in the nucleoid.
A human cell's DNA would stretch about 2 m, yet fits into a nucleus 10 µm across, thanks to several levels of packing:
• <b>Nucleosome</b>: 146 bp of DNA wrapped around an octamer of histone proteins (two each of H2A, H2B, H3, H4), with linker DNA between: the 11-nm "beads on a string".
• Histone H1 helps compact nucleosomes into a 30-nm fiber.
• The fiber forms <b>radial loop domains</b> anchored to a protein scaffold (the nuclear matrix).
• <b>Euchromatin</b> is less condensed and usually active; <b>heterochromatin</b> is tightly packed and usually silent.
• During mitosis chromosomes condense the most; the two sister chromatids are held together at the centromere.
`]]);

D(11,[
['Overview of gene expression',`
A <b>gene</b> is a DNA sequence transcribed into RNA. Most genes are <b>structural genes</b> that code for polypeptides; others code for non-coding RNAs.
Beadle and Tatum studied mutant bread mold (<i>Neurospora</i>) that couldn't make arginine. Each mutant was blocked at one step of the pathway, so they proposed <b>one gene–one enzyme</b>, later refined to one gene–one polypeptide.
The <b>central dogma</b>:
$ DNA → (transcription) → RNA → (translation) → protein | replication copies DNA; some viruses use reverse transcription, RNA → DNA
Genes have regions with distinct jobs: the <b>promoter</b> (where transcription starts), the transcribed region, and the <b>terminator</b>. The mRNA has a start codon, coding sequence and stop codon, plus untranslated regions at each end.
`],
['Transcription',`
<b>RNA polymerase</b> reads the <b>template strand</b> 3′ → 5′ and builds RNA 5′ → 3′, using U instead of T. The other DNA strand, the <b>coding strand</b>, has the same sequence as the RNA (with T for U).
Three stages:
• <b>Initiation</b>: in bacteria, <b>sigma factor</b> helps RNA polymerase recognize the promoter (sequences at −35 and −10). In eukaryotes, <b>RNA polymerase II</b> (which transcribes mRNA) needs general transcription factors and the mediator to assemble at the core promoter, often at a <b>TATA box</b>.
• <b>Elongation</b>: the polymerase unwinds about 15 bp at a time (an open complex) and adds nucleotides.
• <b>Termination</b>: in bacteria, either an RNA hairpin (ρ-independent) or the ρ protein ends it; in eukaryotes, it follows cleavage near the poly-A signal.
Ex: The template strand is 3′-TACGGATTC-5′. What's the mRNA?
→ Complement each base, using U for A: A U G C C U A A G
= 5′-AUGCCUAAG-3′: the same as the coding strand with U in place of T.
`],
['RNA processing in eukaryotes',`
In eukaryotes the first transcript (pre-mRNA) is processed in the nucleus:
• <b>5′ cap</b>: a 7-methylguanosine added to the 5′ end; needed for export and for the ribosome to bind.
• <b>Poly-A tail</b>: 100–200 adenines added to the 3′ end; helps stability and translation.
• <b>Splicing</b>: <b>introns</b> are removed and <b>exons</b> joined by the <b>spliceosome</b>, made of snRNPs (small RNAs + proteins). Some introns splice themselves (self-splicing, a ribozyme).
<b>Alternative splicing</b> includes or skips different exons, so one gene can encode several proteins. It is common in humans: most multi-exon genes are alternatively spliced.
! Bacterial mRNAs are not capped or spliced, and translation begins while transcription is still going on.
`],
['The genetic code',`
The code is read in non-overlapping triplets (<b>codons</b>) from a fixed starting point (the reading frame). Nirenberg, Khorana and others cracked it with synthetic RNAs.
• 64 codons: 61 code for the 20 amino acids, 3 are <b>stop codons</b> (UAA, UAG, UGA).
• <b>AUG</b> is the start codon and codes for methionine.
• The code is <b>degenerate</b> (redundant): most amino acids have several codons, which often differ only in the third base.
• It is nearly <b>universal</b>, shared by bacteria, plants and animals, which is why human genes can be expressed in bacteria.
Ex: Translate 5′-AUG UUU GGC UAA-3′.
→ AUG = Met (start); UUU = Phe; GGC = Gly
→ UAA = stop
= Met–Phe–Gly. Translation stops at UAA.
`],
['Translation machinery and stages',`
Translation needs mRNA, tRNAs, ribosomes, aminoacyl-tRNA synthetases and protein factors.
• <b>tRNA</b>: a cloverleaf folded into an L shape; the <b>anticodon</b> pairs with the codon, and the amino acid is attached at the 3′ end (CCA). <b>Wobble</b> at the third position lets one tRNA read several codons.
• <b>Aminoacyl-tRNA synthetases</b> (20 of them) attach the correct amino acid to each tRNA using ATP. They are the true "translators" of the code.
• <b>Ribosomes</b>: a small and a large subunit of rRNA + protein, with three tRNA sites: <b>A</b> (aminoacyl, arriving), <b>P</b> (peptidyl, holding the growing chain) and <b>E</b> (exit). The rRNA of the large subunit catalyzes peptide bonds (peptidyl transferase), so the ribosome is a ribozyme.
Stages:
• <b>Initiation</b>: the small subunit binds the mRNA (at the Shine–Dalgarno sequence in bacteria; at the 5′ cap, then scanning to the first AUG, in eukaryotes); the initiator tRNA pairs with AUG in the P site; the large subunit joins.
• <b>Elongation</b>: a charged tRNA enters the A site; a peptide bond forms; the ribosome moves (translocates) one codon, shifting tRNAs from A to P to E.
• <b>Termination</b>: a stop codon in the A site is recognized by a <b>release factor</b>; the polypeptide is released and the ribosome comes apart.
The polypeptide is built from its <b>N terminus to its C terminus</b>, as the mRNA is read 5′ → 3′.
`]]);

D(12,[
['What non-coding RNAs are',`
<b>Non-coding RNAs</b> (ncRNAs) are RNAs that are not translated. Besides tRNA and rRNA, cells make thousands of others; in humans, many more of the genome is transcribed into ncRNAs than into mRNAs.
They're grouped by size: small ncRNAs (under 200 nucleotides, such as miRNAs, siRNAs and snRNAs) and <b>long ncRNAs</b> (lncRNAs, over 200 nucleotides).
ncRNAs can bind DNA, other RNAs (by base pairing), proteins or small molecules, and act in several ways:
• <b>Scaffold</b>: hold several proteins together in a complex.
• <b>Guide</b>: lead a protein to a specific DNA or RNA sequence.
• <b>Alter function or stability</b> of a protein.
• <b>Ribozyme</b>: catalyze a reaction.
• <b>Blocker</b>: stop another molecule from acting.
• <b>Decoy</b>: soak up a protein or miRNA so it can't reach its target.
They act in replication (telomerase RNA), chromatin structure, transcription, splicing (snRNAs), translation, mRNA breakdown, protein sorting and genome defense.
`],
['ncRNAs that control chromatin and transcription',`
<b>HOTAIR</b> (HOX transcript antisense RNA) is a lncRNA in humans and other mammals.
• It acts as a <b>scaffold</b>, binding two protein complexes at once: one that adds methyl groups to histone H3 (PRC2) and one that removes others (LSD1).
• It <b>guides</b> them to particular genes, such as the HOXD cluster.
• The histone modifications pack the chromatin tightly and turn off transcription of those genes.
HOTAIR is overexpressed in some cancers, such as metastatic breast cancer, where it silences genes that normally restrain invasion.
Another well-known lncRNA, <b>Xist</b>, coats one X chromosome in female mammals and silences it (X inactivation).
`],
['RNA interference',`
Ex: Fire and Mello's experiment (1998).
→ They injected <i>C. elegans</i> worms with RNA matching a muscle gene: sense RNA, antisense RNA, or double-stranded RNA.
→ Sense RNA did nothing; antisense silenced the gene weakly; double-stranded RNA silenced it strongly, even in small amounts.
= Double-stranded RNA triggers gene silencing: <b>RNA interference</b> (RNAi). They won the 2006 Nobel Prize.
How RNAi works:
• <b>miRNAs</b> are encoded in the genome; they are transcribed as hairpins and cut by Drosha (nucleus) and <b>Dicer</b> (cytoplasm). <b>siRNAs</b> come from long double-stranded RNA, often viral, also cut by Dicer.
• One strand is loaded into the <b>RNA-induced silencing complex</b> (RISC) and guides it to complementary mRNA.
• Perfect pairing (typical of siRNA): the mRNA is <b>cut</b> and degraded.
• Partial pairing (typical of miRNA in animals): <b>translation is blocked</b>.
RNAi is a research tool for switching off genes, and several RNAi drugs are approved.
`],
['Protein sorting and genome defense',`
The <b>signal recognition particle</b> (SRP) is a protein–RNA complex. When an ER signal sequence emerges from a ribosome, SRP binds it, pauses translation, and docks the ribosome on the SRP receptor in the ER membrane (in bacteria, the plasma membrane). Translation resumes and the polypeptide is threaded through a channel.
<b>CRISPR-Cas</b> is an adaptive immune system of bacteria and archaea:
• <b>Adaptation</b>: when a phage infects, Cas1 and Cas2 cut out a short piece of its DNA and insert it as a <b>spacer</b> between repeats in the CRISPR array, a genetic memory of the attack.
• <b>Expression</b>: the CRISPR array is transcribed and cut into <b>crRNAs</b>, each containing one spacer.
• <b>Interference</b>: a crRNA guides a Cas nuclease (such as Cas9) to matching phage DNA and cuts it.
Doudna and Charpentier adapted CRISPR-Cas9 into a genome-editing tool: a designed guide RNA directs Cas9 to cut almost any chosen DNA sequence.
`],
['ncRNAs, disease and plants',`
Because ncRNAs regulate so many genes, abnormal ncRNA levels are linked to disease:
• <b>Cancer</b>: some miRNAs act like oncogenes (oncomiRs) by silencing tumor-suppressor mRNAs; others act as tumor suppressors. lncRNAs such as HOTAIR promote metastasis.
• Neurological disorders and cardiovascular disease also involve misregulated ncRNAs.
In plants, the right levels of ncRNAs control development, flowering and responses to stress and pathogens; siRNAs are a key antiviral defense.
`]]);

D(13,[
['Why genes are regulated',`
<b>Gene regulation</b> means the level of gene expression can vary. <b>Constitutive</b> genes (housekeeping genes, such as those for glycolysis enzymes) are expressed at a fairly constant level; regulated genes are turned up or down.
• Bacteria regulate genes mainly to respond to nutrients and environmental changes, saving energy.
• Eukaryotes also regulate genes to make different cell types (a nerve cell and a liver cell have the same DNA but express different genes) and to direct development.
Regulation can act at transcription (most common), RNA processing, translation, or after translation (protein activity and breakdown).
`],
['Bacterial operons: lac',`
An <b>operon</b> is a group of genes transcribed from one promoter as a single mRNA, controlled together. Jacob and Monod worked out the <b>lac operon</b> of <i>E. coli</i>:
• Genes: <i>lacZ</i> (β-galactosidase, splits lactose), <i>lacY</i> (lactose permease), <i>lacA</i> (transacetylase).
• The <i>lacI</i> gene, with its own promoter, makes the <b>lac repressor</b>.
• Lactose absent: the repressor binds the <b>operator</b> and blocks RNA polymerase. Genes off.
• Lactose present: some becomes <b>allolactose</b>, the <b>inducer</b>, which binds the repressor and changes its shape so it releases the operator. Genes on.
This is <b>negative control</b> of an <b>inducible</b> operon.
The lac operon is also under <b>positive control</b> by the <b>catabolite activator protein</b> (CAP):
• Glucose low: cAMP is high, CAP–cAMP binds near the promoter and helps RNA polymerase bind. Strong transcription.
• Glucose high: cAMP is low, CAP doesn't bind; transcription is weak even with lactose (catabolite repression).
Ex: Predict lac operon expression in each condition.
→ Glucose high, no lactose: repressor bound → off
→ Glucose high, lactose: repressor released but no CAP → low
→ No glucose, lactose: repressor released and CAP–cAMP bound → high
= Bacteria use glucose first and switch on the lac genes only when lactose is the best food available.
`],
['Bacterial operons: trp',`
The <b>trp operon</b> encodes enzymes that make the amino acid tryptophan. It is <b>repressible</b>:
• Tryptophan low: the trp repressor is inactive; genes are transcribed and tryptophan is made.
• Tryptophan high: tryptophan acts as a <b>corepressor</b>, binding the repressor so it can bind the operator. Genes off.
The trp operon is also regulated by <b>attenuation</b>: when tryptophan is plentiful, transcription stops early, because ribosome speed through the leader region changes how the RNA folds.
! Inducible operons (like lac) usually encode enzymes that break something down; repressible operons (like trp) usually encode enzymes that build something.
`],
['Eukaryotic transcription factors',`
Eukaryotic genes have a <b>core promoter</b> (often a TATA box) plus <b>regulatory elements</b> that may be thousands of base pairs away.
• <b>General transcription factors</b> help RNA polymerase II bind the core promoter, giving a basal level of transcription.
• <b>Regulatory transcription factors</b>: <b>activators</b> bind <b>enhancers</b> and increase transcription; <b>repressors</b> bind <b>silencers</b> and decrease it.
• The <b>mediator</b> complex links regulatory factors to RNA polymerase II, adding up all the on and off signals. DNA loops so distant enhancers can reach it.
• Regulatory factors are controlled by binding small effector molecules (steroid hormones), by binding other proteins (dimerization), or by covalent changes such as phosphorylation.
Combinations of transcription factors (<b>combinatorial control</b>) let a limited set of proteins produce many patterns of gene expression.
`],
['Chromatin, methylation, splicing and translation',`
Tightly packed chromatin blocks transcription, so it must be opened:
• <b>ATP-dependent chromatin remodeling</b> complexes slide or remove nucleosomes.
• <b>Histone modifications</b> (the histone code): <b>acetylation</b> of lysines loosens chromatin and turns genes on; some methylations turn genes off, others on.
• <b>DNA methylation</b>: methyl groups added to cytosines in <b>CpG islands</b> near promoters usually silence genes, by blocking activators or recruiting proteins that compact chromatin. Methylation patterns can be inherited through cell divisions (epigenetics).
After transcription:
• <b>Alternative splicing</b>, controlled by splicing factors that differ between cell types, makes different proteins from one gene. Example: in the fruit fly, alternative splicing helps decide male vs female development.
• <b>Translation</b> can be controlled by RNA-binding proteins. When iron is low, the iron regulatory protein (IRP) binds the ferritin mRNA and blocks its translation (less iron storage), and binds the transferrin receptor mRNA and stabilizes it (more iron uptake).
`]]);

D(14,[
['Types of mutations',`
A <b>mutation</b> is a heritable change in the DNA sequence. In a gene's coding sequence:
• <b>Silent</b>: the codon changes but codes for the same amino acid (redundant code).
• <b>Missense</b>: a different amino acid. May have little effect, or a big one (sickle-cell: Glu → Val).
• <b>Nonsense</b>: creates a stop codon, giving a shortened, usually nonfunctional protein.
• <b>Frameshift</b>: inserting or deleting a number of bases that is not a multiple of three, changing every codon downstream.
Mutations outside the coding sequence (in promoters, splice sites or regulatory elements) can change how much protein is made.
Ex: The sequence 5′-AUG GCA UUC AAG-3′ loses the G of GCA. What happens?
→ New reading frame: AUG CAU UCA AG…
→ Met–Ala–Phe–Lys becomes Met–His–Ser…
= A frameshift: every amino acid after the deletion changes, and a stop codon usually appears soon.
Effects on phenotype: most new mutations are neutral or harmful; a few are beneficial. Mutations can be loss-of-function or gain-of-function, and conditional ones show only in certain conditions (such as temperature-sensitive mutations).
`],
['Germ-line vs somatic, spontaneous vs induced',`
• <b>Germ-line mutations</b> happen in cells that become gametes, so they can be passed to offspring and appear in every cell of the child.
• <b>Somatic mutations</b> happen in other body cells; they affect only the cells descended from the mutated one (a patch of tissue, or a tumor) and are not inherited.
Causes:
• <b>Spontaneous</b>: errors in DNA replication, aberrant recombination, and natural chemical changes such as <b>depurination</b> (losing a purine base) and <b>deamination</b> (cytosine becoming uracil).
• <b>Induced</b>, by <b>mutagens</b>:
• Chemical: base modifiers (nitrous acid, alkylating agents), base analogs (5-bromouracil), intercalating agents that slip between bases (cause frameshifts).
• Physical: <b>UV light</b> forms <b>thymine dimers</b> (covalently linked neighboring thymines); X-rays and gamma rays break DNA strands.
The <b>Ames test</b> screens chemicals: a strain of <i>Salmonella</i> that can't make histidine is exposed to the chemical (with liver extract, which mimics how the body processes it). If many colonies regain the ability to grow without histidine, the chemical is a mutagen and a possible carcinogen.
`],
['DNA repair',`
Cells constantly repair DNA damage:
• <b>Direct repair</b>: an enzyme reverses the damage, such as photolyase splitting thymine dimers (not found in humans).
• <b>Base excision repair</b>: a glycosylase removes a single damaged base; the gap is filled and sealed.
• <b>Nucleotide excision repair</b> (NER): a stretch of DNA around bulky damage (such as thymine dimers) is cut out on one strand and resynthesized using the other strand. In <i>E. coli</i> the UvrA, B, C and D proteins do this. People with <b>xeroderma pigmentosum</b> have defective NER and are extremely sensitive to sunlight, with a very high risk of skin cancer.
• <b>Mismatch repair</b>: fixes mispaired bases left after replication, recognizing the new strand. Defects cause a hereditary colon cancer.
• Double-strand breaks are repaired by homologous recombination (using the sister chromatid) or nonhomologous end joining.
`],
['Cancer',`
<b>Cancer</b> is a disease of uncontrolled cell division. A <b>tumor</b> is benign if it stays in place, malignant if it invades nearby tissue and spreads through blood or lymph (<b>metastasis</b>).
Cancer develops in a multistep process: several mutations accumulate in one cell lineage over years, each giving a growth advantage. Most are somatic; 5–10% of cancers involve inherited mutations that raise the risk. Many are caused by environmental mutagens such as tobacco smoke and UV light; some by viruses (HPV).
<b>Oncogenes</b>: overactive forms of normal <b>proto-oncogenes</b>, which promote division. One mutated copy is enough (gain of function, dominant). Ways a proto-oncogene becomes an oncogene:
• Missense mutation (<i>ras</i> stuck in its GTP-bound active state)
• Gene amplification (many copies)
• Chromosomal translocation (the Philadelphia chromosome makes the BCR-ABL fusion protein in leukemia)
• Viral integration
<b>Tumor-suppressor genes</b>: normally slow division, repair DNA or trigger apoptosis. Both copies must be lost (loss of function, recessive at the cell level).
• <b>p53</b>: senses DNA damage, stops the cell cycle at G_1 and activates repair, or triggers apoptosis. Mutated in about half of all cancers: the "guardian of the genome".
• <b>Rb</b>: blocks the E2F transcription factor until cyclin–cdk signals say it is time to enter S phase.
! An oncogene is like a stuck accelerator; a lost tumor suppressor is like failed brakes. Cancer usually needs both.
`]]);

D(15,[
['The cell cycle and its control',`
The <b>eukaryotic cell cycle</b>:
• <b>G_1</b>: growth; the cell decides whether to divide. Cells that stop dividing enter <b>G_0</b>.
• <b>S</b>: DNA replication; each chromosome becomes two identical <b>sister chromatids</b> joined at the centromere.
• <b>G_2</b>: more growth and preparation.
• <b>M phase</b>: mitosis (nuclear division) and cytokinesis (cytoplasm division).
Control comes from <b>cyclins</b>, whose levels rise and fall, and <b>cyclin-dependent kinases</b> (cdks), active only when bound to cyclin. Cyclin–cdk complexes phosphorylate proteins that push the cell into S or M phase. Growth factors outside the cell start the cycle.
Three <b>checkpoints</b>:
• <b>G_1 checkpoint</b>: is the DNA damaged? Are conditions right? (p53 acts here.)
• <b>G_2 checkpoint</b>: was replication complete and accurate?
• <b>Metaphase checkpoint</b> (spindle assembly checkpoint): are all chromosomes attached to the spindle?
Human body cells are <b>diploid</b> (2n = 46): 23 pairs of <b>homologous chromosomes</b>, one of each pair from each parent. Homologs carry the same genes, possibly with different alleles. A <b>karyotype</b> arranges the chromosomes by size and banding to look for abnormalities.
`],
['Mitosis and cytokinesis',`
Mitosis gives each daughter cell an identical set of chromosomes:
• <b>Prophase</b>: chromosomes condense; the mitotic spindle starts forming from the centrosomes.
• <b>Prometaphase</b>: the nuclear envelope breaks down; spindle microtubules attach to <b>kinetochores</b> at each centromere.
• <b>Metaphase</b>: chromosomes line up at the <b>metaphase plate</b>.
• <b>Anaphase</b>: sister chromatids separate (cohesin is cut) and are pulled to opposite poles; each is now a chromosome.
• <b>Telophase</b>: chromosomes decondense; nuclear envelopes re-form.
<b>Cytokinesis</b>: in animal cells, an actin–myosin ring forms a <b>cleavage furrow</b> that pinches the cell in two; in plant cells, Golgi vesicles build a <b>cell plate</b> that becomes a new wall.
Ex: A cell has 2n = 8 in G_1. How many chromosomes and chromatids does it have at each stage?
→ G_1: 8 chromosomes, 8 chromatids (each chromosome unreplicated)
→ G_2 and metaphase: 8 chromosomes, 16 chromatids
→ Anaphase: 16 chromosomes (the sisters have separated)
= Each daughter cell ends with 8 chromosomes, identical to the parent.
`],
['Meiosis',`
Meiosis makes four <b>haploid</b> cells from one diploid cell, with one DNA replication followed by two divisions.
<b>Meiosis I</b> (separates homologs: the reductional division):
• <b>Prophase I</b>: homologs pair (<b>synapsis</b>) to form bivalents; <b>crossing over</b> exchanges segments between non-sister chromatids at <b>chiasmata</b>.
• <b>Metaphase I</b>: homolog pairs line up at the plate; each pair's orientation is random (<b>independent assortment</b>).
• <b>Anaphase I</b>: homologs separate; sister chromatids stay together.
• Telophase I and cytokinesis: two haploid cells, each chromosome still made of two chromatids.
<b>Meiosis II</b> (like mitosis): sister chromatids separate, giving four haploid cells.
$ number of possible chromosome combinations = 2^{n} | n = haploid number; for humans 2^{23} ≈ 8.4 million, before crossing over
Mitosis vs meiosis:
• Mitosis: one division, 2 identical diploid cells, for growth and repair.
• Meiosis: two divisions, 4 genetically different haploid cells, for gametes or spores.
`],
['Life cycles',`
<b>Asexual reproduction</b> (binary fission, budding, fragmentation) produces genetically identical offspring quickly, good in stable environments. <b>Sexual reproduction</b> combines gametes by <b>fertilization</b>, producing variable offspring that may cope better with changing environments.
Sexual life cycles alternate between haploid and diploid:
• <b>Diploid-dominant</b> (most animals): the only haploid cells are gametes, made by meiosis.
• <b>Haploid-dominant</b> (many fungi and some protists): the zygote is the only diploid cell; it undergoes meiosis right away.
• <b>Alternation of generations</b> (plants and some algae): a multicellular diploid <b>sporophyte</b> makes spores by meiosis; spores grow into a multicellular haploid <b>gametophyte</b> that makes gametes by mitosis.
`],
['Changes in chromosome structure and number',`
Changes in structure:
• <b>Deletion</b>: a segment is lost (cri-du-chat syndrome, part of chromosome 5).
• <b>Duplication</b>: a segment is repeated.
• <b>Inversion</b>: a segment is flipped.
• <b>Translocation</b>: a segment moves to a non-homologous chromosome (reciprocal translocations swap pieces).
Changes in number:
• <b>Euploidy</b> is a normal set. <b>Polyploidy</b> means extra complete sets (3n, 4n); common and often useful in plants (bigger fruit, wheat is hexaploid), rarely survivable in animals.
• <b>Aneuploidy</b>: one chromosome too many (trisomy, 2n + 1) or too few (monosomy, 2n − 1).
<b>Nondisjunction</b>, the failure of chromosomes to separate in meiosis I or II, produces gametes with an extra or missing chromosome.
• Trisomy 21: Down syndrome; the risk rises with maternal age.
• Sex chromosomes: XXY (Klinefelter syndrome), X0 (Turner syndrome), XXX, XYY.
`]]);

D(16,[
['Mendel and his laws',`
Mendel studied garden peas (true-breeding lines, easy to cross, clear either/or traits). He used <b>P</b> (parental), <b>F_1</b> and <b>F_2</b> generations and counted offspring carefully.
Vocabulary:
• <b>Gene</b>: a unit of inheritance at a particular <b>locus</b>; <b>alleles</b> are its alternative versions.
• <b>Genotype</b> (the alleles: TT, Tt, tt) vs <b>phenotype</b> (the trait: tall or dwarf).
• <b>Homozygous</b> (TT, tt) vs <b>heterozygous</b> (Tt).
• <b>Dominant</b> allele shows in the heterozygote; <b>recessive</b> is masked.
<b>Law of segregation</b>: each individual has two alleles for a gene, which separate so each gamete gets one.
Ex: Cross two heterozygous tall plants (Tt × Tt). Use a Punnett square.
→ Gametes from each parent: ½ T, ½ t
→ Offspring: ¼ TT, ½ Tt, ¼ tt
= Genotype ratio 1:2:1; phenotype ratio 3 tall : 1 dwarf.
<b>Law of independent assortment</b>: alleles of different genes sort into gametes independently.
Ex: Cross RrYy × RrYy (round/wrinkled, yellow/green seeds).
→ Each gene alone gives 3:1
→ Combined: (3 round : 1 wrinkled) × (3 yellow : 1 green)
= 9 round yellow : 3 round green : 3 wrinkled yellow : 1 wrinkled green.
A <b>testcross</b> crosses an individual showing the dominant trait with a homozygous recessive. If any offspring show the recessive trait, the parent was heterozygous.
`],
['Chromosomes, probability and pedigrees',`
The <b>chromosome theory of inheritance</b> (Sutton and Boveri) says genes are on chromosomes, and meiosis explains Mendel's laws: homologs separate in anaphase I (segregation), and different homolog pairs orient randomly in metaphase I (independent assortment).
Probability rules:
$ product rule: P(A and B) = P(A) × P(B) | for independent events
$ sum rule: P(A or B) = P(A) + P(B) | for mutually exclusive events
Ex: Two parents are AaBb. What's the chance a child is aabb?
→ P(aa) = ¼ and P(bb) = ¼
= P(aabb) = ¼ × ¼ = 1/16
The <b>binomial expansion</b> handles questions like "the chance that 2 of 3 children are affected": P = [n! / (x!(n−x)!)] p^{x} q^{n−x}.
<b>Pedigree analysis</b> follows traits in families (squares = males, circles = females, filled = affected):
• <b>Autosomal recessive</b> (cystic fibrosis): can skip generations; two unaffected carrier parents can have an affected child (¼ chance); males and females equally affected.
• <b>Autosomal dominant</b> (Huntington disease): appears in every generation; an affected person usually has an affected parent; each child of an affected heterozygote has a ½ chance.
`],
['Sex chromosomes and X-linked inheritance',`
Sex determination varies: XX/XY in mammals and fruit flies, X0 in some insects, ZW in birds (females are ZW), haplodiploidy in bees, and temperature in some reptiles.
<b>X-linked genes</b> are on the X chromosome. Males have one X, so they are <b>hemizygous</b>: one recessive allele determines their phenotype.
Ex: Morgan's white-eyed fruit flies.
→ A white-eyed male × red-eyed female gave all red-eyed F_1.
→ In the F_2, all white-eyed flies were male.
= The eye-color gene is on the X chromosome. This was the first gene assigned to a specific chromosome.
Ex: A carrier woman (X^{H}X^{h}) and an unaffected man (X^{H}Y) have children. What are the risks of hemophilia?
→ Daughters: ½ X^{H}X^{H}, ½ X^{H}X^{h}, so none affected, half carriers
→ Sons: ½ X^{H}Y, ½ X^{h}Y
= Each son has a ½ chance of hemophilia. X-linked recessive traits pass from carrier mothers to sons and never from father to son.
`],
['When inheritance isn\'t simple Mendelian',`
• <b>Incomplete dominance</b>: the heterozygote is intermediate (red × white four-o'clocks → pink). Often the single functional allele makes only enough pigment for a lighter color.
• <b>Codominance</b>: both alleles are fully expressed. The ABO blood group: I^{A} and I^{B} are codominant (AB blood), and i (type O) is recessive. ABO also shows <b>multiple alleles</b>: three alleles in the population, though each person has two.
• <b>Incomplete penetrance</b>: some individuals with the genotype don't show the trait.
• <b>Pleiotropy</b>: one gene affects many traits (cystic fibrosis affects lungs, pancreas and sweat glands).
• <b>Sex-influenced traits</b>: expressed differently in males and females (pattern baldness is dominant in males, recessive in females).
• <b>Overdominance</b> (heterozygote advantage): heterozygotes do better than either homozygote, as with the sickle-cell allele protecting against malaria.
• <b>Environment</b> affects many phenotypes: hydrangea flower color depends on soil pH; PKU symptoms are prevented by diet.
`],
['Gene interaction',`
Many traits depend on more than one gene.
• <b>Epistasis</b>: alleles of one gene mask the effect of another. In sweet peas, purple flowers need a dominant allele of both C and P; a cross of two CcPp plants gives a 9 purple : 7 white ratio instead of 9:3:3:1.
• <b>Continuous (quantitative) traits</b> such as height, skin color and weight are <b>polygenic</b>: many genes each add a small effect, plus the environment, giving a bell-shaped distribution rather than separate categories.
Ex: Why does the CcPp × CcPp cross give 9:7?
→ Purple needs at least one C and at least one P: C_P_ = 9/16
→ Every other combination (C_pp, ccP_, ccpp) = 3 + 3 + 1 = 7/16 white
= 9 purple : 7 white. Both genes are needed for the same pigment pathway.
`]]);
})();
