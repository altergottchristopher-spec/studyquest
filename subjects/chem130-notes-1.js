// In-depth notes for General Chemistry I, chapters 1–8. Each chapter's D is [[heading, body], …].
// Body markup (rendered by md() in index.html): "$ eq | legend", "! warning", "Ex:" / "→" / "=" worked example, "• " bullet, [[a // b]] fraction, _2 / ^{2+} sub/superscripts.
(()=>{const S=SUBJECTS.find(s=>s.id==='chem130');if(!S)return;const D=(i,d)=>{if(S.ch[i])S.ch[i].D=d};

D(0,[
['Matter and how we classify it',`
Chemistry is the study of <b>matter</b> (anything that has mass and takes up space) and the changes it undergoes. Chemists think on three levels at once: the <b>macroscopic</b> level we can see and measure, the <b>microscopic</b> level of atoms and molecules, and the <b>symbolic</b> level of formulas and equations that connects the two.
Matter exists mainly as a <b>solid</b> (fixed shape and volume, particles locked in place), a <b>liquid</b> (fixed volume, takes the shape of its container, particles slide past each other) or a <b>gas</b> (fills its container, particles far apart and fast). A fourth state, <b>plasma</b>, is a gas of charged particles found in stars and lightning.
A <b>pure substance</b> has a constant composition. It is either an <b>element</b>, which cannot be broken down chemically (gold, O_2), or a <b>compound</b>, two or more elements chemically combined in a fixed ratio (H_2O is always 2 H : 1 O by atoms).
A <b>mixture</b> is a physical blend whose composition can vary. A <b>homogeneous mixture</b> (a <b>solution</b>) looks the same throughout: salt water, air, brass. A <b>heterogeneous mixture</b> has visibly different regions: granite, oil and vinegar, chicken noodle soup.
! "Homogeneous" means uniform composition, not "pure". Air is homogeneous but is a mixture; distilled water is a compound, not a mixture.
`],
['Physical and chemical properties',`
A <b>physical property</b> can be observed without changing what the substance is: color, density, melting point, boiling point, hardness, conductivity. A <b>physical change</b> alters form or state but not identity. Melting ice is still H_2O.
A <b>chemical property</b> describes how a substance can change into new substances: flammability, reactivity with acid, tendency to rust. A <b>chemical change</b> (a reaction) makes new substances. Clues include gas bubbles, a color change, a precipitate, light, or heat given off or absorbed.
Properties are also <b>extensive</b> (depend on how much you have: mass, volume, heat content) or <b>intensive</b> (independent of amount: density, temperature, color). Intensive properties are what identify a substance.
Ex: Classify: (a) iron rusts, (b) alcohol evaporates, (c) density of copper is 8.96 g/cm^3.
→ Rusting makes iron(III) oxide, a new substance: chemical change.
→ Evaporation is a change of state only: physical change.
→ Density does not depend on sample size: intensive physical property.
= (a) chemical, (b) physical, (c) intensive physical property
`],
['Measurements and SI units',`
Every measurement has a <b>number</b> and a <b>unit</b>. Science uses the SI system: base units include the meter (m, length), kilogram (kg, mass), second (s, time), kelvin (K, temperature) and mole (mol, amount).
Prefixes scale units by powers of ten: kilo (k) 10^3, centi (c) 10^{−2}, milli (m) 10^{−3}, micro (µ) 10^{−6}, nano (n) 10^{−9}. Volume is a <b>derived unit</b>: 1 m^3 = 1000 L, and 1 mL = 1 cm^3 exactly.
<b>Density</b> connects mass and volume and is a useful conversion factor:
$ d = [[m // V]] | d = density (g/mL or g/cm³), m = mass (g), V = volume (mL or cm³)
For an irregular solid, find V by <b>water displacement</b>: the rise in water level in a graduated cylinder equals the object's volume. For regular shapes use V = lwh (box), V = πr^2h (cylinder) or V = [[4 // 3]]πr^3 (sphere).
Ex: A 25.0 g metal sample raises the water in a cylinder from 20.0 mL to 23.2 mL. What is its density?
→ V = 23.2 − 20.0 = 3.2 mL
→ d = 25.0 g ÷ 3.2 mL = 7.8 g/mL (2 sig figs, limited by 3.2)
= d = 7.8 g/mL, consistent with iron
`],
['Uncertainty, accuracy, precision and significant figures',`
<b>Exact numbers</b> come from counting (12 eggs) or definitions (1 in = 2.54 cm) and have unlimited certainty. <b>Measured numbers</b> always carry uncertainty: record every certain digit plus one estimated digit.
<b>Accuracy</b> is how close a result is to the true value; <b>precision</b> is how close repeated results are to each other. Results can be precise but inaccurate (a mis-calibrated balance).
Rules for counting <b>significant figures</b>:
• Nonzero digits always count: 2.47 has 3.
• Zeros between nonzero digits count: 1.005 has 4.
• Leading zeros never count: 0.0032 has 2.
• Trailing zeros count only if there is a decimal point: 2.500 has 4; 2500 has 2 (ambiguous); 2500. has 4.
Rules for calculations:
• Multiply or divide: the answer has as many sig figs as the measurement with the fewest.
• Add or subtract: the answer has as many decimal places as the measurement with the fewest.
• Round only at the end; carry extra digits through intermediate steps.
Ex: (12.34 + 1.2) × 0.0450
→ 12.34 + 1.2 = 13.54 → round to one decimal place: 13.5 (3 sig figs)
→ 13.5 × 0.0450 (3 sig figs) = 0.6075
= 0.608
! Writing 2500 g when you mean 4 sig figs is ambiguous. Use scientific notation: 2.500 × 10^3 g.
`],
['Dimensional analysis',`
<b>Dimensional analysis</b> (the factor-label method) treats units like algebra. A <b>conversion factor</b> is a ratio equal to 1, such as [[2.54 cm // 1 in]]. Multiply by factors arranged so the unwanted unit cancels.
$ given × [[wanted unit // given unit]] = answer
Plan the route first (for example lb → g → kg → mg), then write one factor per step. If a unit is squared or cubed, the factor must be too: 1 in^3 = (2.54 cm)^3 = 16.387 cm^3.
Ex: A car travels at 65.0 mi/hr. What is this in m/s? (1 mi = 1609 m)
→ 65.0 mi/hr × [[1609 m // 1 mi]] × [[1 hr // 60 min]] × [[1 min // 60 s]]
→ = 29.05 m/s
= 29.1 m/s (3 sig figs; 1609, 60 and 60 are exact or have more)
Percentages work as conversion factors too: "12.5% sugar by mass" means [[12.5 g sugar // 100 g solution]].
`],
['Temperature scales',`
Temperature measures the average kinetic energy of particles. Three scales are common. Celsius and Kelvin degrees are the same size; Fahrenheit degrees are 5/9 as large.
$ T_{K} = T_{°C} + 273.15 | Kelvin is absolute: 0 K is the lowest possible temperature, so there are no negative kelvins
$ T_{°F} = [[9 // 5]] T_{°C} + 32 &nbsp;&nbsp;&nbsp; T_{°C} = [[5 // 9]] (T_{°F} − 32) | water freezes at 0 °C = 32 °F = 273.15 K and boils at 100 °C = 212 °F
Ex: Convert 98.6 °F to kelvin.
→ T_{°C} = (5/9)(98.6 − 32) = 37.0 °C
→ T_{K} = 37.0 + 273.15 = 310.2 K
= 310.2 K (one decimal place, from 37.0)
! Gas-law and thermodynamics calculations always need kelvin. Never use °C in PV = nRT.
`]]);

D(1,[
['Early atomic theory and the mass laws',`
John Dalton's <b>atomic theory</b> (about 1808) explained the experimental laws of chemistry:
• Matter is made of tiny indivisible atoms.
• All atoms of one element are identical in mass and properties; atoms of different elements differ.
• Compounds form when atoms combine in small whole-number ratios.
• Reactions rearrange atoms; atoms are not created or destroyed.
These ideas explain the <b>law of conservation of mass</b> (mass of products = mass of reactants), the <b>law of definite proportions</b> (a compound always has the same composition by mass), and the <b>law of multiple proportions</b> (when two elements form more than one compound, the masses of one that combine with a fixed mass of the other are in small whole-number ratios, e.g. CO and CO_2 have O in a 1 : 2 ratio).
We now know atoms <i>can</i> be divided into subatomic particles, and isotopes of one element differ in mass, but Dalton's core ideas still hold for chemistry.
`],
['Discovering the parts of the atom',`
<b>J. J. Thomson</b> (1897) used cathode-ray tubes to show that rays were streams of tiny negative particles, <b>electrons</b>, found in all matter. He proposed the <b>plum pudding model</b>: electrons embedded in a diffuse positive sphere.
<b>Robert Millikan</b>'s oil-drop experiment measured the electron's charge, −1.602 × 10^{−19} C, which with Thomson's charge-to-mass ratio gave its tiny mass.
<b>Ernest Rutherford</b>'s gold foil experiment fired alpha particles at thin gold foil. Most passed straight through, but a few bounced back sharply. Conclusion: the atom is mostly empty space with a tiny, dense, positive <b>nucleus</b> holding nearly all the mass. Later the <b>proton</b> and (Chadwick, 1932) the <b>neutron</b> were identified.
• Proton: charge +1, mass ≈ 1 amu, in the nucleus
• Neutron: charge 0, mass ≈ 1 amu, in the nucleus
• Electron: charge −1, mass ≈ 1/1836 amu (≈ 0.00055 amu), outside the nucleus
`],
['Atomic number, mass number and isotopes',`
The <b>atomic number Z</b> is the number of protons; it defines the element. The <b>mass number A</b> is protons + neutrons. A neutral atom has as many electrons as protons; an <b>ion</b> has gained or lost electrons.
$ A = Z + N &nbsp;&nbsp;&nbsp; electrons = Z − charge | N = number of neutrons; charge is +2 for a 2+ cation, −1 for a 1− anion
The nuclear symbol writes A as a superscript and Z as a subscript before the element symbol, for example ^{37}_{17}Cl^−: 17 protons, 20 neutrons, 18 electrons.
<b>Isotopes</b> are atoms of the same element with different numbers of neutrons. They have nearly identical chemistry. The <b>atomic mass</b> on the periodic table is the weighted average of the isotopes' masses:
$ average mass = Σ (fractional abundance × isotope mass)
Ex: Chlorine is 75.78% ^{35}Cl (34.969 amu) and 24.22% ^{37}Cl (36.966 amu). Find its atomic mass.
→ 0.7578 × 34.969 = 26.50 amu
→ 0.2422 × 36.966 = 8.953 amu
= 26.50 + 8.953 = 35.45 amu
To find an unknown abundance, let x = fraction of one isotope and (1 − x) the other, then solve the same equation for x.
`],
['The periodic table',`
Mendeleev arranged elements by atomic mass and grouped those with similar properties, leaving gaps for undiscovered elements. Today the table is ordered by <b>atomic number</b>.
Vertical columns are <b>groups</b> (families, numbered 1–18); horizontal rows are <b>periods</b>. Elements in a group share similar chemistry because they have the same number of valence electrons.
• Group 1: <b>alkali metals</b> (very reactive, form 1+ ions). Group 2: <b>alkaline earth metals</b> (2+ ions).
• Groups 3–12: <b>transition metals</b>. The two rows below the table are the <b>lanthanides</b> and <b>actinides</b>.
• Group 15: pnictogens. Group 16: <b>chalcogens</b>. Group 17: <b>halogens</b> (form 1− ions). Group 18: <b>noble gases</b> (very unreactive).
<b>Metals</b> (left and center) are shiny, conductive and malleable and tend to lose electrons. <b>Nonmetals</b> (upper right) are poor conductors and tend to gain electrons. <b>Metalloids</b> (B, Si, Ge, As, Sb, Te) sit along the staircase and have intermediate properties.
Main-group ion charges follow from the group: group 1 → +1, group 2 → +2, Al → +3, group 15 → −3, group 16 → −2, group 17 → −1.
`],
['Chemical formulas',`
A <b>molecular formula</b> gives the actual number of each atom in a molecule (C_6H_12O_6). An <b>empirical formula</b> gives the simplest whole-number ratio (CH_2O). A <b>structural formula</b> shows how atoms are connected.
Seven elements exist as <b>diatomic molecules</b>: H_2, N_2, O_2, F_2, Cl_2, Br_2, I_2.
<b>Ionic compounds</b> are written as formula units, the lowest ratio of ions that makes a neutral compound. Charges must balance:
Ex: Write the formula for aluminum sulfate.
→ Ions: Al^{3+} and SO_4^{2−}
→ Lowest common multiple of 3 and 2 is 6: 2 Al^{3+} (+6) and 3 SO_4^{2−} (−6)
= Al_2(SO_4)_3, with parentheses around the polyatomic ion
`],
['Formula mass and the mole',`
The <b>mole</b> is the chemist's counting unit: 1 mol contains <b>Avogadro's number</b> of particles. The <b>molar mass</b> (g/mol) equals the formula mass in amu, so the periodic table converts directly between grams and moles.
$ N_{A} = 6.022 × 10^{23} mol^{−1} &nbsp;&nbsp;&nbsp; n = [[m // M]] | n = moles, m = mass (g), M = molar mass (g/mol)
The standard roadmap for conversions is: grams ⇄ moles ⇄ particles. Use molar mass between grams and moles and N_{A} between moles and particles. Subscripts in a formula give mole ratios inside the compound: 1 mol C_6H_12O_6 contains 6 mol C atoms.
Ex: How many hydrogen atoms are in 10.0 g of glucose, C_6H_12O_6 (180.16 g/mol)?
→ 10.0 g × [[1 mol // 180.16 g]] = 0.05551 mol glucose
→ × [[12 mol H // 1 mol glucose]] = 0.6661 mol H
→ × 6.022 × 10^{23} = 4.011 × 10^{23}
= 4.01 × 10^{23} H atoms
`],
['Percent composition and empirical formulas',`
<b>Percent composition</b> is the mass percent of each element in a compound:
$ % element = [[n × (molar mass of element) // molar mass of compound]] × 100% | n = number of that atom in the formula
To find an <b>empirical formula</b> from percents: assume a 100 g sample so percents become grams, convert each to moles, divide all by the smallest, then multiply by a small integer if needed to clear fractions (x.5 → ×2, x.33 → ×3, x.25 → ×4).
To get the <b>molecular formula</b>, divide the molar mass by the empirical formula mass to get a whole number k, and multiply every subscript by k.
Ex: A compound is 80.56% C, 7.51% H, 11.92% O. Find the empirical formula.
→ C: 80.56 g ÷ 12.011 = 6.707 mol; H: 7.51 ÷ 1.008 = 7.45 mol; O: 11.92 ÷ 15.999 = 0.7450 mol
→ Divide by 0.7450: C 9.00, H 10.0, O 1.00
= C_9H_10O
! Don't round 1.5 to 2 or 1.33 to 1. Those mean you must multiply everything by 2 or 3.
`]]);

D(2,[
['Light and electromagnetic radiation',`
Light is <b>electromagnetic radiation</b>: oscillating electric and magnetic fields travelling at the speed of light. A wave is described by its <b>wavelength λ</b> (distance between peaks, often in nm), <b>frequency ν</b> (cycles per second, s^{−1} or Hz) and <b>amplitude</b> (height, related to intensity).
$ c = λν | c = 2.998 × 10^8 m/s, λ in meters, ν in s⁻¹
Wavelength and frequency are inversely related. The spectrum runs from long-wavelength, low-energy radio waves through microwaves, infrared, visible (≈ 400 nm violet to 700 nm red), ultraviolet, X-rays and gamma rays.
Waves show <b>interference</b>: in phase they add (constructive), out of phase they cancel (destructive). This, and diffraction, is evidence that light is a wave.
`],
['Photons and the quantum idea',`
Three experiments could not be explained by classical physics: blackbody radiation, the photoelectric effect and atomic line spectra. Max Planck proposed that energy is <b>quantized</b>: it comes in packets. Einstein extended this, saying light itself is made of <b>photons</b> whose energy depends on frequency:
$ E = hν = [[hc // λ]] | h = 6.626 × 10^{−34} J·s (Planck's constant); E is the energy of ONE photon in J
In the <b>photoelectric effect</b>, light ejects electrons from a metal only above a <b>threshold frequency</b>. Below it, no electrons come off no matter how bright the light, because each photon individually lacks enough energy. Above it, brighter light (more photons) ejects more electrons, and higher frequency ejects faster ones. This is <b>wave–particle duality</b>.
Ex: What is the energy of one mole of photons of 532 nm green light?
→ E per photon = (6.626 × 10^{−34})(2.998 × 10^8) ÷ (532 × 10^{−9} m) = 3.734 × 10^{−19} J
→ × 6.022 × 10^{23} photons/mol = 2.249 × 10^5 J/mol
= 225 kJ/mol
! Convert nm to m (× 10^{−9}) before using E = hc/λ. Forgetting this is the most common error.
`],
['The Bohr model and line spectra',`
Heated or electrified gases emit light only at specific wavelengths, a <b>line spectrum</b> unique to each element (a "fingerprint"). A continuous spectrum like a rainbow contains all wavelengths.
<b>Bohr's model</b> of hydrogen: the electron moves only in allowed orbits (<b>stationary states</b>) with fixed energies.
$ E_{n} = −[[2.179 × 10^{−18} J × Z^2 // n^2]] | n = 1, 2, 3… (principal quantum number); Z = 1 for hydrogen
$ ΔE = 2.179 × 10^{−18} J ([[1 // n_{f}^2]] − [[1 // n_{i}^2]]) | for emission (n_{i} > n_{f}) this gives the energy of the emitted photon
When the electron drops from a higher n to a lower n, a photon carries away the energy difference. Drops to n = 1 give ultraviolet light (Lyman series), to n = 2 visible light (Balmer), to n = 3 infrared (Paschen). Absorbing a photon of exactly the right energy raises the electron.
Bohr's model works only for one-electron species (H, He^+, Li^{2+}) but introduced quantized energy levels.
`],
['Quantum mechanics and orbitals',`
Louis de Broglie proposed that all matter has wave character:
$ λ = [[h // mv]] | m in kg, v in m/s; noticeable only for tiny masses like electrons
Heisenberg's <b>uncertainty principle</b> says we cannot know both the exact position and momentum of an electron at the same time:
$ Δx · mΔv ≥ [[h // 4π]]
So electrons do not follow paths. Schrödinger's equation gives <b>wavefunctions ψ</b>; ψ^2 is the probability of finding the electron. An <b>orbital</b> is a region where the electron is likely to be found, described by three quantum numbers, with a fourth for spin:
• <b>n</b> (principal) = 1, 2, 3…: shell, size and energy
• <b>l</b> (angular momentum) = 0 to n − 1: shape. l = 0 s (sphere), 1 p (dumbbell), 2 d, 3 f
• <b>m_{l}</b> (magnetic) = −l … +l: orientation; the number of values = number of orbitals (s 1, p 3, d 5, f 7)
• <b>m_{s}</b> (spin) = +½ or −½
A shell n has n^2 orbitals and holds up to 2n^2 electrons. The <b>Pauli exclusion principle</b>: no two electrons in an atom share all four quantum numbers, so each orbital holds at most 2 electrons with opposite spins.
`],
['Electron configurations',`
The <b>Aufbau principle</b>: electrons fill the lowest-energy orbitals first. In many-electron atoms, subshells within a shell have different energies (s < p < d < f) because of shielding and penetration, giving this filling order:
$ 1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s 4f 5d 6p
<b>Hund's rule</b>: in a set of equal-energy (degenerate) orbitals, electrons go in singly with parallel spins before pairing. This determines the number of unpaired electrons.
Noble-gas shorthand puts the previous noble gas in brackets: Se = [Ar]4s^23d^{10}4p^4. The periodic table is a map of filling: the s-block is groups 1–2, the p-block groups 13–18, the d-block the transition metals and the f-block the lanthanides and actinides.
<b>Valence electrons</b> are those in the outermost shell (plus partly filled d for transition metals); <b>core electrons</b> are the rest. Main-group elements have valence electrons equal to the last digit of the group number.
Exceptions: half-filled and filled d subshells are extra stable, so Cr = [Ar]4s^13d^5 and Cu = [Ar]4s^13d^{10}.
<b>Ions:</b> anions add electrons to the next available orbital. Transition-metal cations lose the <b>highest-n</b> electrons first, so 4s empties before 3d: Fe^{2+} = [Ar]3d^6.
`],
['Periodic trends',`
Trends come from <b>effective nuclear charge</b> (Z_{eff}, the pull felt by valence electrons after shielding by core electrons) and the shell number n.
$ Z_{eff} ≈ Z − (number of core electrons)
• <b>Atomic radius</b> decreases across a period (Z_{eff} increases, pulling electrons in) and increases down a group (new shells).
• <b>Ionization energy</b> (energy to remove an electron from a gaseous atom, X(g) → X^+(g) + e^−) increases across a period and decreases down a group. Small dips occur at group 13 (removing a p electron) and group 16 (removing a paired electron).
• Successive ionization energies jump sharply once all valence electrons are removed, because the next electron comes from the core. The position of the jump reveals the group.
• <b>Electron affinity</b> (energy change on adding an electron) generally becomes more negative (more favorable) across a period, with halogens most favorable.
• <b>Metallic character</b> increases toward the bottom left.
Ions: cations are smaller than their atoms (fewer electrons, same nucleus); anions are larger. In an <b>isoelectronic series</b> (same electron count, e.g. O^{2−}, F^−, Na^+, Mg^{2+}), radius decreases as nuclear charge increases.
`]]);

D(3,[
['Ionic bonding and lattice energy',`
An <b>ionic bond</b> is the electrostatic attraction between cations and anions, typically formed when a metal transfers electrons to a nonmetal. Ions arrange into a <b>crystal lattice</b>, not discrete molecules. Ionic compounds have high melting points, are brittle, and conduct electricity when molten or dissolved.
Main-group atoms gain or lose electrons to reach a noble-gas configuration (the <b>octet</b>). Transition metals often form several ions (Fe^{2+}, Fe^{3+}).
The strength of an ionic lattice is its <b>lattice energy</b>, the energy needed to separate one mole of the solid into gaseous ions. It follows <b>Coulomb's law</b>:
$ F ∝ [[q_1 q_2 // r^2]] &nbsp;&nbsp;&nbsp; lattice energy ∝ [[q_1 q_2 // r]] | q = ion charges, r = distance between ion centers
Higher charges matter most: MgO (2+, 2−) has a lattice energy about four times that of NaF. For equal charges, smaller ions give larger lattice energies: NaF > NaCl > NaBr > NaI.
`],
['Covalent bonds and electronegativity',`
A <b>covalent bond</b> is a shared pair of electrons, typically between nonmetals. The bond forms because both nuclei attract the shared electrons; the <b>bond length</b> is where attraction and repulsion balance. Double and triple bonds share 4 and 6 electrons and are shorter and stronger.
<b>Electronegativity</b> (EN) is an atom's ability to attract shared electrons. It increases toward the upper right; fluorine (4.0) is highest. The difference in EN classifies a bond:
• ΔEN < 0.4: <b>nonpolar covalent</b>, electrons shared equally (C–H, Cl–Cl)
• ΔEN 0.4–1.8: <b>polar covalent</b>, partial charges δ+ and δ− (H–Cl, O–H)
• ΔEN > 1.8: mostly <b>ionic</b> (NaCl, LiF)
Bond character is a continuum. The size of a bond dipole is measured by its <b>dipole moment</b>:
$ μ = Q × r | Q = partial charge (C), r = distance (m); 1 D = 3.336 × 10^{−30} C·m; 1 e = 1.602 × 10^{−19} C
$ % ionic character = [[μ_{observed} // μ_{calculated for full charges}]] × 100%
`],
['Naming compounds',`
<b>Ionic compounds:</b> name the cation, then the anion. Monatomic anions end in <b>-ide</b> (chloride, oxide, nitride). Metals with more than one possible charge get a Roman numeral for the charge: FeCl_3 is iron(III) chloride, Cu_2O is copper(I) oxide. Never use prefixes for ionic compounds.
Learn the common <b>polyatomic ions</b>: ammonium NH_4^+, hydroxide OH^−, nitrate NO_3^−, nitrite NO_2^−, sulfate SO_4^{2−}, sulfite SO_3^{2−}, carbonate CO_3^{2−}, hydrogen carbonate HCO_3^−, phosphate PO_4^{3−}, acetate C_2H_3O_2^−, cyanide CN^−, permanganate MnO_4^−, chlorate ClO_3^−. "-ate" has one more O than "-ite"; per- adds one more, hypo- removes one (perchlorate ClO_4^−, hypochlorite ClO^−).
<b>Molecular (covalent) compounds:</b> use Greek prefixes for the number of each atom: mono, di, tri, tetra, penta, hexa, hepta, octa, nona, deca. Omit "mono" on the first element. The second element ends in -ide: N_2O_4 dinitrogen tetroxide, CO carbon monoxide, PCl_5 phosphorus pentachloride.
<b>Acids:</b> binary acids are hydro-…-ic acid (HCl hydrochloric acid). Oxyacids follow the anion: -ate → -ic acid (H_2SO_4 sulfuric acid), -ite → -ous acid (HNO_2 nitrous acid).
! Check whether the compound is ionic (contains a metal or NH_4^+) before deciding to use prefixes or Roman numerals.
`],
['Lewis symbols and Lewis structures',`
A <b>Lewis symbol</b> shows an element's valence electrons as dots. A <b>Lewis structure</b> shows how valence electrons are arranged in a molecule as bonding pairs (lines) and lone pairs (dots). Steps:
• Count the total valence electrons. Add one for each negative charge; subtract one for each positive charge.
• Draw the skeleton: the least electronegative atom (never H) usually goes in the center, with single bonds to the others.
• Complete octets on the outer atoms with lone pairs (H gets 2).
• Put any remaining electrons on the central atom.
• If the central atom lacks an octet, turn outer lone pairs into double or triple bonds.
Ex: Draw the Lewis structure of formaldehyde, CH_2O.
→ Valence electrons: C 4 + 2 H 1 + O 6 = 12
→ Skeleton H–C(–H)–O uses 6; O gets 3 lone pairs (6 more): total 12, but C has only 6 electrons
→ Move one O lone pair into a C=O double bond
= H_2C=O, with two lone pairs on O; all atoms have full shells
<b>Exceptions to the octet rule:</b> odd-electron molecules (NO, NO_2, radicals); electron-deficient atoms (B and Be: BF_3 has 6 electrons around B); and <b>expanded octets</b> for period 3 and heavier central atoms (PCl_5, SF_6, I_3^−, XeF_4).
`],
['Formal charge and resonance',`
<b>Formal charge</b> helps choose the best Lewis structure. It is the charge an atom would have if bonding electrons were shared equally:
$ FC = (valence e⁻) − (nonbonding e⁻) − [[1 // 2]](bonding e⁻) | equivalently: valence − dots − lines
The formal charges in a structure add up to the overall charge. The best structure has formal charges as close to zero as possible, and any negative formal charge on the more electronegative atom. That's why HCN (all zero) beats HNC.
<b>Resonance</b> occurs when two or more valid Lewis structures differ only in where electrons are placed, not atoms. The real molecule is a <b>resonance hybrid</b>, an average. Ozone, O_3, has two resonance forms, so both O–O bonds are identical and intermediate between single and double. Nitrate, NO_3^−, has three equivalent forms: each N–O bond has bond order 1⅓.
! Resonance structures do not "flip back and forth"; the molecule is always the hybrid.
`],
['VSEPR: molecular shape',`
<b>Valence shell electron-pair repulsion</b> (VSEPR) theory: electron groups (<b>electron domains</b>) around a central atom spread out as far apart as possible. A single, double or triple bond and a lone pair each count as one domain.
• 2 domains: linear, 180°
• 3 domains: trigonal planar, 120°
• 4 domains: tetrahedral, 109.5°
• 5 domains: trigonal bipyramidal, 90° and 120°
• 6 domains: octahedral, 90°
The <b>electron-pair geometry</b> includes lone pairs; the <b>molecular geometry</b> describes only the atoms. Lone pairs repel more than bonding pairs, squeezing bond angles: CH_4 109.5°, NH_3 107° (trigonal pyramidal), H_2O 104.5° (bent).
With 5 domains lone pairs go in equatorial positions: 4 bonds + 1 lone pair = seesaw (SF_4), 3 + 2 = T-shaped (ClF_3), 2 + 3 = linear (XeF_2). With 6 domains: 5 + 1 = square pyramidal (BrF_5), 4 + 2 = square planar (XeF_4).
`],
['Molecular polarity',`
A molecule is <b>polar</b> if its bond dipoles do not cancel, giving an overall dipole moment. To decide, you need both bond polarity and shape.
• Polar bonds arranged symmetrically cancel: CO_2 (linear), BF_3 (trigonal planar), CCl_4 (tetrahedral), XeF_4 (square planar) and SF_6 are <b>nonpolar</b>.
• Lone pairs on the central atom usually break symmetry: H_2O, NH_3, SO_2 and SF_4 are <b>polar</b>.
• Different outer atoms break symmetry: CH_2Cl_2 and CHCl_3 are polar even though they are tetrahedral.
Polarity controls physical properties: polar molecules dissolve in polar solvents ("like dissolves like"), align in electric fields, and have stronger intermolecular forces and higher boiling points than similar nonpolar molecules.
! A molecule with polar bonds is not automatically polar. Always check the shape.
`]]);

D(4,[
['Valence bond theory',`
<b>Valence bond theory</b> says a covalent bond forms when two atomic orbitals, each holding one electron, <b>overlap</b>, so the shared electron pair is concentrated between the nuclei. Greater overlap means a stronger bond. The potential energy curve shows energy falling as atoms approach, reaching a minimum at the bond length, then rising sharply as nuclei repel.
Two kinds of overlap:
• A <b>sigma (σ) bond</b> forms by end-to-end (head-on) overlap along the axis between nuclei. Electron density is on the axis. Every single bond is a σ bond. Rotation around a σ bond is free.
• A <b>pi (π) bond</b> forms by side-by-side overlap of parallel p orbitals, with density above and below the axis. π bonds are weaker than σ bonds and prevent rotation.
`],
['Hybrid orbitals',`
Simple overlap of s and p orbitals can't explain shapes like the 109.5° angles in CH_4. In <b>hybridization</b>, atomic orbitals on one atom mix to give equivalent <b>hybrid orbitals</b> pointed toward the VSEPR positions. The number of hybrid orbitals always equals the number of atomic orbitals mixed.
$ electron domains → hybridization: &nbsp; 2 → sp &nbsp;·&nbsp; 3 → sp^2 &nbsp;·&nbsp; 4 → sp^3 &nbsp;·&nbsp; 5 → sp^3d &nbsp;·&nbsp; 6 → sp^3d^2
• <b>sp</b>: one s + one p → two orbitals at 180° (linear). Two p orbitals are left unhybridized for π bonds. Examples: BeCl_2, the C in CO_2 and HCN.
• <b>sp^2</b>: one s + two p → three orbitals at 120° (trigonal planar), one p left over. Examples: BF_3, C in C_2H_4 and H_2C=O.
• <b>sp^3</b>: one s + three p → four orbitals at 109.5°. Examples: CH_4, N in NH_3, O in H_2O (lone pairs sit in hybrid orbitals too).
• <b>sp^3d</b> and <b>sp^3d^2</b>: used for expanded octets (PCl_5, SF_6).
Ex: What is the hybridization of each atom in acetonitrile, CH_3–C≡N?
→ CH_3 carbon: 4 domains (4 single bonds) → sp^3
→ Middle carbon: 2 domains (one single, one triple bond) → sp
→ Nitrogen: 2 domains (triple bond + lone pair) → sp
= sp^3, sp, sp
`],
['Multiple bonds: counting σ and π',`
In a multiple bond, the first bond is always σ (hybrid orbital overlap) and the extra bonds are π (unhybridized p overlap):
• Single bond = 1 σ
• Double bond = 1 σ + 1 π
• Triple bond = 1 σ + 2 π
In ethene, H_2C=CH_2, each carbon is sp^2. The C=C has one σ bond from sp^2–sp^2 overlap and one π bond from side-by-side p–p overlap, so the whole molecule is flat. In ethyne, HC≡CH, each carbon is sp, with two perpendicular π bonds.
Ex: Count the σ and π bonds in acetic acid, CH_3COOH.
→ Bonds: 3 C–H, 1 C–C, 1 C=O, 1 C–O, 1 O–H = 7 bonds in total
→ All 7 contain one σ; the C=O adds one π
= 7 σ, 1 π
`],
['Molecular orbital theory',`
<b>Molecular orbital (MO) theory</b> treats electrons as spread over the whole molecule. Combining two atomic orbitals gives two molecular orbitals:
• A <b>bonding MO</b> (lower energy, density between nuclei)
• An <b>antibonding MO</b> (higher energy, marked *, with a node between nuclei)
Electrons fill MOs using the same Aufbau, Pauli and Hund rules. The bond strength is judged by the <b>bond order</b>:
$ bond order = [[(bonding e⁻) − (antibonding e⁻) // 2]] | bond order 0 means no stable bond; higher means stronger and shorter
For second-period diatomics the MO order is σ_{2s}, σ*_{2s}, then π_{2p} below σ_{2p} for B_2, C_2 and N_2, but σ_{2p} below π_{2p} for O_2, F_2 and Ne_2, followed by π*_{2p} and σ*_{2p}.
MO theory explains what Lewis structures can't: O_2 has two unpaired electrons in π* orbitals, so it is <b>paramagnetic</b> (attracted to a magnet), with bond order 2. He_2 has bond order 0 and does not exist. Molecules with all electrons paired are <b>diamagnetic</b>.
Ex: Find the bond order of N_2^+.
→ N_2 has 10 valence electrons: σ_{2s}^2 σ*_{2s}^2 π_{2p}^4 σ_{2p}^2 → bond order (8 − 2)/2 = 3
→ N_2^+ loses one electron from σ_{2p}: bonding 7, antibonding 2
= bond order 2.5, weaker than N_2
`]]);

D(5,[
['Writing and balancing equations',`
A chemical equation shows reactants → products, with <b>coefficients</b> giving the relative numbers of molecules or moles, and physical states (s), (l), (g), (aq). Because atoms are conserved, each element must appear in equal numbers on both sides.
Strategy for balancing:
• Write the correct formulas first. Never change subscripts to balance; change only coefficients.
• Balance elements that appear in only one reactant and one product first.
• Leave elements that appear in several places (often O and H) and free elements (O_2, Fe) for last.
• Treat a polyatomic ion that stays intact (SO_4^{2−}) as a single unit.
• Use the lowest whole-number coefficients; if you used a fraction like 13/2, multiply everything by 2.
Ex: Balance C_2H_6 + O_2 → CO_2 + H_2O.
→ C: 2 CO_2. H: 3 H_2O. Now O on the right = 4 + 3 = 7, so O_2 needs 7/2
→ C_2H_6 + 7/2 O_2 → 2 CO_2 + 3 H_2O
= 2C_2H_6 + 7O_2 → 4CO_2 + 6H_2O
`],
['Types of reactions',`
Recognizing reaction types helps you predict products:
• <b>Synthesis (combination):</b> A + B → AB. 2Na + Cl_2 → 2NaCl
• <b>Decomposition:</b> AB → A + B. 2KClO_3 → 2KCl + 3O_2
• <b>Single replacement:</b> A + BC → AC + B. Zn + CuSO_4 → ZnSO_4 + Cu
• <b>Double replacement (metathesis):</b> AB + CD → AD + CB, including precipitation and acid–base neutralization
• <b>Combustion:</b> a fuel reacts with O_2. Hydrocarbons burn to CO_2 and H_2O
Chemists also classify reactions by what happens: <b>precipitation</b> (an insoluble solid forms), <b>acid–base</b> (H^+ transfer; acid + base → salt + water) and <b>oxidation–reduction</b> (electron transfer). Synthesis, decomposition, single replacement and combustion involving elements are all redox reactions.
`],
['Reaction stoichiometry',`
<b>Stoichiometry</b> uses the coefficients of a balanced equation as mole ratios. The central route is always through moles:
$ grams A → [[1 mol A // M_{A} g]] → moles A → [[b mol B // a mol A]] → moles B → [[M_{B} g // 1 mol B]] → grams B | a and b are the coefficients of A and B
Ex: How many grams of CO_2 form when 15.0 g of pentane burns? C_5H_12 + 8O_2 → 5CO_2 + 6H_2O
→ 15.0 g ÷ 72.15 g/mol = 0.2079 mol C_5H_12
→ × [[5 mol CO_2 // 1 mol C_5H_12]] = 1.040 mol CO_2
→ × 44.01 g/mol = 45.75 g
= 45.7 g CO_2
! The mole ratio is the only step that switches substances. You cannot go directly from grams of A to grams of B.
`],
['Limiting reactant and yields',`
When reactants are not present in the exact mole ratio, one runs out first: the <b>limiting reactant</b>. It decides how much product forms. The other is the <b>excess reactant</b>, and some is left over.
To find the limiting reactant, convert each reactant to moles and divide by its coefficient; the smallest value limits. Equivalently, calculate the product each reactant could make; the one giving less product limits.
The amount calculated from the limiting reactant is the <b>theoretical yield</b>. What you actually collect is the <b>actual yield</b>, usually less because of side reactions, incomplete reactions or losses in transfer.
$ percent yield = [[actual yield // theoretical yield]] × 100%
Ex: 20.00 g Al_2S_3 (150.16 g/mol) reacts with 20.00 g H_2O (18.02 g/mol): Al_2S_3 + 6H_2O → 2Al(OH)_3 + 3H_2S. How much excess remains?
→ Al_2S_3: 0.1332 mol ÷ 1 = 0.1332. H_2O: 1.110 mol ÷ 6 = 0.1850. Al_2S_3 is limiting.
→ H_2O used = 0.1332 × 6 = 0.7992 mol × 18.02 = 14.40 g
= 20.00 − 14.40 = 5.60 g H_2O left over
! A yield above 100% means an error, such as a product that is still wet or impure.
`]]);

D(6,[
['Aqueous solutions and electrolytes',`
A <b>solution</b> is a homogeneous mixture. The <b>solvent</b> is the component present in the greatest amount (water in aqueous solutions); the <b>solutes</b> are the rest.
<b>Electrolytes</b> produce ions in water and conduct electricity:
• <b>Strong electrolytes</b> ionize completely: soluble ionic compounds (NaCl → Na^+ + Cl^−), strong acids (HCl, HBr, HI, HNO_3, H_2SO_4, HClO_4) and strong bases (group 1 hydroxides, Ca, Sr, Ba hydroxides).
• <b>Weak electrolytes</b> ionize only partly: weak acids (acetic acid, HF) and weak bases (NH_3).
• <b>Nonelectrolytes</b> dissolve as neutral molecules: sugar, ethanol, most molecular compounds.
Water dissolves ionic compounds because its polar molecules surround the ions (<b>hydration</b>): the δ− oxygen faces cations and the δ+ hydrogens face anions.
`],
['Precipitation reactions and solubility rules',`
In a <b>precipitation reaction</b>, two solutions of soluble salts are mixed and an insoluble solid, the <b>precipitate</b>, forms. Predict it by swapping partners and checking solubility rules:
• Always soluble: group 1 (Li^+, Na^+, K^+…) and NH_4^+ compounds; nitrates, acetates, chlorates.
• Usually soluble: Cl^−, Br^−, I^−, except with Ag^+, Pb^{2+}, Hg_2^{2+}. Sulfates, except with Ba^{2+}, Sr^{2+}, Pb^{2+}, Ca^{2+}.
• Usually insoluble: carbonates, phosphates, sulfides and hydroxides, except with group 1 and NH_4^+ (and Ba, Sr, Ca hydroxides are somewhat soluble).
There are three ways to write the reaction:
• <b>Molecular equation:</b> all compounds written whole. AgNO_3(aq) + NaCl(aq) → AgCl(s) + NaNO_3(aq)
• <b>Complete ionic equation:</b> strong electrolytes split into ions. Ag^+ + NO_3^− + Na^+ + Cl^− → AgCl(s) + Na^+ + NO_3^−
• <b>Net ionic equation:</b> remove the <b>spectator ions</b> that appear unchanged on both sides. Ag^+(aq) + Cl^−(aq) → AgCl(s)
! Only split strong electrolytes into ions. Solids, liquids, gases and weak electrolytes stay whole.
`],
['Oxidation–reduction reactions',`
<b>Redox reactions</b> transfer electrons. <b>Oxidation</b> is loss of electrons (oxidation number increases); <b>reduction</b> is gain (oxidation number decreases). Memory aid: LEO the lion says GER. The species oxidized is the <b>reducing agent</b>; the species reduced is the <b>oxidizing agent</b>.
Rules for assigning <b>oxidation numbers</b>:
• Free elements are 0 (Fe, O_2, Cl_2). Monatomic ions equal their charge.
• F is −1. O is usually −2 (−1 in peroxides like H_2O_2). H is +1 with nonmetals, −1 with metals (NaH).
• Group 1 is +1 and group 2 is +2 in compounds.
• The sum equals the overall charge: 0 for a compound, the ion charge for a polyatomic ion.
Ex: Find the oxidation number of Cr in Cr_2O_7^{2−}.
→ O: 7 × (−2) = −14
→ 2x − 14 = −2, so 2x = 12
= Cr is +6
<b>Half-reactions</b> separate the electron loss and gain. Fe(s) + Cu^{2+}(aq) → Fe^{2+}(aq) + Cu(s) splits into Fe → Fe^{2+} + 2e^− (oxidation) and Cu^{2+} + 2e^− → Cu (reduction). Electrons lost must equal electrons gained. In acidic solution, balance O with H_2O and H with H^+; in basic solution, then add OH^− to neutralize the H^+.
The <b>activity series</b> ranks metals by how easily they are oxidized. A metal displaces ions of any metal below it: Zn reduces Cu^{2+}, but Cu does not reduce Zn^{2+}.
`],
['Concentration and dilution',`
<b>Molarity</b> is moles of solute per liter of solution. It is a conversion factor between volume and moles:
$ M = [[mol solute // L solution]] &nbsp;&nbsp;&nbsp; mol = M × V | e.g. 0.280 M NaOH means [[0.280 mol NaOH // 1 L solution]]
Ionic solutes give ions in proportion to their formula: 0.215 M (NH_4)_3PO_4 contains 3 × 0.215 = 0.645 M NH_4^+ and 0.215 M PO_4^{3−}.
<b>Dilution</b> adds solvent; moles of solute stay the same, so:
$ M_1V_1 = M_2V_2 | any volume unit works, as long as V₁ and V₂ match
Ex: What volume of 16.0 M HNO_3 is needed to make 2.00 L of 2.00 M solution?
→ V_1 = M_2V_2 ÷ M_1 = (2.00 M)(2.00 L) ÷ 16.0 M
= 0.250 L = 250. mL (add it to water, then dilute to 2.00 L)
Other units: mass percent, ppm and ppb (g solute per 10^6 or 10^9 g solution) for very dilute solutions.
`],
['Solution stoichiometry and titration',`
For reactions in solution, use molarity × volume to get moles, then the mole ratio as usual. In a <b>titration</b>, a solution of known concentration (the <b>titrant</b>) is added from a buret to a measured sample until the reaction is exactly complete: the <b>equivalence point</b>, often shown by an <b>indicator</b> changing color (the end point).
Ex: What volume of 0.150 M HNO_3 reacts with 35.7 mL of 0.108 M Na_2CO_3? Na_2CO_3 + 2HNO_3 → 2NaNO_3 + CO_2 + H_2O
→ mol Na_2CO_3 = 0.0357 L × 0.108 mol/L = 3.856 × 10^{−3} mol
→ mol HNO_3 = × [[2 mol HNO_3 // 1 mol Na_2CO_3]] = 7.711 × 10^{−3} mol
→ V = 7.711 × 10^{−3} mol ÷ 0.150 mol/L = 0.05141 L
= 51.4 mL
! M_1V_1 = M_2V_2 is only for dilution, not for reactions (unless the mole ratio is 1 : 1).
`]]);

D(7,[
['Energy, heat and work',`
<b>Energy</b> is the capacity to do work or supply heat. <b>Kinetic energy</b> is energy of motion (KE = ½mv^2); <b>potential energy</b> is stored energy of position or composition, including chemical energy in bonds. The SI unit is the joule; 1 cal = 4.184 J, and 1 nutritional Calorie = 1 kcal = 4.184 kJ.
Thermochemistry splits the universe into the <b>system</b> (the reaction we study) and the <b>surroundings</b> (everything else). <b>Heat (q)</b> is energy transferred because of a temperature difference.
• <b>Exothermic</b>: the system releases heat to the surroundings, q < 0; the surroundings warm up (combustion, freezing).
• <b>Endothermic</b>: the system absorbs heat, q > 0; the surroundings cool down (melting, cold packs).
The heat needed to change a substance's temperature depends on its <b>specific heat capacity c</b>, the heat to raise 1 g by 1 °C (water: 4.184 J/g·°C, high, so water moderates temperature).
$ q = mcΔT | m = mass (g), c = specific heat (J/g·°C), ΔT = T_{final} − T_{initial} (°C or K)
`],
['Calorimetry',`
A <b>calorimeter</b> measures heat flow. In an isolated calorimeter energy is conserved, so the heat lost by one part equals the heat gained by another:
$ q_{reaction} + q_{solution} = 0 &nbsp;&nbsp;&nbsp; q_{rxn} = −q_{soln} = −m_{soln}c_{soln}ΔT
• A <b>coffee-cup calorimeter</b> works at constant pressure, so the heat measured is ΔH. If the solution warms, the reaction is exothermic (ΔH < 0).
• A <b>bomb calorimeter</b> works at constant volume (a sealed steel vessel), so it measures ΔU. Use the calorimeter's total heat capacity: q_{cal} = C_{cal}ΔT.
Ex: A 1.5 g iron nail (c = 0.449 J/g·°C) at 95.0 °C is placed in water; the final temperature is 57.8 °C. How much heat did the water gain?
→ q_{iron} = (1.5 g)(0.449)(57.8 − 95.0) = −25 J
= q_{water} = +25 J
Ex: 4.25 g cyclohexane (84.16 g/mol) burns in a bomb calorimeter (C = 5.86 kJ/°C); T rises from 23.5 to 39.8 °C. Find the heat of combustion.
→ q_{cal} = 5.86 × 16.3 = 95.5 kJ, so q_{rxn} = −95.5 kJ
→ moles = 4.25 ÷ 84.16 = 0.0505 mol
= −95.5 ÷ 0.0505 = −1.89 × 10^3 kJ/mol
`],
['The first law, internal energy and enthalpy',`
The <b>first law of thermodynamics</b>: energy cannot be created or destroyed, so the energy of the universe is constant. The <b>internal energy U</b> of a system changes by heat and work:
$ ΔU = q + w &nbsp;&nbsp;&nbsp; w = −PΔV | q > 0 heat into the system; w > 0 work done ON the system; 1 L·atm = 101.325 J
When a gas expands it does work on the surroundings, so w is negative. Sign summary: energy entering the system is positive, energy leaving is negative.
<b>State functions</b> depend only on the current state, not on how it was reached: U, H, T, P, V. Heat and work are path-dependent and are not state functions.
<b>Enthalpy</b> H = U + PV. At constant pressure, ΔH = q_{p}, the heat absorbed or released. A <b>thermochemical equation</b> includes ΔH, which scales with the equation:
• Multiply the equation by n → multiply ΔH by n.
• Reverse the equation → change the sign of ΔH.
Ex: 2H_2O(l) → 2H_2(g) + O_2(g), ΔH = +572 kJ. How much heat is needed to produce 5.3 mol H_2?
→ ΔH per mol H_2 = 572 ÷ 2 = 286 kJ
= 5.3 × 286 = 1.5 × 10^3 kJ absorbed (endothermic)
`],
["Hess's law and enthalpies of formation",`
<b>Hess's law</b>: because H is a state function, if a reaction is the sum of several steps, its ΔH is the sum of the steps' ΔH values. Rearrange given equations (reverse or multiply them) so that, when added, they give the target equation and intermediates cancel.
Ex: Find ΔH for 3H_2(g) + O_3(g) → 3H_2O(g), given (1) 2H_2 + O_2 → 2H_2O, ΔH = −483.6 kJ and (2) 3O_2 → 2O_3, ΔH = +285.4 kJ.
→ Multiply (1) by 3/2: 3H_2 + 3/2 O_2 → 3H_2O, ΔH = −725.4 kJ
→ Reverse (2) and halve it: O_3 → 3/2 O_2, ΔH = −142.7 kJ
→ Add: the 3/2 O_2 cancels
= ΔH = −868.1 kJ
The <b>standard enthalpy of formation</b> ΔH°_{f} is the enthalpy change to form <b>1 mol</b> of a compound from its elements in their standard states (25 °C, 1 bar): C(s, graphite), H_2(g), O_2(g), N_2(g), Br_2(l)… Elements in their standard state have ΔH°_{f} = 0.
$ ΔH°_{rxn} = Σ nΔH°_{f}(products) − Σ nΔH°_{f}(reactants)
Ex: CH_4 + 2O_2 → CO_2 + 2H_2O(g). ΔH°_{f} (kJ/mol): CH_4 −74.6, CO_2 −393.5, H_2O(g) −241.8.
→ Products: −393.5 + 2(−241.8) = −877.1
→ Reactants: −74.6 + 0 = −74.6
= ΔH° = −877.1 − (−74.6) = −802.5 kJ
`],
['Bond energies and lattice energy',`
<b>Bond dissociation energy</b> (D) is the energy needed to break one mole of a bond in the gas phase. Breaking bonds always absorbs energy (endothermic); forming bonds releases it. Estimate ΔH from average bond energies:
$ ΔH ≈ Σ D(bonds broken) − Σ D(bonds formed)
Ex: Estimate ΔH for CH_4 + 2O_2 → CO_2 + 2H_2O (C–H 414, O=O 495, C=O 799, O–H 463 kJ/mol).
→ Broken: 4(414) + 2(495) = 2646 kJ
→ Formed: 2(799) + 4(463) = 3450 kJ
= ΔH ≈ 2646 − 3450 = −804 kJ (close to the −802.5 kJ from formation data)
Bond energies are averages over many molecules, so this method gives estimates.
<b>Lattice energy</b> cannot be measured directly. The <b>Born–Haber cycle</b> applies Hess's law to ionic solid formation: sublimate the metal, break the nonmetal bonds, ionize the metal (ionization energy), add electrons to the nonmetal (electron affinity), then form the lattice. The sum of the steps equals ΔH°_{f} of the solid, so the one unknown step, lattice energy, can be calculated.
`]]);
})();
