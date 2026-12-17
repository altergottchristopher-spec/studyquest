// Exam 5 prep: short lessons (notes markup, see md() in index.html), each paired with endless practice from chem130-exams.js.
(()=>{const s=SUBJECTS.find(x=>x.id==='chem130');if(!s||!s.gen)return;const G=s.gen;
s.prep={name:'Exam 5 prep',intro:'All of thermochemistry, taught from zero. Read a lesson, then practice until you get three right in a row. Every problem has fresh numbers and a worked solution.',exam:'thermo',
topics:[
{id:'basics',t:'Energy, systems and units',d:'System and surroundings, open, closed or isolated, the first law, J and kcal',g:[G.basics,G.basics,G.kcal],x:`
<b>Energy</b> is the capacity to do work or transfer heat. <b>Kinetic</b> energy is motion. <b>Potential</b> energy is stored: height, or the chemical bonds in a fuel.
The <b>system</b> is the part you study. The <b>surroundings</b> are everything else. System + surroundings = <b>universe</b>.
• <b>Open</b>: energy and matter can cross (an uncovered pot).
• <b>Closed</b>: only energy can cross (a sealed can).
• <b>Isolated</b>: neither can cross (an ideal thermos).
<b>First law:</b> the energy of the universe is constant. If the system loses energy, the surroundings gain exactly that much.
A <b>state function</b> depends only on where you start and end, not on the path. U, H, T, P and V are state functions. <b>Heat (q) and work (w) are not.</b>
$ 1 cal = 4.184 J &nbsp;&nbsp;&nbsp; 1 Cal = 1 kcal = 1000 cal = 4184 J = 4.184 kJ
Ex: How many joules are in 2.50 kcal?
→ kcal to kJ: 2.50 × 4.184 = 10.46 kJ
→ kJ to J: 10.46 × 1000 = 10,460 J
= 1.05 × 10^{4} J
! Check the units of the answer choices. kcal × 4.184 gives kJ, not J, so a right number with the wrong unit is an easy miss.`},
{id:'du',t:'Heat, work and ΔU',d:'Signs of q and w, ΔU = q + w, w = −PΔV',g:[G.qwsign,G.duSimple,G.duSimple,G.du],x:`
Every sign is from the <b>system’s</b> point of view. Energy in is positive. Energy out is negative.
• Heat absorbed: <b>q > 0</b>. Heat released: <b>q < 0</b>.
• Work done <b>on</b> the system (it is compressed): <b>w > 0</b>.
• Work done <b>by</b> the system (it expands): <b>w < 0</b>.
$ ΔU = q + w | U = internal energy, all the kinetic and potential energy in the system
$ w = −PΔV | P = external pressure, ΔV = V_{final} − V_{initial}; 1 L·atm = 101.325 J
Ex: A gas absorbs 1.25 kJ of heat while expanding from 2.00 L to 5.50 L against 1.20 atm. Find ΔU.
→ q = +1250 J (absorbed)
→ w = −(1.20 atm)(3.50 L) = −4.20 L·atm
→ −4.20 × 101.325 = −426 J
→ ΔU = 1250 + (−426)
= ΔU = +824 J
! One number is often in kJ and the other in J. Convert before you add.`},
{id:'sign',t:'Endothermic, exothermic and ΔH',d:'Reading the sign of ΔH from a description',g:[G.exo],x:`
<b>Enthalpy change (ΔH)</b> is the heat that flows at constant pressure: ΔH = q_{p}.
• <b>Exothermic</b>: the system releases heat, <b>ΔH < 0</b>, and the surroundings warm up. Burning, freezing, condensing, forming bonds.
• <b>Endothermic</b>: the system absorbs heat, <b>ΔH > 0</b>, and the surroundings cool down. Melting, evaporating, subliming, breaking bonds, cold packs.
For changes of state, ask whether the particles are being pulled apart. Solid → liquid → gas pulls them apart, which costs energy (+). Going back gives it off (−).
Ex: Hand sanitizer evaporates and your hand feels cold. What is the sign of ΔH for the sanitizer?
→ System = the sanitizer. Liquid → gas pulls particles apart, which takes heat.
→ That heat came from your hand, which is part of the surroundings.
= Endothermic, ΔH > 0
! Feeling cold means <b>endothermic</b>: heat left you and went into the system. But freezing is <b>exothermic</b>, even though it happens in the cold.`},
{id:'q',t:'Specific heat: q = mcΔT',d:'Find q, mass, c or final temperature, and compare substances',g:[G.heat,G.solveq,G.solveq,G.whichwarms],x:`
<b>Specific heat (c)</b> is the energy needed to warm 1 g of a substance by 1 °C. Water’s is high (4.184 J/g·°C), so water warms and cools slowly. Sand and metals have low values, so they change fast.
$ q = mcΔT | m in grams, ΔT = T_{final} − T_{initial}
Rearranged: m = q ÷ (cΔT), &nbsp; c = q ÷ (mΔT), &nbsp; ΔT = q ÷ (mc).
Ex: 85.0 g of aluminum (c = 0.897 J/g·°C) at 21.0 °C absorbs 2.40 kJ. What is its final temperature?
→ Match units: 2.40 kJ = 2400 J
→ ΔT = 2400 ÷ (85.0 × 0.897) = 31.5 °C
→ T_{final} = 21.0 + 31.5
= 52.5 °C
<b>Comparing:</b> for the same mass and the same heat, the <b>smallest c</b> has the <b>largest ΔT</b>. No calculation needed.
! ΔT is not the final temperature. If the question asks for T_{final}, add the starting temperature back.`},
{id:'mix',t:'Heat exchange',d:'Hot metal in water, unknown masses, melting ice',g:[G.metalmass,G.metalmass,G.calmix,G.ice],x:`
Put something hot into something cold and heat flows until both reach the <b>same final temperature</b>. What one loses, the other gains.
$ −q_{hot} = q_{cold} | −(mcΔT)_{metal} = (mcΔT)_{water}
Plan: first find q for the side where you know everything, usually the water. The other side has the same q with the opposite sign. Then solve for the unknown.
Ex: 55.0 g of a metal at 99.0 °C goes into 120.0 g of water at 21.5 °C. Both end at 24.6 °C. Find the metal’s specific heat.
→ q_{water} = (120.0)(4.184)(24.6 − 21.5) = 1556 J gained
→ q_{metal} = −1556 J
→ c = −1556 ÷ [55.0 × (24.6 − 99.0)]
= 0.380 J/g·°C (close to copper)
<b>Melting ice</b> is different. The temperature stays at 0 °C while ice melts, so there is no ΔT. Use 334 J per gram melted instead.
Ex: How much ice must melt to cool 250.0 g of water from 60.0 °C to 20.0 °C?
→ Heat the water loses: (250.0)(4.184)(40.0) = 41,840 J
→ 41,840 J × (1 g ÷ 334 J)
= 125 g of ice
! Each substance has its own starting temperature but shares the final one. Write two separate ΔT values before you plug in.`},
{id:'cal',t:'Calorimeters: coffee cup and bomb',d:'ΔH or ΔU, and turning a temperature change into kJ/mol',g:[G.caltype,G.coffee,G.bomb,G.bomb],x:`
A calorimeter measures the heat that a reaction gives to, or takes from, its surroundings. The reaction always has the <b>opposite sign</b>.
• <b>Coffee cup</b>: open to the air, so <b>constant pressure</b>. Gives <b>ΔH</b>. Use q_{soln} = mcΔT.
• <b>Bomb</b>: rigid steel, so <b>constant volume</b>. ΔV = 0 means w = 0, so it gives <b>ΔU</b>. Use q_{cal} = C_{cal}ΔT.
$ q_{rxn} = −q_{soln} = −mcΔT | coffee cup
$ ΔU_{rxn} = q_{v} = −C_{cal}ΔT | bomb; C_{cal} covers the whole calorimeter, so there is no mass here
For an answer <b>per mole</b>, divide by the moles that reacted.
Ex: Dissolving 0.0500 mol of a salt makes 100.0 g of solution and cools it from 22.0 °C to 19.0 °C. Find ΔH per mole.
→ q_{soln} = (100.0)(4.184)(−3.0) = −1255 J
→ q_{rxn} = +1255 J = +1.255 kJ
→ 1.255 kJ ÷ 0.0500 mol
= +25.1 kJ/mol (endothermic, because the solution cooled)
Ex: Burning 1.200 g of benzoic acid (122.12 g/mol) warms a bomb calorimeter (6.50 kJ/°C) by 4.88 °C. Find ΔU per mole.
→ q_{rxn} = −(6.50)(4.88) = −31.7 kJ
→ moles = 1.200 ÷ 122.12 = 0.009826 mol
= −3.23 × 10^{3} kJ/mol
! Combustion answers must come out <b>negative</b>. Also check whether C_{cal} is in J/°C or kJ/°C.`},
{id:'stoich',t:'Enthalpy stoichiometry',d:'Grams to kJ, and limiting reactants',g:[G.anystoich,G.anystoich,G.tstoich,G.limheat,G.limheat],x:`
ΔH belongs to the equation <b>as written</b>. Treat it as a conversion factor that uses the coefficients.
$ grams → moles → kJ | kJ per (coefficient) mol of that substance
Ex: CH_{4} + 2O_{2} → CO_{2} + 2H_{2}O, ΔH = −802.5 kJ. How much heat does burning 50.0 g of CH_{4} release?
→ 50.0 g ÷ 16.04 g/mol = 3.117 mol CH_{4}
→ 3.117 mol × (802.5 kJ ÷ 1 mol CH_{4})
= 2.50 × 10^{3} kJ released
<b>Given amounts of two reactants?</b> One runs out first. Work out the heat from each one and take the <b>smaller</b>.
Ex: 2Al + 3Cl_{2} → 2AlCl_{3}, ΔH = −1408.4 kJ. How much heat comes from 20.0 g Al and 40.0 g Cl_{2}?
→ Al: 20.0 ÷ 26.98 × (1408.4 ÷ 2) = 522 kJ
→ Cl_{2}: 40.0 ÷ 70.90 × (1408.4 ÷ 3) = 265 kJ
→ Cl_{2} is limiting, because it gives less
= 265 kJ released
! Don’t forget the coefficient. If the equation uses 2 mol of Al, divide ΔH by 2. And change kg to g first.`},
{id:'hess',t:'Hess’s law',d:'Flip, multiply, add and cancel',g:[G.hessFlip,G.hess3,G.hess3,G.hess],x:`
Enthalpy is a state function, so the route doesn’t matter. If equations add up to your target, their ΔH values add up too.
• <b>Reverse</b> an equation → change the <b>sign</b> of ΔH.
• <b>Multiply</b> an equation → multiply ΔH by the same number. Halves are fine.
<b>Method:</b> find a substance in the target that appears in <b>only one</b> given equation. Flip that equation if the substance is on the wrong side, and multiply to match the target’s coefficient. Repeat for the others, then add. Everything not in the target must cancel.
Ex: Find ΔH for 2C + O_{2} → 2CO. Given (1) C + O_{2} → CO_{2}, −393.5 kJ and (2) 2CO + O_{2} → 2CO_{2}, −566.0 kJ.
→ C is only in (1). We need 2 of it: × 2 gives −787.0 kJ
→ CO is only in (2), on the wrong side: flip it, giving +566.0 kJ
→ Check: 2CO_{2} cancels, and 2O_{2} − O_{2} leaves one O_{2}
= −787.0 + 566.0 = −221.0 kJ
Ex: Find ΔH for 2C + 3H_{2} → C_{2}H_{6}. Given (1) C + O_{2} → CO_{2}, −393.5; (2) 2H_{2} + O_{2} → 2H_{2}O, −571.6; (3) 2C_{2}H_{6} + 7O_{2} → 4CO_{2} + 6H_{2}O, −3120.8 kJ.
→ (1) × 2 = −787.0
→ (2) × 3/2 = −857.4
→ (3) flipped, × ½ = +1560.4
= −84.0 kJ
! Leave O_{2} for last. It shows up in nearly every equation, so it’s a bad place to start. If it doesn’t cancel properly, a multiplier is wrong.`},
{id:'hf',t:'Enthalpies of formation',d:'Products minus reactants, standard states, unknown values',g:[G.hfcalc,G.hfcalc,G.formation,G.stdstate,G.hfunk],x:`
<b>ΔH°_{f}</b> is the enthalpy change to make <b>1 mol</b> of a compound from its elements in their <b>standard states</b> (most stable form at 25 °C).
An element already in its standard state has <b>ΔH°_{f} = 0</b>: O_{2}(g), H_{2}(g), N_{2}(g), C(graphite), Fe(s), Br_{2}(l).
$ ΔH°_{rxn} = Σ nΔH°_{f}(products) − Σ nΔH°_{f}(reactants)
Ex: 4NH_{3}(g) + 5O_{2}(g) → 4NO(g) + 6H_{2}O(g). ΔH°_{f}: NH_{3} −45.9, NO +91.3, H_{2}O(g) −241.8 kJ/mol.
→ Products: 4(91.3) + 6(−241.8) = −1085.6
→ Reactants: 4(−45.9) + 5(0) = −183.6
→ −1085.6 − (−183.6)
= −902.0 kJ
A <b>formation equation</b> makes exactly 1 mol of product, so fractions are normal: H_{2}(g) + ½O_{2}(g) → H_{2}O(l).
! Minus a negative becomes plus. Put brackets around each side before subtracting. Check the state too: H_{2}O(l) and H_{2}O(g) have different values.`},
{id:'bond',t:'Bond enthalpies',d:'Broken minus formed, and counting bonds',g:[G.bond,G.bond,G.bondidea],x:`
<b>Breaking</b> a bond costs energy (+). <b>Forming</b> a bond releases energy (−). If the bonds formed are stronger, the reaction is exothermic.
$ ΔH ≈ Σ(bonds broken) − Σ(bonds formed) | broken = all the reactant bonds, formed = all the product bonds
Draw the <b>Lewis structures</b> first, so you can see single, double and triple bonds. Then count: coefficient × bonds in each molecule.
• O_{2} is O=O, N_{2} is N≡N, and CO_{2} is O=C=O (two C=O).
• H_{2}O has two O–H, NH_{3} has three N–H, CH_{4} has four C–H.
Ex: N_{2} + 3H_{2} → 2NH_{3}. N≡N 941, H–H 436, N–H 390 kJ/mol.
→ Broken: 941 + 3(436) = 2249 kJ
→ Formed: 2 × 3 = 6 N–H, so 6(390) = 2340 kJ
→ 2249 − 2340
= −91 kJ
! This order is the <b>opposite</b> of the ΔH°_{f} formula. Formation: products − reactants. Bonds: broken (reactants) − formed (products).`}],
sheet:`
<b>Which method?</b> Match it to what the question gives you.
• A temperature change and a mass → <b>q = mcΔT</b>
• C_{cal} in J/°C or kJ/°C → <b>bomb</b>: q = −C_{cal}ΔT, then divide by moles
• Several equations, each with a ΔH → <b>Hess’s law</b>
• A table of ΔH°_{f} values → <b>products − reactants</b>
• A table of bond energies → <b>broken − formed</b>
• One equation with ΔH, plus grams → <b>stoichiometry</b>. Amounts of two reactants → <b>limiting reactant</b>
• Heat and work, or pressure and volume → <b>ΔU = q + w</b>
<b>Know these by heart.</b> The equation sheet doesn’t list them:
• ΔH ≈ Σ(bonds broken) − Σ(bonds formed)
• 1 L·atm = 101.325 J
• The sign rules for q and w
• Heat lost = −heat gained
• Elements in their standard states have ΔH°_{f} = 0
<b>Before you leave a problem, check:</b> J or kJ? Right sign (combustion is negative)? Per mole or total? Right number of significant figures?`};
})();
