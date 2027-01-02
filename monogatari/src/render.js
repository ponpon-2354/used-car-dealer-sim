/* ===== 画面を描く ===== */
const cv=document.getElementById('cv'),ov=document.getElementById('ov'),cx=cv.getContext('2d'),ox=ov.getContext('2d');
let BW=200,BH=300,DP=1,BGc=null,BGo=[0,0];
const PW=(i,j,z=0)=>({x:(i-j)*HW,y:(i+j)*HH-z});
function resize(){const r=cv.parentNode.getBoundingClientRect(),dp=Math.min(3,window.devicePixelRatio||1);DP=dp;if(!R.z)R.z=Math.max(1,Math.round(Math.min(r.width*dp/235,r.height*dp/330,r.width>700?3*dp:9)));BW=Math.ceil(r.width*dp/R.z);BH=Math.ceil(r.height*dp/R.z);cv.width=BW;cv.height=BH;cv.style.width=BW*R.z/dp+'px';cv.style.height=BH*R.z/dp+'px';ov.width=BW*R.z;ov.height=BH*R.z;ov.style.width=cv.style.width;ov.style.height=cv.style.height}
function buildBG(){const gw=S.gw,gd=S.gd,sea=season(),[g1,g2,g3]=SEAS[sea],x0=-(gd*HW+230),x1=gw*HW+230,y0=-250,y1=(gw+gd)*HH+290,c=mkc(x1-x0,y1-y0),g=c.getContext('2d'),p=(i,j,z=0)=>({x:(i-j)*HW-x0,y:(i+j)*HH-z-y0}),Rn=seeded(11);
 const til=(i,j,col)=>fp(g,[p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1)],col),rg=(i,j,a,b,col)=>fp(g,[p(i,j),p(a,j),p(a,b),p(i,b)],col);
 const N=46,sw=S.sw;
 {const im=g.createImageData(c.width,c.height),d=im.data,wn=sea==='winter',GR=[mix(g2,'#1a3a30',.24),g2,g1,g3,mix(g3,'#ffffd0',.34)].map(hx),put=(k,C,f)=>{d[k]=C[0]*f;d[k+1]=C[1]*f;d[k+2]=C[2]*f;d[k+3]=255};
  const WD_=['#dfa25c','#e6ab66','#d99a54','#e2a660'].map(hx),WL=hx('#f6cc88'),WK=hx('#b87a3c'),AS=hx('#a2a6b0'),RD=hx('#858992'),SWK=hx('#dcd7ca'),FC=hx('#b9c3c0');
  // なめらかなノイズ（草むら用）
  const vn=(x,y)=>{const a=Math.floor(x),b=Math.floor(y),u=x-a,v=y-b,f=t=>t*t*(3-2*t),p0=hsh(a,b),p1=hsh(a+1,b),p2=hsh(a,b+1),p3=hsh(a+1,b+1),U=f(u),V=f(v);return(p0+(p1-p0)*U)*(1-V)+(p2+(p3-p2)*U)*V};
  for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++){const X=(x+x0+.5)/HW,Y=(y+y0+.5)/HH,i=(X+Y)/2,j=(Y-X)/2,k=(y*c.width+x)*4,B=bay(x,y),h=hsh(x,y);
   const inR=(j>=gd+1&&j<gd+5)||(i>=gw+1&&i<gw+5),inS=!inR&&((j>=gd&&j<gd+6)||(i>=gw&&i<gw+6));
   if(inR){let f=1+((x+y)&1?.018:-.018)+(h<.05?-.1:h>.96?.09:0);const a=j>=gd+1&&j<gd+5?j-gd:i-gw;if(Math.abs(a-1.9)<.16||Math.abs(a-4.05)<.16)f-=.035;put(k,RD,f)}
   else if(inS){const u=(i*2)%1,v=(j*2)%1,uu=u<0?u+1:u,vv=v<0?v+1:v;let f=1+((x+(y>>1))&1?.02:-.02);if(uu<.07||vv<.07)f=.86;else if(uu<.16||vv<.16)f=1.07;f+=(hsh(Math.floor(i*2),Math.floor(j*2))-.5)*.07;put(k,SWK,f)}
   else if(i>=0&&j>=0&&i<gw&&j<gd){const z=zoneAt(Math.floor(i),Math.floor(j));
    if(z==='in'){const pl=Math.floor(j*2.5),fr=j*2.5-pl,off=hsh(pl,7)*3,sg=Math.floor((i+off)/2.2),se=(i+off)/2.2-sg;let C=WD_[(hsh(pl,sg)*4)|0],f=1;if(fr<.24){C=WL}else if(fr>.82){C=WK;f=1.06}else if(se<.03){C=WK}else{const gr=hsh((i*16)>>2,pl*9+((fr*4)|0));if(gr<.13)f=.945;else if(gr>.92)f=1.04}const ao=Math.min(j,i);if(ao<.55&&(.55-ao)*1.5>B)f*=.8;put(k,C,f)}
    else if(z==='fac'){let f=1+((x+y)&1?.012:-.012)+(h<.03?-.07:h>.975?.07:0);const u=i%2,v=j%2;if(u<.05||v<.05)f*=.88;else if(u<.1||v<.1)f*=1.06;const sp=vn(i*.9+9,j*.9);if(sp>.7&&(sp-.7)*3>B)f*=.9;if(j<.6&&(.6-j)*1.4>B)f*=.76;if(i-sw<.4&&(.4-i+sw)*1.5>B)f*=.82;put(k,FC,f)}
    else{let f=1+((x&1)===(y&1)?.022:-.022)+(h<.045?-.1:h>.965?.1:0);const sp=vn(i*.5+40,j*.5+3);if(sp>.66&&(sp-.66)*2.4>B)f*=.93;if(i<.5&&(.5-i)*1.2>B)f*=.86;if(j-ID<.35&&i<sw&&(.35-j+ID)*1.6>B)f*=.84;put(k,AS,f)}}
   else{const q=vn(x/13,y/8)*.62+vn(x/5+50,y/3.4+9)*.38;let t=q*4.6-.15+(B-.5)*.9;if(h>.985)t+=1.2;put(k,GR[Math.max(0,Math.min(4,Math.round(t)))],1)}}
  g.putImageData(im,0,0);
  for(let k=0;k<420;k++){const x=Rn()*c.width|0,y=Rn()*c.height|0,X=(x+x0)/HW,Y=(y+y0)/HH,i=(X+Y)/2,j=(Y-X)/2;if(i>-.3&&j>-.3&&(i<gw+6.3||j>gd-.3)&&(j<gd+6.3||i>gw-.3)&&!(i>gw+6.3&&j>gd+6.3)&&(i<gw+6.3&&j<gd+6.3||i<gw+6.3&&i>gw-.5||j<gd+6.3&&j>gd-.5))continue;g.fillStyle=toHex(GR[0]);g.fillRect(x,y,1,3);g.fillRect(x+3,y+1,1,2);g.fillStyle=toHex(GR[4]);g.fillRect(x+1,y-1,1,3);g.fillRect(x+4,y,1,2);if(k%7===0&&!wn){g.fillStyle=['#fff','#ffe04a','#ff8ab0'][k%3];g.fillRect(x+1,y-3,2,2)}}}
 for(const e of[gd+1,gd+4.88])for(const[a,b]of[[-N,gw],[gw+6,N]])rg(a,e,b,e+.12,'#eef0f4');for(const e of[gw+1,gw+4.88])for(const[a,b]of[[-N,gd],[gd+6,N]])rg(e,a,e+.12,b,'#eef0f4');
 for(let k=-N;k<N;k+=1.6){if(k+.9<gw-1||k>gw+7)rg(k,gd+2.94,k+.9,gd+3.06,'#fff6c8');if(k+.9<gd-1||k>gd+7)rg(gw+2.94,k,gw+3.06,k+.9,'#fff6c8')}
 for(let s=0;s<6;s++){rg(gw-1.3,gd+1.3+s*.62,gw-.1,gd+1.62+s*.62,'#eef0f2');rg(gw+1.3+s*.62,gd-1.3,gw+1.62+s*.62,gd-.1,'#eef0f2')}
 const g0=gateI();for(let k=0;k<12;k++)rg(g0+k*.25,gd+.06,g0+k*.25+.13,gd+.94,'#e8a04a');rg(gw+5,gd+5,gw+6,gd+6,'#d2ccbc');
 // 敷地
 rg(0,ID-.12,sw,ID+.1,'#f4ead4');rg(0,ID+.1,sw,ID+.2,'#6c7588');
 // 整備工場の床：油じみ・黄色い安全線
 for(let k=0;k<6;k++){const q=p(sw+1+Rn()*(gw-sw-2),1+Rn()*(WD-2));g.fillStyle='rgba(50,56,70,.28)';g.fillRect((q.x|0)-4,q.y|0,9,2);g.fillRect((q.x|0)-2,(q.y|0)-1,6,4)}
 rg(sw+.15,WD-1.02,gw-.1,WD-.94,'#f4c52e');rg(sw+.15,.1,sw+.23,WD-1,'#f4c52e');for(let a=sw;a<gw;a+=.5){rg(a,WD-.14,a+.25,WD+.1,'#f4c52e');rg(a+.25,WD-.14,a+.5,WD+.1,'#33303e')}
 // 周りの街
 const H=[];const put=(i,j,v)=>H.push([i,j,v]);let v=1;
 for(let j=-5;j>-24;j-=5.5)for(let i=-22;i<gw-2;i+=5)put(i+((j|0)%2?1:0),j,v++);
 for(let i=-6;i>-26;i-=5.5)for(let j=0;j<gd-2;j+=4.6)put(i,j,v+=2);
 for(let j=-4;j>-24;j-=5)for(let i=gw+7;i<gw+26;i+=5)put(i,j,v++);for(let j=2;j<gd-2;j+=5)for(let i=gw+8;i<gw+24;i+=5.5)put(i,j,v+=2);
 for(let j=gd+9;j<gd+28;j+=5)for(let i=-20;i<gw+26;i+=5.2)if(i<gw-3||i>gw+6)put(i,j,v++);
 const TR=[];for(let i=-20;i<gw+26;i+=2.3)if(i<gw-1||i>gw+7)TR.push([i,gd+7.3]);for(let j=-20;j<gd+24;j+=2.3)if(j<gd-1||j>gd+7)TR.push([gw+7,j]);for(let i=-.9;i<gw;i+=1.9)TR.push([i,-1.3]);for(let j=ID;j<gd;j+=1.8)TR.push([-1.2,j]);for(let k=0;k<60;k++){const i=-22+Rn()*50,j=-22+Rn()*50;if((i<-2&&j<gd-2)||(j<-3&&i<gw-2)||(j>gd+8&&i<gw-2))TR.push([i,j])}
 const it=[...H.map(h=>({d:h[0]+h[1]+5,f:()=>{const s=houseSpr(h[2],sea),q=p(h[0],h[1]);if(!s.sd){s.sd=1}g.fillStyle='rgba(30,26,60,.16)';fp(g,[p(h[0]+.3,h[1]+3),p(h[0]+4.6,h[1]+3),p(h[0]+4.6,h[1]+4),p(h[0]+.3,h[1]+4)],'rgba(20,20,40,.3)');g.drawImage(s,Math.round(q.x-s.ox),Math.round(q.y-s.oy))}})),...TR.map((t,k)=>({d:t[0]+t[1],f:()=>{const s=treeSpr(k%3===0?1:0,sea),q=p(t[0],t[1]);g.fillStyle='rgba(20,24,40,.34)';for(let m=-4;m<=4;m++){const w=Math.round(13*Math.sqrt(1-m*m/20));g.fillRect((q.x|0)-w+3,(q.y|0)+m,w*2,1)}g.drawImage(s,Math.round(q.x-s.ox),Math.round(q.y-s.oy))}}))].sort((a,b)=>a.d-b.d);
 const back=it.filter(o=>o.d<1e9);for(const o of back)o.f();
 // 店の壁
 const WH=42,w1='#fbe9c4',w2='#f2dcae',q=(a,b,z0,z1,col)=>fp(g,[p(a,0,z0),p(b,0,z0),p(b,0,z1),p(a,0,z1)],col),l=(a,b,z0,z1,col)=>fp(g,[p(0,a,z0),p(0,b,z0),p(0,b,z1),p(0,a,z1)],col);
 fp(g,[p(-.25,-.25,WH),p(sw,-.25,WH),p(sw,0,WH),p(0,0,WH),p(0,ID,WH),p(-.25,ID,WH)],'#b4552e');
 for(let k=0;k<sw*3;k++)q(k/3,(k+1)/3,0,WH,k%2?w1:w2);for(let k=0;k<ID*3;k++)l(k/3,(k+1)/3,0,WH,k%2?'#ecd2a0':'#e2c690');
 q(0,sw,0,11,'#b8713a');l(0,ID,0,11,'#9c5c2c');q(0,sw,11,13,'#e8b878');l(0,ID,11,13,'#c8925a');q(0,sw,0,2,'#7a4424');l(0,ID,0,2,'#6a381c');q(0,sw,WH-3,WH,'#d8703a');l(0,ID,WH-3,WH,'#b8582c');
 for(let a=0;a<sw;a+=.5){q(a+.05,a+.45,3,9.5,'#a8622e');q(a+.1,a+.4,4,8.5,'#c98042');q(a+.1,a+.4,7.6,8.5,'#e09a58')}for(let a=0;a<ID;a+=.5){l(a+.05,a+.45,3,9.5,'#874a22');l(a+.1,a+.4,4,8.5,'#a8622e')}
 q(0,sw,12.2,13,'#fff0c8');l(0,ID,12.2,13,'#e0b078');q(0,sw,10.6,11.2,'#7a4424');l(0,ID,10.6,11.2,'#6a381c');q(0,sw,WH-4.2,WH-3.2,'#8a4a22');l(0,ID,WH-4.2,WH-3.2,'#7a3e1c');q(0,sw,WH-1,WH,'#ffb070');l(0,ID,WH-1,WH,'#e08a50');
 for(let k=0;k<sw*3;k++){const e=p(k/3,0,14),t=p(k/3,0,WH-5);line(g,e,t,'#dcc08a');const e2=p(k/3+.06,0,14),t2=p(k/3+.06,0,WH-5);line(g,e2,t2,'#fff6dc')}for(let k=1;k<ID*3;k++)line(g,p(0,k/3,14),p(0,k/3,WH-5),'#c8a468');
 const wi=(a)=>{q(a,a+1.9,16,35,'#7a4424');q(a+.08,a+.92,17.5,33.5,'#9ce0f8');q(a+1,a+1.82,17.5,33.5,'#9ce0f8');q(a+.2,a+.4,18,33,'#e4f8ff');q(a+1.15,a+1.35,18,33,'#e4f8ff');q(a+.08,a+1.82,17.5,20,'#7ac4e4');q(a-.08,a+1.98,14.6,16,'#fff0c8');q(a-.08,a+1.98,14,14.7,'#8a4a22');q(a-.05,a+1.95,35,36.2,'#8a4a22');for(let c=0;c<2;c++){const b0=c?a+1.5:a+.04;for(let m=0;m<3;m++)q(b0+m*.12,b0+m*.12+.12,20+m*(c?-1.5:1.5)+(c?3:0),34.5,m%2?'#e85a4a':'#ff8a70')}};for(let a=1;a+2<sw;a+=4)wi(a);
 for(let a=3.4,n=0;a+1<sw;a+=4,n++){const col=['#e8433a','#3a8ae0','#f0b82e'][n%3];q(a,a+1.1,17,33,'#fff');q(a+.1,a+1,18.2,31.8,col);q(a+.25,a+.85,22,26,'#fff');q(a+.2,a+.9,19.5,20.8,'#fff8d0')}
 l(1,2.9,16,35,'#6a381c');l(1.1,1.9,17.5,33.5,'#78c4e0');l(2.02,2.8,17.5,33.5,'#78c4e0');l(1.25,1.45,18,33,'#d0f0fa');const ck=p(0,3.9,27);disc(g,ck.x,ck.y,5,'#5a3020');disc(g,ck.x,ck.y,4,'#fff');g.fillStyle='#2b1a26';g.fillRect(ck.x|0,(ck.y|0)-3,1,4);g.fillRect(ck.x|0,ck.y|0,3,1);
 fp(g,[p(0,ID,0),p(-.25,ID,0),p(-.25,ID,WH),p(0,ID,WH)],'#d89a5c');line(g,p(0,0,0),p(0,0,WH),'#a8743c');line(g,p(-.25,-.25,WH),p(sw,-.25,WH),INK);
 // 整備工場の壁：波板・シャッター・工具かけ
 {const W2=50;for(let k=0;k<(gw-sw)*6;k++)q(sw+k/6,sw+(k+1)/6,0,W2,k%2?'#b9c6d4':'#a8b6c6');q(sw,gw,0,9,'#5a6a86');q(sw,gw,9,10.5,'#f4c52e');q(sw,gw,W2-4,W2,'#2d5aa8');fp(g,[p(sw,-.25,W2),p(gw,-.25,W2),p(gw,0,W2),p(sw,0,W2)],'#4a7ac8');fp(g,[p(sw,-.25,W2),p(sw,0,W2),p(sw,0,WH-3),p(sw,-.25,WH-3)],'#7a8aa4');
  for(let a=sw+.5,n=0;a+2.6<gw;a+=3.2,n++){if(n%2===0){q(a,a+2.4,10.5,37,'#3a4660');q(a+.1,a+2.3,10.5,36,'#dfe6ee');for(let z=12;z<36;z+=3)q(a+.1,a+2.3,z,z+1,'#b4c0ce')}else{q(a,a+2.2,17,36,'#8a5a34');q(a+.06,a+2.14,18,35,'#c08a54');const t=(x,z,w,h,c)=>q(a+x,a+x+w,z,z+h,c);t(.2,21,.1,11,'#dfe6ee');t(.14,30,.22,3,'#dfe6ee');t(.5,22,.1,10,'#e8433a');t(.46,29,.18,4,'#c8d2de');t(.8,20,.09,12,'#f0b82e');t(1.05,24,.4,7,'#4a5670');t(1.12,25.5,.26,4,'#c08a54');t(1.65,21,.1,11,'#3a8ae0');t(1.85,21,.1,9,'#dfe6ee')}}
  line(g,p(sw,-.25,W2),p(gw,-.25,W2),INK);line(g,p(sw,0,0),p(sw,0,W2),'#4a5670');line(g,p(gw,0,0),p(gw,0,W2),INK);line(g,p(gw,-.25,W2),p(gw,0,W2),INK)}line(g,p(-.25,-.25,WH),p(-.25,ID,WH),INK);line(g,p(0,ID,0),p(0,ID,WH),INK);
 BGc=c;BGo=[x0,y0];
}
const hedgeS=()=>{const k='hg'+season();return AC[k]||(AC[k]=iso(1,1,15,(g,p)=>{box(g,p,0,.56,0,1,.4,3.5,'#c98a54');for(let t=0;t<4;t++){const q=p(.12+t*.25,.78,7.5),P=season()==='winter'?leafPal('#3a7a5c','#a8ccc4','#ffffff'):leafPal('#1f8a30','#46c038','#a4f058');foliage(g,q.x,q.y,5.6,5.4,P,t+3,2.7)}line(g,p(0,.96,0),p(1,.96,0),'#7a4a2c')},false))};
const partS=()=>AC.pt||(AC.pt=iso(1,1,16,(g,p)=>{box(g,p,.9,0,0,.12,1,12,'#dfe6ee',{k:0});fR(g,p,1.02,0,1,0,4,'#4a6a9a');fL(g,p,1,.9,1.02,0,12,'#eef2f6')},false));
const fenceS=()=>AC.fn||(AC.fn=iso(1,1,17,(g,p)=>{for(const a of[.05,.5]){box(g,p,.78,a,0,.1,.1,15,'#dfe5f0')}for(const z of[5,11])box(g,p,.8,0,z,.06,1,2,'#f4f7fc',{e:0})},false));
function topo(it){const n=it.length,out=[],vis=new Uint8Array(n);it.sort((a,b)=>(a.i0+a.j0+a.i1+a.j1)-(b.i0+b.j0+b.i1+b.j1));const E=.02;const go=k=>{if(vis[k])return;vis[k]=1;const a=it[k];for(let m=0;m<n;m++){if(vis[m])continue;const b=it[m];if((b.i1<=a.i0+E&&b.j0<a.j1)||(b.j1<=a.j0+E&&b.i0<a.i1))if(!((a.i1<=b.i0+E)||(a.j1<=b.j0+E)))go(m)}out.push(a)};for(let k=0;k<n;k++)go(k);return out}
let VX=0,VY=0,tags=[];
const scr=(i,j,z=0)=>({x:Math.round((i-j)*HW-VX),y:Math.round((i+j)*HH-z-VY)});
function blit(s,i,j,f,z=0){const p=scr(i,j,z);if(!f)cx.drawImage(s,p.x-s.ox,p.y-s.oy);else{cx.save();cx.translate(p.x+s.ox,p.y-s.oy);cx.scale(-1,1);cx.drawImage(s,0,0);cx.restore()}}
function shadow(i,j,w,d,a=.3){const q=[[i,j],[i+w,j],[i+w,j+d],[i,j+d]].map(([a,b])=>scr(a,b));fp(cx,q,`rgba(18,14,30,${Math.min(.5,a*1.35)})`)}
function drawCarOn(c,x,y,w,d,f,z,rear){const M=MODELS[c.mi],s=carSpr(M.b,c.pt&&c.pt.p>=50?c.pt.col:c.col,rear,deco(c)),L=s.L,W=s.W,i=x+(w-(f?W:L))/2,j=y+(d-(f?L:W))/2;shadow(i+.06,j+.1,(f?W:L)+.06,(f?L:W)+.08,.3);blit(s,i,j,f,z)}
function drawObj(o,al){const D=DEFS[o.k],[w,d]=fp2(o.k,o.f);if(o.k==='tree'){const p=scr(o.i+.5,o.j+.5),s=treeSpr(0,season());cx.fillStyle='rgba(18,14,30,.34)';for(let m=-4;m<=4;m++){const w=Math.round(13*Math.sqrt(1-m*m/20));cx.fillRect(p.x-w+3,p.y+m,w*2,1)}cx.drawImage(s,p.x-s.ox,p.y-s.oy);return}
 const nm=D.art||o.k;if(!['stand','vip','gold','pit','lift','hyper','keep','paint','trial','pond','hall'].includes(o.k))['nobori','lamp','balloon','illum','ev','catalog'].includes(o.k)?shadow(o.i+.3,o.j+.36,.5,.4,.28):o.k==='sign'||o.k==='arch'?shadow(o.i+.15,o.j+.45,w,.35,.26):shadow(o.i+.12,o.j+.2,w+.02,d-.04,.3);if(o.k==='pit'){blit(art('pit'),o.i,o.j,o.f);blit(art('pitback'),o.i,o.j,o.f)}else if(['lift','hyper','keep'].includes(o.k)){blit(art(o.k),o.i,o.j,o.f);blit(art(o.k+'back'),o.i,o.j,o.f)}else if(o.k==='wash')blit(art('washback'),o.i,o.j,o.f);else blit(art(nm),o.i,o.j,o.f);
 if(o.k==='hall'&&o.wk&&!al)drawCarOn(ofQ(o.wk),o.i,o.j,w,d,o.f,4);
 const c=S.cars.find(q=>q.ob===o.id);if(c&&!al){const z=o.k==='gold'?8:o.k==='vip'?3.5:o.k==='pit'?(c.loc==='fix'?7:3):o.k==='lift'?9:o.k==='hyper'?13:1.6;drawCarOn(c,o.i,o.j,w,d,o.f,z);if(c.loc==='stand'&&c.cond<45){const q=scr(o.i+w/2,o.j+d/2,12+z);cx.fillStyle='rgba(120,90,50,.75)';for(const[a,b]of[[-12,-4],[-6,2],[4,1],[10,5],[-2,-6]])cx.fillRect(q.x+a,q.y+b,3,1)}
  if(c.cond>=99||c.cu){const t=(R.t*2+c.id)%5;if(t<1){const q=scr(o.i+w/2-.5+(c.id%3)*.4,o.j+d/2,22+z);cx.fillStyle='#fff';cx.fillRect(q.x,q.y-3,1,7);cx.fillRect(q.x-3,q.y,7,1)}}if(c.loc==='stand'||c.loc==='fix')tags.push([c,o,w,d])}
 if(o.k==='pit')blit(art('pitfront'),o.i,o.j,o.f);if(o.k==='wash')blit(art('washfront'),o.i,o.j,o.f);if(['lift','hyper','keep'].includes(o.k))blit(art(o.k+'front'),o.i,o.j,o.f);if(o.k==='lamp'&&(season()==='winter')){const q=scr(o.i+.5,o.j+.5,0);cx.fillStyle='rgba(255,240,170,.16)';disc(cx,q.x,q.y-36,13,'rgba(255,240,170,.16)')}}
