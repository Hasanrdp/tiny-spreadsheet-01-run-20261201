import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const[V,D,R,M,A,U,H]='#VALUE! #DIV/0! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(c=>({e:c}));
const ie=v=>v&&v.e;
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const co=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const P={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function parse(src){
const ts=[];let m,at=0;TK.lastIndex=0;
for(;at<src.length;){
if(!(m=TK.exec(src)))break;
at=TK.lastIndex;
if(m[1]!==undefined)ts.push(['l',+m[1]]);
else if(m[2]!==undefined)ts.push(['l',m[2].slice(1,-1).replaceAll('""','"')]);
else if(m[3]!==undefined){const[a,b]=m[3].replaceAll('$','').split(':'),p=co(a),q=b?co(b):p;ts.push(['g',Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1]),b?0:1]);}
else if(m[4]!==undefined)ts.push(['w',m[4].toUpperCase()]);
else ts.push(['o',m[5]]);
}
let i=0;
const io=v=>ts[i]?.[0]=='o'&&ts[i][1]==v;
const pp=p=>{let a=un();while(ts[i]?.[0]=='o'&&P[ts[i][1]]>=p){const o=ts[i++][1];a=['b',o,a,pp(P[o]+1)];}return a;};
const pr=()=>{const t=ts[i++];if(t[0]=='l'|t[0]=='g')return t;
if(t[0]=='w'){if(io('(')){i++;const a=[];while(!io(')')){a.push(pp(1));if(io(','))i++;}i++;return['f',t[1],a];}return t[1]=='TRUE'|t[1]=='FALSE'?['l',t[1]=='TRUE']:['w',t[1]];}
if(t[1]=='('){const e=pp(1);i++;return e;}};
const un=()=>io('-')|io('+')?['u',ts[i++][1],un()]:ps();
const ps=()=>{let a=pr();while(io('%')){i++;a=['p',0,a];}return a;};
return pp(1);
}
function wb(text){
const cs={},fm=[];
for(const line of text.split('\n')){if(!line)continue;
const[rf,s]=line.split('\t'),[c,r]=co(rf),x={c,r,ref:rf};
if(s[0]=='='){x.a=parse(s.slice(1));fm.push(x);}
else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
cs[r*32+c]=x;}
const nm=n=>{const o=[],s=[n];while(s.length){const x=s.pop();if(x[0]=='g')o.push(x);else if(x[0]=='b')s.push(x[2],x[3]);else if(x[0]=='u'|x[0]=='p')s.push(x[2]);else if(x[0]=='f')s.push(...x[2]);}return o;};
for(const f of fm){const o=[];for(const q of nm(f.a))for(const g of fm)if(g.c>=q[1]&g.c<=q[3]&g.r>=q[2]&g.r<=q[4])o.push(g);f.d=o;}
const cc=new Set();
for(const f of fm){const sn=new Set(),st=[...f.d];while(st.length){const w=st.pop();if(w===f){cc.add(f);break;}if(sn.has(w))continue;sn.add(w);st.push(...w.d);}}
const gt=(c,r)=>{const x=cs[r*32+c];return x===undefined?null:x.a===undefined?x.v:cc.has(x)?H:x.v===undefined?(x.v=ev(x.a))===null?x.v=0:x.v:x.v;};
const NR=/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/;
const tn=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(ie(v))return v;if(typeof v=='boolean')return v?1:0;let s=v.trim();const d=s.endsWith('%')?(s=s.slice(0,-1).trim(),100):1;return NR.test(s)?+s/d:V;};
const tt=v=>typeof v=='string'?v:v===null?'':ie(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':v===0?'0':''+ +v.toPrecision(15);
const tb=v=>typeof v=='boolean'?v:ie(v)?v:v===null?false:typeof v=='number'?v!==0:({TRUE:true,FALSE:false})[v.toUpperCase()]??V;
const df=v=>typeof v=='number'?0:typeof v=='string'?'':false;
const od2=(a,b)=>{if(a==null)a=df(b);if(b==null)b=df(a);if(typeof a!=typeof b)return typeof a=='number'|typeof b=='boolean'?-1:1;if(typeof a=='string')a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0;};
const sa=(a,b)=>a!=null&b!=null&!ie(a)&!ie(b)&typeof a==typeof b;
const fn=x=>isFinite(x)?x:U;
const wh=v=>ie(v)?v:Math.trunc(v);
const al=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(gt(c,r));return o;};
const ns=a=>{const o=[];for(const x of a)for(const v of x[0]=='g'?al(x):[tn(ev(x))]){if(ie(v))return v;typeof v=='number'&&o.push(v);}return o;};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(!sa(x,v))continue;const o=od2(x,v);if(t===0?o===0:t>0?o<=0:o>=0){if(t===0)return k;f=k;}else if(t!==0)break;}return f;};
const cn=(a,lo,hi)=>a.length>=lo&a.length<=hi;
const w=f=>a=>{const x=ns(a);return ie(x)?x:f(x);};
const sd=(a,l)=>{if(!cn(a,1,2))return V;const t=tt(ev(a[0]));if(ie(t))return t;const n=a.length==2?wh(tn(ev(a[1]))):1;return ie(n)?n:n<0?V:l?t.slice(0,n):t.slice(t.length-n);};
const pt=(a,k)=>{if(!cn(a,1,1))return V;const n=tn(ev(a[0]));if(ie(n))return n;const d=Math.floor(n);if(d<61|d>2958465)return U;const z=new Date((d-25569)*864e5);return[z.getUTCFullYear(),z.getUTCMonth()+1,z.getUTCDate()][k];};
const vl=a=>{const v=ev(a[0]);return ie(v)?v:v===null?A:a[1][0]!='g'?V:v;};
const F={
SUM:w(x=>fn(x.reduce((s,v)=>s+v,0))),
AVERAGE:w(x=>x.length?fn(x.reduce((s,v)=>s+v,0)/x.length):D),
MIN:w(x=>x.length?Math.min(...x):0),
MAX:w(x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){if(x[0]=='g'){for(const v of al(x))if(typeof v=='number')n++;}else{const v=ev(x);n+=typeof v=='number'||typeof v=='boolean'?1:typeof v=='string'&&!ie(tn(v))?1:0;}}return n;},
IF:a=>{if(!cn(a,2,3))return V;const c=tb(ev(a[0]));if(ie(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false;},
VLOOKUP:a=>{if(!cn(a,3,4))return V;const v=vl(a);if(ie(v))return v;const q=a[1],c=wh(tn(ev(a[2])));if(ie(c))return c;const ap=a.length==4?tb(ev(a[3])):true;if(ie(ap))return ap;const k=lk(v,al([0,q[1],q[2],q[1],q[4]]),ap?1:0);return c<1?V:c>q[3]-q[1]+1?R:k<0?A:gt(q[1]+c-1,q[2]+k);},
INDEX:a=>{if(!cn(a,2,3))return V;const q=a[0];if(q[0]!='g')return V;let r=wh(tn(ev(a[1]))),c=a.length==3?wh(tn(ev(a[2]))):1;if(ie(r))return r;if(ie(c))return c;if(a.length!=3&q[2]==q[4]&q[3]>q[1]){c=r;r=1;}if(r<1|c<1)return V;if(r>q[4]-q[2]+1|c>q[3]-q[1]+1)return R;return gt(q[1]+c-1,q[2]+r-1);},
MATCH:a=>{if(!cn(a,2,3))return V;const v=vl(a);if(ie(v))return v;const q=a[1];let t=a.length==3?wh(tn(ev(a[2]))):1;if(ie(t))return t;t=Math.sign(t);if(q[2]!=q[4]&q[1]!=q[3])return A;const k=lk(v,al(q),t);return k<0?A:k+1;},
CONCAT:a=>{let s='';for(const x of a)for(const v of x[0]=='g'?al(x):[ev(x)]){const t=tt(v);if(ie(t))return t;s+=t;}return s;},
LEFT:a=>sd(a,true),
RIGHT:a=>sd(a,false),
LEN:a=>{if(!cn(a,1,1))return V;const t=tt(ev(a[0]));return ie(t)?t:t.length;},
DATE:a=>{if(!cn(a,3,3))return V;const y=wh(tn(ev(a[0])));if(ie(y))return y;const mo=wh(tn(ev(a[1])));if(ie(mo))return mo;const d=wh(tn(ev(a[2])));if(ie(d))return d;if(y<1900|y>9999)return U;const s=Date.UTC(y,mo-1,d)/864e5+25569;return s<61|s>2958465|s!=s?U:s;},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2),
};
function ev(n){const k=n[0];
if(k=='l')return n[1];
if(k=='g')return n[5]?gt(n[1],n[2]):V;
if(k=='w')return M;
if(k=='u'|k=='p'){const v=ev(n[2]);if(k=='u'&n[1]=='+')return v;const x=tn(v);return ie(x)?x:k=='p'?x/100:x===0?0:-x;}
return k=='f'?Object.hasOwn(F,n[1])?F[n[1]](n[2]):M:bn2(n[1],ev(n[2]),ev(n[3]));}
function bn2(op,a,b){
if(op=='&'){const s=tt(a),t=tt(b);return ie(s)?s:ie(t)?t:s+t;}
if(P[op]==1){if(ie(a))return a;if(ie(b))return b;const o=od2(a,b);return o==0?op.includes('='):o<0?op[0]=='<':op[0]=='>'||op=='<>';}
const x=tn(a);if(ie(x))return x;
const y=tn(b);if(ie(y))return y;
return op=='+'?fn(x+y):op=='-'?fn(x-y):op=='*'?fn(x*y):op=='/'?y===0?D:fn(x/y):x===0&&y===0?U:x===0&&y<0?D:x**y!==x**y?U:fn(x**y);
}
const fv=v=>ie(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v===null?'0':String(v||0);
return fm.map(x=>x.ref+'\t'+fv(gt(x.c,x.r))+'\n').join('');
}
for(const id of fs.readdirSync(I)){
fs.mkdirSync(`${O}/${id}`,{recursive:true});
fs.writeFileSync(`${O}/${id}/values.txt`,wb(fs.readFileSync(`${I}/${id}/workbook.txt`,'utf8')));
}
