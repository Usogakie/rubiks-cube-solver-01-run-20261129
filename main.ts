import{readFileSync,writeFileSync,mkdirSync,readdirSync}from'node:fs';
import{join}from'node:path';
const F='URFDLB',nm=m=>F[m/3|0]+['','2',"'"][m%3];
const P=['30124567','41207563','15230467','01235674','02634157','01374526'];
const O=['00000000','20011002','12002100','00000000','01200210','00120021'];
const E=['3012456789ab','8123b56749a0','0923486715ab','0123567489ab','01a34597826b','012b456a8937'];
const Q=['000000000000','000000000000','010001001100','000000000000','000000000000','000100010011'];
const Cp=[],Co=[],Ep=[],Eo=[];
for(let f=0;f<6;f++){
let bp=P[f].split('').map(Number),bo=O[f].split('').map(Number),be=E[f].split('').map(x=>parseInt(x,12)),bq=Q[f].split('').map(Number);
let cp=bp.slice(),co=bo.slice(),ep=be.slice(),eo=bq.slice();
for(let k=0;k<3;k++){
Cp.push(cp.slice());Co.push(co.slice());Ep.push(ep.slice());Eo.push(eo.slice());
let a=new Array(8),b=new Array(8),c=new Array(12),d=new Array(12);
for(let i=0;i<8;i++){a[i]=bp[cp[i]];b[i]=(bo[cp[i]]+co[i])%3;}
for(let i=0;i<12;i++){c[i]=be[ep[i]];d[i]=(bq[ep[i]]+eo[i])%2;}
cp=a;co=b;ep=c;eo=d;}}
const Ei=Ep.map(ep=>{let v=new Array(12);for(let i=0;i<12;i++)v[ep[i]]=i;return v;});
const Ft=[1];for(let i=1;i<=12;i++)Ft[i]=Ft[i-1]*i;
const Cb=(n,k)=>k<0||k>n?0:Ft[n]/(Ft[k]*Ft[n-k]);
function te(c){let t=0;for(let i=6;i>=0;i--)t=t*3+c[i];return t;}
function td(t,c){let s=0;for(let i=0;i<7;i++){c[i]=t%3;s+=c[i];t=(t/3)|0;}c[7]=(3-s%3)%3;}
function fe(c){let t=0;for(let i=10;i>=0;i--)t=t*2+c[i];return t;}
function fd(f,c){let s=0;for(let i=0;i<11;i++){c[i]=f%2;s+=c[i];f=(f/2)|0;}c[11]=(2-s%2)%2;}
function se(p){let s=0;for(let i=0;i<4;i++)s+=Cb(11-p[3-i],i+1);return s;}
function sd(s,p){let r=[0,0,0,0];for(let k=3;k>=0;k--){let v=k;while(Cb(v+1,k+1)<=s)v++;r[k]=v;s-=Cb(v,k+1);}for(let i=0;i<4;i++)p[i]=11-r[3-i];}
function ce(c){let x=0;for(let i=0;i<8;i++){let n=0;for(let j=i+1;j<8;j++)if(c[j]<c[i])n++;x+=n*Ft[7-i];}return x;}
function cd(c,cp){let r=[0,1,2,3,4,5,6,7];for(let i=0;i<8;i++){let f=Ft[7-i],d=(c/f)|0;c%=f;let k=0;for(let j=0;j<8;j++)if(r[j]>=0){if(k===d){cp[i]=r[j];r[j]=-1;break;}k++;}}}
const _u=new Array(12),_d=new Array(6);
function ee(p,k){let x=0;for(let i=0;i<12;i++)_u[i]=false;for(let j=0;j<k;j++){let r=p[j];for(let u=0;u<p[j];u++)if(_u[u])r--;x=x*(12-j)+r;_u[p[j]]=true;}return x;}
function ed(x,k,p){for(let i=0;i<12;i++)_u[i]=false;for(let j=k-1;j>=0;j--){_d[j]=x%(12-j);x=(x/(12-j))|0;}for(let j=0;j<k;j++){let r=_d[j],q=0;while(true){if(!_u[q]){if(r===0)break;r--;}q++;}p[j]=q;_u[q]=true;}}
function le(a,n){let c=0;for(let i=0;i<n;i++){let k=0;for(let j=i+1;j<n;j++)if(a[j]<a[i])k++;c+=k*Ft[n-1-i];}return c;}
function ld(c,n,a){let r=[];for(let i=0;i<n;i++)r.push(i);for(let i=0;i<n;i++){let f=Ft[n-1-i],d=(c/f)|0;c%=f;a[i]=r.splice(d,1)[0];}}
function bt(){
let co=new Array(8),nc=new Array(8),eo=new Array(12),ne=new Array(12),cp=new Array(8),p4=new Array(4),sl=new Array(12),np=new Array(4);
let w=new Array(2187),f=new Array(2048),s=new Array(495),p=new Array(40320);
for(let t=0;t<2187;t++){td(t,co);let r=new Uint16Array(18);for(let m=0;m<18;m++){for(let i=0;i<8;i++)nc[i]=(co[Cp[m][i]]+Co[m][i])%3;r[m]=te(nc);}w[t]=r;}
for(let t=0;t<2048;t++){fd(t,eo);let r=new Uint16Array(18);for(let m=0;m<18;m++){for(let i=0;i<12;i++)ne[i]=(eo[Ep[m][i]]+Eo[m][i])%2;r[m]=fe(ne);}f[t]=r;}
for(let t=0;t<495;t++){sd(t,p4);for(let i=0;i<12;i++)sl[i]=false;for(let j=0;j<4;j++)sl[p4[j]]=true;let r=new Uint16Array(18);for(let m=0;m<18;m++){let n=0;for(let i=0;i<12;i++)if(sl[Ep[m][i]])np[n++]=i;r[m]=se(np);}s[t]=r;}
for(let t=0;t<40320;t++){cd(t,cp);let r=new Uint16Array(18);for(let m=0;m<18;m++){for(let i=0;i<8;i++)nc[i]=cp[Cp[m][i]];r[m]=ce(nc);}p[t]=r;}
return{w,f,s,p};}
const GA=[0,1,2,3,4],GB=[5,6,7,8,9],GC=[10,11];
function be(eg){
let k=eg.length,n=Ft[12]/Ft[12-k],t=new Array(n),p=new Array(k),np=new Array(k);
for(let c=0;c<n;c++){ed(c,k,p);let r=new Uint32Array(18);for(let m=0;m<18;m++){for(let j=0;j<k;j++)np[j]=Ei[m][p[j]];r[m]=ee(np,k);}t[c]=r;}
return t;}
const G1=[0,1,2,9,10,11,4,13,7,16];
function bp(){
let o=new Array(8),no=new Array(8),e=new Array(40320);
for(let c=0;c<40320;c++){ld(c,8,o);let r=new Uint16Array(10);for(let mi=0;mi<10;mi++){let m=G1[mi];for(let i=0;i<8;i++)no[i]=o[Ep[m][i]];r[mi]=le(no,8);}e[c]=r;}
let o4=new Array(4),n4=new Array(4),sp=new Array(24);
for(let c=0;c<24;c++){ld(c,4,o4);let r=new Uint8Array(10);for(let mi=0;mi<10;mi++){let m=G1[mi];for(let i=0;i<4;i++)n4[i]=o4[Ep[m][8+i]-8];r[mi]=le(n4,4);}sp[c]=r;}
let N=40320*24,d=new Uint8Array(N).fill(255),q=new Int32Array(N),qh=0,qt=0;
d[0]=0;q[qt++]=0;
while(qh<qt){let s=q[qh++],dd=d[s]+1,e2=(s/24)|0,sp2=s-e2*24,r1=e[e2],r2=sp[sp2];for(let mi=0;mi<10;mi++){let c=r1[mi]*24+r2[mi];if(d[c]===255){d[c]=dd;q[qt++]=c;}}}
return{e,sp,d};}
function g2(c){
let a=new Array(5),b=new Array(5),d=new Array(2);
ed(c[4],5,a);ed(c[5],5,b);ed(c[6],2,d);
let pe=new Array(12);
for(let j=0;j<5;j++)pe[a[j]]=j;
for(let j=0;j<5;j++)pe[b[j]]=5+j;
for(let j=0;j<2;j++)pe[d[j]]=10+j;
let o8=new Array(8),o4=new Array(4);
for(let i=0;i<8;i++)o8[i]=pe[i];
for(let i=0;i<4;i++)o4[i]=pe[8+i]-8;
return[c[3],le(o8,8),le(o4,4)];}
function b1(M,st0=0){
let n=M.length,d=new Uint8Array(n).fill(255),q=new Int32Array(n),qh=0,qt=0;
d[st0]=0;q[qt++]=st0;
while(qh<qt){let s=q[qh++],dd=d[s]+1,r=M[s];for(let m=0;m<18;m++){let c=r[m];if(d[c]===255){d[c]=dd;q[qt++]=c;}}}
return d;}
function bq(n1,n2,M1,M2){
let n=n1*n2,d=new Uint8Array(n).fill(255),q=new Int32Array(n),qh=0,qt=0;
d[0]=0;q[qt++]=0;
while(qh<qt){let s=q[qh++],dd=d[s]+1,a=(s/n2)|0,b=s-a*n2,r1=M1[a],r2=M2[b];for(let m=0;m<18;m++){let c=r1[m]*n2+r2[m];if(d[c]===255){d[c]=dd;q[qt++]=c;}}}
return d;}
let T=null;
function BT(){
let t=bt(),ea=be(GA),eb=be(GB),ec=be(GC);
let tf=bq(2187,2048,t.w,t.f),ts=bq(2187,495,t.w,t.s),fs=bq(2048,495,t.f,t.s);
let cd1=b1(t.p),ed1=b1(ea),fd1=b1(eb,ee(GB,5)),gd1=b1(ec,ee(GC,2));
let p2=bp();
T={tw:t.w,fl:t.f,sl:t.s,cp:t.p,ea,eb,ec,tf,ts,fs,cd:cd1,ed:ed1,fd:fd1,gd:gd1,e8:p2.e,sp:p2.sp,eD:p2.d};}
const Cf=[[8,9,20],[6,18,38],[0,36,47],[2,45,11],[29,26,15],[27,44,24],[33,53,42],[35,17,51]];
const Ef=[[5,10],[7,19],[3,37],[1,46],[32,16],[28,25],[30,43],[34,52],[23,12],[21,41],[50,39],[48,14]];
const Cc=['URF','UFL','ULB','UBR','DFR','DLF','DBL','DRB'];
const Ec=['UR','UF','UL','UB','DR','DF','DL','DB','FR','FL','BL','BR'];
function fc(s){
let cp=new Array(8),co=new Array(8),ep=new Array(12),eo=new Array(12);
for(let i=0;i<8;i++){
let o=0;
while(o<3&&s[Cf[i][o]]!=='U'&&s[Cf[i][o]]!=='D')o++;
let col=s[Cf[i][o]]+s[Cf[i][(o+1)%3]]+s[Cf[i][(o+2)%3]];
let j=Cc.indexOf(col);cp[i]=j;co[i]=o;}
for(let i=0;i<12;i++){
let a=s[Ef[i][0]],b=s[Ef[i][1]],j=Ec.indexOf(a+b),o=0;
if(j<0){j=Ec.indexOf(b+a);o=1;}
ep[i]=j;eo[i]=o;}
let p4=[];for(let i=0;i<12;i++)if(ep[i]>=8)p4.push(i);
let pA=[],pB=[],pC=[];
for(let i=0;i<12;i++){if(ep[i]<5)pA[ep[i]]=i;else if(ep[i]<10)pB[ep[i]-5]=i;else pC[ep[i]-10]=i;}
return[te(co),fe(eo),se(p4),ce(cp),ee(pA,5),ee(pB,5),ee(pC,2)];}
const S=new Int32Array(280),Pa=new Uint8Array(40),S2=new Int32Array(120),P2=new Uint8Array(40);
let n=0,L=0,fA=0;const BG=Symbol();
function h1(A,o){
let t=A[o],f=A[o+1],s=A[o+2],h=T.tf[t*2048+f],v=T.ts[t*495+s];if(v>h)h=v;v=T.fs[f*495+s];if(v>h)h=v;return h;}
function d1(A,P,o,g,b,pf,h){
n++;if(n>L)throw BG;
if(g+h>b)return g+h;
if(A[o]===0&&A[o+1]===0&&A[o+2]===0){fA=g;return -1;}
let mn=1/0,rem=b-g-1;
for(let m=0;m<18;m++){
let fc=(m/3)|0;
if(fc===pf)continue;
if(pf>=0&&(fc%3)===(pf%3)&&fc<pf)continue;
let o2=o+7,t2=T.tw[A[o]][m],f2=T.fl[A[o+1]][m],hc=T.tf[t2*2048+f2];
if(hc>rem){if(g+1+hc<mn)mn=g+1+hc;continue;}
let s2=T.sl[A[o+2]][m],v=T.ts[t2*495+s2];if(v>hc)hc=v;
if(hc>rem){if(g+1+hc<mn)mn=g+1+hc;continue;}
v=T.fs[f2*495+s2];if(v>hc)hc=v;
if(hc>rem){if(g+1+hc<mn)mn=g+1+hc;continue;}
A[o2]=t2;A[o2+1]=f2;A[o2+2]=s2;
A[o2+3]=T.cp[A[o+3]][m];A[o2+4]=T.ea[A[o+4]][m];A[o2+5]=T.eb[A[o+5]][m];A[o2+6]=T.ec[A[o+6]][m];
let r=d1(A,P,o2,g+1,b,fc,hc);
if(r===-1){P[g]=m;return -1;}
if(r<mn)mn=r;}
return mn;}
function i1(A,P,st,md,lm){
for(let i=0;i<7;i++)A[i]=st[i];
L=lm;
let h0=h1(A,0),b=h0;
while(b<=md){
try{
let r=d1(A,P,0,0,b,-1,h0);
if(r===-1)return Array.from(P.slice(0,fA));
b=r;
}catch(e){if(e===BG)return null;throw e;}}
return null;}
function d2(o,g,b,pf){
n++;if(n>L)throw BG;
let cp=S2[o],e=S2[o+1],sp=S2[o+2],h=T.cd[cp],ed=T.eD[e*24+sp];if(ed>h)h=ed;
if(g+h>b)return g+h;
if(h===0){fA=g;return -1;}
let mn=1/0,rem=b-g-1;
for(let mi=0;mi<10;mi++){
let m=G1[mi],fc=(m/3)|0;
if(fc===pf)continue;
if(pf>=0&&(fc%3)===(pf%3)&&fc<pf)continue;
let cp2=T.cp[cp][m],hc=T.cd[cp2];
if(hc>rem){if(g+1+hc<mn)mn=g+1+hc;continue;}
let e2=T.e8[e][mi],sp2=T.sp[sp][mi],ed2=T.eD[e2*24+sp2];if(ed2>hc)hc=ed2;
if(hc>rem){if(g+1+hc<mn)mn=g+1+hc;continue;}
let o2=o+3;S2[o2]=cp2;S2[o2+1]=e2;S2[o2+2]=sp2;
let r=d2(o2,g+1,b,fc);
if(r===-1){P2[g]=m;return -1;}
if(r<mn)mn=r;}
return mn;}
function i2(c,md,lm){
S2[0]=c[0];S2[1]=c[1];S2[2]=c[2];
L=lm;
let h=T.cd[c[0]],ed=T.eD[c[1]*24+c[2]];if(ed>h)h=ed;
let b=h;
while(b<=md){
try{
let r=d2(0,0,b,-1);
if(r===-1)return Array.from(P2.slice(0,fA));
b=r;
}catch(e){if(e===BG)return null;throw e;}}
return null;}
function am(st,mv){
let c=st.slice();
for(let m of mv){c[0]=T.tw[c[0]][m];c[1]=T.fl[c[1]][m];c[2]=T.sl[c[2]][m];c[3]=T.cp[c[3]][m];c[4]=T.ea[c[4]][m];c[5]=T.eb[c[5]][m];c[6]=T.ec[c[6]][m];}
return c;}
function p1l(st,lm){let p=i1(S,Pa,st,18,lm);return p?p.length:99;}
function tp(st,lm){
let p=i1(S,Pa,st,18,lm);
if(!p)return[];
let p2=i2(g2(am(st,p)),25,Math.min(lm,n+3000000));
return p2?p.concat(p2):[];}
let sb=99,sm=null;
function de(o,g,K,pf){
n++;if(n>L)throw BG;
let h=h1(S,o);
if(g+h>K)return;
if(h===0&&g>0){
let hw=T.cd[S[o+3]],v=T.ed[S[o+4]];if(v>hw)hw=v;v=T.fd[S[o+5]];if(v>hw)hw=v;v=T.gd[S[o+6]];if(v>hw)hw=v;
if(g+hw<sb){
let c=g2([S[o],S[o+1],S[o+2],S[o+3],S[o+4],S[o+5],S[o+6]]);
let h2=T.cd[c[0]],ed=T.eD[c[1]*24+c[2]];if(ed>h2)h2=ed;
if(g+h2<sb){
let gl=L,p=i2(c,Math.min(sb-1-g,12),Math.min(gl,n+5000));
L=gl;
if(p&&g+p.length<sb){sb=g+p.length;sm=Array.from(Pa.slice(0,g)).concat(p);}}}}
if(g===K)return;
for(let m=0;m<18;m++){
let fc=(m/3)|0;
if(fc===pf)continue;
if(pf>=0&&(fc%3)===(pf%3)&&fc<pf)continue;
let o2=o+7,t2=T.tw[S[o]][m],f2=T.fl[S[o+1]][m],hc=T.tf[t2*2048+f2];
if(g+1+hc>K)continue;
let s2=T.sl[S[o+2]][m],v=T.ts[t2*495+s2];if(v>hc)hc=v;
if(g+1+hc>K)continue;
v=T.fs[f2*495+s2];if(v>hc)hc=v;
if(g+1+hc>K)continue;
S[o2]=t2;S[o2+1]=f2;S[o2+2]=s2;
S[o2+3]=T.cp[S[o+3]][m];S[o2+4]=T.ea[S[o+4]][m];S[o2+5]=T.eb[S[o+5]][m];S[o2+6]=T.ec[S[o+6]][m];
Pa[g]=m;
de(o2,g+1,K,fc);}}
function sw(st,bm,lm,p1){
sb=bm?bm.length:26;sm=bm||null;
L=lm;
try{
for(let K=p1;K<sb;K++){
if(n>=lm)break;
for(let i=0;i<7;i++)S[i]=st[i];
de(0,0,K,-1);}
}catch(e){if(e!==BG)throw e;}
return sm;}
function sc(st,bd){
let base=n,tot=base+bd;
let t=tp(st,base+Math.min(bd,500000)),best=t;
if(!best.length){
let s2=sw(st,null,tot,p1l(st,tot));
if(s2)best=s2;
return best;}
let s2=sw(st,best,tot,p1l(st,tot));
if(s2&&s2.length<best.length)best=s2;
return best;}
function main(){
BT();
let I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
for(let id of readdirSync(I).sort()){
let st=fc(readFileSync(join(I,id,'cube.txt'),'utf8').trim());
let mv=sc(st,2500000);
let sol=mv.map(nm).join(' ');
mkdirSync(join(O,id),{recursive:true});
writeFileSync(join(O,id,'solution.txt'),sol+'\n');}}
main();