const OUTF={sales:'suit',mech:'over',des:'apron',buy:'vest'};
const slk=s=>({...s.look,out:OUTF[s.job],...(s.job==='mech'&&!s.look.sp?{bot:s.look.top}:{})});
function drawMan(e,look){const p=scr(e.x,e.y);if(p.x<-20||p.y<-4||p.x>BW+20||p.y>BH+40)return;let pose=0;if(e.cheer>0)pose=(R.t*6|0)%2?3:0;else if(e.path&&e.path.length)pose=[1,0,2,0][(e.walk*7|0)%4];else if(e.work)pose=4+((R.t*5|0)%2);const s=person(look,pose,e.bk&&!(e.cheer>0)),up=e.cheer>0&&(R.t*6|0)%2?3:0;
 cx.fillStyle='rgba(18,14,30,.26)';cx.fillRect(p.x-7,p.y-1,15,3);cx.fillRect(p.x-6,p.y-2,13,5);cx.fillRect(p.x-4,p.y-3,9,7);if(!e.fl)cx.drawImage(s,p.x-s.ox,p.y-s.oy-up);else{cx.save();cx.translate(p.x+s.ox+1,p.y-s.oy-up);cx.scale(-1,1);cx.drawImage(s,0,0);cx.restore()}
 if(e.work&&(R.t*8|0)%3===0){cx.fillStyle='#ffe86a';const d=e.fl?-9:9;cx.fillRect(p.x+d,p.y-14,2,2);cx.fillStyle='#fff';cx.fillRect(p.x+d+(e.fl?-3:3),p.y-17,1,1)}}
