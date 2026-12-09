// Equations inside each chapter's key points, shown as inline equation chips (matched exactly against the key-point HTML).
(()=>{const S=SUBJECTS.find(s=>s.id==='chem130');if(!S)return;const EQ={
0:['Density = mass ÷ volume','K = °C + 273.15','°F = (9/5)°C + 32'],
1:['Ion charge = protons − electrons','<b>Average atomic mass</b> = Σ(fractional abundance × isotope mass)','<b>1 mole</b> = 6.022 × 10<sup>23</sup> particles'],
2:['E<sub>n</sub> = −2.179 × 10<sup>−18</sup> J × Z²/n²','c = 2.998 × 10<sup>8</sup> m/s','h = 6.626 × 10<sup>−34</sup> J·s'],
3:['<b>Formal charge</b> = valence e⁻ − lone-pair e⁻ − ½ bonding e⁻'],
4:['<b>Bond order</b> = ½(bonding e⁻ − antibonding e⁻)'],
5:['<b>Percent yield</b> = (actual yield ÷ theoretical yield) × 100%'],
6:['M = moles solute ÷ liters of solution','M<sub>1</sub>V<sub>1</sub> = M<sub>2</sub>V<sub>2</sub>','<b>mass percent</b> = (g solute/g solution) × 100','moles = M × V','Molecular formula = (molar mass ÷ empirical mass) × empirical formula'],
7:['Kinetic energy = ½mv²','C = m·c','q<sub>reaction</sub> = −q<sub>solution</sub>','ΔH°<sub>rxn</sub> = ΣnΔH°<sub>f</sub>(products) − ΣnΔH°<sub>f</sub>(reactants)'],
8:['1 atm = 760 torr = 760 mmHg = 101.325 kPa','PV = nRT','R = 0.08206 L·atm/mol·K = 8.314 J/mol·K','d = PM/RT','M = dRT/P','P<sub>total</sub> = ΣP<sub>i</sub>','P<sub>A</sub> = χ<sub>A</sub>P<sub>total</sub>','rate<sub>1</sub>/rate<sub>2</sub> = √(M<sub>2</sub>/M<sub>1</sub>)'],
10:['C<sub>gas</sub> = kP<sub>gas</sub>','P = χ<sub>solvent</sub>P°','ΔT<sub>b</sub> = iK<sub>b</sub>m','ΔT<sub>f</sub> = iK<sub>f</sub>m','Π = iMRT'],
11:['rate = −(1/a)Δ[A]/Δt = (1/b)Δ[B]/Δt','rate = k[A]<sup>m</sup>[B]<sup>n</sup>','[A] = −kt + [A]<sub>0</sub>','t<sub>½</sub> = [A]<sub>0</sub>/2k','ln[A] = −kt + ln[A]<sub>0</sub>','t<sub>½</sub> = 0.693/k','1/[A] = kt + 1/[A]<sub>0</sub>','t<sub>½</sub> = 1/(k[A]<sub>0</sub>)','k = Ae<sup>−Ea/RT</sup>','ln(k<sub>2</sub>/k<sub>1</sub>) = (E<sub>a</sub>/R)(1/T<sub>1</sub> − 1/T<sub>2</sub>)'],
13:['K<sub>a</sub> = [H<sub>3</sub>O⁺][A⁻]/[HA]','[H<sub>3</sub>O⁺] ≈ √(K<sub>a</sub>C)','Percent ionization = [H<sub>3</sub>O⁺]<sub>eq</sub>/[HA]<sub>0</sub> × 100%','pOH = −log[OH⁻]'],
14:['pH = pK<sub>a</sub> + log([A⁻]/[HA])','K<sub>sp</sub> = [M]<sup>p</sup>[X]<sup>q</sup>','K<sub>sp</sub> = s²','K<sub>sp</sub> = 4s³'],
15:['S = k ln W','ΔS<sub>universe</sub> = ΔS<sub>sys</sub> + ΔS<sub>surr</sub> &gt; 0','ΔS°<sub>rxn</sub> = ΣnS°(products) − ΣnS°(reactants)','ΔS<sub>surr</sub> = −ΔH<sub>sys</sub>/T','ΔG = ΔH − TΔS','T = ΔH/ΔS','ΔG°<sub>rxn</sub> = ΣnΔG°<sub>f</sub>(products) − ΣnΔG°<sub>f</sub>(reactants)','ΔG = ΔG° + RT ln Q']};
for(const k in EQ)if(S.ch[k])S.ch[k].EQ=EQ[k];
console.assert(Object.entries(EQ).every(([k,a])=>a.every(e=>S.ch[k]&&S.ch[k].L.some(l=>l.includes(e)))),'chem130-eq.js: an equation no longer matches its key point')})();
