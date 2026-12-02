import{mkdirSync as A,readdirSync as B,readFileSync as G,writeFileSync as D}from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const V={e:'#VALUE!'},U={e:'#NUM!'},H={e:'#DIV/0!'},N={e:'#N/A'},J={e:'#REF!'},X={e:'#NAME?'},K=v=>v!==null&&typeof v==='object'&&typeof v.e==='string',F=x=>isFinite(x)?x:U,L=Math.floor;
const R=/^\s*([+-]?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?)\s*(%?)\s*$/i;
const tn=v=>{if(typeof v==='number')return v;if(v===null)return 0;if(K(v))return v;if(typeof v==='boolean')return v?1:0;const m=R.exec(v);return m?m[5]?+m[1]/100:+m[1]:V;};
const nt=n=>''+(n?n.toPrecision(15)*1:0);
const tt=v=>typeof v==='string'?v:v===null?'':K(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):nt(v);
const tb=v=>{if(typeof v==='boolean')return v;if(K(v))return v;if(v===null)return false;if(typeof v==='number')return v!==0;return{TRUE:true,FALSE:false}[v.toUpperCase()]??V;};
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const cv=(v,w)=>v===null?[0,'',false][rk(w)]:v;
const cmp=(a,b)=>{a=cv(a,b);b=cv(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){const s=a.toLowerCase(),t=b.toLowerCase();return s<t?-1:+(s>t);}return a<b?-1:a>b?1:0;};
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,T=[v=>+v,v=>v.slice(1,-1).replace(/""/g,'"'),v=>v.replace(/\$/g,''),v=>v.toUpperCase(),v=>v],rc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function tok(s){const o=[];let m;while(m=TR.exec(s)){const k=m.findIndex((v,i)=>i&&v!==undefined);o.push([k-1,T[k-1](m[k])]);}return o;}
function parse(s){const t=tok(s);let i=0;const op=v=>t[i]?.[0]===4&&t[i][1]===v,bin=(n,os)=>()=>{let a=n();while(t[i]?.[0]===4&&os.includes(t[i][1]))a=['b',t[i++][1],a,n()];return a;},prim=()=>{const x=t[i++];if(!x)throw 0;if(x[0]<2)return['l',x[1]];if(x[0]===2){const a=x[1].split(':'),b=rc(a[0]);if(a.length<2)return['r',b[0],b[1]];const c=rc(a[1]);return['g',Math.min(b[0],c[0]),Math.min(b[1],c[1]),Math.max(b[0],c[0]),Math.max(b[1],c[1])];}if(x[0]===3){if(op('(')){i++;const a=[];while(!op(')')){a.push(cp());if(!op(','))break;i++;}i++;return['f',x[1],a];}return x[1]==='TRUE'?['l',true]:x[1]==='FALSE'?['l',false]:['w',x[1]];}if(x[1]==='('){const e=cp();if(!op(')'))throw 0;i++;return e;}throw 0;},un=()=>{let a=op('-')||op('+')?['u',t[i++][1],un()]:prim();while(op('%')){i++;a=['p',0,a];}return a;},cp=bin(bin(bin(bin(bin(un,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);const z=cp();if(i<t.length)throw 0;return z;}
function wb(text){const C=new Map(),S=[];for(const l of text.split('\n')){if(!l)continue;const[k,s]=l.split('\t'),c=k.charCodeAt(0)-64,r=+k.slice(1),x={k,c,r};if(s[0]==='='){x.d=true;S.push(x);try{x.a=parse(s.slice(1));}catch{}}else x.v=s[0]==="'"?s.slice(1):{TRUE:true,FALSE:false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);C.set(r*32+c,x);}
const wk=(n,o)=>{if(!n)return;if(n[0]==='r'){const k=n[2]*32+n[1],g=C.get(k);if(g&&g.d)o.add(k);}else if(n[0]==='g'){for(const g of S)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])o.add(g.r*32+g.c);}else if(n[0]==='f'){for(const a of n[2])wk(a,o);}else{wk(n[2],o);if(n[0]==='b')wk(n[3],o);}};
for(const x of S){const o=new Set();wk(x.a,o);x.e=[...o];}
const Y=new Set();for(const x of S){const k=x.r*32+x.c,s=new Set(),d=j=>j===k||!s.has(j)&&s.add(j)&&C.get(j).e.some(d);if(x.e.some(d))Y.add(k);}
const vl=(c,r)=>{const x=C.get(r*32+c);if(!x)return null;if(!x.d)return x.v;if(Y.has(r*32+c))return{e:'#CIRC!'};if(x.v===undefined){const y=x.a?ev(x.a):V;x.v=y===null?0:y;}return x.v;};
const rt=n=>n[0]==='g'?n:n[0]==='r'?['g',n[1],n[2],n[1],n[2]]:null;
const co=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(vl(c,r));return o;};
const ns=a=>{const o=[];for(const x of a){const q=rt(x);if(q){for(const v of co(q)){if(K(v))return v;if(typeof v==='number')o.push(v);}}else{const v=tn(ev(x));if(K(v))return v;o.push(v);}}return o;};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||K(x)||rk(x)!==rk(v))continue;const o=cmp(x,v);if(t===0?o===0:t===1?o<=0:o>=0){if(t===0)return k;f=k;}else if(t)break;}return f;};
const gw=x=>{const v=tn(ev(x));return K(v)?v:Math.trunc(v);};
const ex=(a,h)=>{const x=ns(a);if(K(x))return x;let m=x.length?x[0]:0;for(const v of x)if(h?v>m:v<m)m=v;return m;};
const sd=(a,W)=>{if(a.length<1||a.length>2)return V;const t=tt(ev(a[0]));if(K(t))return t;const n=a.length===2?gw(a[1]):1;if(K(n))return n;if(n<0)return V;return W?t.slice(0,n):n===0?'':t.slice(-n);};
const pt=(a,k)=>{if(a.length!==1)return V;const v=tn(ev(a[0]));if(K(v))return v;const n=L(v);if(n<61||n>2958465)return U;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];};
const FN={SUM:a=>{const x=ns(a);if(K(x))return x;let s=0;for(const v of x)s+=v;return F(s);},AVERAGE:a=>{const x=ns(a);if(K(x))return x;if(!x.length)return H;let s=0;for(const v of x)s+=v;return F(s/x.length);},MIN:a=>ex(a,0),MAX:a=>ex(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=rt(x);if(q){for(const v of co(q))if(typeof v==='number')n++;continue;}const v=ev(x);if(typeof v==='number')n++;else if(typeof v==='boolean'||(typeof v==='string'&&!K(tn(v))))n++;}return n;},
IF:a=>{if(a.length<2||a.length>3)return V;const c=tb(ev(a[0]));if(K(c))return c;if(c)return ev(a[1]);return a.length===3?ev(a[2]):false;},
VLOOKUP:a=>{if(a.length<3||a.length>4)return V;const v=ev(a[0]);if(K(v))return v;if(v===null)return N;const q=rt(a[1]);if(!q)return V;const c=gw(a[2]);if(K(c))return c;const p=a.length===4?tb(ev(a[3])):true;if(K(p))return p;if(c<1)return V;if(c>q[3]-q[1]+1)return J;const k=lk(v,co(['g',q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return N;return vl(q[1]+c-1,q[2]+k);},
INDEX:a=>{if(a.length<2||a.length>3)return V;const q=rt(a[0]);if(!q)return V;let r=gw(a[1]);if(K(r))return r;let c=1;if(a.length===3){c=gw(a[2]);if(K(c))return c;}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1;}if(r<1||c<1)return V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return J;return vl(q[1]+c-1,q[2]+r-1);},
MATCH:a=>{if(a.length<2||a.length>3)return V;const v=ev(a[0]);if(K(v))return v;if(v===null)return N;const q=rt(a[1]);if(!q)return V;let t=1;if(a.length===3){t=gw(a[2]);if(K(t))return t;t=Math.sign(t);}if(q[2]!==q[4]&&q[1]!==q[3])return N;const k=lk(v,co(q),t);return k<0?N:k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=rt(x);for(const v of q?co(q):[ev(x)]){const t=tt(v);if(K(t))return t;s+=t;}}return s;},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(a.length!==1)return V;const t=tt(ev(a[0]));return K(t)?t:t.length;},
DATE:a=>{if(a.length!==3)return V;const p=a.map(gw);for(const v of p)if(K(v))return v;const[y,m,d]=p;if(y<1900||y>9999)return U;const s=Date.UTC(y,m-1,d)/864e5+25569;if(!(s>=61)||!(s<=2958465))return U;return s;},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){switch(n[0]){case'l':return n[1];case'r':return vl(n[1],n[2]);case'g':return V;case'w':return X;case'u':{const v=ev(n[2]);if(n[1]==='+')return v;const x=tn(v);return K(x)?x:x===0?0:-x;}case'p':{const x=tn(ev(n[2]));return K(x)?x:x/100;}case'f':return FN[n[1]]?.(n[2])??X;case'b':{const a=ev(n[2]),b=ev(n[3]),op=n[1];if(op==='&'){const s=tt(a);if(K(s))return s;const t=tt(b);return K(t)?t:s+t;}if(op==='='||op==='<>'||op==='<'||op==='>'||op==='<='||op==='>='){if(K(a))return a;if(K(b))return b;const o=cmp(a,b);return op==='='?o===0:op==='<>'?o!==0:(op[0]==='<'?o<0:o>0)||op.length>1&&o===0;}const x=tn(a);if(K(x))return x;const y=tn(b);if(K(y))return y;if(op==='+')return F(x+y);if(op==='-')return F(x-y);if(op==='*')return F(x*y);if(op==='/')return y===0?H:F(x/y);if(x===0&&y===0)return U;if(x===0&&y<0)return H;const p=Math.pow(x,y);return Number.isNaN(p)?U:F(p);}default:return V;}}
const fm=v=>K(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):''+(v||0);
return S.map(x=>`${x.k}\t${fm(vl(x.c,x.r))}\n`).join('');}
for(const id of B(I)){A(O+'/'+id,{recursive:true});D(O+'/'+id+'/values.txt',wb(G(I+'/'+id+'/workbook.txt','utf8')));}