function render(){const key=S.gw+season()+S.gd+'_'+S.sw;if(R.bgk!==key){R.bgk=key;buildBG()}
 const lim=[S.gw*HW+120,S.gd*HW+120];R.cam.x=cl(R.cam.x,-lim[1]+60,lim[0]-60);R.cam.y=cl(R.cam.y,-60,(S.gw+S.gd)*HH+70);VX=Math.round(R.cam.x-BW/2);VY=Math.round(R.cam.y-BH/2);
 cx.imageSmoothingEnabled=false;cx.fillStyle=SEAS[season()][0];cx.fillRect(0,0,BW,BH);cx.drawImage(BGc,BGo[0]-VX,BGo[1]-VY);tags=[];
 if(R.edit){for(let i=0;i<S.gw;i++)for(let j=0;j<S.gd;j++){const a=scr(i,j),b=scr(i+1,j),c=scr(i,j+1);line(cx,a,b,'rgba(255,255,255,.35)');line(cx,a,c,'rgba(255,255,255,.35)')}}
 const it=[];const ed=R.edit;
 for(const o of S.obj){if(ed&&ed.id===o.id)continue;const[w,d]=fp2(o.k,o.f);it.push({i0:o.i,j0:o.j,i1:o.i+w,j1:o.j+d,f:()=>drawObj(o)})}
 const g=gateI();for(let i=0;i<S.gw;i++)if(i<g||i>=g+3)it.push({i0:i,j0:S.gd-.05,i1:i+1,j1:S.gd+.01,f:()=>blit(hedgeS(),i,S.gd-.96)});
 for(let j=0;j<S.gd;j++)it.push({i0:S.gw-.05,j0:j,i1:S.gw+.01,j1:j+1,f:()=>blit(fenceS(),S.gw-.9,j)});
 for(let j=0;j<WD;j++)it.push({i0:S.sw-.06,j0:j,i1:S.sw+.01,j1:j+1,f:()=>blit(partS(),S.sw-1,j)});
 const ped=(e,l)=>it.push({i0:e.x-.2,j0:e.y-.2,i1:e.x+.2,j1:e.y+.2,f:()=>drawMan(e,l)});for(const e of R.cs)ped(e,e.look_);for(const k in R.st)ped(R.st[k],slk(R.st[k].s));
 for(const t of R.traffic){const B=BODY[t.b],L=B.L,W=B.W,a=t.ax==='i',lane=a?S.gd+(t.l?3.35:1.35):S.gw+(t.l?1.35:3.35);it.push({i0:a?t.x:lane,j0:a?lane:t.x,i1:a?t.x+L:lane+W,j1:a?lane+W:t.x+L,f:()=>{const s=carSpr(t.b,t.col,!!t.l,t.d),i=a?t.x:lane,j=a?lane:t.x;shadow(i+.06,j+.1,a?L:W,a?W:L,.3);blit(s,i,j,!a)}})}
 for(const o of topo(it))o.f();
 if(ed){const[w,d]=fp2(ed.k,ed.f),bad=can(ed.k,ed.i,ed.j,ed.f,ed.id);for(let a=0;a<w;a++)for(let b=0;b<d;b++)fp(cx,[scr(ed.i+a,ed.j+b),scr(ed.i+a+1,ed.j+b),scr(ed.i+a+1,ed.j+b+1),scr(ed.i+a,ed.j+b+1)],bad?'rgba(255,60,60,.6)':'rgba(80,230,110,.6)');cx.globalAlpha=.8;drawObj({...ed,id:-1},1);cx.globalAlpha=1}
 // 飛び出すポイント
 for(const o of R.orb){if(o.t<0)continue;const p=scr(o.x,o.y,o.z+o.t*62),x=p.x+o.vx*o.t*40+Math.sin(o.t*7)*3;disc(cx,x,p.y,o.n>6?5:4,INK);disc(cx,x,p.y,o.n>6?4:3,o.k===4?'#8a6a9a':PC[o.k]);cx.fillStyle='#fff';cx.fillRect(Math.round(x)-1,Math.round(p.y)-2,2,1)}
 for(const e of R.cs)if(e.cat&&!e.got){const p=scr(e.x,e.y);cx.drawImage(icon('star'),p.x-5,p.y-42-((R.t*3|0)%2)*2)}
 for(const e of R.cs)if(e.cl&&!e.done){const p=scr(e.x,e.y);cx.drawImage(icon('angry'),p.x-5,p.y-42-((R.t*4|0)%2))}
 for(const q of R.pop)if(q.icn){const p=scr(q.x,q.y,q.z+Math.min(10,q.t*26));cx.drawImage(icon(q.icn),Math.round(popX(q,p.x))-5,p.y-5)}
 // 季節の粒
 const sea=season(),n=sea==='summer'?0:sea==='winter'?46:16;cx.fillStyle=sea==='winter'?'#fff':sea==='spring'?'#ffc0d8':'#f09a3a';for(let k=0;k<n;k++){const x=((k*71+R.t*(8+k%5*3)+Math.sin(R.t+k)*8)%BW+BW)%BW,y=((k*47+R.t*(14+k%4*5))%BH+BH)%BH;cx.fillRect(x|0,y|0,k%3?2:1,k%3===1?1:2)}
 if(S.sale>0){const q=['#ff5a7a','#ffe04a','#5ad0ff','#7ae06a'];for(let k=0;k<30;k++){cx.fillStyle=q[k%4];cx.fillRect((k*53+Math.sin(R.t*2+k)*6)%BW|0,(k*31+R.t*42)%BH|0,2,(R.t*8+k|0)%2?2:1)}}
 overlay()}
