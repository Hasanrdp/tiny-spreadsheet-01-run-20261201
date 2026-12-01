import*as F from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),e=v=>v&&typeof v=='object'&&!Array.isArray(v),Q=Math,Z=Number.isFinite,A='ABCDEFGHIJKLMNOPQRSTUVWXYZ',D0=Date.UTC(1899,11,30);
const _V='#VALUE!',_D='#DIV/0!',_U='#NUM!',_R='#REF!',_A='#N/A',_N='#NAME?',_C='#CIRC!';
const J=x=>Z(x)?x:E(_U);
function N(v){
if(v==null||typeof v=='number')return v||0;if(typeof v=='boolean')return+v;if(typeof v=='object')return e(v)?v:E(_V);
let s=v.trim(),d=1;if(s.at(-1)=='%'){s=s.slice(0,-1);d=100;}
const n=Number(s);return/^[+-]?[\d.eE]+$/.test(s)&&Z(n)?n/d:E(_V);}
function T(v){
if(v===null)return'';if(typeof v=='string')return v;if(typeof v=='boolean')return v?'TRUE':'FALSE';if(typeof v=='object')return e(v)?v:E(_V);
return''+Number(v.toPrecision(15));}
function B(v){
if(typeof v=='boolean')return v;if(v==null)return false;if(typeof v=='number')return!!v;if(typeof v=='object')return e(v)?v:E(_V);
v=v.toLowerCase();return v=='true'?true:v=='false'?false:E(_V);}
const U=v=>{v=N(v);return e(v)?v:Q.trunc(v)};
const D=y=>typeof y=='number'?0:typeof y=='string'?'':false;
const R=v=>typeof v=='number'?0:typeof v=='string'?1:2;
function K(a,b){
if(a===null)a=D(b);if(b===null)b=D(a);
const x=R(a),y=R(b);if(x!=y)return x<y?-1:1;
if(x<2){if(x==1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;}
return(a?1:0)-(b?1:0);}
const LV=[['<>','<=','>=','=','<','>'],['&'],['+','-'],['*','/'],['^']];
function P(f){
let i=0;
const ws=()=>{while(f[i]==' '||f[i]=='\t')i++;};
function rr(){
ws();const m=/^\$?([A-Z])\$?(\d+)/i.exec(f.slice(i));if(!m)return null;
i+=m[0].length;return[m[1].charCodeAt(0)%32-1,+m[2]];}
function pr(){
let n=pp();for(;;){ws();if(f[i]!='%')break;i++;n=['u','%',n];}return n;}
function pp(){
ws();
const c=f[i];
if(c=='-'||c=='+'){i++;const n=pr();return c=='-'?['u','-',n]:n;}
const m=/^(\d+(?:\.\d*)?|\.\d+)/.exec(f.slice(i));
if(m){i+=m[0].length;return['n',+m[0]];}
if(c=='"'){const m=/^"((?:""|[^"])*)"/.exec(f.slice(i));if(m){i+=m[0].length;return['s',m[1].replace(/""/g,'"')];}}
if(c=='('){i++;const n=ex(0);ws();if(f[i]==')')i++;return n;}
if(c=='$'||c>='A'&&c<='Z'||c>='a'&&c<='z'){
const s=i,r0=rr();
if(r0){const[a,b]=r0;ws();
if(f[i]==':'){i++;const r1=rr();if(r1){const[d,g]=r1;return['g',Q.min(a,d),Q.min(b,g),Q.max(a,d),Q.max(b,g)];}}
return['r',a,b,a,b];}
i=s;let w='';while(/\w/.test(f[i]))w+=f[i++];ws();
if(f[i]=='('){i++;const a=[];for(;f[i]!=')';){a.push(ex(0));if(f[i]==',')i++;}ws();if(f[i]==')')i++;return['c',w.toUpperCase(),a];}
const u=w.toUpperCase();return u=='TRUE'?['b',true]:u=='FALSE'?['b',false]:['x'];}
return['x'];
}
function ex(d){
let l=d==4?pr():ex(d+1);
for(;;){ws();const o=LV[d].find(q=>f.startsWith(q,i));if(!o)return l;i+=o.length;const r=d==4?pr():ex(d+1);l=['o',o,l,r];}}
return ex(0);}
let M={};
function V(r){
const c=M[r];if(c==null)return null;if(typeof c!='object')return c;if('m'in c)return c.m;if(c.v)return E(_C);
c.v=1;const x=X(c);c.v=0;return c.m=x;}
function q(n){return n[0]=='g'||n[0]=='r'?n.slice(1):null;}
function vs(r){
const o=[];for(let y=r[1];y<=r[3];y++)for(let x=r[0];x<=r[2];x++)o.push(V(A[x]+y));return o;}
function look(L,v,ty){
let cd=-1;
for(let i=0;i<L.length;i++){const c=L[i];if(c==null||e(c)||typeof c!=typeof v)continue;const k=K(c,v);if(!ty){if(k==0)return i;continue;}if(k*ty>0)break;cd=i;}
return cd;}
function G(a,nm){
let t=0,c=0,mn=1/0,mx=-1/0,s='';
for(const n of a){const r=q(n),L=r?vs(r):[X(n)];
for(let v of L){
if(nm=='CONCAT'){const w=T(v);if(e(w))return w;s+=w;continue;}
if(nm=='COUNT'){if(r){if(typeof v=='number')c++;continue;}if(e(v))continue;if(typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!e(N(v)))c++;continue;}
if(e(v))return v;if(!r){v=N(v);if(e(v))return v;}else if(typeof v!='number')continue;
t+=v;c++;if(v<mn)mn=v;if(v>mx)mx=v;}}
if(nm=='CONCAT')return s;if(nm=='COUNT')return c;
const j=J(t);if(nm=='SUM')return j;if(nm=='AVERAGE')return!c?E(_D):e(j)?j:j/c;
return c?(nm=='MIN'?mn:mx):0;}
function H(n){
const op=n[1];let a=X(n[2]);if(e(a))return a;
if(op=='&'){a=T(a);if(e(a))return a;const t=T(X(n[3]));if(e(t))return t;return a+t;}
if('<=>'.includes(op[0])){if(Array.isArray(a))return E(_V);const b=X(n[3]);if(e(b))return b;if(Array.isArray(b))return E(_V);const c=K(a,b);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[op];}
a=N(a);if(e(a))return a;let b=N(X(n[3]));if(e(b))return b;
const m={'+':J(a+b),'-':J(a-b),'*':J(a*b),'/':b===0?E(_D):J(a/b)}[op];if(m!=null)return m;
if(a===0)return b===0?E(_U):b<0?E(_D):0;
const r=Q.pow(a,b);return Z(r)?r:E(_U);}
const AC={SUM:[1,99],AVERAGE:[1,99],MIN:[1,99],MAX:[1,99],COUNT:[1,99],CONCAT:[1,99],IF:[2,3],VLOOKUP:[3,4],INDEX:[2,3],MATCH:[2,3],LEFT:[1,2],RIGHT:[1,2],LEN:[1,1],DATE:[3,3],YEAR:[1,1],MONTH:[1,1],DAY:[1,1]};
function vm(a,nm){
const v=X(a[0]);if(e(v))return v;if(v===null)return E(_A);const t=q(a[1]);if(!t)return E(_V);
if(nm=='VLOOKUP'){const col=U(X(a[2]));if(e(col))return col;const ap=a[3]?B(X(a[3])):true;if(e(ap))return ap;if(col<1)return E(_V);if(col>t[2]-t[0]+1)return E(_R);const i=look(vs([t[0],t[1],t[0],t[3]]),v,ap?1:0);return i<0?E(_A):V(A[t[0]+col-1]+(t[1]+i));}
let ty=1;if(a[2]){const x=U(X(a[2]));if(e(x))return x;ty=x>0?1:x<0?-1:0;}
if(t[3]-t[1]>0&&t[2]-t[0]>0)return E(_A);const i=look(vs(t),v,ty);return i<0?E(_A):i+1;}
function C(n){
const nm=n[1],a=n[2],g=AC[nm];if(!g)return E(_N);if(a.length<g[0]||a.length>g[1])return E(_V);
switch(nm){
case'SUM':case'AVERAGE':case'MIN':case'MAX':case'COUNT':case'CONCAT':return G(a,nm);
case'IF':{const c=B(X(a[0]));if(e(c))return c;return c?X(a[1]):a[2]?X(a[2]):false;}
case'VLOOKUP':case'MATCH':return vm(a,nm);
case'INDEX':{const t=q(a[0]);if(!t)return E(_V);const w=t[2]-t[0]+1,h=t[3]-t[1]+1;let row=U(X(a[1])),col=a[2]?U(X(a[2])):1;if(e(row))return row;if(e(col))return col;if(!a[2]&&h==1&&w>1){col=row;row=1;}if(row<1||col<1)return E(_V);if(row>h||col>w)return E(_R);return V(A[t[0]+col-1]+(t[1]+row-1));}
case'LEFT':case'RIGHT':{const t=T(X(a[0]));if(e(t))return t;let nn=a[1]?U(X(a[1])):1;if(e(nn))return nn;if(nn<0)return E(_V);return nm=='LEFT'?t.slice(0,nn):nn?t.slice(-nn):'';}
case'LEN':{const t=T(X(a[0]));return e(t)?t:t.length;}
case'DATE':{const z=a.map(n=>U(X(n)));for(const v of z)if(e(v))return v;const y=z[0],m=z[1],d=z[2];if(!(y>=1900&&y<=9999))return E(_U);const s=Q.round((Date.UTC(y,m-1,d)-D0)/864e5);return s>=61&&s<=2958465?s:E(_U);}
}
let s=N(X(a[0]));if(e(s))return s;s=Q.floor(s);if(!(s>=61&&s<=2958465))return E(_U);
const dt=new Date(D0+s*864e5);return nm=='YEAR'?dt.getUTCFullYear():nm=='MONTH'?dt.getUTCMonth()+1:dt.getUTCDate();}
function X(n){
switch(n[0]){
case'n':case's':case'b':return n[1];
case'x':return E(_N);
case'r':return V(A[n[1]]+n[2]);
case'g':return vs(n.slice(1));
case'u':{if(n[1]=='+')return X(n[2]);const t=N(X(n[2]));if(e(t))return t;return n[1]=='-'?(t===0?0:-t):t/100;}
case'o':return H(n);
case'c':return C(n);}}
for(const id of F.readdirSync(I).sort()){
const lines=F.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n'),order=[];M={};
for(const l of lines){if(!l)continue;const[ref,c]=l.split('\t');
if(c[0]=='='){M[ref]=P(c.slice(1));order.push(ref);}
else M[ref]=c[0]=="'"?c.slice(1):c=='TRUE'?true:c=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(c)?+c:c;}
F.mkdirSync(O+'/'+id,{recursive:true});
const out=[];
for(const ref of order){let v=V(ref);if(Array.isArray(v))v=E(_V);out.push(ref+'\t'+(v===null?'0':typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='object'?v.e:JSON.stringify(v))+'\n');}
F.writeFileSync(O+'/'+id+'/values.txt',out.join(''));}
