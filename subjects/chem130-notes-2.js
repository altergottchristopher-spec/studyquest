// In-depth notes for General Chemistry I, chapters 9–16. Same markup as chem130-notes-1.js.
(()=>{const S=SUBJECTS.find(s=>s.id==='chem130');if(!S)return;const D=(i,d)=>{if(S.ch[i])S.ch[i].D=d};

D(8,[
['Gas pressure',`
<b>Pressure</b> is force per unit area. Gas pressure comes from countless molecular collisions with the container walls.
$ P = [[F // A]] | SI unit: pascal, 1 Pa = 1 N/m²
Common units and conversions (all exact):
$ 1 atm = 760 mmHg = 760 torr = 101.325 kPa = 1.01325 bar
A <b>barometer</b> measures atmospheric pressure from the height of a mercury column. A <b>manometer</b> compares a gas sample with the atmosphere: in an open-ended manometer, if the mercury is higher on the gas side, P_{gas} = P_{atm} − h; if it is higher on the open side, P_{gas} = P_{atm} + h.
`],
['The simple gas laws',`
For a fixed amount of gas, pressure, volume and temperature are linked. <b>Temperatures must be in kelvin.</b>
• <b>Boyle's law</b> (constant n, T): pressure and volume are inversely proportional. P_1V_1 = P_2V_2
• <b>Charles's law</b> (constant n, P): volume is proportional to absolute temperature. [[V_1 // T_1]] = [[V_2 // T_2]]
• <b>Gay-Lussac's (Amontons's) law</b> (constant n, V): [[P_1 // T_1]] = [[P_2 // T_2]]
• <b>Avogadro's law</b> (constant P, T): volume is proportional to moles. Equal volumes of gases at the same T and P contain equal numbers of molecules.
They combine into the <b>combined gas law</b>:
$ [[P_1V_1 // T_1]] = [[P_2V_2 // T_2]]
Ex: A balloon holds 2.50 L at 25 °C and 1.00 atm. What is its volume at −10 °C and 0.750 atm?
→ T_1 = 298 K, T_2 = 263 K
→ V_2 = V_1 × [[P_1 // P_2]] × [[T_2 // T_1]] = 2.50 × [[1.00 // 0.750]] × [[263 // 298]]
= 2.94 L
`],
['The ideal gas law',`
$ PV = nRT | R = 0.08206 L·atm/mol·K = 8.314 J/mol·K; T in K; match the units of P and V to R
At <b>STP</b> (0 °C = 273.15 K, 1 atm) one mole of an ideal gas occupies 22.4 L. (Some texts use 1 bar as standard; then it is 22.7 L.)
Rearranging gives <b>density</b> and <b>molar mass</b>:
$ d = [[PM // RT]] &nbsp;&nbsp;&nbsp; M = [[dRT // P]] | d in g/L, M in g/mol
Denser gases have larger molar mass; heating a gas at constant pressure lowers its density (hot-air balloons).
Ex: A 0.500 L flask holds 1.20 g of a gas at 27 °C and 1.50 atm. What is its molar mass?
→ n = PV/RT = (1.50)(0.500) ÷ (0.08206 × 300.) = 0.03047 mol
→ M = 1.20 g ÷ 0.03047 mol
= 39.4 g/mol (likely argon)
`],
['Gas mixtures and stoichiometry',`
<b>Dalton's law of partial pressures</b>: in a mixture, each gas behaves independently, and the total pressure is the sum of the partial pressures.
$ P_{total} = P_{A} + P_{B} + … &nbsp;&nbsp;&nbsp; P_{A} = χ_{A} P_{total} | χ_{A} = mole fraction = n_{A} / n_{total}
When a gas is <b>collected over water</b>, it is saturated with water vapor: P_{gas} = P_{total} − P_{H₂O}, using the vapor pressure of water at that temperature.
In <b>gas stoichiometry</b>, use PV = nRT to convert between volume and moles, then use mole ratios as usual. At the same T and P, volumes of gases react in the same ratio as their coefficients (Gay-Lussac's law of combining volumes).
Ex: How many liters of O_2 at STP are needed to burn 10.0 g of C_3H_8? C_3H_8 + 5O_2 → 3CO_2 + 4H_2O
→ 10.0 g ÷ 44.10 g/mol = 0.2268 mol C_3H_8
→ × 5 = 1.134 mol O_2
= × 22.4 L/mol = 25.4 L O_2
`],
['Effusion, diffusion and kinetic-molecular theory',`
The <b>kinetic-molecular theory</b> explains gas behavior with a few assumptions:
• Gases are particles in constant, random, straight-line motion.
• The particles' own volume is negligible compared with the container.
• Collisions are elastic, and there are no attractions or repulsions between particles.
• The average kinetic energy is proportional to the kelvin temperature, the same for all gases at a given T.
Since KE is the same at a given T, lighter molecules move faster:
$ u_{rms} = √[[3RT // M]] | R = 8.314 J/mol·K, M in kg/mol, u in m/s
<b>Diffusion</b> is a gas spreading through another; <b>effusion</b> is escape through a tiny hole. <b>Graham's law</b>:
$ [[rate_{A} // rate_{B}]] = √[[M_{B} // M_{A}]]
Ex: How much faster does H_2 effuse than O_2?
→ √(32.00 ÷ 2.016) = √15.87
= about 3.98 times faster
`],
['Real gases',`
Real gases deviate from ideal behavior at <b>high pressure</b> (molecules take up a significant share of the volume) and <b>low temperature</b> (attractions slow molecules before they hit the walls, lowering pressure). Gases behave most ideally at high T and low P.
The <b>van der Waals equation</b> corrects for both effects:
$ (P + [[an^2 // V^2]])(V − nb) = nRT | a corrects for attractions (larger for polar or big molecules); b corrects for molecular volume
The <b>compressibility factor</b> Z = PV/nRT is 1 for an ideal gas; Z < 1 when attractions dominate and Z > 1 when molecular volume dominates.
`]]);

D(9,[
['Intermolecular forces',`
<b>Intermolecular forces</b> (IMFs) are attractions between separate molecules. They are much weaker than covalent bonds but determine boiling points, melting points, viscosity and solubility. From weakest to strongest (for similar-sized molecules):
• <b>London dispersion forces</b>: temporary dipoles from momentary electron shifts. Present in all molecules. They increase with molar mass and number of electrons (more <b>polarizable</b> electron clouds) and with greater surface contact (n-pentane > neopentane).
• <b>Dipole–dipole forces</b>: between polar molecules, δ+ of one attracts δ− of another.
• <b>Hydrogen bonding</b>: a strong dipole–dipole attraction when H is bonded to N, O or F and is attracted to a lone pair on another N, O or F. It explains water's high boiling point and ice's open, less dense structure.
• <b>Ion–dipole forces</b>: between ions and polar molecules, as in dissolving salt in water.
! Hydrogen bonds are between molecules, not the O–H bonds inside a molecule. And size matters: large nonpolar molecules (I_2) can have stronger total IMFs than small polar ones (HCl).
`],
['Properties of liquids',`
Stronger IMFs mean:
• higher <b>viscosity</b> (resistance to flow; viscosity decreases as temperature rises)
• higher <b>surface tension</b> (energy needed to increase surface area; the surface molecules are pulled inward)
• lower <b>vapor pressure</b> and a higher boiling point
<b>Capillary action</b> depends on <b>cohesive</b> (liquid–liquid) versus <b>adhesive</b> (liquid–surface) forces. Water climbs glass tubes and forms a concave meniscus because adhesion to glass beats cohesion; mercury forms a convex meniscus.
<b>Vapor pressure</b> is the pressure of vapor in equilibrium with the liquid in a closed container. It rises steeply with temperature. A liquid boils when its vapor pressure equals the external pressure; the <b>normal boiling point</b> is the temperature at which vapor pressure = 1 atm. The <b>Clausius–Clapeyron equation</b> relates vapor pressure to temperature:
$ ln[[P_2 // P_1]] = −[[ΔH_{vap} // R]] ([[1 // T_2]] − [[1 // T_1]]) | R = 8.314 J/mol·K; ΔH_{vap} in J/mol; T in K
`],
['Phase transitions and heating curves',`
Phase changes require or release energy even though temperature stays constant during the change:
• Endothermic: melting (fusion), vaporization, sublimation (ΔH > 0)
• Exothermic: freezing, condensation, deposition (ΔH < 0)
• ΔH_{sub} = ΔH_{fus} + ΔH_{vap}, and vaporization takes much more energy than fusion
A <b>heating curve</b> alternates sloped segments (warming one phase, q = mcΔT) and flat plateaus (phase change, q = nΔH).
Ex: How much heat turns 10.0 g of ice at 0 °C into water at 25.0 °C? (ΔH_{fus} = 6.01 kJ/mol)
→ Melt: (10.0 ÷ 18.02) mol × 6.01 kJ/mol = 3.335 kJ
→ Warm: 10.0 g × 4.184 J/g·°C × 25.0 °C = 1046 J = 1.046 kJ
= Total = 4.38 kJ
`],
['Phase diagrams',`
A <b>phase diagram</b> plots pressure against temperature and shows which phase is stable at each condition. The lines are where two phases coexist in equilibrium.
• The <b>triple point</b> is where solid, liquid and gas all coexist.
• The <b>critical point</b> ends the liquid–gas line. Above the critical temperature and pressure the substance is a <b>supercritical fluid</b>, with no distinction between liquid and gas.
• The normal melting and boiling points are where the lines cross 1 atm.
• If the triple point is above 1 atm (CO_2: 5.1 atm), the solid sublimes at normal pressure: dry ice.
Water is unusual: its solid–liquid line slopes slightly to the left, because ice is less dense than liquid water. Raising the pressure can melt ice.
`],
['Types of solids',`
Solids are <b>crystalline</b> (ordered, repeating pattern, sharp melting point) or <b>amorphous</b> (disordered, like glass, softening over a range). Crystalline solids are classified by what holds them together:
• <b>Ionic</b> (NaCl): ions held by ionic bonds; hard, brittle, high melting, conduct when molten or dissolved.
• <b>Metallic</b> (Cu, Fe): cations in a "sea" of delocalized electrons; conductive, malleable, ductile, melting points vary.
• <b>Covalent network</b> (diamond, SiO_2, graphite): atoms joined by a continuous web of covalent bonds; very hard, very high melting, usually nonconductive (graphite is an exception).
• <b>Molecular</b> (ice, dry ice, sugar): molecules held by IMFs; soft, low melting, nonconductive.
`],
['Crystal lattices and unit cells',`
A crystal is built by repeating a <b>unit cell</b>, the smallest repeating unit. In cubic cells, atoms at corners are shared by 8 cells, on faces by 2, on edges by 4, and atoms in the body belong entirely to one cell.
• <b>Simple cubic</b>: atoms at the 8 corners → 8 × ⅛ = <b>1 atom per cell</b>; coordination number 6; edge a = 2r; 52% of space filled
• <b>Body-centered cubic (bcc)</b>: corners + one in the center → <b>2 atoms</b>; coordination number 8; body diagonal = 4r, so a = 4r/√3; 68% filled
• <b>Face-centered cubic (fcc)</b>: corners + face centers → 8 × ⅛ + 6 × ½ = <b>4 atoms</b>; coordination number 12; face diagonal = 4r, so a = 2√2 r; 74% filled (cubic closest packing)
Density comes from the unit cell:
$ d = [[(atoms per cell) × (molar mass) // N_{A} × a^3]] | a = edge length in cm
Ex: Silver is fcc with a = 408.6 pm. Find its density (107.87 g/mol).
→ Mass of cell = 4 × 107.87 ÷ 6.022 × 10^{23} = 7.165 × 10^{−22} g
→ a = 4.086 × 10^{−8} cm, so a^3 = 6.822 × 10^{−23} cm^3
= d = 10.50 g/cm^3
`]]);

D(10,[
['The dissolution process',`
A solution forms when solute particles disperse evenly in a solvent. Dissolving involves three energy steps: separating solute particles (endothermic), separating solvent particles (endothermic) and forming solute–solvent attractions (exothermic). The overall <b>enthalpy of solution</b> can be positive (cold packs, NH_4NO_3) or negative (hot packs, CaCl_2).
Dissolving is driven largely by the increase in <b>disorder</b> (entropy) when particles mix, so even slightly endothermic processes can be spontaneous.
The rule of thumb is <b>"like dissolves like"</b>: polar and ionic solutes dissolve in polar solvents (salt and sugar in water); nonpolar solutes dissolve in nonpolar solvents (oil in hexane). Liquids that mix in all proportions are <b>miscible</b>; those that separate into layers are <b>immiscible</b>.
`],
['Electrolytes',`
When ionic compounds dissolve, water molecules pull ions out of the lattice and surround them (<b>hydration</b>), a process called <b>dissociation</b>. Some molecular compounds react with water to make ions (<b>ionization</b>): HCl + H_2O → H_3O^+ + Cl^−.
• <b>Strong electrolytes</b> are essentially 100% ions: soluble salts, strong acids and strong bases. They conduct well.
• <b>Weak electrolytes</b> are only slightly ionized (acetic acid, NH_3) and conduct weakly.
• <b>Nonelectrolytes</b> (sugar, ethanol) give no ions.
The number of particles matters for colligative properties: 1 mol NaCl gives 2 mol of ions; 1 mol CaCl_2 gives 3 mol.
`],
['Solubility',`
<b>Solubility</b> is the maximum amount of solute that dissolves in a given amount of solvent at a given temperature. A <b>saturated</b> solution holds that maximum and is in dynamic equilibrium with undissolved solute; an <b>unsaturated</b> one holds less; a <b>supersaturated</b> one holds more temporarily and is unstable.
<b>Temperature:</b> most solids become more soluble at higher temperature, but gases become <b>less</b> soluble (warm soda goes flat; warm water holds less O_2 for fish).
<b>Pressure</b> affects gas solubility, described by <b>Henry's law</b>:
$ C_{g} = k_{H} P_{g} | C_{g} = gas concentration (M), k_{H} = Henry's constant (M/atm), P_{g} = partial pressure of the gas
Ex: k_{H} for CO_2 in water is 3.4 × 10^{−2} M/atm. What is the CO_2 concentration under 2.5 atm of CO_2?
= C = (3.4 × 10^{−2})(2.5) = 0.085 M
`],
['Ways of expressing concentration',`
Several units are used, each suited to different purposes:
$ molarity M = [[mol solute // L solution]] | changes slightly with temperature because volume does
$ molality m = [[mol solute // kg solvent]] | temperature-independent; used for boiling and freezing points
$ mole fraction χ_{A} = [[mol A // total mol]] &nbsp;&nbsp;&nbsp; mass % = [[g solute // g solution]] × 100
Parts per million (ppm) and per billion (ppb) express trace concentrations: 1 ppm = 1 g solute per 10^6 g solution ≈ 1 mg/L for dilute aqueous solutions.
Ex: 10.0 g of glucose (180.16 g/mol) is dissolved in 250. g of water. Find the molality.
→ mol = 10.0 ÷ 180.16 = 0.05551 mol
= m = 0.05551 mol ÷ 0.250 kg = 0.222 m
! Molality divides by kilograms of <i>solvent</i>, not liters of solution. Don't add the solute's mass.
`],
['Colligative properties',`
<b>Colligative properties</b> depend only on the <b>number</b> of dissolved particles, not their identity. The <b>van't Hoff factor i</b> is the number of particles per formula unit: 1 for nonelectrolytes, about 2 for NaCl, about 3 for CaCl_2. Measured values are slightly lower due to ion pairing.
• <b>Vapor-pressure lowering</b> (Raoult's law): solute particles reduce the solvent's escape into vapor.
$ P_{solution} = χ_{solvent} P°_{solvent}
• <b>Boiling-point elevation</b> and <b>freezing-point depression</b>:
$ ΔT_{b} = i K_{b} m &nbsp;&nbsp;&nbsp; ΔT_{f} = i K_{f} m | water: K_{b} = 0.512 °C/m, K_{f} = 1.86 °C/m; m = molality
• <b>Osmotic pressure</b>: solvent flows through a semipermeable membrane toward the more concentrated solution (<b>osmosis</b>). The pressure needed to stop it:
$ Π = iMRT | M = molarity, R = 0.08206 L·atm/mol·K, T in K
Ex: What is the freezing point of 0.20 m CaCl_2 in water?
→ ΔT_{f} = (3)(1.86)(0.20) = 1.12 °C
= T_{f} = −1.1 °C
Cells in <b>isotonic</b> solutions keep their shape; in <b>hypotonic</b> solutions water enters and they swell (hemolysis); in <b>hypertonic</b> solutions they shrink (crenation). Colligative properties can also determine molar mass: measure ΔT or Π, find the moles, then divide the mass by the moles.
`],
['Colloids',`
A <b>colloid</b> contains dispersed particles (about 1–1000 nm) larger than in a solution but too small to settle out. Examples: milk and mayonnaise (emulsions), fog (aerosol), gelatin (gel), whipped cream (foam).
Colloids scatter light, the <b>Tyndall effect</b>: a beam passing through is visible, unlike in a true solution. <b>Emulsifying agents</b> stabilize mixtures of immiscible liquids. Soaps and detergents have a polar "head" and a nonpolar "tail", forming <b>micelles</b> that trap grease inside.
`]]);

D(11,[
['Reaction rates',`
The <b>rate</b> of a reaction is the change in concentration per unit time. For aA + bB → cC + dD, rates are related through the coefficients, with reactants disappearing (negative signs):
$ rate = −[[1 // a]][[Δ[A] // Δt]] = −[[1 // b]][[Δ[B] // Δt]] = [[1 // c]][[Δ[C] // Δt]] = [[1 // d]][[Δ[D] // Δt]]
The <b>average rate</b> is measured over an interval; the <b>instantaneous rate</b> is the slope of the tangent to the concentration–time curve; the <b>initial rate</b> is taken at t = 0. Rates usually slow as reactants are used up.
Ex: In 2N_2O_5 → 4NO_2 + O_2, NO_2 forms at 0.040 M/s. How fast is N_2O_5 consumed?
= Δ[N_2O_5]/Δt = −(2/4)(0.040) = −0.020 M/s
`],
['Factors that affect rates',`
Reactions occur when particles <b>collide</b> with enough energy and the right orientation. Anything that increases effective collisions increases the rate:
• <b>Nature of the reactants:</b> ions in solution react almost instantly; breaking strong covalent bonds is slow.
• <b>Concentration</b> (or gas pressure): more particles, more collisions.
• <b>Surface area</b>: powders react faster than chunks (only surface particles can collide).
• <b>Temperature</b>: a higher T gives faster particles and, more importantly, a much larger fraction with enough energy to react.
• <b>Catalysts</b>: provide a lower-energy pathway.
`],
['Rate laws and reaction order',`
A <b>rate law</b> relates rate to reactant concentrations:
$ rate = k[A]^{m}[B]^{n} | k = rate constant (depends on T); m and n = orders, found by EXPERIMENT, not from coefficients
The <b>overall order</b> is m + n. Units of k depend on overall order: zero order M/s, first order s^{−1}, second order M^{−1}s^{−1}.
• Zero order in A: the rate doesn't change when [A] changes.
• First order: doubling [A] doubles the rate.
• Second order: doubling [A] quadruples the rate.
Use the <b>method of initial rates</b>: compare experiments where only one concentration changes.
Ex: Doubling [NO] (with [O_2] constant) increases the rate by 4×; doubling [O_2] doubles the rate. Find the rate law.
→ 2^{m} = 4 → m = 2 (second order in NO)
→ 2^{n} = 2 → n = 1 (first order in O_2)
= rate = k[NO]^2[O_2], third order overall
`],
['Integrated rate laws and half-life',`
Integrated rate laws give concentration as a function of time. Each order gives a straight line on a different plot, which is how order is identified from data:
$ zero order: [A] = −kt + [A]_0 &nbsp;&nbsp;&nbsp; t_{½} = [[[A]_0 // 2k]] | plot [A] vs t is linear, slope −k
$ first order: ln[A] = −kt + ln[A]_0 &nbsp;&nbsp;&nbsp; t_{½} = [[0.693 // k]] | plot ln[A] vs t is linear, slope −k
$ second order: [[1 // [A]]] = kt + [[1 // [A]_0]] &nbsp;&nbsp;&nbsp; t_{½} = [[1 // k[A]_0]] | plot 1/[A] vs t is linear, slope +k
The <b>half-life</b> t_{½} is the time for [A] to fall to half its value. Only for first-order reactions is it constant, independent of concentration. Radioactive decay is first order: after n half-lives, (½)^{n} of the sample remains.
Ex: A first-order reaction has k = 0.0123 s^{−1}. How long until 25% of A remains?
→ 25% is two half-lives. t_{½} = 0.693 ÷ 0.0123 = 56.3 s
= t = 2 × 56.3 = 113 s
`],
['Temperature and the Arrhenius equation',`
<b>Collision theory</b>: molecules must collide with enough energy to reach the <b>activated complex</b> (transition state) at the top of the energy barrier, the <b>activation energy E_{a}</b>, and with the proper orientation. A reaction profile plots energy against reaction progress: E_{a} is the height from reactants to the peak, and ΔH is the difference between products and reactants.
The <b>Arrhenius equation</b> links k, temperature and E_{a}:
$ k = Ae^{−E_{a}/RT} | A = frequency factor (collision frequency × orientation); R = 8.314 J/mol·K
$ ln[[k_2 // k_1]] = −[[E_{a} // R]] ([[1 // T_2]] − [[1 // T_1]])
A plot of ln k against 1/T is a straight line with slope −E_{a}/R. A common rule of thumb: many reactions roughly double in rate for each 10 °C rise.
`],
['Mechanisms and catalysis',`
A <b>reaction mechanism</b> is the series of <b>elementary steps</b> by which a reaction happens. Their sum gives the overall equation; species made in one step and used in a later one are <b>intermediates</b>.
For an elementary step, and only then, the rate law follows the coefficients: a <b>unimolecular</b> step A → products has rate = k[A]; a <b>bimolecular</b> step A + B → products has rate = k[A][B]. Termolecular steps are rare.
The slowest step is the <b>rate-determining step</b>; the overall rate law matches it. A proposed mechanism must add up to the overall equation and agree with the experimental rate law.
A <b>catalyst</b> speeds up a reaction by providing an alternative mechanism with a lower E_{a}. It is not consumed: it appears in an early step and is regenerated later. It does not change ΔH or the position of equilibrium.
• <b>Homogeneous</b> catalysts are in the same phase as the reactants.
• <b>Heterogeneous</b> catalysts are a different phase, often a solid surface (catalytic converters, Haber process iron).
• <b>Enzymes</b> are biological catalysts with highly specific active sites.
`]]);

D(12,[
['Dynamic equilibrium',`
Many reactions are <b>reversible</b>. As products build up, the reverse reaction speeds up, until forward and reverse rates are equal. At <b>equilibrium</b>, concentrations stop changing, but both reactions continue: the equilibrium is <b>dynamic</b>. Equilibrium can be reached from either direction and is written with a double arrow ⇌.
! Equal rates does not mean equal concentrations. Equilibrium mixtures can be mostly products or mostly reactants.
`],
['The equilibrium constant',`
For aA + bB ⇌ cC + dD, the <b>reaction quotient</b> Q and the <b>equilibrium constant</b> K have the same form, products over reactants, each raised to its coefficient:
$ K_{c} = [[[C]^{c}[D]^{d} // [A]^{a}[B]^{b}]] | concentrations in M, measured AT equilibrium; Q uses the concentrations at any moment
For gases, use partial pressures to write K_{p}. The two are related by:
$ K_{p} = K_{c}(RT)^{Δn} | Δn = moles of gaseous products − moles of gaseous reactants; R = 0.08206; T in K
• K ≫ 1: equilibrium lies to the right (mostly products). K ≪ 1: mostly reactants.
• Q < K: the reaction proceeds forward. Q > K: it proceeds in reverse. Q = K: at equilibrium.
Manipulating K: reversing a reaction gives 1/K; multiplying the equation by n gives K^{n}; adding reactions multiplies their K values.
`],
['Heterogeneous equilibria',`
In a <b>homogeneous</b> equilibrium all species are in one phase. In a <b>heterogeneous</b> equilibrium several phases are present. Pure solids and pure liquids have constant "concentrations" (their activity is 1), so they are <b>left out</b> of K expressions.
Ex: Write K_{c} for CaCO_3(s) ⇌ CaO(s) + CO_2(g).
= K_{c} = [CO_2]; the solids don't appear
Similarly, water is omitted when it is the solvent in aqueous reactions.
`],
['Calculating equilibrium concentrations: ICE tables',`
Organize equilibrium problems with an <b>ICE table</b>: Initial concentrations, Change (in terms of x, using the coefficients) and Equilibrium (I + C). Substitute the equilibrium row into the K expression and solve for x.
Ex: 1.00 mol H_2 and 1.00 mol I_2 are placed in a 1.00 L flask. H_2 + I_2 ⇌ 2HI, K_{c} = 49.0. Find the equilibrium concentrations.
→ I: [H_2] = [I_2] = 1.00, [HI] = 0. C: −x, −x, +2x. E: 1.00 − x, 1.00 − x, 2x
→ 49.0 = [[(2x)^2 // (1.00 − x)^2]]. Take square roots: 7.00 = 2x ÷ (1.00 − x)
→ 7.00 − 7.00x = 2x, so x = 0.778
= [H_2] = [I_2] = 0.222 M, [HI] = 1.56 M
When K is very small, x is often negligible compared with the initial concentration, so (C − x) ≈ C. Check afterwards that x is under 5% of C. Otherwise use the quadratic formula:
$ x = [[−b ± √(b^2 − 4ac) // 2a]]
`],
["Le Châtelier's principle",`
<b>Le Châtelier's principle</b>: if a system at equilibrium is disturbed, it shifts to partly counteract the disturbance.
• <b>Add a reactant or remove a product</b> → Q < K → shifts right (toward products). Adding a product shifts left.
• <b>Decrease volume (increase pressure)</b> → shifts toward the side with <b>fewer moles of gas</b>. If both sides have equal moles of gas, there's no shift. Adding an inert gas at constant volume changes nothing.
• <b>Temperature</b> changes K itself. Treat heat as a reactant (endothermic) or a product (exothermic). Raising T shifts an endothermic reaction right (K increases) and an exothermic reaction left (K decreases).
• A <b>catalyst</b> speeds up reaching equilibrium but does not shift it.
Ex: N_2(g) + 3H_2(g) ⇌ 2NH_3(g), ΔH = −92 kJ. How do you maximize NH_3?
→ High pressure: 4 mol gas → 2 mol gas, so pressure favors the right
→ Remove NH_3 as it forms
= Low temperature favors NH_3 too, but it is slow, so industry compromises at a moderate temperature with an iron catalyst (Haber process)
`]]);

D(13,[
['Brønsted–Lowry acids and bases',`
A <b>Brønsted–Lowry acid</b> is a proton (H^+) donor; a <b>base</b> is a proton acceptor. Every acid–base reaction gives a <b>conjugate acid–base pair</b>, two species that differ by one H^+:
$ HA + H_2O ⇌ H_3O^+ + A^− | HA/A⁻ and H₃O⁺/H₂O are conjugate pairs
Water is <b>amphiprotic</b>: it can act as an acid or a base. It even reacts with itself (<b>autoionization</b>):
$ K_{w} = [H_3O^+][OH^−] = 1.0 × 10^{−14} at 25 °C
The <b>pH</b> scale expresses [H_3O^+] logarithmically:
$ pH = −log[H_3O^+] &nbsp;&nbsp;&nbsp; pOH = −log[OH^−] &nbsp;&nbsp;&nbsp; pH + pOH = 14.00 | [H₃O⁺] = 10^−pH; at 25 °C neutral pH = 7
Acidic solutions have pH < 7, basic solutions pH > 7. Each pH unit is a tenfold change in [H_3O^+]. Sig figs: the number of decimal places in pH equals the sig figs in the concentration.
`],
['Strong and weak acids and bases',`
<b>Strong acids</b> ionize completely: HCl, HBr, HI, HNO_3, H_2SO_4 (first H), HClO_4. For a strong acid, [H_3O^+] = the acid's concentration. <b>Strong bases</b>: group 1 hydroxides and Ca, Sr, Ba hydroxides; [OH^−] = concentration × number of OH^−.
<b>Weak acids</b> ionize only partly, with an <b>acid ionization constant</b>:
$ K_{a} = [[[H_3O^+][A^−] // [HA]]] &nbsp;&nbsp;&nbsp; K_{b} = [[[BH^+][OH^−] // [B]]] &nbsp;&nbsp;&nbsp; K_{a} × K_{b} = K_{w} | the last relation holds for a conjugate pair; pKa = −log Ka
A larger K_{a} (smaller pK_{a}) means a stronger acid. The stronger the acid, the weaker its conjugate base. Strong acids have conjugate bases (Cl^−, NO_3^−) too weak to act as bases in water.
$ percent ionization = [[[H_3O^+]_{eq} // [HA]_0]] × 100% | increases as the acid is diluted
Acid strength from structure: for binary acids, strength increases down a group (weaker H–X bond: HF < HCl < HBr < HI). For oxyacids, it increases with the central atom's electronegativity and with more O atoms (HClO < HClO_2 < HClO_3 < HClO_4).
`],
['Calculating pH of weak acids and bases',`
Use an ICE table with the K_{a} or K_{b} expression. Usually x ≪ C, so C − x ≈ C:
$ x = [H_3O^+] ≈ √(K_{a} × C) | check the 5% rule afterwards; for a weak base use K_{b} to find [OH⁻]
Ex: Find the pH of 0.10 M acetic acid (K_{a} = 1.8 × 10^{−5}).
→ K_{a} = [[x^2 // 0.10 − x]] ≈ [[x^2 // 0.10]]
→ x = √(1.8 × 10^{−6}) = 1.34 × 10^{−3} M (1.3% of 0.10, so the approximation is fine)
= pH = −log(1.34 × 10^{−3}) = 2.87
Ex: Find the pH of 0.20 M NH_3 (K_{b} = 1.8 × 10^{−5}).
→ [OH^−] = √(1.8 × 10^{−5} × 0.20) = 1.90 × 10^{−3} M
→ pOH = 2.72
= pH = 14.00 − 2.72 = 11.28
`],
['Salt solutions (hydrolysis)',`
Ions from salts can react with water to change the pH:
• Cation from a strong base (Na^+, K^+, Ca^{2+}) and anion from a strong acid (Cl^−, NO_3^−): <b>neutral</b> (NaCl, pH 7).
• Anion that is the conjugate base of a weak acid (F^−, C_2H_3O_2^−, CO_3^{2−}): <b>basic</b>. NaC_2H_3O_2 has pH > 7.
• Cation that is the conjugate acid of a weak base (NH_4^+), or a small, highly charged metal ion (Al^{3+}, Fe^{3+}): <b>acidic</b>. NH_4Cl has pH < 7.
• Both ions react: compare K_{a} of the cation with K_{b} of the anion; the larger wins.
Ex: What is the K_{b} of the fluoride ion? (K_{a} of HF = 6.8 × 10^{−4})
= K_{b} = K_{w} ÷ K_{a} = 1.0 × 10^{−14} ÷ 6.8 × 10^{−4} = 1.5 × 10^{−11}
`],
['Polyprotic acids',`
<b>Polyprotic acids</b> have more than one ionizable H, which come off one at a time, each with its own constant: H_2SO_4, H_2CO_3, H_3PO_4. Each successive K_{a} is much smaller (K_{a1} ≫ K_{a2} ≫ K_{a3}), because removing H^+ from a negative ion is harder.
Consequences for calculations:
• The pH is determined almost entirely by the first ionization; treat it like a monoprotic acid with K_{a1}.
• For a diprotic acid H_2A, the concentration of A^{2−} is approximately K_{a2}.
• Sulfuric acid is the exception: its first ionization is strong, its second (K_{a2} = 1.2 × 10^{−2}) is weak.
`]]);

D(14,[
['The common-ion effect',`
Adding an ion already involved in an equilibrium shifts the equilibrium away from that ion (Le Châtelier). This is the <b>common-ion effect</b>.
• Adding NaC_2H_3O_2 to acetic acid supplies extra acetate, suppressing the acid's ionization: the pH rises.
• Adding NaCl to a saturated AgCl solution lowers AgCl's solubility, because the extra Cl^− pushes AgCl(s) ⇌ Ag^+ + Cl^− to the left.
`],
['Buffers',`
A <b>buffer</b> resists changes in pH when small amounts of acid or base are added. It contains a weak acid and its conjugate base (or a weak base and its conjugate acid) in similar amounts: acetic acid/acetate, NH_4^+/NH_3, H_2CO_3/HCO_3^− in blood.
How it works: added OH^− is neutralized by the weak acid (HA + OH^− → A^− + H_2O); added H_3O^+ is neutralized by the conjugate base (A^− + H_3O^+ → HA + H_2O). Strong acid or base becomes weak acid or base, so the pH changes only slightly.
$ pH = pK_{a} + log[[[A^−] // [HA]]] | Henderson–Hasselbalch equation; you may use moles instead of concentrations since the volume cancels
• When [A^−] = [HA], pH = pK_{a}. Choose a weak acid with pK_{a} within ±1 of the target pH.
• <b>Buffer capacity</b> is larger when the concentrations are larger.
Ex: A buffer contains 0.25 mol acetic acid and 0.40 mol sodium acetate (pK_{a} = 4.74). What is the pH? What is it after adding 0.050 mol NaOH?
→ pH = 4.74 + log(0.40 ÷ 0.25) = 4.74 + 0.20 = 4.94
→ OH^− converts 0.050 mol HA into A^−: HA 0.20 mol, A^− 0.45 mol
= pH = 4.74 + log(0.45 ÷ 0.20) = 5.09 (only +0.15)
`],
['Acid–base titrations',`
A <b>titration curve</b> plots pH against volume of titrant added. The <b>equivalence point</b> is where moles of acid = moles of base, as set by the equation.
• <b>Strong acid + strong base</b>: steep jump around pH 7; equivalence pH = 7.
• <b>Weak acid + strong base</b>: starts higher, has a <b>buffer region</b>, and the equivalence pH is > 7 (the conjugate base remains). At the <b>half-equivalence point</b>, [HA] = [A^−], so <b>pH = pK_{a}</b>, a handy way to measure K_{a}.
• <b>Weak base + strong acid</b>: equivalence pH < 7.
How to calculate pH along a weak acid–strong base curve: at the start use K_{a}; in the buffer region use Henderson–Hasselbalch with moles after neutralization; at equivalence use K_{b} of the conjugate base in the total volume; beyond equivalence the excess OH^− sets the pH.
An <b>indicator</b> is a weak acid whose acid and base forms have different colors. It changes color over about pK_{In} ± 1, so choose one whose range falls on the steep part of the curve: phenolphthalein (pH 8–10) for weak acid–strong base titrations, methyl red for weak base–strong acid ones.
`],
['Solubility equilibria (Ksp)',`
A slightly soluble ionic compound sets up an equilibrium with its ions. The <b>solubility product</b> K_{sp} leaves out the solid:
$ M_{x}A_{y}(s) ⇌ xM^{y+} + yA^{x−} &nbsp;&nbsp;&nbsp; K_{sp} = [M^{y+}]^{x}[A^{x−}]^{y}
The <b>molar solubility</b> s (mol/L that dissolve) relates to K_{sp} through the formula:
• AB (AgCl): K_{sp} = s^2
• AB_2 or A_2B (PbI_2, Ag_2CrO_4): K_{sp} = 4s^3
• AB_3 (Fe(OH)_3): K_{sp} = 27s^4
Ex: K_{sp} of PbI_2 is 9.8 × 10^{−9}. Find its molar solubility.
→ PbI_2 ⇌ Pb^{2+} + 2I^−: K_{sp} = (s)(2s)^2 = 4s^3
= s = ∛(9.8 × 10^{−9} ÷ 4) = 1.3 × 10^{−3} M
<b>Will a precipitate form?</b> Calculate Q from the ion concentrations just after mixing (account for dilution): if Q > K_{sp}, a precipitate forms; if Q ≤ K_{sp}, it does not.
! Compare K_{sp} values directly only for salts with the same ion ratio. Otherwise compare molar solubilities.
`],
['Lewis acids, complex ions and coupled equilibria',`
A <b>Lewis acid</b> is an electron-pair acceptor; a <b>Lewis base</b> is an electron-pair donor. This broader definition includes reactions without H^+: BF_3 + NH_3 → F_3B–NH_3, where the N lone pair forms a coordinate covalent bond.
Metal ions act as Lewis acids, binding Lewis bases (<b>ligands</b>: NH_3, CN^−, H_2O, OH^−) to form <b>complex ions</b> such as Ag(NH_3)_2^+ and Cu(NH_3)_4^{2+}. The formation constant measures their stability:
$ Ag^+ + 2NH_3 ⇌ Ag(NH_3)_2^+ &nbsp;&nbsp;&nbsp; K_{f} = [[[Ag(NH_3)_2^+] // [Ag^+][NH_3]^2]] | large K_{f} = very stable complex
<b>Coupled equilibria</b>: when one equilibrium consumes a product of another, both shift. Adding NH_3 to AgCl(s) dissolves it, because Ag^+ is removed into the complex: the overall K = K_{sp} × K_{f}. Likewise, salts of weak-acid anions (CaCO_3, metal hydroxides) dissolve in acid, because H^+ removes the anion.
`]]);

D(15,[
['Spontaneous processes',`
A <b>spontaneous process</b> happens on its own once started, without continuous outside input: ice melting above 0 °C, iron rusting, gas expanding into a vacuum. The reverse of a spontaneous process is nonspontaneous.
! Spontaneous does not mean fast. Diamond turning into graphite is spontaneous but immeasurably slow. Thermodynamics tells whether a process can happen; kinetics tells how fast.
Exothermic reactions are often spontaneous, but not always: ice melts spontaneously at room temperature even though melting is endothermic. Enthalpy alone can't predict spontaneity. We also need entropy.
`],
['Entropy and the second law',`
<b>Entropy S</b> measures how dispersed energy and matter are, or the number of microscopic arrangements (<b>microstates</b> W) consistent with a state:
$ S = k ln W | k = Boltzmann constant = 1.38 × 10^{−23} J/K; more microstates → higher entropy
The <b>second law of thermodynamics</b>: in any spontaneous process, the entropy of the universe increases.
$ ΔS_{univ} = ΔS_{sys} + ΔS_{surr} > 0 &nbsp;&nbsp;&nbsp; ΔS_{surr} = −[[ΔH_{sys} // T]] | exothermic reactions raise the entropy of the surroundings
The <b>third law</b>: a perfect crystal at 0 K has zero entropy. This gives absolute entropies, S°, for every substance (unlike H, where only changes are measured).
`],
['Predicting entropy changes',`
Entropy increases when:
• a solid melts or a liquid vaporizes: S_{solid} < S_{liquid} ≪ S_{gas}
• the number of moles of gas increases (the most important clue for reactions)
• a solid or liquid dissolves (usually)
• temperature rises
• molecules are larger or more complex (more ways to move)
$ ΔS°_{rxn} = Σ nS°(products) − Σ nS°(reactants) | units J/mol·K; elements do NOT have S° = 0
Ex: Predict the sign of ΔS for 2SO_2(g) + O_2(g) → 2SO_3(g).
= 3 mol gas → 2 mol gas: fewer gas particles, so ΔS < 0
`],
['Gibbs free energy',`
<b>Gibbs free energy</b> combines enthalpy and entropy into one test of spontaneity for the system, at constant T and P:
$ ΔG = ΔH − TΔS | T in K; convert ΔS from J/K to kJ/K before combining with ΔH in kJ
• ΔG < 0: spontaneous. ΔG > 0: nonspontaneous (the reverse is spontaneous). ΔG = 0: at equilibrium.
Standard free energy of reaction comes from tables just like enthalpy (elements in standard states have ΔG°_{f} = 0):
$ ΔG°_{rxn} = Σ nΔG°_{f}(products) − Σ nΔG°_{f}(reactants)
ΔG is also the maximum useful work a process can do.
`],
['Free energy and temperature',`
Since ΔG = ΔH − TΔS, temperature decides spontaneity when ΔH and ΔS have the same sign:
• ΔH < 0, ΔS > 0: spontaneous at <b>all</b> temperatures
• ΔH > 0, ΔS < 0: nonspontaneous at <b>all</b> temperatures
• ΔH < 0, ΔS < 0: spontaneous at <b>low</b> temperature (enthalpy wins)
• ΔH > 0, ΔS > 0: spontaneous at <b>high</b> temperature (entropy wins)
The crossover temperature, where ΔG = 0, is:
$ T = [[ΔH // ΔS]]
Ex: For water boiling, ΔH_{vap} = 40.7 kJ/mol and ΔS_{vap} = 109 J/mol·K. Find the boiling point.
→ T = 40,700 J/mol ÷ 109 J/mol·K
= 373 K (100 °C), as expected
`],
['Free energy and equilibrium',`
Under nonstandard conditions, ΔG depends on the reaction quotient Q:
$ ΔG = ΔG° + RT ln Q | R = 8.314 J/mol·K; T in K
At equilibrium ΔG = 0 and Q = K, which gives the link between thermodynamics and equilibrium:
$ ΔG° = −RT ln K &nbsp;&nbsp;&nbsp; K = e^{−ΔG°/RT}
• ΔG° < 0 → K > 1 (products favored)
• ΔG° > 0 → K < 1 (reactants favored)
• ΔG° = 0 → K = 1
Ex: ΔG° = −33.0 kJ/mol for N_2 + 3H_2 ⇌ 2NH_3 at 298 K. Find K.
→ ln K = −ΔG°/RT = 33,000 ÷ (8.314 × 298) = 13.32
= K = e^{13.32} = 6.1 × 10^5
`]]);
})();