function T(t,x,y,s,fill,st,w=.34,al='center'){ox.font=`${s}px DotGothic16,sans-serif`;ox.textAlign=al;ox.textBaseline='middle';ox.lineJoin='round';if(st){ox.strokeStyle=st;ox.lineWidth=s*w;ox.strokeText(t,x,y)}ox.fillStyle=fill;ox.fillText(t,x,y)}
function rr(x,y,w,h,r){ox.beginPath();ox.moveTo(x+r,y);ox.arcTo(x+w,y,x+w,y+h,r);ox.arcTo(x+w,y+h,x,y+h,r);ox.arcTo(x,y+h,x,y,r);ox.arcTo(x,y,x+w,y,r);ox.closePath()}
// 文字が画面の端で切れないように横位置をずらす
function popX(q,x){if(!q.txt||x<-20||x>BW+20)return x;ox.font='10px DotGothic16,sans-serif';const w=8+ox.measureText(q.txt).width+(q.t2?5+ox.measureText(q.t2).width:0);return cl(x,7,Math.max(7,BW-w-4))}
function overlay(){const z=R.z;ox.setTransform(1,0,0,1,0,0);ox.clearRect(0,0,ov.width,ov.height);ox.setTransform(z,0,0,z,0,0);
 const sk=(t,i,j,zz,s,col,st)=>{const p=scr(i,j,zz);ox.save();ox.translate(p.x,p.y);ox.transform(1,.5,0,1,0,0);T(t,0,0,s,col,st);ox.restore()};
 {const a=scr(S.sw/2-2.6,0,58),w=5.2*HW,b=ox;b.save();b.translate(a.x,a.y);b.transform(1,.5,0,1,0,0);b.fillStyle=INK;b.fillRect(-1,-1,w+2,18);b.fillStyle='#e0342e';b.fillRect(0,0,w,16);b.fillStyle='#ffd84a';b.fillRect(0,0,w,1.5);b.fillRect(0,14.5,w,1.5);const fs=Math.min(10,w*.92/Math.max(5,[...S.name].length));T(S.name,w/2,8.2,fs,'#fff','#7a1418');b.restore();const c=scr(S.sw+(S.gw-S.sw)/2-2.1,0,66),w2=4.2*HW;b.save();b.translate(c.x,c.y);b.transform(1,.5,0,1,0,0);b.fillStyle=INK;b.fillRect(-1,-1,w2+2,17);b.fillStyle='#1f4a9a';b.fillRect(0,0,w2,15);b.fillStyle='#f4c52e';b.fillRect(0,13.4,w2,1.6);T('整備工場',w2/2,7.2,10,'#fff','#10285a');b.restore()}
 for(const o of S.obj)if(o.k==='sign'&&!o.f){sk('中古車',o.i+1,o.j+.62,47,9,'#fff');sk('買取・販売',o.i+1,o.j+.62,37,5,'#ffe27a')}
 for(const[c,o,w,d]of tags){const p=scr(o.i+w/2,o.j+d/2),x=p.x+(o.f?-13:13),y=p.y+13;if(x<-30||x>BW+30)continue;
  const fx=c.loc==='fix';if(fx||c.cond<100){ox.fillStyle=INK;ox.fillRect(x-15,y+6,30,4);const pa=fx&&c.pt&&!condLow(c);ox.fillStyle=pa?'#ff8ae0':c.cond>=80?'#5ad85a':c.cond>=45?'#ffc83a':'#ff5a4a';ox.fillRect(x-14,y+7,28*(pa?c.pt.p:c.cond)/100,2)}
  const t=fx?(c.svc?'車検中':c.pt&&!condLow(c)?'塗装中':'整備中'):price(c).toLocaleString()+'万円';T(t,x,y,9,'#fff','#fff',.55);T(t,x,y,9,fx?(c.svc?'#c8ffb0':'#a8f4ff'):'#ffe14a',fx?(c.svc?'#1a5a2a':'#1a4a8a'):'#9a2008',.24)}
 for(const q of R.pop)if(q.txt){const p=scr(q.x,q.y,q.z+Math.min(10,q.t*26));if(q.t2){ox.font='10px DotGothic16,sans-serif';const a=ox.measureText(q.txt).width+5,w=a+ox.measureText(q.t2).width,x=popX(q,p.x)+8,k=cl((q.t-.25)*6,0,1);T(q.txt,x,p.y,10,q.col,INK,.36,'left');if(k>0)T(q.t2,x+a,p.y-Math.sin(k*Math.PI)*5,10,'#8cff9a',INK,.36,'left');continue}T(q.txt,q.icn?popX(q,p.x)+8:p.x,p.y,10,q.col,INK,.36,q.icn?'left':'center')}
 for(const o of R.orb)if(o.t>=0&&o.n>1){const p=scr(o.x,o.y,o.z+o.t*62);T(o.n,p.x+o.vx*o.t*40+Math.sin(o.t*7)*3,p.y+.5,7,'#fff',INK,.3)}
 const ppl=[...R.cs,...Object.values(R.st)];for(const e of ppl){const p=scr(e.x,e.y);if(e.bub){ox.font='9px DotGothic16,sans-serif';const w=ox.measureText(e.bub).width+10,bx=cl(p.x-w/2,2,BW-w-2),by=p.y-(e.cl&&!e.done?62:51),pt=(o,f)=>{ox.fillStyle=f;rr(bx-o,by-o,w+o*2,15+o*2,4+o);ox.fill();ox.beginPath();ox.moveTo(p.x-3.4-o,by+14);ox.lineTo(p.x,by+19+o*1.5);ox.lineTo(p.x+3.4+o,by+14);ox.fill()};ox.save();ox.translate(0,1.1);pt(1.1,'rgba(40,70,80,.45)');ox.restore();pt(1,'#8fa8a4');pt(0,'#ffffff');ox.fillStyle='#e6f2ee';rr(bx+1,by+10.5,w-2,3.6,2);ox.fill();T(e.bub,bx+w/2,by+7.9,9.5,'#2340c8','#2340c8',.05)}}
 for(const k in R.st){const r=R.st[k],p=scr(r.x,r.y);ox.fillStyle=INK;ox.fillRect(p.x-7,p.y+3,14,3);ox.fillStyle=r.s.en>35?'#5ae06a':'#ff7a3a';ox.fillRect(p.x-6.4,p.y+3.6,12.8*cl(r.s.en/r.s.enx,0,1),1.8)}}
/* タップ判定 */
function hitTest(x,y){for(const e of R.cs)if(e.cat){const p=scr(e.x,e.y);if(Math.abs(x-p.x)<14&&y>p.y-36&&y<p.y+8)return{e}}for(const e of[...Object.values(R.st),...R.cs]){const p=scr(e.x,e.y);if(Math.abs(x-p.x)<9&&y>p.y-31&&y<p.y+4)return{e}}
 const wx=x+VX,wy=y+VY,i=Math.floor((wx/HW+wy/HH)/2),j=Math.floor((wy/HH-wx/HW)/2);for(const o of S.obj){const[w,d]=fp2(o.k,o.f);if(i>=o.i&&i<o.i+w&&j>=o.j&&j<o.j+d)return{o,i,j}}
 const i2=Math.floor((wx/HW+(wy+14)/HH)/2),j2=Math.floor(((wy+14)/HH-wx/HW)/2);for(const o of S.obj){const[w,d]=fp2(o.k,o.f);if(i2>=o.i&&i2<o.i+w&&j2>=o.j&&j2<o.j+d)return{o,i,j}}return{i,j}}
