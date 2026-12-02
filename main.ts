import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const R=/\s*(?:(\d+\.?\d*|"[^"]*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|(\w+)|([<>=]+|[-+*/^&%(),]))/y;
const[V,D,F,N,A,U,C]=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(c=>({e:c}));
const e$=v=>v&&v.e,fi=x=>isFinite(x)?x:U,at=s=>[s.charCodeAt()-64,+s.slice(1)];
function P(s,G){let t=[],m,i=0;
while(m=R.exec(s))t.push(m[1]?[0,m[1][0]=='"'?m[1].slice(1,-1):+m[1]]:m[2]?[1,m[2].replaceAll('$','')]:m[3]?[2,m[3]]:m[4]);
const bn=(n,o)=>()=>{let a=n();while(o.includes(t[i]))a=[7,t[i++],a,n()];return a};
const pr=()=>{let x=t[i++];if(typeof x=='string'){let e=cm();return i++,e}
if(x[0]==0)return x;
if(x[0]==1){let[p,q]=x[1].split(':'),a=at(p),n;if(!q)n=[1,...a];else{let b=at(q);n=[2,...a,...b]}G.push(n);return n}
if(t[i]==='('){i++;let A=[];if(t[i]!==')'){A.push(cm());while(t[i]===',')i++,A.push(cm());}i++;return[4,x[1],A]}
return x[1]=='TRUE'?[0,true]:x[1]=='FALSE'?[0,false]:[3,x[1]]};
const pc=()=>{let a='+-'.includes(t[i])?[5,t[i++],pc()]:pr();while(t[i]==='%')i++,a=[6,0,a];return a};
const cm=bn(bn(bn(bn(bn(pc,'^'),'*/'),'+-'),'&'),'<>=<=');
return cm()}
const NT=/^ *([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?) *(%?) *$/;
function wb(text){const M={};
for(let l of text.split('\n')){if(!l)continue;let[f,s]=l.split('\t'),[c,r]=at(f),x={c,r,f};
if(s[0]=='=')x.a=P(s.slice(1),x.R=[]);else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+\.?\d*$/.test(s)?+s:s;M[r*32+c]=x}
const L=Object.values(M).filter(x=>x.a);
for(let f of L){f.D=new Set();for(let n of f.R){if(n[0]==1){let x=M[n[2]*32+n[1]];x?.a&&f.D.add(x)}else for(let h of L)if(h.c>=n[1]&h.c<=n[3]&h.r>=n[2]&h.r<=n[4])f.D.add(h)}}
const circ=new Set();
for(let f of L){let sn=new Set(),st=[...f.D];while(st.length){let w=st.pop();if(w===f){circ.add(f);break}if(!sn.has(w))sn.add(w),st.push(...w.D)}}
const gv=(c,r)=>{let x=M[r*32+c];if(!x)return null;if(x.a){if(circ.has(x))return C;if(!('v' in x))x.v=ev(x.a)}return x.v};
const tn=v=>typeof v=='number'?v:v===null?0:e$(v)?v:typeof v=='boolean'?v?1:0:(m=>m?m[2]=='%'?+m[1]/100:+m[1]:V)(NT.exec(v));
const tx=v=>typeof v=='string'?v:v===null?'':e$(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':String(+v.toPrecision(15));
const tb=v=>typeof v=='boolean'?v:e$(v)?v:v===null?false:typeof v=='number'?v!==0:(u=>u=='TRUE'?true:u=='FALSE'?false:V)(v.toUpperCase());
const rk=v=>v===+v?0:typeof v=='string'?1:2;
const bd=t=>t===+t?0:typeof t=='string'?'':false;
const od=(a,b)=>{if(a===null)a=b===null?0:bd(b);if(b===null)b=bd(a);let A=rk(a)-rk(b);if(A)return A<0?-1:1;if(rk(a)==1){let x=a.toLowerCase(),y=b.toLowerCase();return(x>y)-(x<y)}return(a>b)-(a<b)};
const rc=n=>n[0]==2?n:n[0]==1?[2,n[1],n[2],n[1],n[2]]:null;
const co=q=>{let o=[];for(let r=q[2],c;r<=q[4];r++)for(c=q[1];c<=q[3];c++)o.push(gv(c,r));return o};
const nb=a=>{let o=[];for(let n of a){let q=rc(n);if(q){for(let v of co(q)){if(e$(v))return v;if(v===+v)o.push(v)}}else{let v=tn(ev(n));if(e$(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(typeof x!=typeof v)continue;let o=od(x,v);if(!t&&!o)return k;if(t){if(t*o<=0)f=k;else break}}return f};
const Z=n=>{let v=tn(ev(n));return e$(v)?v:v|0},sm=x=>x.reduce((s,y)=>s+y,0);
const NS=(a,f)=>{let x=nb(a);return e$(x)?x:f(x)};
const FN={SUM:a=>NS(a,x=>sm(x)),AVERAGE:a=>NS(a,x=>x.length?sm(x)/x.length:D),
MIN:a=>NS(a,x=>x.length?Math.min(...x):0),MAX:a=>NS(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(let x of a){let q=rc(x);if(q){for(let v of co(q))if(v===+v)n++}else{let v=ev(x);if(v===+v||v===!0||v===!1||(typeof v=='string'&&!e$(tn(v))))n++}}return n},
IF:a=>{let c=tb(ev(a[0]));return e$(c)?c:c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{let v=ev(a[0]);if(e$(v))return v;if(v===null)return A;let q=rc(a[1]);if(!q)return V;
let c=Z(a[2]);if(e$(c))return c;let p=a.length==4?tb(ev(a[3])):true;if(e$(p))return p;if(c<1)return V;if(c>q[3]-q[1]+1)return F;
let k=lk(v,co([2,q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return A;return gv(q[1]+c-1,q[2]+k)},
INDEX:a=>{let q=rc(a[0]);if(!q)return V;let r=Z(a[1]);if(e$(r))return r;let c=1;
if(a.length==3){c=Z(a[2]);if(e$(c))return c}if(r<1||c<1)return V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return F;return gv(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{let v=ev(a[0]);if(e$(v))return v;if(v===null)return A;let q=rc(a[1]);if(!q)return V;
let t=1;if(a.length==3){t=Z(a[2]);if(e$(t))return t;t=Math.sign(t)}if(q[2]!=q[4]&&q[1]!=q[3])return A;let k=lk(v,co(q),t);return k<0?A:k+1},
CONCAT:a=>{let s='';for(let x of a){let q=rc(x);for(let v of q?co(q):[ev(x)]){let t=tx(v);if(e$(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{let t=tx(ev(a[0]));return e$(t)?t:t.length},
DATE:a=>{let p=[];for(let x of a){let v=Z(x);if(e$(v))return v;p.push(v)}
let[y,m,d]=p;if(y<1900||y>9999)return U;let mo=y*12+m-1,s=Date.UTC(mo/12|0,mo%12,1)/864e5+d+25568;return s>=61&&s<=2958465?s:U},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function sd(a,l){let t=tx(ev(a[0]));if(e$(t))return t;let n=a.length==2?Z(a[1]):1;if(e$(n))return n;if(n<0)return V;return l?t.slice(0,n):n==0?'':t.slice(-n)}
function pt(a,k){let n=tn(ev(a[0]));if(e$(n))return n;n|=0;if(n<61||n>2958465)return U;let d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
function ev(n){switch(n[0]){case 0:return n[1];case 1:return gv(n[1],n[2]);case 2:return V;case 3:return N;
case 5:{let v=ev(n[2]);if(n[1]=='+')return v;let x=tn(v);return e$(x)?x:-x||0}
case 6:{let x=tn(ev(n[2]));return e$(x)?x:x/100}
case 4:{let f=FN[n[1]];return f?f(n[2]):N}
case 7:{let a=ev(n[2]),b=ev(n[3]),op=n[1];if(op=='&'){let s=tx(a);if(e$(s))return s;let t=tx(b);return e$(t)?t:s+t}
if(op[0]=='='||op[0]=='<'||op[0]=='>'){if(e$(a))return a;if(e$(b))return b;let o=od(a,b);return o==0?op=='='||op[1]=='=':o<0?op[0]=='<':op[0]=='>'||op=='<>'}
let x=tn(a);if(e$(x))return x;let y=tn(b);if(e$(y))return y;
let p=op=='+'?x+y:op=='-'?x-y:op=='*'?x*y:op=='/'?x/y:x**y;
if(op=='/'&&y==0)return D;if(op=='^'&&x==0)return y==0?U:y<0?D:fi(p);return fi(p)}}}
const fm=v=>e$(v)?v.e:v===!0?'TRUE':v===!1?'FALSE':typeof v=='string'?JSON.stringify(v):v===null?'0':String(v||0);
return L.map(g=>g.f+'\t'+fm(gv(g.c,g.r))+'\n').join('')}
for(const id of fs.readdirSync(I)){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
