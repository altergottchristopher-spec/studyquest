// Scientific calculator with TI-30X functions, shown on exam pages (#subject-exams, #subject-prep). Math is in TI30, which tests/calc.test.js checks.
const TI30=(()=>{
const FN=['sinh⁻¹(','cosh⁻¹(','tanh⁻¹(','sin⁻¹(','cos⁻¹(','tan⁻¹(','sinh(','cosh(','tanh(','sin(','cos(','tan(','log(','ln(','e^(','√(','RANDI(','mean(','sum(','Sx(','σx(','n(','R►Pr(','R►Pθ(','P►Rx(','P►Ry('];
const WORD=[...FN,' nPr ',' nCr ','Ans','RAND','ˣ√','⁻¹','10^('];
const er=m=>{throw Error(m)},snap=v=>Math.abs(v)<1e-13?0:v;
const NUM=/^(?:\d+\.?\d*|\.\d+)(?:[ᴇe][-−]?\d+)?/;
function lex(s){s=s.replace(/\*/g,'×').replace(/\//g,'÷').replace(/−/g,'-').replace(/sqrt\(/g,'√(').replace(/pi/gi,'π').replace(/²/g,' ² ');const t=[];
  while(s=s.trimStart()){let m;
    if(m=s.match(/^(\d+(?:\.\d*)?)°(?:(\d+(?:\.\d*)?)')?(?:(\d+(?:\.\d*)?)")?/))t.push({n:+m[1]+(m[2]||0)/60+(m[3]||0)/3600});
    else if(m=s.match(/^(\d+)⌟(\d+)(?:⌟(\d+))?/)){const [,a,b,c]=m;if(+(c||b)===0)er('Divide by 0');t.push({n:c?+a+b/c:a/b})}
    else if(m=s.match(NUM))t.push({n:+m[0].replace('ᴇ','e')});
    else{const w=WORD.concat('nPr','nCr').find(w=>w!=='10^('&&s.startsWith(w))||[...s][0];if(w.length===1&&!'+-×÷^()²!%,πABCDE'.includes(w))er('Syntax error');m=[w];t.push({w:w.trim()})}
    s=s.slice(m[0].length)}
  return t}
const fact=n=>{if(n<0||n%1)er('Domain error');if(n>170)er('Overflow');let r=1;for(;n>1;n--)r*=n;return r};
function perm(n,r){if(n<0||r<0||n%1||r%1)er('Domain error');if(r>n)return 0;let v=1;for(let i=0;i<r;i++){v*=n-i;if(v===Infinity)er('Overflow')}return v}
function comb(n,r){if(n<0||r<0||n%1||r%1)er('Domain error');if(r>n)return 0;r=Math.min(r,n-r);let v=1;for(let i=1;i<=r;i++){v=v*(n-r+i)/i;if(v===Infinity)er('Overflow')}return Math.round(v)===v||v>1e15?v:Math.round(v)}
const add=(a,b)=>{const r=a+b;return Math.abs(r)<1e-13*Math.max(Math.abs(a),Math.abs(b))?0:r};
function pow(a,b){if(a===0&&b<=0)er(b?'Divide by 0':'Domain error');const v=a**b;return Number.isNaN(v)?er('Domain error'):v}
function root(n,x){if(!n)er('Divide by 0');const v=x<0&&Math.abs(n%2)===1?-((-x)**(1/n)):x<0?NaN:x**(1/n);if(Number.isNaN(v))er('Domain error');const k=Math.round(v);return k**n===x?k:v}
function call(f,a,u){const one=()=>a.length===1?a[0]:er('Syntax error'),two=()=>a.length===2?a:er('Syntax error'),x=a[0],dom=(v,ok)=>ok?v:er('Domain error'),mean=()=>a.reduce(add,0)/a.length;
  const sd=k=>a.length>k?Math.sqrt(a.reduce((t,v)=>t+(v-mean())**2,0)/(a.length-k)):er('Domain error'),S=v=>snap(Math.sin(v*u)),C=v=>snap(Math.cos(v*u));
  switch(f){
    case 'sin':return S(one());case 'cos':return C(one());case 'tan':one();return C(x)?S(x)/C(x):er('Domain error');
    case 'sin⁻¹':one();return dom(Math.asin(x)/u,Math.abs(x)<=1);case 'cos⁻¹':one();return dom(Math.acos(x)/u,Math.abs(x)<=1);case 'tan⁻¹':return Math.atan(one())/u;
    case 'sinh':return Math.sinh(one());case 'cosh':return Math.cosh(one());case 'tanh':return Math.tanh(one());
    case 'sinh⁻¹':return Math.asinh(one());case 'cosh⁻¹':one();return dom(Math.acosh(x),x>=1);case 'tanh⁻¹':one();return dom(Math.atanh(x),Math.abs(x)<1);
    case 'log':one();return dom(Math.log10(x),x>0);case 'ln':one();return dom(Math.log(x),x>0);case 'e^':return Math.exp(one());case '√':one();return dom(Math.sqrt(x),x>=0);
    case 'RANDI':{const [p,q]=two();return dom(Math.floor(Math.random()*(q-p+1))+p,p%1===0&&q%1===0&&q>=p)}
    case 'mean':return mean();case 'sum':return a.reduce(add,0);case 'n':return a.length;case 'Sx':return sd(1);case 'σx':return sd(0);
    case 'R►Pr':return Math.hypot(...two());case 'R►Pθ':two();return Math.atan2(a[1],x)/u;case 'P►Rx':two();return x*C(a[1]);case 'P►Ry':two();return x*S(a[1])}}
function run(s,o={}){const t=lex(s),u={DEG:Math.PI/180,RAD:1,GRAD:Math.PI/200}[o.ang||'DEG'];let i=0;const is=w=>t[i]&&t[i].w===w,eat=w=>is(w)&&++i;
  const close=()=>{if(!eat(')')&&i<t.length)er('Syntax error')};
  const starts=()=>t[i]&&('n'in t[i]||/^(\(|π|[A-E]|Ans|RAND|.+\()$/.test(t[i].w));
  function expr(){let v=term();for(;;){if(eat('+'))v=add(v,term());else if(eat('-'))v=add(v,-term());else return v}}
  function term(){let v=cmb();for(;;){if(eat('×'))v*=cmb();else if(eat('÷')){const d=cmb();v=d?v/d:er('Divide by 0')}else if(starts())v*=cmb();else return v}}
  function cmb(){let v=unary();for(;;){if(eat('nPr'))v=perm(v,unary());else if(eat('nCr'))v=comb(v,unary());else return v}}
  function unary(){return eat('-')?-unary():power()}
  function arg(){return eat('-')?-arg():post()}
  function power(){let v=post();for(;;){if(eat('^'))v=pow(v,arg());else if(eat('ˣ√'))v=root(v,arg());else return v}}
  function post(){let v=prim();for(;;){if(eat('²'))v*=v;else if(eat('⁻¹'))v=v?1/v:er('Divide by 0');else if(eat('!'))v=fact(v);else if(eat('%'))v/=100;else return v}}
  function prim(){const k=t[i++];if(!k)er('Syntax error');if('n'in k)return k.n;const w=k.w;
    if(w==='('){const v=expr();close();return v}if(w==='π')return Math.PI;if(w==='Ans')return o.ans||0;if(w==='RAND')return Math.random();if(/^[A-E]$/.test(w))return (o.vars||{})[w]||0;
    if(FN.includes(w)){const a=[expr()];while(eat(','))a.push(expr());close();return call(w.slice(0,-1),a,u)}er('Syntax error')}
  if(!t.length)er('Syntax error');const v=expr();if(i<t.length)er('Syntax error');if(Number.isNaN(v))er('Domain error');if(Math.abs(v)>=1e100)er('Overflow');return Math.abs(v)<1e-99?0:v}
function show(v,o={}){const sc=(m,e)=>m.replace('-','−')+' ×10^'+String(e).replace('-','−'),fx=o.fix,tidy=s=>fx==null&&s.includes('.')?s.replace(/\.?0+$/,''):s;
  if(v&&(o.not==='SCI'||o.not==='ENG'||Math.abs(v)>=1e10||Math.abs(v)<1e-3&&(fx==null||+v.toFixed(fx)===0))){let [m,e]=v.toExponential(fx==null?9:fx).split('e');e=+e;
    if(o.not==='ENG'){const k=((e%3)+3)%3;e-=k;m=(v/10**e).toFixed(fx==null?9-k:fx);if(Math.abs(m)>=1000){m=(m/1000).toFixed(fx==null?9:fx);e+=3}}return sc(tidy(m),e)}
  const d=v?Math.floor(Math.log10(Math.abs(v))):0;return tidy(v.toFixed(fx==null?Math.max(0,9-Math.max(0,d)):Math.min(fx,Math.max(0,9-d)))).replace(/^-/,'−').replace(/^−0$/,'0')}
function frac(v){const x=Math.abs(v);for(let d=1;d<=1000;d++){const n=Math.round(x*d);if(n&&Math.abs(x-n/d)<1e-11*Math.max(1,x)){if(d===1)return null;const w=Math.floor(n/d);return (v<0?'−':'')+(w?w+' ':'')+(n-w*d)+'/'+d}}return null}
function dms(v){let s=Math.round(Math.abs(v)*36e4)/100;const d=Math.floor(s/3600);s-=d*3600;const m=Math.floor(s/60+1e-9);return (v<0?'−':'')+d+'°'+m+"'"+Math.abs(+(s-m*60).toFixed(2))+'"'}
return {run,show,frac,dms,WORD}})();
if(typeof module!=='undefined')module.exports=TI30;else (()=>{
const css=`#calcb{position:fixed;left:16px;bottom:16px;z-index:8;box-shadow:0 4px 16px #0006}
body.hascalc #app{padding-bottom:84px}body.calcon #app{padding-bottom:540px}
#calc{position:fixed;left:16px;bottom:16px;z-index:8;width:min(330px,calc(100vw - 32px));max-height:calc(100dvh - 32px);overflow:auto;box-sizing:border-box;padding:12px;border-radius:18px;background:#1d2a44;color:#fff;box-shadow:0 10px 36px #0009}
#calc[hidden],#calcb[hidden]{display:none}
.cst{display:flex;gap:10px;align-items:center;font-size:12px;min-height:32px}.cst b{flex:1;font-weight:600}.cst button{width:44px;height:32px;border:0;border-radius:8px;background:#ffffff1f;color:#fff;font-size:18px}
#clcd{padding:6px 10px;border-radius:10px;background:#cfdcc6;color:#14201a;margin:4px 0 8px}
#cin{width:100%;box-sizing:border-box;border:0;background:none;color:inherit;font:16px/1.5 ui-monospace,Consolas,monospace;padding:0}#cin:focus{outline:2px solid #1d2a44;outline-offset:2px;border-radius:4px}
#cout{display:block;min-height:30px;text-align:right;font:700 20px/1.5 ui-monospace,Consolas,monospace;overflow-wrap:anywhere}
#cmenu{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px}#cmenu:empty{display:none}#cmenu p{width:100%;margin:0;font-size:12px}
#cmenu button{min-height:34px;padding:4px 9px;border:0;border-radius:8px;background:#cfdcc6;color:#14201a;font-weight:600}
.ckeys{display:grid;grid-template-columns:repeat(5,1fr);gap:5px}.ckeys button{height:42px;padding:0;border:0;border-radius:8px;background:#34456b;color:#fff;font:600 14px/1.15 Inter,sans-serif;touch-action:manipulation}
.ckeys small{display:block;font-size:10px;font-weight:500;color:#9fe3ff}.ckeys .n{background:#f1f4f8;color:#10201e;font-size:17px}.ckeys .n small{color:#1c5577}.ckeys .o{background:#55698f;font-size:17px}.ckeys .s2{background:#1f7fb5}.ckeys .go{background:#c8421f;font-size:20px}
.ckeys button:active{filter:brightness(1.25)}.ckeys .s2[aria-pressed=true]{outline:3px solid #9fe3ff}#calc.two .ckeys small{font-size:12px;color:#fff;font-weight:700}#calc.two .ckeys .n small{color:#10201e}
@media(max-height:640px){.ckeys button{height:34px}}`;
// [label, action, 2nd label, 2nd action, class, spoken name]. An action starting with : is a command; anything else is typed.
const K=[['2nd',':2nd','','','s2'],['DRG',':drg','SCI/ENG',':sci'],['DEL',':del','','','','Delete'],['◀',':left','▲ prev',':prev','','Move left'],['▶',':right','▼ next',':next','','Move right'],
['LOG','log(','10ˣ','10^('],['PRB',':prb','R◄►P',':rp','','Probability'],['A b/c','⌟','F◄►D',':fd','','Fraction'],['EE','ᴇ','° \' "',':dms','','Times ten to the power'],['CLEAR',':clear'],
['LN','ln(','eˣ','e^('],['π','π','HYP',':hyp','','Pi'],['SIN','sin(','SIN⁻¹','sin⁻¹('],['COS','cos(','COS⁻¹','cos⁻¹('],['TAN','tan(','TAN⁻¹','tan⁻¹('],
['^','^','ˣ√','ˣ√','','Power'],['x⁻¹','⁻¹','FIX',':fix','','Reciprocal'],['(','(','%','%'],[')',')',',',','],['÷','÷','','','o','Divide'],
['x²','²','√','√(','','Square'],['7','7','','','n'],['8','8','','','n'],['9','9','','','n'],['×','×','','','o','Multiply'],
['RCL',':rcl','MEMVAR',':rcl','','Recall memory'],['4','4','','','n'],['5','5','','','n'],['6','6','','','n'],['−','−','','','o','Subtract'],
['STO►',':sto','CLR VAR',':clrvar','','Store in memory'],['1','1','','','n'],['2','2','','','n'],['3','3','','','n'],['+','+','','','o','Add'],
['STAT',':stat'],['0','0','','','n'],['.','.','','','n','Decimal point'],['(−)','-','ANS','Ans','n','Negative'],['=',':eq','','','go','Equals']];
document.head.insertAdjacentHTML('beforeend',`<style>${css}</style>`);
document.body.insertAdjacentHTML('beforeend',`<button id="calcb" class="btn" hidden aria-expanded="false" aria-controls="calc">Calculator</button>
<section id="calc" hidden aria-label="Scientific calculator"><div class="cst"><b id="cstat"></b><button data-c=":close" aria-label="Close calculator">×</button></div><div id="clcd"><input id="cin" inputmode="none" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Calculation"><output id="cout" aria-live="polite">0</output></div><div id="cmenu"></div>
<div class="ckeys">${K.map(([l,,s,,c,n],i)=>`<button data-k="${i}" class="${c||''}"${n?` aria-label="${n}${s?', second function '+s.replace(/"/g,'&quot;'):''}"`:''}${i?'':' aria-pressed="false"'}>${s?`<small>${s}</small>`:''}${l}</button>`).join('')}</div></section>`);
const $=s=>document.querySelector(s),box=$('#calc'),btn=$('#calcb'),inp=$('#cin'),out=$('#cout'),st={ang:'DEG',not:'FLO',fix:null,ans:0,vars:{}};
let two=false,hyp=false,fresh=false,val=null,as='',hist=[],hp=0;
const stat=()=>{$('#cstat').textContent=[st.ang,st.not==='FLO'?'':st.not,st.fix==null?'':'FIX '+st.fix,hyp?'HYP':'',two?'2nd':''].filter(Boolean).join(' · ');box.classList.toggle('two',two);$('[data-k="0"]').setAttribute('aria-pressed',two)};
const menu=(h,l)=>{$('#cmenu').innerHTML=l?`<p>${h}</p>`+l.map(([t,a])=>`<button data-c="${a.replace(/"/g,'&quot;')}">${t}</button>`).join(''):''};
const paint=()=>{if(val!==null)out.textContent=as==='f'?TI30.frac(val)||TI30.show(val,st):as==='d'?TI30.dms(val):TI30.show(val,st)};
const clear=()=>{inp.value='';val=null;out.textContent='0';fresh=false;hyp=false;hp=hist.length};
function type(t){if(fresh){const op=/^([+−×÷^²!%]|⁻¹|ˣ√| nPr | nCr )$/.test(t);inp.value=op?'Ans':'';inp.setSelectionRange(9e9,9e9);fresh=false;val=null;out.textContent=''}
  if(hyp&&/^(sin|cos|tan)/.test(t))t=t.slice(0,3)+'h'+t.slice(3);hyp=false;
  const a=inp.selectionStart,b=inp.selectionEnd;if(t==='10^('&&/[\d.)]$/.test(inp.value.slice(0,a)))t='×10^(';
  inp.setRangeText(t,a,b,'end');inp.scrollLeft=9e9}
const back=s=>{const w=TI30.WORD.find(w=>s.endsWith(w));return w?w.length:s?1:0};
function solve(){const s=inp.value.trim();if(!s)return false;try{val=st.ans=TI30.run(s,st);as=s.includes('⌟')&&TI30.frac(val)?'f':'';paint();fresh=true;if(hist.at(-1)!==s)hist.push(s);hp=hist.length;return true}catch(e){val=null;out.textContent=e.message;fresh=false;return false}}
const letters='ABCDE',C={
  eq:solve,clear,close:()=>open(false),del(){fresh=false;const a=inp.selectionStart,b=inp.selectionEnd;inp.setRangeText('',a===b?a-back(inp.value.slice(0,a)):a,b,'end')},
  left(){fresh=false;const a=inp.selectionStart,p=a-back(inp.value.slice(0,a));inp.setSelectionRange(p,p)},
  right(){fresh=false;const a=inp.selectionEnd,w=TI30.WORD.find(w=>inp.value.startsWith(w,a)),p=a+(w?w.length:1);inp.setSelectionRange(p,p)},
  prev(){if(hist.length){hp=Math.max(0,hp-1);inp.value=hist[hp];fresh=false}},next(){if(hp<hist.length-1){inp.value=hist[++hp];fresh=false}},
  drg(){st.ang={DEG:'RAD',RAD:'GRAD',GRAD:'DEG'}[st.ang]},hyp(){hyp=!hyp},fd(){if(val!==null){if(as!=='f'&&!TI30.frac(val)){menu('This answer has no simple fraction.',[]);return}as=as==='f'?'':'f';paint()}},
  sci(){menu('Number format',[['Normal',':nFLO'],['Scientific',':nSCI'],['Engineering',':nENG']])},fix(){menu('Decimal places',[['Float',':x'],...'0123456789'].map(x=>typeof x==='string'?[x,':x'+x]:x))},
  prb(){menu('Probability',[['nPr',' nPr '],['nCr',' nCr '],['!','!'],['RAND','RAND'],['RANDI(low, high)','RANDI(']])},
  stat(){menu('Statistics. Type a list with commas, like mean(2,4,9)',[['mean','mean('],['Sx (sample)','Sx('],['σx (population)','σx('],['Σx','sum('],['n','n('],[',',',']])},
  rp(){menu('Polar and rectangular. Example: R►Pr(3,4)',['R►Pr(','R►Pθ(','P►Rx(','P►Ry('].map(x=>[x.slice(0,-1),x]))},
  dms(){menu('Degrees, minutes, seconds',[['°','°'],["'","'"],['"','"'],['Show as °\'"',':asd']])},asd(){if(val!==null){as=as==='d'?'':'d';paint()}},
  rcl(){menu('Recall',[...letters].map(x=>[x+' = '+TI30.show(st.vars[x]||0),x]))},clrvar(){st.vars={};menu('Memory cleared.',[])},
  sto(){if(inp.value.trim()&&!fresh&&!solve())return;menu('Store '+TI30.show(st.ans,st)+' in',[...letters].map(x=>[x,':s'+x]))}};
function act(a){if(a[0]!==':')return type(a);a=a.slice(1);if(C[a])return C[a]();if(a[0]==='n')st.not=a.slice(1);if(a[0]==='x')st.fix=a[1]?+a[1]:null;if(a[0]==='s'){st.vars[a[1]]=st.ans;menu('Stored in '+a[1]+'.',[])}paint()}
function open(on){box.hidden=!on;btn.hidden=on;btn.setAttribute('aria-expanded',on);document.body.classList.toggle('calcon',on);(on?inp:btn).focus({preventScroll:true})}
function where(){const ok=/-(exams|prep\d*)$/.test(location.hash);document.body.classList.toggle('hascalc',ok);if(ok){if(box.hidden)btn.hidden=false}else{box.hidden=btn.hidden=true;document.body.classList.remove('calcon')}}
btn.onclick=()=>open(true);
box.addEventListener('mousedown',e=>{if(e.target.closest('button'))e.preventDefault()});
box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.c){const a=b.dataset.c;if(a!==',')menu();act(a)}
  else{const k=K[b.dataset.k],a=two&&k[3]||k[1];if(a===':2nd')two=!two;else{two=false;menu();act(a)}}
  stat()});
box.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape')return open(false);if(e.target!==inp||e.ctrlKey||e.metaKey||e.altKey)return;
  const k={'*':'×','/':'÷','-':'−'}[e.key]||(e.key==='e'&&/\d\.?$/.test(inp.value.slice(0,inp.selectionStart))?'ᴇ':e.key);
  if(k==='Enter'||k==='='){e.preventDefault();menu();solve()}else if(k==='ArrowUp'||k==='ArrowDown'){e.preventDefault();C[k==='ArrowUp'?'prev':'next']()}
  else if(k==='Backspace'){e.preventDefault();C.del()}else if(k.length===1){e.preventDefault();type(k)}else if(k.startsWith('Arrow')||k==='Home'||k==='End'||k==='Delete')fresh=false});
addEventListener('hashchange',where);stat();where();
})();
