// Run: node tests/calc.test.js
const T=require('../calc.js'),A=require('assert');
const eq=(s,v,o)=>A(Math.abs(T.run(s,o)-v)<=1e-10*Math.max(1,Math.abs(v)),s+' gave '+T.run(s,o)+', expected '+v);
const bad=(s,m)=>A.throws(()=>T.run(s),new RegExp(m),s);
eq('2+3×4',14);eq('(2+3)×4',20);eq('-3²',-9);eq('(-3)²',9);eq('2^-3',.125);eq('2^3^2',64);eq('1÷2π',Math.PI/2);eq('2(3+4',14);eq('5−-2',7);eq('5---2',3);
eq('6.02ᴇ23×2',1.204e24);eq('1.5ᴇ−4',1.5e-4);eq('1.5e-4',1.5e-4);eq('2×10^(3)',2000);eq('e^(1)',Math.E);eq('2e^(0)',2);
eq('sin(30)',.5);eq('sin(180)',0);eq('cos(60)²',.25);eq('tan(45)',1);eq('sin⁻¹(1)',90);eq('sin(π÷2)',1,{ang:'RAD'});eq('sin(100)',1,{ang:'GRAD'});eq('sinh(1)',Math.sinh(1));eq('tanh⁻¹(.5)',Math.atanh(.5));
eq('log(1000)',3);eq('ln(e^(2))',2);eq('√(16)+1',5);eq('3ˣ√8',2);eq('3ˣ√-27',-3);eq('4⁻¹',.25);eq('5!',120);eq('50%',.5);eq('5 nPr 2',20);eq('5 nCr 2',10);eq('50 nCr 25',126410606437752);eq('200 nCr 2',19900);
eq('1⌟2+1⌟1⌟3',11/6);eq("12°30'",12.5);eq('2A+Ans',11,{ans:5,vars:{A:3}});eq('1−.9−.1',0);eq('0.1+0.2',.3);
eq('mean(2,4,9)',5);eq('Sx(2,4,9)',Math.sqrt(13));eq('σx(2,4)',1);eq('sum(1,2,3)',6);eq('n(1,2,3)',3);eq('R►Pr(3,4)',5);eq('R►Pθ(1,1)',45);eq('P►Rx(2,60)',1);eq('P►Ry(2,30)',1);
for(let i=0;i<200;i++){const r=T.run('RANDI(1,6)');A(r>=1&&r<=6&&r%1===0)}
bad('1÷0','Divide');bad('√(-1)','Domain');bad('log(0)','Domain');bad('tan(90)','Domain');bad('2+','Syntax');bad('2+x','Syntax');bad('1)','Syntax');bad('200!','Overflow');bad('sin(1,2)','Syntax');bad('1⌟0','Divide');bad('1.2.3×','Syntax');
const sh=(v,o,x)=>A.equal(T.show(v,o),x);
sh(1/3,{},'0.333333333');sh(0,{},'0');sh(1234.5,{},'1234.5');sh(1204e21,{},'1.204 ×10^24');sh(1.5e-4,{},'1.5 ×10^−4');sh(-2.5,{},'−2.5');sh(9999999999,{},'9999999999');sh(2/3,{fix:2},'0.67');sh(12345,{not:'SCI'},'1.2345 ×10^4');sh(12345,{not:'ENG'},'12.345 ×10^3');sh(.1+.2,{},'0.3');sh(100,{},'100');sh(12345,{not:'SCI',fix:2},'1.23 ×10^4');
A.equal(T.frac(1.5),'1 1/2');A.equal(T.frac(-.75),'−3/4');A.equal(T.frac(Math.PI),null);A.equal(T.frac(2),null);A.equal(T.dms(12.5),'12°30\'0"');A.equal(T.dms(12.3),'12°18\'0"');
console.log('calculator ok');
