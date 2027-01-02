/* ===== ドット絵：基本 ===== */
const HW=16,HH=8,INK='#2b1a26';
const mkc=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(w));c.height=Math.max(1,Math.ceil(h));return c};
const hx=c=>[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)];
const toHex=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const mix=(a,b,t)=>{const p=hx(a),q=hx(b);return toHex(p.map((v,i)=>v+(q[i]-v)*t))};
// 明暗：暗い側は青紫、明るい側は黄白へ寄せる
const sh=(c,k)=>k<1?mix(c,'#1e1440',(1-k)*.95):mix(c,'#fffbe0',Math.min(1,(k-1)*1.3));
function seeded(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function fp(g,pts,col){g.fillStyle=col;let a=1e9,b=-1e9;for(const p of pts){a=Math.min(a,p.y);b=Math.max(b,p.y)}
 for(let y=Math.floor(a);y<Math.ceil(b);y++){const yc=y+.5,xs=[];
  for(let k=0;k<pts.length;k++){const p=pts[k],q=pts[(k+1)%pts.length];if((p.y<=yc&&q.y>yc)||(q.y<=yc&&p.y>yc))xs.push(p.x+(yc-p.y)*(q.x-p.x)/(q.y-p.y))}
  xs.sort((u,v)=>u-v);for(let k=0;k+1<xs.length;k+=2){const x0=Math.round(xs[k]),x1=Math.round(xs[k+1]);if(x1>x0)g.fillRect(x0,y,x1-x0,1)}}}
function disc(g,cx,cy,r,col){g.fillStyle=col;for(let dy=-r;dy<=r;dy++){const w=Math.floor(Math.sqrt(r*r+.6-dy*dy));g.fillRect(Math.round(cx-w),Math.round(cy+dy),2*w+1,1)}}
function line(g,a,b,col){let x0=Math.round(a.x),y0=Math.round(a.y);const x1=Math.round(b.x),y1=Math.round(b.y);g.fillStyle=col;
 const dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let e=dx+dy;for(;;){g.fillRect(x0,y0,1,1);if(x0===x1&&y0===y1)break;const e2=2*e;if(e2>=dy){e+=dy;x0+=sx}if(e2<=dx){e+=dx;y0+=sy}}}
function outline(c,col=INK){const g=c.getContext('2d'),w=c.width,h=c.height,im=g.getImageData(0,0,w,h),d=im.data,[r,gg,b]=hx(col),L=[];
 const sol=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&d[(y*w+x)*4+3]>40;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(!sol(x,y)&&(sol(x-1,y)||sol(x+1,y)||sol(x,y-1)||sol(x,y+1)))L.push((y*w+x)*4);
 for(const i of L){d[i]=r;d[i+1]=gg;d[i+2]=b;d[i+3]=255}g.putImageData(im,0,0);return c}
const proj=(ox,oy)=>(i,j,z=0)=>({x:ox+(i-j)*HW,y:oy+(i+j)*HH-z});
// 足元 w×d タイル、高さ h のスプライトを作る
function iso(w,d,h,fn,ol=true){const ox=d*HW+3,oy=h+3,c=mkc((w+d)*HW+6,(w+d)*HH+h+6),g=c.getContext('2d');fn(g,proj(ox,oy));if(ol)outline(c);c.ox=ox;c.oy=oy;return c}
// 箱：L=左手前の面(j側) R=右手前の面(i側) T=上面
const BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],bay=(x,y)=>(BAY[(x&3)+(y&3)*4]+.5)/16;
const hsh=(x,y)=>{let h=Math.imul(x|0,374761393)+Math.imul(y|0,668265263);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
const isWood=c=>{const[r,g,b]=hx(c);return r>g&&g>b&&r-b>62&&r-g>24&&r<232&&g>50&&g/r<.8&&g/r>.42};
function face2(g,p0,p1,h,c0,wood){const x0=Math.round(p0.x),x1=Math.round(p1.x),n=x1-x0;if(n<=0||h<=0)return;const H=Math.round(h),dk=sh(c0,.84),lt=sh(c0,1.1),gr=sh(c0,.88);
 for(let x=x0;x<x1;x++){const yb=Math.round(p0.y+(p1.y-p0.y)*(x+.5-x0)/n);g.fillStyle=c0;g.fillRect(x,yb-H,1,H);if(H<5)continue;
  for(let z=0;z<H;z++){const t=z/H,y=yb-1-z;if(t<.34&&(.34-t)*1.9>bay(x,y)){g.fillStyle=dk;g.fillRect(x,y,1,1)}else if(t>.8&&(t-.8)*1.7>bay(x,y)){g.fillStyle=lt;g.fillRect(x,y,1,1)}else if(wood&&z%3===1&&hsh(x>>2,z+x0)<.5){g.fillStyle=gr;g.fillRect(x,y,1,1)}}}}
function box(g,pr,i,j,z,w,d,h,col,o={}){if(col.length<7)col='#'+[...col.slice(1)].map(c=>c+c).join('');const I=i+w,J=j+d,Z=z+h,L=o.L||sh(col,.97),R=o.R||sh(col,.72),T=o.T||sh(col,1.17),wd=isWood(col);
 if(h>0){face2(g,pr(i,J,z),pr(I,J,z),h,toHx(L),wd);face2(g,pr(I,J,z),pr(I,j,z),h,toHx(R),wd)}
 fp(g,[pr(i,j,Z),pr(I,j,Z),pr(I,J,Z),pr(i,J,Z)],T);
 if((w+d)*HW>9&&Math.min(w,d)>.3){const P0=pr(i,j,Z),dt=sh(toHx(T),1.12),y0=Math.round(P0.y),y1=Math.round(pr(I,J,Z).y);for(let y=y0;y<y1;y++){const f=(y-y0)/(y1-y0);if(f>.45)break;const k=(y-y0+.5)*2;for(let x=Math.ceil(Math.max(P0.x-k,pr(i,J,Z).x)+1);x<Math.min(P0.x+k,pr(I,j,Z).x)-1;x++)if((.45-f)*1.5>bay(x,y)){const a=((x-P0.x)/HW+(y-P0.y)/HH)/2,b=((y-P0.y)/HH-(x-P0.x)/HW)/2;if(a>.02&&b>.02&&a<w-.02&&b<d-.02){g.fillStyle=dt;g.fillRect(x,y,1,1)}}}}
 const big=(w+d)*HW>=9&&h>=4,ln=mix(col,'#1c0f1e',big?.74:.5);
 if(o.e!==0){if(h>1){const e=sh(col,1.38);line(g,pr(i,J,Z),pr(I,J,Z),e);line(g,pr(I,J,Z),pr(I,j,Z),sh(col,1.26));if(big)line(g,pr(I,J,Z-1),pr(I,J,z+1),sh(col,1.18))}
  const A=pr(i,J,z),B=pr(I,J,z),C=pr(I,j,z),At=pr(i,J,Z),Ct=pr(I,j,Z),O=pr(i,j,Z);line(g,A,B,ln);line(g,B,{x:C.x-1,y:C.y},ln);if(h>=3){line(g,A,At,ln);line(g,{x:C.x-1,y:C.y},{x:Ct.x-1,y:Ct.y},ln)}if(big){line(g,At,O,mix(col,'#1c0f1e',.5));line(g,O,{x:Ct.x-1,y:Ct.y},mix(col,'#1c0f1e',.5))}}}
const toHx=c=>c[0]==='#'?c:toHex(c.match(/\d+/g).map(Number));
const fL=(g,pr,J,i0,i1,z0,z1,c)=>fp(g,[pr(i0,J,z0),pr(i1,J,z0),pr(i1,J,z1),pr(i0,J,z1)],c);
const fR=(g,pr,I,j0,j1,z0,z1,c)=>fp(g,[pr(I,j0,z0),pr(I,j1,z0),pr(I,j1,z1),pr(I,j0,z1)],c);
const fT=(g,pr,Z,i0,j0,i1,j1,c)=>fp(g,[pr(i0,j0,Z),pr(i1,j0,Z),pr(i1,j1,Z),pr(i0,j1,Z)],c);

/* ===== 車：立体を1ドットずつ計算して描く ===== */
const TZ=19.6;
const BODY={
 kei:{n:'軽',L:1.9,W:1.04,cl:3,r:3.9,wh:[.37,1.53],belt:12.2,top:[[0,10],[.04,14.4],[.18,20.4],[.34,21.8],[1.04,21.8],[1.42,13.8],[1.83,11.8],[1.9,8]],ws:[1.07,1.44],rw:[.04,.19],win:[.2,1.35],pil:[.74],lz:9.4},
 compact:{n:'コンパクト',L:2.4,W:1.22,cl:3,r:4.6,wh:[.48,1.92],belt:12.6,top:[[0,12.5],[.05,19],[.24,22.6],[.5,23.4],[1.42,23.2],[1.96,14],[2.32,12],[2.4,8]],ws:[1.45,1.98],rw:[0,.17],win:[.24,1.86],pil:[.98],lz:9.8},
 sedan:{n:'セダン',L:2.75,W:1.24,cl:3,r:4.6,wh:[.52,2.2],belt:12.6,top:[[0,9],[.05,13],[.5,13.4],[.86,19.6],[1.05,20.8],[1.62,20.8],[2.07,13.4],[2.66,11.6],[2.75,8]],ws:[1.64,2.09],rw:[.5,.88],win:[.62,1.98],pil:[1.3],lz:9.6},
 van:{n:'ミニバン',L:2.72,W:1.32,cl:3,r:4.6,wh:[.5,2.18],belt:15.2,top:[[0,12],[.03,23.6],[.12,26],[1.94,26],[2.36,16.8],[2.62,13.4],[2.72,8]],ws:[1.99,2.38],rw:[0,.12],win:[.2,2.24],pil:[.8,1.5],lz:10.5,gt:22.8},
 suv:{n:'SUV',L:2.62,W:1.34,cl:5,r:5.6,wh:[.54,2.06],belt:16,top:[[0,13],[.04,21],[.2,25.5],[1.6,25.5],[1.98,17],[2.52,15.6],[2.62,10]],ws:[1.63,2.0],rw:[0,.18],win:[.2,1.88],pil:[.98],lz:12.5,rack:1,clad:1},
 sports:{n:'スポーツ',L:2.75,W:1.3,cl:2.3,r:4.7,wh:[.54,2.2],belt:11.4,top:[[0,10],[.05,12.4],[.5,13],[1.05,17.6],[1.5,17.6],[2.02,11.6],[2.6,9],[2.75,5.5]],ws:[1.52,2.04],rw:[.55,1.05],win:[.95,1.9],pil:[1.36],lz:7.4,wing:1},
 open:{n:'オープン',L:2.55,W:1.25,cl:2.6,r:4.6,wh:[.5,2.04],belt:12,top:[[0,9],[.06,12.4],[.7,13],[1.62,12.6],[1.64,18],[1.72,18],[1.92,12.6],[2.45,10.8],[2.55,7]],ws:[1.62,1.94],rw:[9,9],win:[9,9],pil:[],lz:8.6,cabin:[.78,1.6]},
 truck:{n:'軽トラ',L:1.96,W:1.04,cl:3,r:3.8,wh:[.38,1.6],belt:13.4,top:[[0,11],[1.17,11],[1.19,21.6],[1.26,23.4],[1.56,23.4],[1.8,14.4],[1.92,12.6],[1.96,8]],ws:[1.58,1.82],rw:[9,9],win:[1.27,1.74],pil:[],lz:10,bed:[.05,1.14,7],box:1},
 classic:{n:'クラシック',L:2.55,W:1.18,cl:3,r:4.7,wh:[.5,2.04],belt:13,top:[[0,7],[.1,11.5],[.45,13.4],[.7,19.6],[.9,21.4],[1.45,21.4],[1.74,14.4],[2.3,13.4],[2.5,10.5],[2.55,7]],ws:[1.47,1.76],rw:[.46,.72],win:[.62,1.66],pil:[1.14],lz:10,chrome:1,white:1},
 super:{n:'スーパーカー',L:2.8,W:1.38,cl:2,r:4.9,wh:[.58,2.22],belt:10,top:[[0,11],[.06,13],[.7,14],[1.2,16.4],[1.55,16.2],[2.15,10],[2.66,7],[2.8,4.5]],ws:[1.57,2.17],rw:[.66,1.12],win:[1.0,1.98],pil:[],lz:6.8,intake:1},
 camper:{n:'キャンパー',L:3.0,W:1.4,cl:3.4,r:4.7,wh:[.62,2.4],belt:14.2,top:[[0,12],[.02,24.6],[.1,26.2],[.9,28],[1.35,30.6],[1.7,31.8],[1.92,31.8],[1.95,22.6],[2.6,22.6],[2.86,14.8],[2.95,13.2],[3,8]],ws:[2.58,2.9],rw:[9,9],win:[.56,2.6],pil:[1.95],pan:[[1.34,2.06]],lz:9.6,box:1,gt:20.6,priv:1.5,trim:5.4,bunk:{x0:1.6,x1:2.84,z:22.6,up:1.2,top:[[1.6,31.8],[1.95,32],[2.3,31],[2.6,28.8],[2.78,26],[2.84,24]]}},
 wagon:{n:'ワゴン',L:2.8,W:1.24,cl:3,r:4.6,wh:[.52,2.24],belt:12.8,top:[[0,11],[.05,14],[.24,20.6],[.45,21.6],[1.66,21.6],[2.1,13.6],[2.7,11.8],[2.8,8]],ws:[1.68,2.12],rw:[.05,.25],win:[.24,2.0],pil:[.82,1.38],lz:9.8,rack:1}};
const lerpP=(t,x)=>{if(x<=t[0][0])return t[0][1];for(let k=1;k<t.length;k++)if(x<=t[k][0]){const a=t[k-1],b=t[k];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]||1)}return t[t.length-1][1]};
const carCache={};
// deco: {stripe,wing,rack,pat,pc,gold,low,lamp,roof}
function carSpr(bt,col,rear,deco){const key=bt+col+(rear?1:0)+(deco?JSON.stringify(deco):'');if(carCache[key])return carCache[key];
 const d=BODY[bt],L=d.L,W=d.W,D=deco||{},lift=D.lift||0,low=D.low?1:0,cl=Math.max(1.4,d.cl+lift-low),dz=lift-low;
 const GT=d.gt?d.gt+dz:99,PLT=hx(d.n[0]==='軽'?'#ffd628':'#f8f8f0'),TP=d.box?.006:.0125,wing=d.wing||D.wing,Hm=36,ox=Math.ceil(W*HW)+3,oy=Hm+3,w=Math.ceil((L+W)*HW)+6,h=Math.ceil((L+W)*HH)+Hm+6;
 const topA=[];for(let k=0;k<=150;k++){const x=L*k/150;let s=0;for(const o of[-.05,-.025,0,.025,.05])s+=lerpP(d.top,Math.max(0,Math.min(L,x+o)));topA.push(s/5+dz)}
 const top=x=>{const f=Math.max(0,Math.min(1,x/L))*150,a=f|0;return a>=150?topA[150]:topA[a]+(topA[a+1]-topA[a])*(f-a)};
 const belt=d.belt+dz,wr=d.r;
 // 0以上なら内側（単位はだいたいドット）
 const F=(X,Y,z)=>{const a=Math.abs(Y),e=a/(W/2),bow=(d.box?.07:.16)*e*e;const Xs=X>L/2?X+bow*Math.min(1,(X-L/2)):X-bow*Math.min(1,(L/2-X))*.7;
  let f=Math.min(X,L-X);f=Math.min(Xs,L-Xs)*TZ;let hw=W/2;const q=Math.min(Xs,L-Xs);if(q<.3)hw*=1-(d.box?.06:.13)*(1-q/.3)**2;
  if(z>belt)hw-=(z-belt)*TP;else if(z<belt-5)hw-=(belt-5-z)*.004;
  f=Math.min(f,(hw-a)*TZ);let zt=top(Xs);zt-=(d.box?1.5:2.6)*Math.pow(Math.min(1,a/hw),d.box?8:5);f=Math.min(f,zt-z,z-cl);
  if(d.bunk){const k=d.bunk,zu=k.z+(X-k.x0)*k.up+dz,e2=Math.pow(Math.min(1,a/(W/2)),4),xe=k.x1-e2*.16;f=Math.max(f,Math.min((X-k.x0)*TZ,(xe-X)*TZ,(W/2-Math.max(0,z-belt)*TP-a)*TZ,lerpP(k.top,X+e2*.1)+dz-2.4*e2-z,z-zu))}
  if(d.bed&&X>d.bed[0]&&X<d.bed[1]&&a<hw-.07)f=Math.min(f,d.bed[2]+dz-z);
  if(d.cabin&&X>d.cabin[0]&&X<d.cabin[1]&&a<hw-.1){const seat=(X-d.cabin[0]<.34&&a>.1&&a<.46)?15+dz:7+dz;f=Math.min(f,seat-z)}
  for(const wx of d.wh){const dx=(X-wx)*TZ,zz=z-wr;if(a>W/2-.36){const rr=Math.hypot(dx,zz);if(rr<wr+1.5&&z<top(Xs)-1.6)f=Math.min(f,rr-wr-1.5)}}
  return f};
 const hit=(X,Y,z)=>{const a=Math.abs(Y);
  for(const wx of d.wh){const dx=(X-wx)*TZ,zz=z-wr;if(a<=W/2-.01&&a>W/2-.3&&z<top(X)-1.2&&dx*dx+zz*zz<=wr*wr)return 2}
  if(F(X,Y,z)>=0)return 1;
  if(wing&&X>.03&&X<.34&&a<W/2-.06){const zb=top(.3)+(d.wing?3.4:4.2);if(z>zb&&z<zb+1.9)return 3;if(a>.34&&a<.42&&z>top(X)-1&&z<=zb&&X>.12&&X<.24)return 4}
  if((d.rack||D.rack)&&X>.35&&X<Math.min(d.ws[0]-.06,2)){const zr=top(X);if(a>W/2-.3&&a<W/2-.22&&z>zr-3&&z<zr+1.2)return 5;if(D.rack&&a<W/2-.28&&X>.45&&X<d.ws[0]-.2&&z>=zr&&z<zr+5)return 6}
  if(D.lamp&&X>d.ws[0]-.22&&X<d.ws[0]-.06&&z>top(X)-1&&z<top(X)+3.4&&(a<.12||(a>.24&&a<.46)))return 7;
  return 0};
 const c=mkc(w,h),g=c.getContext('2d'),im=g.createImageData(w,h),px=im.data,dep=new Float32Array(w*h).fill(-9),matA=new Uint8Array(w*h);
 const wht=hx(col).every(v=>v>215),ton=wht?[mix(col,'#4a4a78',.52),mix(col,'#6a6c98',.34),mix(col,'#a8acc8',.25),col,'#ffffff']:[mix(col,'#170f38',.58),mix(col,'#1e1444',.34),mix(col,'#241a50',.1),mix(col,'#fff4c0',.16),mix(col,'#ffffff',.5)];
 const T=ton.map(hx),DK=hx(mix(col,'#170f30',.68));
 const GL=['#1f3350','#2f5478','#4a84ac','#86c4e2','#dcf6ff'].map(hx),H=s=>hx(s);
 const pc=D.pc?hx(D.pc):null;
 for(let v=0;v<h;v++)for(let u=0;u<w;u++){const a=(u+.5-ox)/HW,b=(v+.5-oy)/HH;let x0=(a+b)/2,y0=(b-a)/2,m=0,t;
  const t1=Math.min((L-x0),(W-y0),Hm/16),t0=Math.max(0,-x0,-y0);
  let X,Y,z;for(t=t1;t>=t0;t-=.028){X=x0+t;Y=y0+t-W/2;z=16*t;if(rear)X=L-X;m=hit(X,Y,z);if(m)break}
  if(!m)continue;
  let lo=t,hiT=t+.028;for(let k=0;k<4;k++){const mt=(lo+hiT)/2;let xx=x0+mt;if(rear)xx=L-xx;if(hit(xx,y0+mt-W/2,16*mt))lo=mt;else hiT=mt}
  t=lo;X=x0+t;if(rear)X=L-X;Y=y0+t-W/2;z=16*t;
  const i=(v*w+u)*4;dep[v*w+u]=t;let C,mat=m;
  if(m===2){let wx=d.wh[0];for(const q of d.wh)if(Math.abs(X-q)<Math.abs(X-wx))wx=q;const rr=Math.hypot((X-wx)*TZ,z-wr)/wr,face=Math.abs(Y)>W/2-.06;
   C=!face?H('#15121c'):rr>.74?H('#1d1a26'):rr>.64?(d.white?H('#f4f0e6'):H('#2c2a38')):D.gold?(rr>.3?H('#f2c238'):H('#8a5a10')):(rr>.5?H('#eef2f8'):rr>.24?(((Math.atan2(z-wr,X-wx)*2.5/Math.PI*2+20)|0)%2?H('#a8b0c4'):H('#5c6480')):H('#dfe5ef'))}
  else if(m===3)C=D.wc?H(D.wc):T[3];else if(m===4)C=H('#2a2634');else if(m===5)C=H('#c9cedb');else if(m===6)C=((X*9|0)%2?H('#b97a3a'):H('#d99a52'));else if(m===7)C=H('#fff6b8');
  else{const e=.03,f0=F(X,Y,z);let nx=-(F(X+e,Y,z)-F(X-e,Y,z))/(2*e*TZ),ny=-(F(X,Y+e,z)-F(X,Y-e,z))/(2*e*TZ),nz=-(F(X,Y,z+.6)-F(X,Y,z-.6))/1.2;
   if(rear)nx=-nx;const l=Math.hypot(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l;
   const br=nx*.1+ny*.5+nz*.86,A=Math.abs(Y);const zb=(z-cl)/(belt-cl);let q=br>.62?2.1+(br-.62)*2.9:br>.4?1.3+(br-.4)*3.2:Math.max(0,(br-.02)*3.3);if(ny>.55&&z<belt)q+=zb>.8?.75:zb>.55?.25-(.8-zb)*.6:-.25-(.55-zb)*.9;if(nz>.8)q+=(X/L-.5)*.5;q=Math.max(0,Math.min(3.6,q));const qi=Math.min(7,Math.floor(q*2+.3+bay(u,v)*.34));let k=Math.min(4,qi/2);
   if(nz>.55&&nz<.86&&ny>.2)k=4;
   C=k%1?T[k|0].map((c,n)=>(c+T[Math.min(4,(k|0)+1)][n])/2):T[k];const zt=top(X),side=ny>.6,end=Math.abs(nx)>.55&&nz<.6;
   const inWS=X>d.ws[0]&&X<d.ws[1],inRW=X>d.rw[0]-.01&&X<d.rw[1];
   const hw2=W/2-Math.max(0,(z-belt))*TP;
   if(D.stripe&&A>.06&&A<.24&&!side)C=H(D.stripe);
   if(d.band&&z>belt-5&&z<belt-2.8&&X<L-.45)C=H(D.stripe||'#e8823a');
   if(pc&&side&&z>cl+3&&z<belt-1){const q=D.pat;let on=0;
     if(q==='flame')on=X>L*.35&&z<cl+3+(X/L)*9*(.5+.5*Math.abs(Math.sin(X*9)));
     else if(q==='dot')on=(Math.hypot(((X*TZ)%8)-4,((z+1)%7)-3.5)<2.1);
     else if(q==='wood')on=X>.15&&X<L-.5;
     else if(q==='check')on=(((X*TZ/3)|0)+((z/3)|0))%2;
     else if(q==='star')on=Math.hypot((X-L*.5)*TZ,z-(belt+cl)/2-1)<3.6;
     else if(q==='wave')on=z<(cl+belt)/2-.5+Math.sin(X*8)*2.1;
     else if(q==='zig')on=Math.abs(z-(cl+belt)/2-1-(Math.abs(((X*5)%2)-1)-.5)*5)<1.3;
     else if(q==='moon')on=Math.hypot(((X*TZ)%11)-5,z-(belt+cl)/2-1)<2.8&&Math.hypot(((X*TZ)%11)-6.4,z-(belt+cl)/2-1.6)>=2.4;
     else if(q==='line')on=Math.abs(z-(cl+belt)/2-1)<1.3;
     if(on)C=q==='wood'&&(z|0)%3===0?hx(sh(D.pc,.7)):pc}
   if(pc&&D.pat==='flame'&&!side&&X>L*.72&&nz>.5&&((Y*9+9|0)%2))C=pc;
   if(D.roof&&z>belt+3&&nz>.5&&!inWS&&!inRW)C=H(D.roof);
   if(d.sky&&X>d.sky[0]&&X<d.sky[1]&&nz>.6&&z>belt+4&&A<hw2-.13){mat=10;C=(X*2.2+Y*1.4+3)%1<.22?GL[3]:GL[1]}
   else if(z>belt+.5&&side&&X>d.win[0]&&X<d.win[1]&&z<zt-2.1&&z<GT&&!d.pil.some(p=>Math.abs(X-p)<(d.gt?.052:.035))&&!(d.pan&&d.pan.some(p=>X>p[0]&&X<p[1]))){mat=10;const s=((X*TZ*.8+(z-belt))/11)%1;C=d.priv&&X<d.priv?(s<.12?GL[2]:z>belt+6?GL[0]:GL[1]):s<.2?GL[4]:z>belt+5?GL[2]:GL[3]}
   else if(inWS&&nx*(rear?-1:1)>.15&&z>belt-.6&&A<hw2-(d.gt?.1:.07)&&z<zt+.5&&z<GT+1.4){mat=10;const s=(Y*.9+X*.5+3)%1;C=s<.18?GL[4]:s<.3?GL[3]:GL[2];if(d.cabin)C=s<.3?GL[4]:GL[3]}
   else if(inRW&&nx*(rear?-1:1)<-.1&&z>belt&&z<GT&&A<hw2-(d.gt?.13:.08)){mat=10;C=(Y+X+3)%1<.2?GL[3]:GL[1]}
   else if(d.cabin&&X>d.cabin[0]&&X<d.cabin[1]&&A<W/2-.1){C=X-d.cabin[0]<.34&&z>11?H('#c98a4a'):H('#3a2630');if(nz<.5&&z>10)C=H('#8a5428')}
   else if(d.bed&&X>d.bed[0]&&X<d.bed[1]&&A<W/2-.08)C=((X*12|0)%3)?H('#6b7080'):H('#565b6c');
   else if(X>L-.2&&end||X>L-.1){
     const fz=d.lz+dz;if(d.chrome&&Math.hypot((A-W/2+.27)*TZ,z-fz)<2.9){C=Math.hypot((A-W/2+.27)*TZ,z-fz)<2?H('#fffbe2'):H('#d4dae6');mat=11}
     else if(!d.chrome&&A>W/2-.42&&z>fz-1.6&&z<fz+1.3){C=A>W/2-.3?H('#fffbd8'):H('#cfe8f4');mat=11}
     else if(A<.17&&z<cl+3.6&&z>cl+.6){C=PLT;mat=12}
     else if(d.ev&&A<W/2-.1&&z>fz-1.9&&z<fz+1.1){if(Math.abs(z-fz)<.7){C=H('#e8fbff');mat=12}}
     else if(A<W/2-.44&&z>fz-1.9&&z<fz+1.1){C=(z|0)%2?H('#2a2836'):d.chrome?H('#e6eaf2'):H('#4a4a5e');mat=12}
     else if(z<cl+1.8)C=DK}
   else if(X<.1){const fz=d.lz+dz+.8;if(A>W/2-.36&&z>fz-2&&z<fz+1.8){C=A>W/2-.2||z<fz?H('#f0362a'):H('#ffc23a');mat=11}else if(A<.18&&z<cl+5.4&&z>cl+2){C=PLT;mat=12}else if(z<cl+1.8)C=DK}
   else if(side){
     if(z<cl+(d.clad?3:1.3)||(d.arch&&d.wh.some(q=>Math.hypot((X-q)*TZ,z-wr)<wr+3)))C=d.clad?H('#34323f'):DK;
     else if(d.chrome&&Math.abs(z-belt+2.4)<.6)C=H('#f2f4f8');
     else{const ds=[...d.pil,d.win[1]-.04,d.bed?1.5:9];if(d.trim&&Math.abs(z-cl-d.trim)<.66&&X<d.pil[0])C=H('#a8adba');for(const p of ds)if(Math.abs(X-p)<.028&&z<belt&&z>cl+1.5)C=T[0];
       for(const p of d.pil)if(X<p-.06&&X>p-.19&&Math.abs(z-belt+1.9)<.7)C=T[4];
       if(d.rail&&X>.12&&X<d.rail&&Math.abs(z-belt+1.6)<.55)C=DK;
       if(d.intake&&X>.86&&X<1.12&&z>cl+3&&z<belt-1)C=H('#221c2c');
       if(Math.abs(z-(belt-4))<.5&&1)C=C.map(v=>v*.86)}}
   if(d.intake&&X<.62&&X>.2&&nz>.6&&A<.35&&(X*20|0)%2)C=H('#2a2434')}
  px[i]=C[0];px[i+1]=C[1];px[i+2]=C[2];px[i+3]=255;matA[v*w+u]=mat}
 // 段差の境目に濃い線
 const cp=new Uint8ClampedArray(px);
 for(let v=1;v<h-1;v++)for(let u=1;u<w-1;u++){const k=v*w+u;if(dep[k]<-1||matA[k]===2)continue;for(const n of[k+1,k-1,k-w]){if(dep[n]>-1&&dep[n]-dep[k]>.11){px[k*4]=cp[k*4]*.5+20;px[k*4+1]=cp[k*4+1]*.48+12;px[k*4+2]=cp[k*4+2]*.52+24;break}}}
 g.putImageData(im,0,0);outline(c,mix(col,'#1c1024',.84));c.ox=ox;c.oy=oy;c.L=L;c.W=W;return carCache[key]=c}

/* ===== 人物 ===== */
const FACE=[".............",".............","..sssssssss..",".sssssssssss.",".sssssssssss.",".sssssssssss.",".Ssssssssssss".slice(0,13),".SssseKsseKs.",".SsssKKssKKs.",".SssbKKssKKb.","..SsbbsmmsbS.","...TSSSSSST.."];
const HAIR={
 short:["...hhhhhhh...","..hhHHHhhhh..",".hhHWWHhhhhh.","hhhHHHhhhhhhh","hhhhhhhhhhhhh","hhhDhhDhhhDhh","hhDKDDKDDDKDh","hDK........Kh","hD.........KD","DK...........",".K..........."],
 spiky:["..h..hh..h...",".hhhhhhhhh.h.","hhHHHhhhhhhh.","hhHWHHhhhhhhh","hhhHhhhhhhhhh","hhDhhhDhhDhhh","hDKDhDKDhKDhh","hK..K...K..Kh","hD.........KD",".K..........."],
 part:["...hhhhhhh...","..hhhhHHHhh..",".hhhhHWWHhhh.","hhhhhHHHhhhhh","hhhhhhhDhhhhh","hhhhhhDKDhhhh","hhhhDDK..KDhh","hDDKK.....KDh","hK.........Kh","DK..........."],
 long:["...hhhhhhh...","..hhHHHhhhh..",".hhHWWWHhhhh.","hhhHHHhhhhhhh","hhhhhhhhhhhhh","hhhhDhhhDhhhh","hhhDKDDDKDDhh","hhDK.......Kh","hHDK.......Kh","hHDK.......KD","hhhDK.....KDh","hhhhD.....Dhh","DhHhD.....DhD",".DhD.......D."],
 bob:["...hhhhhhh...","..hhHHHhhhh..",".hhHWWWHhhhh.","hhhHHHhhhhhhh","hhhhhhhhhhhhh","hhhhhhDhhhhhh","hhhDDDKDDDDhh","hhDK.......Kh","hHDK.......Kh","hhDK.......KD","DhhDK.....KhD",".DDD.......D."],
 tail:["...hhhhhhh...","..hhHHHhhhh..",".hhHWWWHhhhh.","hhhHHHhhhhhhh","hhhhhhhhhhhhh","hhhDhhhDhhDhh","hhDKDDDKDDKDh","hDK........Kh","hD..........D","DK..........."],
 bald:[".............",".............",".............","....ww.......",".............",".............","h...........h","hh.........Dh","hhD.........D","hD..........."],
 afro:["...hhhhhhh...",".hhhHHhhhhhh.","hhHHWHhhHhhhh","hHWHhhhHhhhhD","hhHhhhhhhhDhh","hhhhHhhhhhhhh","hhhhhhhDhhhDh","hhDhhDKDDhDhh","hhKDK...KDKhh","hhK........Kh","hDK........KD",".K..........."],
 cap:["...aaaaaaa...","..aaAAAaaaa..",".aaAwwAaaaaB.","aaaAAAaaaaaBB","aaaaaaaaaaaBB","aaaaaaaaaaBBB","BBBBBBBBBBBBB","KKKKKKKBBBBBB","hDK....KKKKKh","hD..........D","DK..........."],
 hat:["....aaaaa....","...aAAaaaB...","...aAaaaaB...","...rrrrrrR...","..aaaaaaaaa..","aaaAAAaaaaaaB","KBBBBBBBBBBBK","hDKKKKKKKKKDh","hD..........D","DK..........."]};
const BK_=["...hhhhhhh...","..hhHHHhhhh..",".hhHWWHhhhhh.","hhhHHHhhhhhhh","hhhhhhhhhhhhh","hhhhhhhhhhhhh","hhhhhhhhhhhhh","hhDhhhDhhhDhh","hDhhDhhhDhhhD",".DhDhDhDhDhD.","..DDKDKDKDD..","....TSSST...."];
const BACKH={std:BK_,tail:BK_,short:BK_,
 long:[...BK_.slice(0,7),"hhhhHhhhhhhhh","hhhHhhhhDhhhh","hhhHhhhhDhhhh","hhhhhhDhhhhhh","hhDhhhDhhhDhh","hDhhDhhhDhhhD",".DhDhDhDhDhD."],
 bob:[...BK_.slice(0,7),"hhhHhhhhDhhhh","hhhhhhhhDhhhh","hhDhhhDhhhDhh","hDhDhDhhDhhDh",".DKDKDDKDKDD."],
 spiky:["..h..hh..h...",".hhhhhhhhh.h.","hhHHHhhhhhhh.","hhHWHHhhhhhhh",...BK_.slice(4)],
 bald:["...sssssss...","..sswwsssss..",".sswwwssssss.","ssswwssssssss","sssssssssssss","hsssssssssssh","hhhhhhhhhhhhh","hhHhhhhhhhDhh","hDhhDhhhDhhhD",".DhDhDhDhDhD.","..DDDDDDDDD..","....TSSST...."],
 cap:["...aaaaaaa...","..aaAAAaaaa..",".aaAwwAaaaaB.","aaaAAAaaaaaBB","aaaaaaaaaaaBB","aaaaaaaaaaaBB","BBBBBBBBBBBBB","hhhhhhhhhhhhh","hDhhDhhhDhhhD",".DhDhDhDhDhD.","..DDKDKDKDD..","....TSSST...."],
 hat:["....aaaaa....","...aAAaaaB...","...aAaaaaB...","...rrrrrrR...","..aaaaaaaaa..","aaaAAAaaaaaaB","KBBBBBBBBBBBK","hhhhhhhhhhhhh","hDhhDhhhDhhhD",".DhDhDhDhDhD.","..DDKDKDKDD..","....TSSST...."],
 afro:["...hhhhhhh...",".hhhHHhhhhhh.","hhHHWHhhHhhhh","hHWHhhhHhhhhD","hhHhhhhhhhDhh","hhhhHhhhhhhhh","hhhhhhhDhhhDh","hhDhhhhhhDhhh","hhhhDhhhhhhhD","hDhhhhDhhhDhh",".DhDhhDhDhDD.","..DDDKDDKDD.."]};
const BODYS={
 plain:["....cctcc....","...cLctccC...","..cLcctcccC..",".cKLcctccCKC.",".cKLcctccCKC.",".CKLcctccCKC.",".sKccccccCKs.",".sSqqqqqqqSs."],
 suit:["....wwtww....","...cCwtwCc...","..cLcCtCccC..",".cKLccCcccKC.",".cKLcCKcccKC.",".CKLccKcoCKC.",".wKcccKccCKw.",".sSccCKcCCSs."],
 over:["....wwwww....","...wcwwwcV...","..wwcwwwcwV..",".wKwcLcccwKV.",".wKcLcoccCKV.",".VKcLcccCCKV.",".sKccCCCcCKs.",".sScccccCCSs."],
 apron:["....cctcc....","...cLctccC...","..cLwwwwwcC..",".cKLwwwwwCKC.",".cKLwwwwVCKC.",".CKcwVVVVCKC.",".sKcwwwwVCKs.",".sSwwwwwVVSs."],
 vest:["....wwtww....","...wcwtwcV...","..wccwtwccV..",".wKLcctccCKV.",".wKLccoccCKV.",".VKLcctccCKV.",".sKccoccCCKs.",".sSqqqqqqqSs."],
 dress:["....cctcc....","...cLccccC...","..cLccccccC..",".sKLccccccKs.",".sKLcccccCKs.",".sKrrrrrrrKs.","..KLcccccCK..","...LcccccC..."]};
const pcache={};
// o:{hs,hair,skin,top,bot,tie,acc,skirt,sp,out}  pose: 0立 1-2歩 3ばんざい 4作業a 5作業b
function person(o,pose=0,back=false){const key=JSON.stringify(o)+pose+back;if(pcache[key])return pcache[key];
 const c=mkc(21,31),g=c.getContext('2d'),sk=o.skin||'#ffd9ae',hr=o.hair||'#5a3420',tp=o.top||'#4a80d8',bt=o.bot||'#3c4468',ac=o.acc||'#e8433a',pale=hx(tp).every(v=>v>205);
 const P={s:sk,S:mix(sk,'#c8643c',.34),T:mix(sk,'#8a3a28',.6),b:mix(sk,'#ff6a5a',.42),e:'#5a3a3a',K:'#2a1420',m:'#c83c3a',w:'#ffffff',V:'#c3cbe0',h:hr,H:mix(hr,'#ffe8b8',.34),W:mix(hr,'#ffffff',.66),D:mix(hr,'#1a0820',.42),a:ac,A:mix(ac,'#ffffff',.42),B:mix(ac,'#1a0820',.32),r:'#f0486a',R:'#a82848',
  c:tp,C:pale?mix(tp,'#5a6090',.38):mix(tp,'#1a0c38',.34),L:pale?'#ffffff':mix(tp,'#fff6d8',.36),t:o.tie||mix(tp,'#ffffff',.42),q:'#3a2a30',o:'#ffe27a',p:bt,P:mix(bt,'#140828',.4),f:'#4a2a24',F:'#2a1418'};
 const put=(rows,x,y)=>rows.forEach((r,j)=>{for(let i=0;i<r.length;i++){const q=P[r[i]];if(q){g.fillStyle=q;g.fillRect(x+i,y+j,1,1)}}});
 const bob=(pose===1||pose===2)?1:0,y=3+(pose===5?1:0)-(pose===3?1:0)-(pose===2?1:0),by=y+12,bx=4,out=o.out||(o.skirt&&!o.tie&&hx(bt).join()===hx(tp).join()?'dress':'plain');
 let legs;
 if(o.skirt){const u=out==='dress'?'c':'p',U=out==='dress'?'C':'P',K=[`...${u.repeat(6)}${U}...`,`..${u}${u}${U}${u.repeat(3)}${U}${u}${U}..`,`..${u}${U}${u.repeat(3)}${U}${u}${u}${U}..`];legs=[...K,...(pose===1?["...ss...sS...","..ff.....ff.."]:pose===2?["....ssSs.....","....ff.f....."]:["....ss.sS....","....ff.ff...."])]}
 else legs=pose===1?["...pppppPP...","..pppPKpPPP..","..ppPK.KpPP..",".ppP....KpP..",".fff.....fff."]:pose===2?["...pppppPP...","....pppPP....","....ppPPP....","....ppPff....","....fff......"]:["...pppppPP...","...ppPKpPP...","...ppPKpPP...","...ppPKpPP...","...fff.fff..."];
 const ly=3+20-(pose===3?1:0);put(legs,bx,ly);
 let bd=(BODYS[out]||BODYS.plain).map(r=>back?r.replace(/[to]/g,'c').replace(/(?<=c)w(?=c)|K(?=c{2,}[CcK])/g,m=>m):r);
 if(back){bd=bd.map((r,k)=>k<7&&out!=='over'&&out!=='apron'?r.replace(/w/g,'c').replace(/V/g,'C'):r);if(out==='suit'||out==='vest')bd=bd.map((r,k)=>k>1&&k<8?r.slice(0,5)+(k>4?'cCc':'ccc')+r.slice(8):r)}
 const sl=out==='over'||out==='vest'?['w','V']:['c','C'];
 if(pose===3)bd=bd.map((r,k)=>k===0?r:'...'+r.slice(3,10)+'...').map((r,k)=>k===0?'.'+sl[0]+r.slice(2,11)+sl[1]+'.':k===1?'.'+sl[0]+sl[0]+r.slice(3,10)+sl[1]+sl[1]+'.':k===2?'..'+sl[0]+r.slice(3,10)+sl[1]+'..':r);
 else if(pose>=4&&!back)bd=bd.map((r,k)=>k===3?r.slice(0,9)+sl[1]+sl[1]+'..':k===4?r.slice(0,8)+sl[1]+sl[1]+sl[1]+'ss':k===5?'..'+r.slice(2,10)+'...':k===6?'...'+r.slice(3,10)+'...':k===7?'...'+r.slice(3,10)+'...':r);
 put(bd,bx,by);if(pose===3){g.fillStyle=P[sl[0]];g.fillRect(3,by-2,2,3);g.fillStyle=P[sl[1]];g.fillRect(17,by-2,2,3);g.fillStyle=P.s;g.fillRect(3,by-5,2,3);g.fillRect(17,by-5,2,3)}
 // 頭
 if(o.sp==='robot'){const Rb=["......r......","......D......","..wwwwwwwww..",".wwwwwwwwwwV.",".wKKKKKKKKKV.","VwKcKKKKcKKVV","VwKyyKKyyKKVV","VwKyyKKyyKKVV",".wKKKKKKKKKV.",".wwwVVVVwwVV.","..VVVVVVVVV..","....DDDDD...."],Q={r:'#ff5a4a',D:'#6a7488',w:'#eef3fa',V:'#aab6ca',K:'#1e2840',y:'#5af0ff',c:'#c8fbff'};Rb.forEach((r,j)=>[...r].forEach((ch,i)=>{const q=back&&'Kyc'.includes(ch)?'#c8d2e0':Q[ch];if(q){g.fillStyle=q;g.fillRect(bx+i,y+j,1,1)}}))}
 else if(o.sp==='cat'){const Ct=["hD.........Dh","hhD.......Dhh","hrhD.....Dhrh","hhhhhhhhhhhhh","hhHHhDhDhhhhh","hhhhhDhDhhhhD","hhhhhhhhhhhhD","hhhKKhhhKKhhD","hwwKKwwwKKwhD","hwwwwwrwwwwwD",".DwwwKwKwwwD.","...DDwwwDD..."],Q={...P,w:'#fff8ea',r:'#ff8a9a'};Ct.forEach((r,j)=>[...r].forEach((ch,i)=>{const q=back&&'wrK'.includes(ch)?hr:Q[ch];if(q){g.fillStyle=q;g.fillRect(bx+i,y+j,1,1)}}))}
 else if(back){put(BACKH[o.hs]||BK_,bx,y);if(o.hs==='tail'){put([".rRr.",".hHD.",".hHhD","hhHhD","hhhhD","hhhD.",".hhD.",".DD.."],bx+4,y+5)}}
 else{if(o.hs==='tail')put(["..hh","rhHh","RhHh","hhhD","hhhD","hhD.",".hD.",".D.."],bx-3,y+5);
  put(FACE,bx,y);
  if(pose===3){g.fillStyle=P.s;g.fillRect(bx+2,y+7,9,4);g.fillStyle=P.K;for(const e of[3,8]){g.fillRect(bx+e,y+9,1,1);g.fillRect(bx+e+1,y+8,1,1);g.fillRect(bx+e+2,y+9,1,1)}g.fillStyle=P.b;g.fillRect(bx+2,y+10,2,1);g.fillRect(bx+10,y+10,1,1);g.fillStyle=P.m;g.fillRect(bx+5,y+10,3,1);g.fillRect(bx+6,y+11,1,1)}
  if(o.beard){g.fillStyle=P.h;g.fillRect(bx+3,y+10,8,2);g.fillRect(bx+4,y+12,6,1);g.fillRect(bx+5,y+9,5,1);g.fillStyle=P.D;g.fillRect(bx+4,y+12,6,1);g.fillStyle=P.m;g.fillRect(bx+6,y+10,3,1)}
  put(HAIR[o.hs]||HAIR.short,bx,y);
  if(o.gl){g.fillStyle=o.gl;for(const e of[4,8]){g.fillRect(bx+e,y+7,3,3)}g.fillRect(bx+7,y+8,1,1);g.fillRect(bx+2,y+7,2,1);g.fillStyle=mix(o.gl,'#ffffff',.55);g.fillRect(bx+4,y+7,1,1);g.fillRect(bx+8,y+7,1,1)}
  if(o.ribbon){put(["rr.rr","rRwRr","rr.rr"],bx+2,y-1)}}
 outline(c,'#22101c');c.ox=10;c.oy=28;return pcache[key]=c}

/* ===== 設備 ===== */
const leafPal=(a,b,c)=>[mix(a,'#0c1e30',.42),a,mix(a,b,.6),b,c,mix(c,'#ffffff',.42)];
function foliage(g,cx,cy,rx,ry,pal,seed=1,sz=3.2){const R=seeded(seed),Cc=[];const ring=(f,n,o)=>{for(let k=0;k<n;k++){const a=(k+o+R()*.5)/n*Math.PI*2,q=f*(f===1&&rx>9?.84+R()*.2:1);Cc.push([cx+Math.cos(a)*(rx-sz*.55)*q,cy+Math.sin(a)*(ry-sz*.55)*q,R()])}};
 const n0=Math.max(6,Math.round((rx+ry)*2.5/sz));for(let f=1,k=0;f>.12;f-=sz*1.25/Math.max(rx,ry),k++)ring(f,Math.max(3,Math.round(n0*f)),k*.5);Cc.push([cx,cy,.5]);
 // 手前（下）の房ほど後に描く
 Cc.sort((p,q)=>p[1]-q[1]);for(const[bx,by,rn]of Cc){const l=.5-(bx-cx)/rx*.26-(by-cy)/ry*.5+(rn-.5)*.2;for(let y=Math.floor(by-sz);y<=by+sz;y++)for(let x=Math.floor(bx-sz);x<=bx+sz;x++){const d=Math.hypot(x-bx,(y-by)*1.12);if(d>sz)continue;const e=(-(x-bx)*.5-(y-by)*.95)/sz;let t=l*2.9+e*1.75+.15;if(d>sz-.9&&e<-.35)t-=1.5;g.fillStyle=pal[Math.max(0,Math.min(5,Math.round(t)))];g.fillRect(x,y,1,1)}}}
const leaf=(g,x,y,r)=>foliage(g,x,y,r,r*.9,leafPal('#2a8a3a','#4cc048','#9cec5a'),Math.round(x*7+r),2.8);
const ART={
 stand:()=>iso(3,2,2,(g,p)=>{box(g,p,.06,.06,0,2.88,1.88,1.6,'#aeb6c4',{T:'#c3cad6'});fT(g,p,1.6,.22,.2,2.78,1.8,'#8d97aa');fT(g,p,1.6,.3,.28,2.7,1.72,'#9ba5b8');for(let k=0;k<5;k++)fT(g,p,1.6,.45+k*.45,.3,.5+k*.45,1.7,'#8f99ad');fL(g,p,1.94,.1,2.9,0,.8,'#f0b92c')}),
 vip:()=>iso(3,2,4,(g,p)=>{box(g,p,.04,.04,0,2.92,1.92,2,'#c9982e');box(g,p,.14,.14,2,2.72,1.72,1.5,'#c4303a',{T:'#dc4450'});fT(g,p,3.5,.3,.3,2.7,1.7,'#c93642');for(const[a,b]of[[.3,.3],[2.6,.3],[.3,1.6],[2.6,1.6]])fT(g,p,3.5,a,b,a+.12,b+.12,'#ffe88a')}),
 pit:()=>iso(3,3,3,(g,p)=>{fT(g,p,0,.03,.03,2.97,2.97,'#5d6678');fT(g,p,0,.16,.16,2.84,2.84,'#737d91');for(let k=0;k<12;k++){const a=.03+k*.245;fT(g,p,0,a,2.84,a+.12,2.97,'#f4c52e');fT(g,p,0,2.84,a,2.97,a+.12,'#f4c52e')}fT(g,p,0,.5,.8,2.6,1.05,'#3b4254');fT(g,p,0,.5,1.95,2.6,2.2,'#3b4254');fT(g,p,0,1.2,1.3,1.5,1.6,'#4a5266')},false),
 pitback:()=>iso(3,3,46,(g,p)=>{box(g,p,.05,.05,0,.18,.18,42,'#e9a21e',{k:1});box(g,p,2.75,.05,0,.18,.18,42,'#e9a21e',{k:1});box(g,p,.05,.05,40,2.88,.2,5,'#2d62c8');fL(g,p,.26,.3,2.7,41.5,43.4,'#fff');box(g,p,.05,.25,42,.18,2.65,3,'#e9a21e');box(g,p,.3,.05,0,.9,.4,12,'#d8433a');for(let z=3;z<12;z+=3)fL(g,p,.45,.34,1.16,z,z+.9,'#8a2224');box(g,p,1.5,.05,0,.5,.5,5,'#23202c');box(g,p,1.52,.07,5,.46,.46,5,'#2c2836')}),
 pitfront:()=>iso(3,3,46,(g,p)=>{box(g,p,.05,2.75,0,.18,.18,42,'#e9a21e',{k:1});box(g,p,2.75,2.75,0,.18,.18,42,'#e9a21e',{k:1})}),
 lift:()=>iso(3,2,3,(g,p)=>{fT(g,p,0,.03,.03,2.97,1.97,'#56607a');fT(g,p,0,.14,.14,2.86,1.86,'#7e89a0');for(let k=0;k<12;k++){const a=.03+k*.245;fT(g,p,0,a,1.85,a+.12,1.97,'#f4c52e')}for(let k=0;k<8;k++)fT(g,p,0,2.85,.03+k*.245,2.97,.15+k*.245,'#f4c52e');fT(g,p,0,.5,.5,2.5,.72,'#3b4254');fT(g,p,0,.5,1.28,2.5,1.5,'#3b4254')},false),
 liftback:()=>iso(3,2,34,(g,p)=>{box(g,p,1.35,.03,0,.26,.2,32,'#3a78d8',{k:1});fL(g,p,.23,1.4,1.56,24,29,'#fff')}),
 liftfront:()=>iso(3,2,34,(g,p)=>{box(g,p,1.35,1.78,0,.26,.2,32,'#3a78d8',{k:1});fL(g,p,1.98,1.4,1.56,22,29,'#ffe27a')}),
 counter:()=>iso(2,1,20,(g,p)=>{box(g,p,.06,.3,0,1.88,.6,12,'#b8713a');fL(g,p,.9,.14,1.86,2,10,'#d29355');for(let k=1;k<5;k++)fL(g,p,.9,.12+k*.37,.16+k*.37,1,11,'#9a5a2a');box(g,p,0,.24,12,2,.72,2,'#f4ead2');box(g,p,.2,.4,14,.5,.12,8,'#3a4254');fL(g,p,.52,.24,.66,15,21,'#7fd4f0');box(g,p,1.25,.5,14,.34,.3,1,'#fff');box(g,p,1.62,.38,14,.2,.2,3,'#e8433a')}),
 sofa:()=>iso(2,1,15,(g,p)=>{box(g,p,.06,.1,0,1.88,.28,14,'#3f74c9');box(g,p,.06,.1,0,.24,.82,9,'#4a82d8');box(g,p,.3,.38,2,1.42,.52,5,'#5d96e6');box(g,p,1.7,.1,0,.24,.82,9,'#4a82d8');line(g,p(1,.9,7),p(1,.9,2),'#2f5aa4');line(g,p(1,.38,7),p(1,.9,7),'#3f74c9')}),
 vending:()=>iso(1,1,29,(g,p)=>{box(g,p,.12,.2,0,.76,.66,28,'#e23d3a',{k:1});fL(g,p,.86,.2,.8,13,25,'#e9fbff');const q=['#3aa0e8','#f2b82e','#5ac04a','#e8588a'];for(let r=0;r<3;r++)for(let k=0;k<4;k++){const a=p(.25+k*.14,.86,14+r*4);g.fillStyle=q[(k+r)%4];g.fillRect(Math.round(a.x),Math.round(a.y)-2,1,3)}fL(g,p,.86,.22,.6,3,7,'#3a1c24');fL(g,p,.86,.68,.78,7,11,'#ffe27a')}),
 plant:()=>iso(1,1,38,(g,p)=>{box(g,p,.24,.24,0,.52,.52,9,'#d8743a');box(g,p,.2,.2,8,.6,.6,2.5,'#e88a4a');const q=p(.5,.5,10);g.fillStyle='#7a4a26';g.fillRect(q.x-1,q.y-9,3,10);g.fillStyle='#a87040';g.fillRect(q.x-1,q.y-9,1,10);for(let k=0;k<3;k++){g.fillStyle='#5a3418';g.fillRect(q.x-1,q.y-7+k*3,3,1)}
  const F=[[-12,2,-5],[12,3,-5],[-10,-7,-9],[11,-6,-9],[-6,8,-3],[7,8,-3],[-4,-14,-9],[5,-14,-9]],O={x:q.x,y:q.y-11};F.forEach(([dx,dy,c],n)=>{for(let t=0;t<=1;t+=.05){const x=O.x+dx*t,y=O.y+dy*t*t+c*4*t*(1-t)*.55,w=t<.15?1:t<.75?3:2;g.fillStyle=n%2?'#1f7a34':'#2a8f3a';g.fillRect(Math.round(x)-1,Math.round(y),w,3);g.fillStyle='#6ada4a';g.fillRect(Math.round(x)-1,Math.round(y),w-(t>.5?1:0),1);if(Math.round(t*20)%3===0){g.fillStyle='#145a28';g.fillRect(Math.round(x),Math.round(y)+2,1,2)}}})}),
 flower:()=>iso(2,1,16,(g,p)=>{box(g,p,.05,.1,0,1.9,.8,5,'#b5622f');fT(g,p,5,.14,.2,1.86,.82,'#4a2c1c');const P=leafPal('#1f8a30','#46c038','#a4f058');for(let k=0;k<5;k++){const q=p(.28+k*.36,.5,8);foliage(g,q.x,q.y,5,4,P,k+2,2.4)}const R=seeded(5),c=['#ff4a7a','#ffd83a','#ffffff','#ff8a3a','#b06af0'];for(let k=0;k<17;k++){const a=p(.2+R()*1.6,.3+R()*.5,8+R()*4),x=Math.round(a.x),y=Math.round(a.y),C=c[k%5];g.fillStyle=C;g.fillRect(x-1,y,3,1);g.fillRect(x,y-1,1,3);g.fillStyle=k%5===1?'#e8702a':'#ffe66a';g.fillRect(x,y,1,1)}}),
 bench:()=>iso(2,1,12,(g,p)=>{for(const x of[.2,1.6]){box(g,p,x,.3,0,.14,.5,5,'#4a5266')}box(g,p,.08,.28,5,1.84,.16,1.5,'#c98443');box(g,p,.08,.5,5,1.84,.16,1.5,'#d99450');box(g,p,.08,.7,5,1.84,.16,1.5,'#c98443');box(g,p,.08,.18,8,1.84,.06,4,'#d99450')}),
 coffee:()=>iso(1,1,24,(g,p)=>{box(g,p,.12,.2,0,.76,.66,11,'#8f5a34');fL(g,p,.86,.2,.8,1.5,9.5,'#a96d42');box(g,p,.22,.3,11,.5,.42,11,'#34394c');fL(g,p,.72,.3,.64,14,19,'#8a93aa');fL(g,p,.72,.4,.54,12,15,'#fff');fL(g,p,.72,.3,.4,19.6,20.8,'#ff5a4a')}),
 kids:()=>iso(2,2,16,(g,p)=>{fT(g,p,0,.04,.04,1.96,1.96,'#f6d24a');for(let a=0;a<4;a++)for(let b=0;b<4;b++){fT(g,p,0,.04+a*.48,.04+b*.48,.52+a*.48,.52+b*.48,['#ffd84e','#ff8fa6','#7ed0f4','#9be07a'][(a+b*3)%4])}box(g,p,.15,.15,0,.9,.3,10,'#ef5a4a');box(g,p,.15,.45,0,.3,.6,10,'#3f8ae0');box(g,p,1.25,.3,0,.4,.4,6,'#58c05a');box(g,p,1.35,.4,6,.25,.25,5,'#ffcf3a');const q=p(1.3,1.45,4);disc(g,q.x,q.y,4,'#ff5a7a');g.fillStyle='#fff';g.fillRect(Math.round(q.x)-2,Math.round(q.y)-2,2,1);box(g,p,.6,1.3,0,.35,.35,4,'#8a6ae0')}),
 toilet:()=>iso(2,2,34,(g,p)=>{box(g,p,.08,.08,0,1.84,1.84,27,'#e6eef4');box(g,p,0,0,27,2,2,4,'#3a8ac0');fL(g,p,1.92,.25,.85,0,20,'#3f6fd0');fL(g,p,1.92,1.15,1.75,0,20,'#e0587a');for(const[a,c]of[[.55,'#fff'],[1.45,'#fff']]){const q=p(a,1.92,14);g.fillStyle=c;g.fillRect(Math.round(q.x)-1,Math.round(q.y)-2,2,2);g.fillRect(Math.round(q.x)-1,Math.round(q.y)+1,3,4)}fR(g,p,1.92,.5,1.5,17,22,'#9adcf2')}),
 rack:()=>iso(1,1,24,(g,p)=>{box(g,p,.1,.3,0,.8,.45,22,'#c07a40');const q=['#e8433a','#3a8ae0','#f4c52e','#5ac05a','#e878b0','#fff'];for(let r=0;r<3;r++)for(let k=0;k<3;k++)fL(g,p,.75,.16+k*.24,.36+k*.24,2+r*6.6,7+r*6.6,q[(r*2+k)%6])}),
 tire:()=>iso(2,1,26,(g,p)=>{for(const x of[.08,1.8])box(g,p,x,.25,0,.12,.5,25,'#4f7ad0');for(const z of[1,13]){box(g,p,.08,.25,z,1.84,.5,1,'#6a92e0');for(let k=0;k<4;k++){const q=p(.36+k*.42,.62,z+6);disc(g,q.x,q.y,5,'#201c28');disc(g,q.x,q.y,2,'#b6bed0');g.fillStyle='#4a4658';g.fillRect(Math.round(q.x)-3,Math.round(q.y)-4,2,1)}}}),
 tool:()=>iso(2,1,24,(g,p)=>{box(g,p,.06,.25,0,1.1,.6,13,'#d93a3a');for(let z=2;z<12;z+=3.4){fL(g,p,.85,.12,1.1,z,z+2.4,'#ef5a52');fL(g,p,.85,.45,.78,z+1,z+1.7,'#ffe0c0')}box(g,p,1.25,.25,0,.68,.6,9,'#3a4258');box(g,p,1.3,.3,9,.3,.2,6,'#f2b82e');box(g,p,.2,.3,13,.3,.3,5,'#4a90e0');line(g,p(.8,.5,13),p(.9,.5,20),'#c8d0e0');line(g,p(1,.5,13),p(1,.5,19),'#c8d0e0')}),
 washback:()=>iso(3,2,38,(g,p)=>{fT(g,p,0,.02,.02,2.98,1.98,'#7fa8c0');for(let k=0;k<6;k++)fT(g,p,0,.1+k*.5,.1,.2+k*.5,1.9,'#96c0d6');box(g,p,1.1,.02,0,.8,.22,32,'#3a9ae0');box(g,p,1.2,.24,2,.6,.16,26,'#ff7ab0');box(g,p,1.1,.02,32,.8,1.96,5,'#2f7ac8');fL(g,p,1.98,1.16,1.84,33,36,'#fff')}),
 washfront:()=>iso(3,2,38,(g,p)=>{box(g,p,1.1,1.76,0,.8,.22,32,'#3a9ae0',{k:1});fL(g,p,1.98,1.25,1.75,16,24,'#fff')}),
 nobori:()=>iso(1,1,40,(g,p)=>{const b=p(.5,.5,0);disc(g,b.x,b.y,2,'#8a93a8');g.fillStyle='#e8ecf4';g.fillRect(b.x,b.y-38,1,38);g.fillStyle='#ef3e36';g.fillRect(b.x+1,b.y-37,10,27);g.fillStyle='#fff';g.fillRect(b.x+3,b.y-34,6,21);g.fillStyle='#ef3e36';for(let k=0;k<4;k++){g.fillRect(b.x+4,b.y-32+k*5,4,1);g.fillRect(b.x+5,b.y-33+k*5,1,4)}g.fillStyle='#ffd84a';g.fillRect(b.x+1,b.y-37,10,2)}),
 sign:()=>iso(2,1,58,(g,p)=>{box(g,p,.3,.45,0,.14,.14,32,'#8a93a8');box(g,p,1.55,.45,0,.14,.14,32,'#8a93a8');box(g,p,.02,.4,30,1.96,.22,26,'#f2b824');fL(g,p,.62,.12,1.9,32,54,'#e0342e')}),
 lamp:()=>iso(1,1,44,(g,p)=>{const b=p(.5,.5,0);g.fillStyle='#4a5670';g.fillRect(b.x-1,b.y-36,2,36);g.fillRect(b.x-3,b.y-2,6,3);g.fillRect(b.x-7,b.y-36,14,2);for(const x of[-7,6]){disc(g,b.x+x,b.y-38,3,'#fff3b0');g.fillStyle='#fff';g.fillRect(b.x+x-1,b.y-40,1,1)}disc(g,b.x,b.y-41,3,'#fff3b0')}),
 cafe:()=>iso(2,2,42,(g,p)=>{for(const x of[.3,1.6]){const q=p(x,1.55,4);disc(g,q.x,q.y,4,'#2a2432');disc(g,q.x,q.y,1,'#c8d0dc')}box(g,p,.1,.3,4,1.8,1.25,24,'#fff0cf');fL(g,p,1.55,.3,1.5,14,24,'#5a3424');fL(g,p,1.55,.3,1.5,12.5,14.5,'#c98443');fR(g,p,1.9,.5,1.3,14,23,'#9adcf2');fL(g,p,1.55,.1,1.9,5,8,'#f0788a');for(let k=0;k<6;k++)box(g,p,.1+k*.3,1.55,25,.3,.4,3,k%2?'#ffffff':'#f0584a',{e:0});box(g,p,.6,.6,28,.8,.2,11,'#8a5230');const q=p(1,.8,34);g.fillStyle='#fff';g.fillRect(q.x-4,q.y-3,7,5);g.fillRect(q.x+3,q.y-2,2,1);g.fillRect(q.x+4,q.y-1,1,2)}),
 gacha:()=>iso(1,1,26,(g,p)=>{box(g,p,.18,.25,0,.64,.58,13,'#f0b41e',{k:1});fL(g,p,.83,.4,.62,4,9,'#fff');box(g,p,.2,.27,13,.6,.54,11,'#c6eefc');const R=seeded(3);for(let k=0;k<9;k++){const q=p(.26+R()*.46,.81,14.5+R()*6);g.fillStyle=['#e8433a','#3a8ae0','#5ac05a','#f078b0'][k%4];g.fillRect(Math.round(q.x),Math.round(q.y),2,2)}box(g,p,.18,.25,23,.64,.58,2,'#e0342e')}),
 sim:()=>iso(2,1,26,(g,p)=>{box(g,p,.05,.2,0,.5,.66,16,'#3a3f58');box(g,p,.05,.14,12,.24,.76,13,'#23283c');fR(g,p,.29,.2,.84,14,24,'#58d0f8');fR(g,p,.29,.2,.84,14,18,'#58b84a');fR(g,p,.29,.45,.6,14,18,'#555');box(g,p,1.0,.25,0,.66,.55,6,'#e0342e');box(g,p,1.55,.25,0,.22,.55,17,'#ef4a42');const q=p(.72,.56,13);disc(g,q.x,q.y,3,'#1e1a28');disc(g,q.x,q.y,1,'#9aa2b8')}),
 desk:()=>iso(2,1,24,(g,p)=>{box(g,p,.05,.2,0,.12,.65,10,'#c8d0dc');box(g,p,1.8,.2,0,.12,.65,10,'#c8d0dc');box(g,p,0,.15,10,2,.75,1.5,'#f6f8fb');box(g,p,.7,.2,11.5,.7,.1,11,'#2e3448');fL(g,p,.3,.76,1.34,13,21.5,'#ffd8ea');fL(g,p,.3,.84,1.1,14,18,'#e8588a');box(g,p,.15,.45,11.5,.4,.3,.6,'#9adcf2');box(g,p,1.5,.4,11.5,.16,.16,4,'#58c05a')}),
 trophy:()=>iso(1,1,30,(g,p)=>{box(g,p,.2,.2,0,.6,.6,10,'#5a3a6a');fL(g,p,.8,.3,.7,3,7,'#ffe27a');const q=p(.5,.5,10);g.fillStyle='#f0b41e';g.fillRect(q.x-3,q.y-3,6,3);g.fillRect(q.x-1,q.y-7,2,4);disc(g,q.x,q.y-12,5,'#f6c430');g.fillRect(q.x-5,q.y-18,11,5);g.fillStyle='#fff2a0';g.fillRect(q.x-3,q.y-16,2,7);g.fillStyle='#c98a10';g.fillRect(q.x+3,q.y-15,2,6)}),
 fountain:()=>iso(2,2,26,(g,p)=>{box(g,p,.1,.1,0,1.8,1.8,6,'#cfd6e2');fT(g,p,6,.28,.28,1.72,1.72,'#4ab4ea');fT(g,p,6,.5,.5,1.3,1.1,'#8ad8f8');box(g,p,.85,.85,6,.3,.3,9,'#dfe5ee');const q=p(1,1,15);g.fillStyle='#d8f6ff';for(const[a,b]of[[0,-7],[0,-5],[-2,-6],[2,-6],[-4,-3],[4,-3],[-5,1],[5,1],[0,-2],[-6,5],[6,5]])g.fillRect(q.x+a,q.y+b,2,3)}),
 gold:()=>iso(3,2,10,(g,p)=>{box(g,p,.05,.05,0,2.9,1.9,6,'#6a4a88');box(g,p,.15,.15,6,2.7,1.7,2,'#f2c238');fL(g,p,1.95,.8,2.2,1.5,4.6,'#ffe27a')})};
const AC={};const art=k=>AC[k]||(AC[k]=ART[k]());
const SEAS={spring:['#7cc95a','#6ab84c','#93d96c','#f48fb4','#ffb8d2','#ffe2ee'],summer:['#62bd48','#50a83e','#7bd25a','#258a3a','#48b04a','#8ee068'],autumn:['#b3bd52','#9faa46','#c8cf66','#c8562a','#ee8a34','#ffc85a'],winter:['#e6eef8','#cfdcee','#f8fcff','#3f7a5c','#dfeaf6','#ffffff']};
function treeSpr(k,sea){const key='t'+k+sea;if(AC[key])return AC[key];const[, , ,a,b,c]=SEAS[sea];
 const s=mkc(36,50),g=s.getContext('2d'),tr=(x,y,w,h)=>{g.fillStyle='#4a2a1c';g.fillRect(x,y,w,h);g.fillStyle='#8a5a34';g.fillRect(x,y,w-2,h);g.fillStyle='#b8804c';g.fillRect(x,y,1,h);g.fillStyle='#5a3620';for(let q=1;q<h;q+=3)g.fillRect(x+1,y+q,1,1);g.fillStyle='#4a2a1c';g.fillRect(x-1,y+h-1,w+2,1)};
 if(k===0){tr(16,34,5,13);foliage(g,18,20,15,15,leafPal(a,b,c),sea.length*3+4,4.4)}
 else{const A=sea==='winter'?'#2a6a58':'#17693a',B=sea==='winter'?'#8ab8b0':'#2f9a4a',C=sea==='winter'?'#f4faff':'#86dc60';tr(16,40,5,7);const P=leafPal(A,B,C);[[36,12,5],[28,10,6],[20,8,6],[12,5.5,6],[6,2.6,4]].forEach(([y,w,h],n)=>foliage(g,18,y,w,h,P,n*5+3,3))}
 outline(s,'#16241c');s.ox=18;s.oy=46;return AC[key]=s}
function houseSpr(v,sea){const key='h'+v+sea;if(AC[key])return AC[key];const R=seeded(v*77+5),snow=sea==='winter';
 if(v%3===0){const fl=2+(R()*3|0),h=fl*17+6,wc=['#cfd3da','#d8d0c0','#c4ccd4','#d4c6bc'][v%4];return AC[key]=iso(4,4,h+10,(g,p)=>{box(g,p,0,0,0,4,4,h,wc,{k:1});for(let f=0;f<fl;f++){const z=7+f*17;for(let k=0;k<3;k++){fL(g,p,4,.4+k*1.2,1.2+k*1.2,z,z+9,'#40506a');fL(g,p,4,.48+k*1.2,1.12+k*1.2,z+1,z+8,'#8fd0ea');fL(g,p,4,.55+k*1.2,.72+k*1.2,z+2,z+8,'#d6f4ff');fR(g,p,4,.4+k*1.2,1.2+k*1.2,z,z+9,'#34425c');fR(g,p,4,.48+k*1.2,1.12+k*1.2,z+1,z+8,'#5f9cc0')}fL(g,p,4,0,4,z-4,z-3,sh(wc,.8));fR(g,p,4,0,4,z-4,z-3,sh(wc,.62))}box(g,p,-.05,-.05,h,4.1,4.1,3,snow?'#f4f8ff':sh(wc,.86));box(g,p,.7,.7,h+3,1.2,1,6,'#aab2c2')})}
 const rc=['#5a7aa8','#a85c50','#5f8a76','#86644e'][v%4],wc=['#e8dfcc','#e0d6d2','#d8dfda'][v%3];return AC[key]=iso(4,3,44,(g,p)=>{box(g,p,.2,.2,0,3.6,2.6,20,wc,{k:1});for(const a of[.6,2.2]){fL(g,p,2.8,a,a+1,6,15,'#6a4a3a');fL(g,p,2.8,a+.08,a+.92,7,14,'#9adcf2');fL(g,p,2.8,a+.46,a+.54,7,14,'#6a4a3a')}fR(g,p,3.8,1,2,0,15,'#8a5a38');const A=p(0,3,20),B=p(4,3,20),C=p(4,0,20),D=p(0,1.5,40),E=p(4,1.5,40);fp(g,[C,B,E],sh(wc,.72));fp(g,[A,B,E,D],snow?'#f2f7ff':rc);for(let k=0;k<11;k++){const t=k/11,y0=A.y+(D.y-A.y)*t,x0=A.x+(D.x-A.x)*t,n=B.x-A.x;if(snow&&k<8)continue;for(let x=0;x<n;x++){const y=Math.round(y0+(B.y-A.y)*x/n),X=Math.round(x0+x);if((x+k%2*3)%6===0){g.fillStyle=sh(rc,.62);g.fillRect(X,y-2,1,2)}else{g.fillStyle=sh(rc,(x+k%2*3)%6<3?1.2:1.06);g.fillRect(X,y-2,1,1)}g.fillStyle=sh(rc,.74);g.fillRect(X,y,1,1)}}for(let z=3;z<20;z+=3)for(const[a,b]of[[p(.2,2.8,z),p(3.8,2.8,z)]])line(g,a,b,sh(wc,.9));for(const a of[.6,2.2]){fL(g,p,2.8,a,a+1,6,15,'#6a4a3a');fL(g,p,2.8,a+.08,a+.92,7,14,'#8ac0d4');fL(g,p,2.8,a+.12,a+.3,8,14,'#c8e8f0');fL(g,p,2.8,a+.46,a+.54,7,14,'#6a4a3a');fL(g,p,2.8,a-.06,a+1.06,4.6,6,'#f4f0e6')}line(g,D,E,'#fff');line(g,B,E,sh(rc,1.3))})}

/* ===== アイコン（ドット） ===== */
const ICP={k:INK,y:'#ffd84a',Y:'#f0a51e',w:'#fff',r:'#ef4a42',R:'#b82a34',b:'#4a9af0',B:'#2a62c0',g:'#5ac85a',G:'#2f8a40',o:'#f08a3a',n:'#9a5a30',s:'#c8d2e0',S:'#7c88a4',p:'#f48ab4',t:'#ffd9ae',v:'#9a7af0'};
const ICO={
 coin:["..kkkkkk..",".kyyyyyyk.","kyywyyyYYk","kywyYYyyYk","kyyyYYyyYk","kyyyYYyyYk","kyyyYYyyYk","kyyyyyyYYk",".kYYYYYYk.","..kkkkkk.."],
 heart:["..........",".kkk..kkk.","kpprkkrrrk","kpwrrrrrrk","kprrrrrrRk","krrrrrrrRk",".krrrrrRk.","..krrrRk..","...krRk...","....kk...."],
 idea:["...kkkk...","..kyyyyk..",".kywyyyYk.",".kwyyyyYk.",".kyyyyyYk.","..kyyyYk..","...kyYk...","...kssk...","...kSSk...","....kk...."],
 star:["....kk....","....kyk...","...kyyk...","kkkkyykkkk","kywyyyyyYk",".kyyyyyYk.","..kyyyYk..",".kyyYYYYk.",".kYkkkkYk.","..k....k.."],
 wrench:["......kkk.",".....kssk.",".....ksk.k","....kssksk","...ksssssk","..ksssSkk.",".ksssSk...","ksssSk....","kskSk.....",".kkk......"],
 cart:["..........","kk........",".kkkkkkkkk","..kbbbbbbk","..kbBbBbk.","..kbbbbbk.","...kkkkkk.","...kSSSk..","..kk...kk.","..kk...kk."],
 people:["..kkk.....",".knnnk.kkk",".ktttkknnk",".ktttkkttk","..kkk.kttk",".kbbbkkkk.","kbbbbbkrrk","kbbbbbkrrk","kkkkkkkrrk","......kkkk"],
 flag:["kk........","kskkkk....","ksrrrrkkk.","ksrwrrrrrk","ksrrwrrrk.","ksrrrrrrrk","kskkkrrrrk","ks...kkkk.","ks........","kk........"],
 build:["....kk....","...kook...","..koooOk..",".kooooook.","kkkkkkkkkk",".kwwwwwwk.",".kwbwnnwk.",".kwbwnnwk.",".kwwwnnwk.",".kkkkkkkk."],
 info:["kkkkkkkkk.","kwwwwwwwk.","kwbbbbbwk.","kwwwwwwwk.","kwSSSSwwk.","kwwwwwwwk.","kwSSSSSwk.","kwwwwwwwk.","kwSSSwwwk.","kkkkkkkkk."],
 gear:["...kkkk...",".kkkSSkkk.",".kSSSSSSk.","kkSSkkSSkk","kSSkwwkSSk","kSSkwwkSSk","kkSSkkSSkk",".kSSSSSSk.",".kkkSSkkk.","...kkkk..."],
 car:["..........","...kkkkk..","..krbbrbk.",".krrbbrbbk","krrrrrrrrk","kyrrrrrrrk","kkkkkkkkkk",".kSk..kSk.",".kkk..kkk.",".........."],
 trophy:["kkkkkkkkkk","kykyyyYkyk","k.kywyYk.k","kykyyyYkyk",".kkyyyYkk.","...kyYk...","....kk....","...kyYk...","..knnnnk..","..kkkkkk.."],
 map:["kkkkkkkkkk","kggbbggGGk","kgggbgggGk","kggbbbggrk","kbbbggbbgk","kggbgggbbk","kgggbggGgk","kGggbbggGk","kGGgggbbgk","kkkkkkkkkk"],
 mega:["........kk","......kkrk","..kkkkrrrk",".kwwkrrrrk","kwwwkrwrrk","kwwwkrrrrk",".kwwkrrrrk","..kskkkrrk","..ksk..kkk","..kkk....."],
 save:["kkkkkkkkk.","kbkwwwwkbk","kbkwwkwkbk","kbkwwkwkbk","kbkkkkkkbk","kbbbbbbbbk","kbwwwwwwbk","kbwSSSSwbk","kbwwwwwwbk","kkkkkkkkkk"],
 zzz:["....kkkkk.","....kwwwk.","....kkwk..",".....kwkkk","kkkk.kwwwk","kwwk.kkkkk","kkwkk.....","kwwwk.....","kkkkk.....",".........."],
 fire:["....k.....","...krk....","...krrk...","..krrrk.k.",".krroorkrk","krroyyorrk","kroyyyyork","kroywwyork",".krowworrk","..kkkkkk.."],
 note:["....kkkkkk","....kbbbbk","....kbkkbk","....kbk.bk","....kbk.bk","..kkkbkkbk",".kbbbbkbbk",".kbbbkkbbk","..kkk..kk.",".........."],
 run:["kkkkkkkk..","kr..krrrk.","krkkkrrrrk","krrrrrwwrk","krrrrrwwrk","krrrrrrrrk",".kkkkkkkk.",".kSk..kSk.","..k....k..",".........."],
 eye:["kk......kk","kppk..kppk","kpwpkkpwpk","kppppppppk",".kpprrppk.",".kpprrppk.","kppppppppk","kpwpkkpwpk","kppk..kppk","kk......kk"],
 seat:[".kkkk.....",".kgggk....",".kgGgk....",".kgGgk....",".kgGgkkkk.",".kgggggggk",".kgGGGGggk",".kkkkkkkkk","..kk...kk.",".........."],
 shield:["kkkkkkkkkk","kbbbbwwwwk","kbbbbwwwwk","kbbbbwwwwk","kwwwwbbbbk","kwwwwbbbbk",".kwwwbbbk.",".kwwwbbbk.","..kkwbkk..","....kk...."],
 angry:["..kkkkkk..",".krrrrrrk.","krkrrrrkrk","krrkrrkrrk","krwkrrkwrk","krrrrrrrrk","krrkkkkrrk","krkrrrrkrk",".krrrrrrk.","..kkkkkk.."],
 order:[".kkkkkkkk.",".kwwwwwwk.",".kwrrrrwk.",".kwwwwwwk.",".kwSSSSwk.",".kwwwwwwk.",".kwSSSwwk.",".kwwwwggk.",".kwwwwggk.",".kkkkkkkk."],
 talk:["..kkkkkk..",".kwwwwwwk.","kwwwwwwwwk","kwvwvvwvwk","kwwwwwwwwk","kwvvvwvwwk",".kwwwwwwk.","..kwwkkk..","..kwk.....","..kk......"]};
const icC={};function icon(n){if(icC[n])return icC[n];const c=mkc(10,10),g=c.getContext('2d');ICO[n].forEach((r,y)=>[...r].forEach((ch,x)=>{const q=ICP[ch]||(ch==='O'?'#d06a20':0);if(q){g.fillStyle=q;g.fillRect(x,y,1,1)}}));return icC[n]=c}
const urlC={};const url=(k,c)=>urlC[k]||(urlC[k]=c.toDataURL());
// 絵は画面の点に対していつも整数倍で出す（にじみ・つぶれを防ぐ）
const DPR=Math.max(1,window.devicePixelRatio||1),snap=(n,s)=>n*Math.max(1,Math.round(s*DPR/n))/DPR;
const trim_=c=>{const w=c.width,h=c.height,d=c.getContext('2d').getImageData(0,0,w,h).data;let a=w,b=h,e=0,f=0;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]){if(x<a)a=x;if(x>e)e=x;if(y<b)b=y;if(y>f)f=y}const o=mkc(e-a+1,f-b+1);o.getContext('2d').drawImage(c,-a,-b);return o};
for(const[k,v]of[['--u',1.34],['--u1',.84],['--u2',2]])document.documentElement.style.setProperty(k,Math.max(1,Math.floor(v*DPR))/DPR+'px');
const imgC={},imgU=(k,f)=>{if(!imgC[k]){const c=trim_(f());imgC[k]=[c.toDataURL(),c.width,c.height]}const[s,w,h]=imgC[k];return`<img src="${s}" style="--w:${w};--h:${h}" alt="">`};
const ic=(n,s=20)=>`<img class="px" src="${url('i'+n,icon(n))}" width="${snap(10,s)}" height="${snap(10,s)}" alt="">`;
