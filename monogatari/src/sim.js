/* ===== 状態と計算 ===== */
const rnd=(a,b)=>a+Math.random()*(b-a),ri=(a,b)=>Math.floor(rnd(a,b+1)),pick=a=>a[Math.floor(Math.random()*a.length)],cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const yen=v=>{v=Math.round(v);const a=Math.abs(v),s=v<0?'-':'';if(a>=1e8)return`${s}${Math.floor(a/1e8).toLocaleString()}兆${Math.floor(a%1e8/1e4).toLocaleString()}億円`;return a>=10000?`${s}${Math.floor(a/10000)}億${a%10000?(a%10000).toLocaleString()+'万':''}円`:`${s}${a.toLocaleString()}万円`};
const WEEK=8,ID=5,KEY='usedcar-story-v5',META='usedcar-story-meta';
let S=null,R=null,META_={};
const season=()=>S.m>=3&&S.m<=5?'spring':S.m<=8&&S.m>=6?'summer':S.m>=9&&S.m<=11?'autumn':'winter';
const gateI=()=>S.gate;
const zoneAt=(i,j)=>i>=S.sw?(j<WD?'fac':'out'):(j<ID?'in':'out');
const fp2=(k,f)=>f?[DEFS[k].d,DEFS[k].w]:[DEFS[k].w,DEFS[k].d];
const maxStaff=()=>5+(S.ex?S.ex.shop+S.ex.lot+S.ex.fac:0);
const crew=()=>S.staff.filter(s=>!s.br);
function newRT(){R={bq:[],t:0,cs:[],st:{},pop:[],orb:[],traffic:[],dust:[],cam:{x:0,y:110},z:0,edit:null,blk:null,env:{},spd:1,fx:0,sig:'',banner:null,spawnT:1,tick:0,evq:[]}}
function mkStaff(job,q,sp){const b=()=>Math.max(4,Math.round(rnd(.7,1.3)*q)),s={id:S.nid++,n:sp?sp.n:pick(SN)+' '+pick(GN),job,lv:1,sales:b(),mech:b(),des:b(),buy:Math.round(b()*.75),en:100,enx:100,look:null};
 s[job]=Math.round(s[job]*1.7+3);s.buy=Math.min(job==='buy'?78:45,s.buy);if(sp){s.look=sp.l;s[job]=Math.min(job==='buy'?80:999,Math.round(s[job]*1.5))}else{const fem=Math.random()<.5;s.look={hs:job==='mech'?pick(['cap','spiky','short','tail']):fem?pick(['long','bob','tail']):pick(['short','spiky','part']),hair:pick(['#5a3420','#2a1c24','#8a4a28','#d89a40','#6a3a6a','#3a4a7a','#b84a2a']),acc:'#f0b82e',top:JCOL[job],tie:job==='sales'?'#e8433a':job==='buy'?'#ffd84a':undefined,bot:job==='mech'?'#c85a1a':'#30365a',skirt:fem&&job!=='mech'?1:0}}
 s.tr_=pick(job==='mech'?['fast','fast','tough','eye','idea']:job==='sales'?['smile','smile','calm','tough','eye']:job==='buy'?['eye','eye','tough','calm','idea']:['idea','idea','tough','eye','calm']);s.jn=absM();return s}
function newGame(name){newRT();S={v:5,name:name||'ぽんこつモータース',y:1,m:4,w:1,wt:0,money:1000,rp:20,fans:20,rank:1,land:0,ex:{shop:0,lot:0,fac:0},sw:10,gate:5,gw:19,gd:13,nid:10,obj:[],cars:[],staff:[],cust:{},area:0,camp:null,ad:null,trend:null,unl:{},spots:[],cl:{},known:{},
  cnt:{buy:0,sold:0,dev:0,build:0,best:0,show:99,top:99},goal:0,proj:null,kit:null,works:[],hist:[],mo:{i:0,o:0},yr:0,mk:1,fever:0,sale:0,market:[],aucM:-1,bust:0,clear:0,log:[],snd:1,bgm:1,cands:[],claims:[],req:[],trust:50,pol:80,war:0,x6:1,x7:1,x8:1,x9:1,x11:1,x12:1,x13:1,x14:1,x15:1,old:[],flt:null,fltc:0,lg:0,rv:null,lgh:[],hint:{},bf:null,dmH:'',dex:{},mc:{},mb:{},ms:null,msn:0,dl:1,br:[],duel:null,loan:0,svc:1,ab:{on:1,keep:80,cap:0,max:6,pref:'any',cond:'any'}};
 CUST.forEach(c=>{if(!c.a)S.cust[c.k]={lv:1,h:0,n:0,v:0}});if(META_.cl){for(const k in META_.cl)S.cl[k]=Math.min(5,META_.cl[k]);S.known={...META_.known}}
 const A=(k,i,j,f=0)=>S.obj.push({id:S.nid++,k,i,j,f});
 A('counter',5,1);A('plant',0,0);A('vending',8,0);A('sofa',1,1);A('pit',11,1);A('lift',15,1);A('tool',15,4);A('stand',1,6);A('stand',1,9);A('stand',6,7);A('tree',0,12);A('plant',4,6);A('nobori',18,12);A('tree',17,10);A('tree',13,11);
 S.staff.push(mkStaff('sales',12),mkStaff('mech',12),mkStaff('des',12),mkStaff('buy',11));
 S.staff.forEach(s=>{for(const k of['sales','mech','des','buy'])s[k]=k===s.job?ri(17,20):Math.min(15,s[k])});S.ab.sal=1;newHalf();
 addCar(mkCar(0,55));addCar(mkCar(2,38));market();layout();newMs();newRv();save()}
/* 給与：体力以外の4つの能力で半期ごとに決まる */
const PAYT=[[20,45],[40,65],[60,85],[80,105],[100,150],[200,220],[300,320],[1e9,450]];
const payT=v=>PAYT.find(t=>Math.round(v)<=t[0])[1];
const salOf=s=>['sales','mech','buy','des'].reduce((a,k)=>a+payT(s[k]||0),0);
function absM(){return S?(S.y-1)*12+(S.m+8)%12:0}
// 前期=4〜10月（7か月） 後期=11〜3月（5か月）
const half=()=>{const q=(S.m+8)%12,f=q<7;return{f,n:f?'前期':'後期',s:(S.y-1)*12+(f?0:7),len:f?7:5,left:(f?7:12)-q,end:f?'10月末':'3月末'}};
const salDue=s=>{const h=half(),st=Math.max(h.s,s.jn==null?h.s:s.jn);return Math.round(salOf(s)*Math.min(1,(h.s+h.len-st)/h.len))};
const salAcc=s=>{const h=half(),st=Math.max(h.s,s.jn==null?h.s:s.jn),now=absM()+(S.w-1+S.wt/WEEK)/4;return salOf(s)*Math.max(0,Math.min(1,(now-st)/h.len))};
const dueAll=()=>S.staff.reduce((a,s)=>a+salDue(s),0),accAll=()=>Math.round(S.staff.reduce((a,s)=>a+salAcc(s),0));
/* 半期の記録 */
function newHalf(){const h=half();S.hf={y:S.y,n:h.n,open:S.money,fans:S.fans,tr:S.trust,i:{},o:{},sold:0,gp:0,svc:0,vis:0,claim:0,dev:0,req:0,best:null,st:{}}}
const HF=()=>{if(!S.hf)newHalf();return S.hf};
const hI=(k,v)=>{const h=HF();h.i[k]=(h.i[k]||0)+v},hO=(k,v)=>{const h=HF();h.o[k]=(h.o[k]||0)+v};
const hS=(id,k,v=1)=>{const h=HF(),q=h.st[id]||(h.st[id]={});q[k]=(q[k]||0)+v};
function gain(v,k='prize'){v=Math.round(v);S.money+=v;hI(k,v)}
function saleRec(c,p,id){smRec(c,p);ybRec(c,p);const h=HF();h.sold++;h.gp+=p-(c.cost||0);if(!h.best||p>h.best.p)h.best={n:cname(c),p};if(id){hS(id,'sn');hS(id,'v',p)}}
function halfEnd(){const h=HF(),hh=half(),pay_=S.staff.map(s=>{const q=h.st[s.id]||{};return{id:s.id,n:s.n,j:s.job,p:salDue(s),f:salOf(s),l:s.look,br:s.br?1:0,...q}}),tot=pay_.reduce((a,q)=>a+q.p,0);pay(tot,'sal');
 h.close=S.money;h.fans1=S.fans;h.tr1=S.trust;const si=Object.values(h.i).reduce((a,b)=>a+b,0),so=Object.values(h.o).reduce((a,b)=>a+b,0),d=Math.round(h.close-h.open-si+so);if(Math.abs(d)>1){if(d>0)h.i.etc=(h.i.etc||0)+d;else h.o.etc=(h.o.etc||0)-d}
 h.ti=Object.values(h.i).reduce((a,b)=>a+b,0);h.to=Object.values(h.o).reduce((a,b)=>a+b,0);h.pay=pay_;
 const sc=q=>(q.v||0)/Math.max(1,h.i.car||1)*3+(q.fx||0)/Math.max(6,h.sold+h.svc)*2.2+(q.by||0)/Math.max(6,h.sold)*((q.bs||0)>=0?1.8:.9)+(q.rp||0)/120+(q.dv||0)*.16;const m=[...pay_].sort((a,b)=>sc(b)-sc(a))[0];if(m){h.mvp=m.id;const s=S.staff.find(s=>s.id===m.id);if(s){s.mv=(s.mv||0)+1;s.en=s.enx}S.rp+=8+S.rank*4}
 delete h.st;S.hfs=S.hfs||[];S.hfs.unshift(h);S.hfs.forEach((q,k)=>{if(k>3)delete q.pay});S.hfs.length=Math.min(40,S.hfs.length);R.evq.push(()=>halfModal(h,S.hfs[1]));newHalf();if(S.m===3){S.hf.y=S.y+1;S.hf.n='前期'}else S.hf.n='後期';return tot}
/* 車 */
function mkCar(mi,cond){const M=MODELS[mi],cd=cond==null?ri(18,80):cond;return{id:S.nid++,mi,col:colPick(M),cond:cd,ag:rollAge(cd),ex:0,cost:0,mk:0,loc:'store',ob:0,cu:null}}
const cuMul=c=>c.cu?1+Math.pow(c.cu.sc/40,1.5)*1.1:1,ag_=c=>c.ag==null?1:c.ag;
// カスタムのねうち：古い車でも、新車価格の6割をもとにした分が上乗せされる
const cuAdd=c=>Math.max(MODELS[c.mi].sp[ag_(c)],MODELS[c.mi].v*.6)*(cuMul(c)-1);
const carBase=c=>MODELS[c.mi].sp[ag_(c)]+cuAdd(c);
// 店頭の相場（状態が年式なみなら表のとおり。整備すると少し上がるが、新車の値段はこえない）
const valAt=(c,cd)=>Math.min(carBase(c)*(1+(cd-AGM[ag_(c)])*.004),c.cu?1e9:MODELS[c.mi].v*.97);
const value=c=>valAt(c,c.cond);
// 仕入れの相場
const bval=c=>Math.max(1,Math.min(value(c)*.93,(buyT(c.mi,ag_(c))+cuAdd(c)*.8)*(1+(c.cond-AGM[ag_(c)])*.006)));
const price=c=>Math.max(1,Math.round(value(c)*(S.mk+c.mk)));
const cname=c=>c.cu?c.cu.n:MODELS[c.mi].n;
const deco=c=>c.cu?CONS[c.cu.con].d:null;
const stands=()=>S.obj.filter(o=>o.k==='stand'||o.k==='vip'||o.k==='gold');
const stock=()=>S.cars.filter(c=>c.loc==='store'&&!c.svc).length;const capS=()=>8+Math.round(sumDef('keep'));const canStock=()=>stock()<capS();
function addCar(c){c.loc='store';c.ob=0;S.cars.push(c);fillStands()}
const has=t=>crew().some(s=>s.tr_===t);
const target=()=>crew().some(s=>s.job==='mech')&&S.obj.some(o=>DEFS[o.k].bay)?S.pol:0;
const viewed=c=>R.cs.some(e=>e.car===c.id);
const goalOf=c=>c.want||c.svc?100:Math.max(target(),0);
const condLow=c=>!c.asis&&c.cond<goalOf(c)-.01,needFix=c=>condLow(c)||!!c.pt;
// 整備が必要な車はピットへ、終わった車は展示へ
function fillStands(){for(const c of S.cars)if(c.hold&&c.loc==='stand'&&!viewed(c)){c.loc='store';c.ob=0}const free=S.obj.filter(o=>DEFS[o.k].bay&&!S.cars.some(c=>c.ob===o.id)).sort((a,b)=>(a.k==='pit')-(b.k==='pit')||(DEFS[b.k].spd||1)-(DEFS[a.k].spd||1));
 const q=S.cars.filter(c=>needFix(c)&&(c.loc==='store'||((c.want||c.pt)&&c.loc==='stand'&&!viewed(c)))).sort((a,b)=>(b.want||(b.pt?1:0))-(a.want||(a.pt?1:0))||((b.svc&&b.svc.w<3?1:0)-(a.svc&&a.svc.w<3?1:0))||(a.svc?1:0)-(b.svc?1:0)||a.id-b.id);
 if(target()||crew().some(s=>s.job==='mech'))for(const o of free){const c=q.shift();if(!c)break;c.loc='fix';c.ob=o.id;c.c0=c.cond}
 for(const o of stands().sort((a,b)=>'stand vip gold'.indexOf(b.k)-'stand vip gold'.indexOf(a.k))){if(S.cars.some(c=>c.ob===o.id))continue;const c=standPick(o);if(c){c.loc='stand';c.ob=o.id}}}
// クレームの起こりやすさ（整備が足りないほど高い）
const risk=c=>cl(Math.pow((100-c.cond)/100,1.5)*1.05*(1-safeAll())+.004,.004,.9);
const lvm=o=>1+.25*((o.lv||1)-1);
const models=()=>MODELS.map((m,i)=>i).filter(i=>(MODELS[i].a||0)<=S.area).sort((a,b)=>MODELS[a].v-MODELS[b].v);
/* 仕入れ担当：能力で値段と台数がきまる */
const BUYR=[[0,1.17,1.24],[10,1.10,1.167],[30,.967,1.033],[50,.9,.967],[70,.833,.933],[100,.767,.833]];
const buyAb=s=>Math.min(100,Math.round((s.buy||0)+buyEq()+spotSum('buy')+(s.tr_==='eye'?4:0)));
const buyRange=v=>{for(let k=1;k<BUYR.length;k++)if(v<=BUYR[k][0]){const a=BUYR[k-1],b=BUYR[k],t=(v-a[0])/(b[0]-a[0]);return[a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]}return[BUYR[5][1],BUYR[5][2]]};
const buyCount=v=>v>=95?5:v>=70?4:v>=45?3:v>=25?2:1;
const buyers=()=>crew().filter(s=>s.job==='buy');
const ownStock=()=>S.cars.filter(c=>!c.svc&&c.loc!=='pit').length;
function autoPlan(){if(!S.ab.on)return;for(const s of buyers()){const n=buyCount(buyAb(s));for(let k=0;k<n;k++)R.bq.push({t:R.t+WEEK*(.15+.75*(k+Math.random()*.6)/n),id:s.id})}}
function autoBuy(id){const s=S.staff.find(q=>q.id===id),A=S.ab;if(!s||s.br||!A.on||s.job!=='buy')return;const r=R.st[s.id];if(!r||r.act==='dev')return;if(s.en<8)return;
 if(!canStock()||ownStock()>=A.max){if(r&&Math.random()<.3)say(r,'在庫は十分ですね');return}
 const ms=models(),rg=buyRange(buyAb(s)),cr={any:[18,88],good:[50,88],bad:[12,42]}[A.cond];let best=null;
 for(let t=0;t<(A.ag||A.pf?30:14);t++){let mi=wModel();if(A.pref==='trend'&&S.trend){const q=ms.filter(i=>MODELS[i].b===S.trend.k);if(q.length)mi=pick(q)}else if(A.pref==='req'){const q=S.flt?[S.flt.mi]:ms.filter(i=>S.req.some(x=>x.b===MODELS[i].b));if(q.length)mi=pick(q)}else if(A.pref==='high')mi=wModel(ms.some(i=>clsOf(i)===2)?2:1);else if(A.pref==='mid')mi=wModel(1);else if(A.pref==='low')mi=wModel(0);if(S.flt&&A.pref!=='req'&&fltNeed()&&Math.random()<.2)mi=S.flt.mi;
  const c=mkCar(mi,ri(cr[0],cr[1])),p=Math.max(1,Math.round(bval(c)*rnd(rg[0],rg[1])));if((A.cap&&p>A.cap)||S.money-p<A.keep+(A.sal?accAll():0))continue;if(A.ag&&!(A.ag===1?c.ag<2:c.ag>1))continue;if(estG(c,p)<Math.max(1,A.pf||0))continue;best=[c,p];break}
 if(!best){if(r&&Math.random()<.35)say(r,'条件に合う車がない…');return}
 const[c,p]=best;pay(p,'buy');hS(s.id,'by');hS(s.id,'bs',Math.round(bval(c)-p));c.cost=p;c.by=s.id;S.cnt.buy++;S.cnt.auto=(S.cnt.auto||0)+1;s.bn=(s.bn||0)+1;s.en=Math.max(0,s.en-(s.tr_==='tough'?6:10));addCar(c);if(r){r.cheer=1;say(r,pick(['いい車を見つけました！','仕入れてきました！','交渉成立です！']));popAt(r.x,r.y,34,'car','-'+yen(p),'#ffd0a0')}
 const g=gateI();R.traffic.push({ax:'i',x:-14,l:0,sp:5,b:MODELS[c.mi].b,col:c.col,end:g+1});S.abl=S.abl||[];S.abl.unshift({n:MODELS[c.mi].n,a:c.ag,p,v:Math.round(bval(c)),c:Math.round(c.cond),s:s.n});S.abl.length=Math.min(8,S.abl.length)}
/* 車検・修理 */
function svcWeek(){for(const c of S.cars.filter(c=>c.svc)){if(--c.svc.w<=0&&c.loc!=='fix'){S.cars=S.cars.filter(q=>q!==c);S.trust=cl(S.trust-2,0,100);note(`${CUST.find(q=>q.k===c.svc.k).n}が車検の順番を待ちきれず帰ってしまった`,'wrench')}}
 const bays=S.obj.filter(o=>DEFS[o.k].bay).length,w=S.cars.filter(c=>c.svc).length;if(!S.svc||!bays||!crew().some(s=>s.job==='mech'))return;const p=.28+S.trust*.003+sumDef('svc')+mgAct('svc');for(let n=0;n<(p>1?3:2);n++)if(w+n<bays+1&&Math.random()<p*(n?.45:1)){const k=custPick(),T=CUST.find(c=>c.k===k),ms=models().filter(i=>T.b.includes(MODELS[i].b)),c=mkCar(ms.length?pick(ms):wModel(),ri(45,82));c.svc={k,w:6,fee:Math.max(4,Math.round(MODELS[c.mi].v*(.07+.0016*(100-c.cond))))};S.cars.push(c)}fillStands()}
function svcDone(c,o){const[x,y]=mid(o),C=S.cust[c.svc.k];earn(c.svc.fee,'svc');HF().svc++;if(C){C.h+=3}S.cnt.svc=(S.cnt.svc||0)+1;msAdd('svc');S.trust=cl(S.trust+.8*(1-S.trust/112),0,100);addFans(1);S.rp+=2;popAt(x,y,44,'coin','+'+yen(c.svc.fee),'#ffe24a');S.cars=S.cars.filter(q=>q!==c);R.traffic.push({ax:'i',x:gateI()+1,l:0,sp:3.6,b:MODELS[c.mi].b,col:c.col});sfx('sell')}
/* 支店 */
const brUp=b=>Math.round(BRC[b.a]*.25*Math.pow(b.lv,1.1));
function brWeek(){let t=0;for(const b of S.br){const v=Math.round(brInc(b)*rnd(.8,1.2));b.l=v;b.tot=(b.tot||0)+v;t+=v;S.gs=(S.gs||0)+v*(BRS[b.a]-1)}if(t){earn(t,'br')}mgWeek()}
/* ライバル対決 */
function duelOffer(){const h=S.hist.slice(-4),av=h.reduce((a,q)=>a+q.i,0)/Math.max(1,h.length),i=ri(0,RIV.length-1),g=Math.round(Math.max(200,av)*rnd(.95,1.35)*(1+.04*(S.cnt.duel||0)));R.evq.push(()=>duelModal(RIV[i],g))}
function duelWeek(){const d=S.duel;if(!d)return;d.w--;d.r=Math.round(d.t*(4-d.w)/4*rnd(.92,1.06));if(d.w<=0){S.duel=null;const win=d.v>=d.t;R.evq.push(()=>duelEnd(d,win));if(win){S.cnt.duel=(S.cnt.duel||0)+1;gain(d.p);addFans(10+S.fans*.03);S.rp+=10+S.rank*6}else addFans(-S.fans*.02)}}
const loanMax=()=>Math.round(300*Math.pow(1.8,S.area)*(1+S.rank*.25)/50)*50;
function expand(k){const lv=S.ex[k],E=EXP[k];pay(E.c[lv],'inv');S.ex[k]++;S.land=S.ex.shop+S.ex.lot+S.ex.fac;if(k==='lot')S.gd+=2;else{S.gw+=2;if(k==='shop'){for(const o of S.obj)if(o.i>=S.sw&&o.j<WD)o.i+=2;S.sw+=2;for(const e of Object.values(R.st))if(e.x>=S.sw-2&&e.y<WD)e.x+=2}}for(const e of[...R.cs,...Object.values(R.st)])if(e.path&&e.path.length)e.path=[e.path[e.path.length-1]];layout()}
function lot1(){const c=mkCar(fltNeed()&&Math.random()<.22?S.flt.mi:wModel(),ri(15,88)),d=Math.random()<.16;c.deal=d?1:0;c.bid=Math.max(2,Math.round(bval(c)*(d?rnd(.72,.84):rnd(.92,1.12))*(has('eye')?.95:1)));return c}
function market(){S.market=Array.from({length:5+Math.ceil(S.area/2)},()=>{return lot1()})}
function pay(v,k='etc'){v=Math.round(v);S.money-=v;S.mo.o+=v;hO(k,v)}
function earn(v,k='etc'){v=Math.round(v);if(S.duel)S.duel.v+=v;S.money+=v;S.mo.i+=v;S.yr+=v;hI(k,v)}
function addFans(n){const m=S.spots.includes('royal')?1.5:1;S.fans=Math.max(0,Math.round(S.fans+n*(n>0?m:1)))}
function note(t,i){S.log.unshift(`${S.y}年${S.m}月${S.w}週 ${t}`);S.log.length=Math.min(40,S.log.length);if(window.toast)toast(t,i)}
/* 店の効果まとめ */
function spotSum(f){return SPOTS.reduce((a,s)=>a+(S.spots.includes(s.k)&&s[f]||0),0)+mgAct(f)}
function sumDef(f){return S.obj.reduce((a,o)=>a+(DEFS[o.k][f]||0)*lvm(o),0)}
const fixMul=()=>1+sumDef('fix')+spotSum('fix');
const devMul=()=>1+soft(sumDef('dev'),.8,1.7)+spotSum('dev');
const pull=()=>(1+pullEq()+spotSum('pull')+(S.ad?S.ad.p:0)+(S.bf?S.bf.p:0)+varP())*(S.sale>0?3.2:1);
const visitRate=()=>(1.9+Math.pow(S.fans,.42)*.17+soft(R.avg*.05,3,6))*pull()*(.75+S.trust/200)*satF();
function can(k,i,j,f,ig){const[w,d]=fp2(k,f),D=DEFS[k];if(i<0||j<0||i+w>S.gw||j+d>S.gd)return'敷地の外です';
 const z=zoneAt(i,j);for(let a=0;a<w;a++)for(let b=0;b<d;b++)if(zoneAt(i+a,j+b)!==z)return'エリアをまたいでいます';
 if(D.z==='in'&&z!=='in')return'販売店（木の床）専用です';if(D.z==='fac'&&z!=='fac')return'整備工場専用です';if(D.z==='out'&&z!=='out')return'屋外専用です';if(D.cat===0&&z==='fac')return'整備工場には置けません';
 const g=gateI();if(j+d>=S.gd&&i<g+3&&i+w>g)return'入口をふさいでしまいます';
 for(const o of S.obj){if(o.id===ig)continue;const[a,b]=fp2(o.k,o.f);if(i<o.i+a&&i+w>o.i&&j<o.j+b&&j+d>o.j)return'ほかの設備と重なっています'}return''}
const mid=o=>{const[w,d]=fp2(o.k,o.f);return[o.i+w/2,o.j+d/2]};
function layout(){R.blk=new Uint8Array(S.gw*S.gd);for(const o of S.obj){const[w,d]=fp2(o.k,o.f);for(let a=0;a<w;a++)for(let b=0;b<d;b++)R.blk[(o.j+b)*S.gw+o.i+a]=1}
 // 相性スポット
 for(const sp of SPOTS){if(S.spots.includes(sp.k))continue;const first=S.obj.filter(o=>o.k===sp.s[0]);for(const a of first){const[x,y]=mid(a),got=sp.s.slice(1).every(k=>S.obj.some(o=>{if(o.k!==k)return false;const[u,v]=mid(o);return Math.hypot(u-x,v-y)<=4.3}));
   if(got){S.spots.push(sp.k);R.evq.push(()=>spotModal(sp));break}}}
 R.env={};let tot=0,n=0;const base=spotSum('env');for(const o of stands()){const[x,y]=mid(o);let e=(DEFS[o.k].a||0)*lvm(o)+((o.lv||1)-1)*3+base+(o.j<ID?4:0);for(const q of S.obj){const a=(DEFS[q.k].a||0)*lvm(q);if(!a||q===o||q.k==='vip'||q.k==='gold')continue;const[u,v]=mid(q),h=Math.hypot(u-x,v-y),rr=q.k==='fountain'||q.k==='garden2'?6:4;if(h<=rr)e+=a*(1-h/rr*.6)}R.env[o.id]=Math.round(e);tot+=e;n++}R.avg=n?tot/n:0;
 fillStands();R.sig=''}
/* 経路 */
function bfs(x,y,goal){const gw=S.gw,gd=S.gd,sx=cl(Math.floor(x),0,gw-1),sy=cl(Math.floor(y),0,gd-1),prev=new Int16Array(gw*gd).fill(-1),q=[sy*gw+sx];prev[q[0]]=q[0];
 for(let h=0;h<q.length;h++){const c=q[h],cx=c%gw,cy=c/gw|0;if(goal(cx,cy)&&(!R.blk[c]||h===0)){const p=[];let k=c;while(prev[k]!==k){p.unshift([k%gw+.5,(k/gw|0)+.5]);k=prev[k]}if(!p.length)p.push([cx+.5,cy+.5]);return p}
  for(const[a,b]of[[1,0],[0,1],[-1,0],[0,-1]]){const u=cx+a,v=cy+b;if(u<0||v<0||u>=gw||v>=gd||(v<WD&&b===0&&Math.min(cx,u)===S.sw-1&&Math.max(cx,u)===S.sw))continue;const t=v*gw+u;if(prev[t]>=0||R.blk[t])continue;prev[t]=c;q.push(t)}}return null}
function goTo(e,o,side){const[w,d]=fp2(o.k,o.f),front=(x,y)=>(y===o.j+d&&x>=o.i&&x<o.i+w)||(x===o.i+w&&y>=o.j&&y<o.j+d),any=(x,y)=>front(x,y)||(y===o.j-1&&x>=o.i&&x<o.i+w)||(x===o.i-1&&y>=o.j&&y<o.j+d);
 const sd=side==='i'?(x,y)=>x===o.i+w&&y>=o.j&&y<o.j+d:side==='j'?(x,y)=>y===o.j+d&&x>=o.i&&x<o.i+w:front;
 e.path=bfs(e.x,e.y,sd)||bfs(e.x,e.y,front)||bfs(e.x,e.y,any)||[[o.i+w/2,o.j+d+.3]];e.look=mid(o)}
function goTile(e,x,y){e.path=bfs(e.x,e.y,(a,b)=>a===x&&b===y)||[[x+.5,y+.5]];e.look=null}
function wander(e,z){let t=[5,ID];for(let k=0;k<30;k++){t=[ri(0,S.gw-1),ri(0,z==='fac'?WD:z==='in'?ID+1:S.gd-2)];if(!R.blk[t[1]*S.gw+t[0]]&&(!z||(z==='fac'?t[0]>=S.sw:t[0]<S.sw)))break}goTile(e,t[0],t[1])}
function face(e,x,y){const sx=(x-e.x)-(y-e.y),sy=(x-e.x)+(y-e.y);if(Math.abs(sx)>.05)e.fl=sx<0;e.bk=sy<-.1}
function step(e,dt,sp){if(!e.path||!e.path.length)return true;const[tx,ty]=e.path[0],dx=tx-e.x,dy=ty-e.y,d=Math.hypot(dx,dy),s=sp*dt;face(e,tx,ty);e.walk=(e.walk||0)+dt;
 if(d<=s){e.x=tx;e.y=ty;e.path.shift();if(!e.path.length){e.walk=0;if(e.look)face(e,e.look[0],e.look[1]);else e.bk=false;return true}}else{e.x+=dx/d*s;e.y+=dy/d*s}return false}
const say=(e,t,s=1.7)=>{e.bub=t;e.bt=s};
function popAt(x,y,z,icn,txt,col){R.pop.push({x,y,z,icn,txt,col:col||'#fff',t:0})}
/* 客 */
// 同時に店にいられる人数：展示が多いほどふえる
const custMax=()=>Math.max(3,Math.round(Math.min(40,14+stands().length*1.1)*satF()));
function spawn(kind){const wt=kind?-1:wantPick(),k=kind||custPick(wt),T=CUST.find(c=>c.k===k),C=S.cust[k],side=Math.random()<.5,g=gateI();
 const e={k,T,wt,x:side?-8:S.gw+8,y:S.gd+.5,path:[[g+.8+Math.random()*1.4,S.gd+.5],[g+1.5,S.gd-.5]],st:'in',mood:30+ri(0,15),plan:[],bud:T.m*rnd(.65,1.35)*(1+.28*(C.lv-1)),seen:{},look_:T.l,spd:rnd(1.9,2.5),h:0};
 const fac=S.obj.filter(o=>DEFS[o.k].use),n=ri(1,2);for(let i=0;i<n&&fac.length;i++)e.plan.push('f');e.plan.splice(ri(0,e.plan.length),0,'c');if(Math.random()<.6)e.plan.push('c');if(Math.random()<.3)e.plan.push('c');
 C.v++;HF().vis++;if(wt>=0){dmd().v[wt]++;satUp(wt)}R.cs.push(e);return e}
function next(e){const p=e.plan.shift();if(p==='claim'){const o=S.obj.find(q=>q.k==='counter')||S.obj[0];e.tg=o;e.st='toclaim';goTo(e,o);say(e,pick(['ちょっと！','話がちがう！','こわれたぞ！']),2.5);return}if(!p||e.bought){const g=gateI();e.st='out';goTile(e,g+1,S.gd-1);e.path.push([g+1.5,S.gd+.5],[Math.random()<.5?-8:S.gw+8,S.gd+.5]);e.look=null;return}
 if(p==='f'){const f=S.obj.filter(o=>DEFS[o.k].use&&!e.seen[o.id]);if(!f.length)return next(e);const o=pick(f);e.seen[o.id]=1;e.tg=o;e.st='tofac';goTo(e,o);return}
 if(e.wt>=0&&!S.cars.some(c=>c.loc==='stand'&&clsOf(c.mi)===e.wt))return noWant(e);const cs=S.cars.filter(c=>c.loc==='stand'&&(e.wt<0||clsOf(c.mi)===e.wt)&&!e.seen['c'+c.id]&&!R.cs.some(q=>q!==e&&q.car===c.id));if(!cs.length){if(!Object.keys(e.seen).length||Math.random()<.3)say(e,S.cars.some(c=>c.loc==='stand')?'順番待ちかぁ':'車がない…');e.st='wait';e.t=1.2;return}
 const sc=c=>{let s=Math.random()*25+(R.env[c.ob]||0)*.5;if(e.T.b.includes(MODELS[c.mi].b))s+=35;if(c.cu&&e.T.c.includes(c.cu.con))s+=30;if(price(c)>e.bud)s-=45;return s};
 const c=cs.sort((a,b)=>sc(b)-sc(a))[0];e.seen['c'+c.id]=1;e.car=c.id;e.tg=S.obj.find(o=>o.id===c.ob);e.st='tocar';goTo(e,e.tg,'j')}
function judge(e,c,sp){const M=MODELS[c.mi],p=price(c),v=value(c);let s=18;if(e.T.b.includes(M.b))s+=24;else s-=4;if(c.cu){s+=c.cu.sc*.55;if(e.T.c.includes(c.cu.con))s+=18}if(S.trend&&(S.trend.k===M.b||(c.cu&&S.trend.k===c.cu.con)))s+=18;s+=dexStar(c.mi)*2.5;
 s+=(c.cond-55)*.42+(1.02-p/v)*85+(c.cu?0:[6,2,-2,-7][ag_(c)]+(p>M.v?-45:0))+soft((R.env[c.ob]||0)*.55,24,42)+(e.mood-35)*.35;const sell=sellAll();s+=sell*(sp?1.2:.6);if(sp)s+=5+Math.sqrt(sp.sales)*2.1;if(S.sale>0)s+=14;if(sp&&sp.tr_==='smile')s+=7;if(S.war)s+=8;s+=(S.trust-50)*.14;s-=Math.max(0,S.area-1)*1.5;
 if(p>e.bud*1.15)return{ok:0,why:'予算オーバー…'};if(p>e.bud)s-=22;return{ok:Math.random()*100<cl(s,4,94),s,why:c.cond<55?pick(['ちょっとボロいかな','こわれそうで心配…']):!c.cu&&p>M.v?'新車より高いよ…？':p/v>1.08?'お高いなぁ…':e.T.b.includes(M.b)?'うーん、迷うなぁ':'好みとちがうかも'}}
function sellCar(e,c,sp,mul=1){const p=Math.max(1,Math.round(price(c)*mul)),op=sp?rollOpt(sp.sales):[],os=op.reduce((a,q)=>a+q.v,0),C=S.cust[e.k],o=S.obj.find(q=>q.id===c.ob),[x,y]=o?mid(o):[e.x,e.y];earn(p,'car');saleRec(c,p,sp&&sp.id);oldAdd(c,e.k);dexAdd(c);msAdd('sold');if(c.cond>=89.99)msAdd('good');if(os){earn(os,'opt');const h=HF();h.opn=(h.opn||0)+op.length;h.opv=(h.opv||0)+os;hS(sp.id,'on',op.length);hS(sp.id,'ov',os);S.cnt.opn=(S.cnt.opn||0)+op.length;S.cnt.opv=(S.cnt.opv||0)+os;msAdd('opt',op.length)}S.cars=S.cars.filter(q=>q!==c);S.cnt.sold++;const good=Math.round(6+(c.cond-40)*.16+(c.cu?c.cu.sc*.35:0)+(e.mood-30)*.2);
 C.n++;C.h+=Math.max(2,good);popAt(x,y,34,'coin',yen(p),'#ffe24a');if(os){const q=R.pop[R.pop.length-1];q.t2='+'+yen(os);q.life=2.3}combo(x,y);popAt(e.x,e.y,30,'heart','+'+Math.max(2,good),'#ff8ab0');addFans(1+(c.cond>=80?1+Math.sqrt(S.fans)*.07:0)+(c.cu?c.cu.sc/8:0)-(c.cond<40?2:0));S.rp+=1+S.rank;S.trust=cl(S.trust+(c.cond>=80?1.1*(1-S.trust/112):c.cond>=60?.2:-.3),0,100);if(S.war){const w=Math.max(1,Math.round(p*.03));pay(w,'claim')}if(Math.random()<risk(c))S.claims.push({id:S.nid++,k:e.k,mi:c.mi,col:c.col,cu:c.cu,cond:c.cond,ag:c.ag,p,w:ri(2,6),war:S.war});if(S.sale<=0)S.fever=Math.min(100,S.fever+9);
 const need=12+C.lv*C.lv*9;if(C.h>=need&&C.lv<9){C.h-=need;C.lv++;S.rp+=C.lv*4;addFans(C.lv*4);R.evq.push(()=>custUp(e.T,C))}
 note(`${e.T.n}が「${cname(c)}」を${yen(p)}で購入！（利益 ${(v=>(v<0?'−':'+')+yen(Math.abs(v)))(shopP(c,p))}）${os?`（${op.map(q=>q.n).join('・')} +${yen(os)}）`:''}`,'car');sfx('sell');e.bought=1;const g=gateI();R.traffic.push({ax:'i',x:g+1,l:0,sp:rnd(3.4,4),b:MODELS[c.mi].b,col:c.col,d:deco(c),hp:1});if(sp){const q=R.st[sp.id];if(q){q.cheer=1.2}}fillStands()}
function custTick(e,dt){if(e.cat)return catTick(e,dt);if(e.bt>0&&(e.bt-=dt)<=0)e.bub=null;if(e.cheer>0)e.cheer-=dt;
 if(e.path&&e.path.length){if(!step(e,dt,e.spd*(e.y>S.gd?2.4:e.st==='out'?1.6:1.15)))return;
  if(e.st==='in'){e.st='wait';e.t=.3;if(Math.random()<.35)say(e,pick(['こんにちは〜','いい店だね','車さがそう！','おじゃまします']))}else if(e.st==='out'){e.dead=1}
  else if(e.st==='toclaim'){e.st='claim';e.t=9;say(e,'責任者を出して！',3);R.evq.push(()=>claimModal(e))}
  else if(e.st==='tofac'){e.st='use';e.t=1.6}
  else if(e.st==='tocar'){e.st='view';e.t=1.5;say(e,pick(['ふむふむ','どれどれ','おっ！','ほほう…']),1.4);const q=Object.values(R.st).filter(r=>r.s.job==='sales'&&r.act==='idle'&&r.s.en>12).sort((a,b)=>b.s.sales-a.s.sales)[0];if(q){q.act='serve';q.cu=e;e.sp=q;goTo(q,e.tg,'i')}}return}
 e.t-=dt;
 if(e.st==='claim'){if(e.done||e.t<-20){e.st='wait';e.t=1}return}
 if(e.st==='deal'){if(e.dd||e.t<-20){e.car=0;e.tk=0;fr(e);e.st='wait';e.t=1.7}return}
 if(e.st==='wait'&&e.t<=0)next(e);
 else if(e.st==='use'&&e.t<=0){const o=e.tg,D=DEFS[o.k];if(S.obj.includes(o)){let u=D.use*lvm(o)+spotSum('mood');if(o.k==='kids'&&(e.k==='dad'||e.k==='mom'))u+=14*lvm(o);e.mood+=u;if(D.fee){const f=Math.max(1,Math.floor(feeOf(D,o.lv||1)+Math.random()));earn(f,'fee');popAt(e.x,e.y,28,'coin','+'+f,'#ffe24a')}else popAt(e.x,e.y,28,'heart','','#ff8ab0');if(o.k==='toilet')addFans(Math.floor(lvm(o)+Math.random()));if(Math.random()<.4)say(e,pick({vending:['ゴクゴク','冷えてる！'],bench:['ふぅ〜'],sofa:['ふかふか〜'],coffee:['いい香り！'],kids:['わーい！'],toilet:['ピカピカだ！'],gacha:['レア出た！'],cafe:['うまい！'],ramen:['うまい！！','おかわり！'],tv:['いけー！'],massage:['ごくらく〜'],slide:['ひゃっほー！'],ev:['充電完了！'],gas:['満タンで！'],sim:['ブォーン！'],mag:['へぇ〜']}[o.k]||['いいね！']))}e.st='wait';e.t=.3}
 else if(e.st==='view'){const c=S.cars.find(q=>q.id===e.car);if(!c||c.loc!=='stand'){e.car=0;fr(e);e.st='wait';e.t=.4;return}
  if(e.t>0)return;if(e.sp&&!e.sp.at&&e.t>-5)return;if(e.sp&&e.sp.at&&!e.tk){e.tk=1;e.t=1.5;say(e.sp,pick(['おすすめです！','いい車ですよ〜','試乗もどうぞ！','お買い得です！']),1.4);return}
  const s=e.sp&&e.sp.at?e.sp.s:null,r=judge(e,c,s);if(s)s.en=Math.max(0,s.en-(s.tr_==='tough'?5:9));
  if(!r.ok&&dealOn(e,c,s,r)){e.dl1=1;e.st='deal';e.t=0;S.dlw=weekNo();say(e,'うーん…',3);R.evq.push(()=>dealModal(e,c,s));return}
  if(r.ok){say(e,pick(['これください！','気に入った！','買います！','運命の車だ！']),1.8);e.cheer=1.6;sellCar(e,c,s)}else{say(e,r.why,1.6);e.mood-=3}e.car=0;e.tk=0;fr(e);e.st='wait';e.t=1.7}}
function fr(e){if(e.sp){const q=e.sp;q.cu=null;q.at=0;if(q.act==='serve'){q.act='idle';q.t=.8}e.sp=null}}
/* スタッフ */
function staffTick(r,dt){const s=r.s;if(r.bt>0&&(r.bt-=dt)<=0)r.bub=null;if(r.cheer>0)r.cheer-=dt;r.work=0;
 const P=S.proj&&S.proj.staff.includes(s.id);if(P&&r.act!=='dev'){if(r.cu)fr(r.cu);if(r.car)r.car=0;r.act='dev';r.at=0;const o=S.obj.find(q=>q.id===S.proj.ob),k=S.proj.staff.indexOf(s.id);goTo(r,o,k===1?'i':'j')}if(!P&&r.act==='dev'){r.act='idle';r.t=.5}
 const ar=r.path&&r.path.length?step(r,dt,2.9):true;
 if(r.act==='serve'){if(ar){r.at=1}if(!r.cu||r.cu.dead){r.act='idle';r.t=.5;r.at=0}return}
 if(r.act==='dev'){if(ar){r.at=1;r.work=1}return}
 if(r.act==='rest'){if(ar){if(!r.bub&&Math.random()<dt*.5)say(r,'すやすや…',1.5);const so=restAll();s.en+=dt*11*so;if(s.en>=s.enx){s.en=s.enx;r.act='idle';r.t=.3;say(r,'元気いっぱい！')}}return}
 if(r.act==='fix'){const c=S.cars.find(q=>q.id===r.car);if(!c||c.loc!=='fix'){r.act='idle';r.t=.2;r.car=0;return}if(!ar)return;r.work=1;const o=S.obj.find(q=>q.id===c.ob),v=(3.8+s.mech*.085)*fixMul()*lvm(o)*(DEFS[o.k].spd||1)*(s.tr_==='fast'?1.3:1);if(condLow(c)||!c.pt)c.cond=Math.min(100,c.cond+v*dt);else c.pt.p=Math.min(100,c.pt.p+v*1.7*paintMul()*dt);s.en-=dt*(s.tr_==='tough'?1.2:2.1);
  if(!condLow(c)&&(!c.pt||c.pt.p>=100)){const ptd=c.pt,up=c.cond-(c.c0||0);if(ptd){c.col=ptd.col;c.pt=null;S.cnt.pt=(S.cnt.pt||0)+1}const[x,y]=mid(o),pc=up<.5?0:Math.max(1,Math.round(MODELS[c.mi].sp[ag_(c)]*.1*(1-partAll())*(c.cond-(c.c0||0))/100));pay(pc,'part');hS(s.id,'fx');msAdd('fix');addCost(c,pc);popAt(x,y,36,'wrench',ptd?'塗装完了！':'整備完了！',ptd?'#ffc8f0':'#a8ecff');S.rp+=1;r.cheer=1;sfx('fix');c.loc='store';c.ob=0;c.want=0;if(c.svc)svcDone(c,o);r.car=0;r.act='idle';r.t=.4;fillStands()}
  else if(s.en<=0){r.car=0;r.act='idle';r.t=.1}return}
 // idle
 if(s.en<=0){r.act='rest';say(r,'おつかれ…');const o=S.obj.filter(q=>['sofa','bench','brk','massage'].includes(q.k));if(o.length)goTo(r,pick(o));return}
 if(!ar)return;r.t=(r.t||0)-dt;if(r.t>0)return;
 if(s.job==='mech'){const wk=c=>Object.values(R.st).filter(q=>q.car===c.id).length,c=S.cars.filter(q=>q.loc==='fix'&&wk(q)<2).sort((a,b)=>wk(a)-wk(b)||b.cond-a.cond)[0];if(c){r.act='fix';r.car=c.id;goTo(r,S.obj.find(o=>o.id===c.ob),wk(c)>1?'i':'j');if(Math.random()<.5)say(r,pick(['なおすぞ〜','まかせて！','腕がなるぜ']));return}}
 if(Math.random()<(s.job==='des'?.5:.22)){const n=(1+Math.floor(s.lv/4))*(s.tr_==='idea'?2:1);S.rp+=n;hS(s.id,'rp',n);popAt(r.x,r.y,30,'idea','+'+n,'#c8f0ff');if(Math.random()<.3)say(r,pick(['ひらめいた！','いいこと考えた','メモメモ…']))}
 s.en=Math.min(s.enx,s.en+3);r.t=rnd(2,4.5);if(Math.random()<.55){const o=s.job==='sales'?S.obj.filter(q=>q.k==='counter'):s.job==='des'?S.obj.filter(q=>q.k==='desk'||q.k==='paint'):s.job==='buy'?S.obj.filter(q=>q.k==='buydesk'||q.k==='mag'):S.obj.filter(q=>['tool','tire','parts','comp','robot'].includes(q.k));if(o.length&&Math.random()<.6)goTo(r,pick(o));else wander(r,s.job==='mech'?'fac':s.job==='sales'&&Math.random()<.5?'':'in')}}
/* カスタム開発 */
function startDev(c,con,plan,staff){const pits=S.obj.filter(o=>o.k==='pit'),pt=pits.find(o=>o.id===c.ob)||pits.find(o=>!S.cars.some(q=>q.ob===o.id))||pits[0],oc=S.cars.find(q=>q!==c&&q.ob===pt.id);if(oc){oc.loc='store';oc.ob=0}{const v=devCost(plan);pay(v,'dev');addCost(c,v)}c.loc='pit';c.ob=pt.id;c.want=0;S.proj={car:c.id,con,plan,staff,ob:pt.id,prog:0,pts:[0,0,0,0],bug:0,ev:0,t:0};fillStands();R.sig='';sfx('start')}
const devCost=p=>Math.round(PLANS[p].c*Math.pow(1.4,S.area));
function orb(r,k,n){R.orb.push({x:r.x,y:r.y,z:26,k,n,t:0,vx:rnd(-.25,.25)})}
function burst(s,kind){const p=S.proj,r=R.st[s.id],v=s[s.job],ok=Math.random()<cl(.5+v/300+s.en/400+(s.tr_==='idea'?.12:0),.4,.95);s.en=Math.max(0,s.en-30);if(!ok){p.bug+=3;return 0}const sum=p.pts.reduce((a,b)=>a+b,0),n=Math.max(4,Math.round((sum*.16+Math.pow(v,.75)*.7)*rnd(.7,1.3)*devMul()));p.pts[kind]+=n;for(let i=0;i<8;i++)R.orb.push({x:r?r.x:5,y:r?r.y:5,z:20+i*4,k:kind,n:1,t:-i*.06,vx:rnd(-1,1)});return n}
function devTick(dt){const p=S.proj;if(!p)return;const rs=p.staff.map(i=>R.st[i]).filter(r=>r&&r.at&&r.act==='dev');if(!rs.length)return;const c=S.cars.find(q=>q.id===p.car),C=CONS[p.con],cm=compat(p.con,MODELS[c.mi].b),PL=PLANS[p.plan];
 p.prog+=dt/PL.t;p.t-=dt;if(p.t<=0){p.t=.5;for(const r of rs){const s=r.s;if(s.en<=0&&Math.random()<.6)continue;s.en=Math.max(0,s.en-(s.tr_==='tough'?.6:1));if(Math.random()>.72)continue;if(Math.random()<.07){p.bug++;orb(r,4,1);continue}
   const jw={sales:[.5,.6,1.3,1.6],mech:[1.8,.5,1.3,.4],des:[.4,1.8,.6,1.2],buy:[.8,.6,1,1.6]}[s.job],w=jw.map((v,i)=>v*C.w[i]);let q=Math.random()*w.reduce((a,b)=>a+b,0),k=0;while((q-=w[k])>0&&k<3)k++;
   const n=Math.max(1,Math.round(Math.pow(s[s.job],.75)/4.4*PL.k*[.66,.84,1,1.3][cm]*devMul()*(1+.07*(S.cl[p.con]||0))*rnd(.6,1.4)+MODELS[c.mi].s[k]*.12));p.pts[k]+=n;orb(r,k,n)}sfx('orb')}
 if(p.ev<2&&p.prog>=[.35,.7][p.ev]){p.ev++;R.evq.push(()=>sparkModal())}
 if(p.prog>=1){finishDev()}}
const yearIx=()=>(S.y-1)+((S.m+8)%12)/12;
const devTarget=()=>{const y=Math.min(20,yearIx());return Math.max(185*Math.pow(1+y*.5,1.35)+Math.min(8,S.cnt.dev)*6,(S.tb||0)*.66)};
function finishDev(){const p=S.proj,c=S.cars.find(q=>q.id===p.car),M=MODELS[c.mi],cm=compat(p.con,M.b);S.rp+=p.bug*2+4;const tot=p.pts.reduce((a,b)=>a+b,0),x=tot/devTarget(),tr=S.trend&&(S.trend.k===M.b||S.trend.k===p.con);
 const sc=CRIT.map(()=>cl(Math.round(5.3+2.9*Math.log2(x)+(cm-1.6)*.8+(tr?.9:0)+rnd(-1,1)),1,10)),sum=sc.reduce((a,b)=>a+b,0);
 const key=p.con+M.b,nw=S.known[key]==null;S.known[key]=cm;S.cl[p.con]=Math.min(9,(S.cl[p.con]||0)+(cm>=2?1:.5));c.cu={con:p.con,sc:sum,pts:p.pts,n:CONS[p.con].n+M.n};c.cond=100;c.loc='store';c.ob=0;S.proj=null;S.cnt.dev++;HF().dev++;msAdd('dev');p.staff.forEach(i=>hS(i,'dv'));S.tb=Math.max(S.tb||0,tot);
 R.evq.push(()=>finishModal(c,p,sc,sum,cm,nw,tr));sfx('fan');R.sig=''}
function release(c){const s=c.cu.sc;if(s>=32)S.cnt.hall=(S.cnt.hall||0)+1;S.cnt.best=Math.max(S.cnt.best,s);const prev=S.works[0]&&Math.max(...S.works.map(w=>w.sc));S.works.unshift({n:c.cu.n,sc:s,mi:c.mi,col:c.col,con:c.cu.con,pts:c.cu.pts,y:S.y,m:S.m,tot:0});S.works.length=Math.min(30,S.works.length);
 const fg=Math.round(Math.max(1,(s-9)*.95)*Math.sqrt(1+S.fans/170)*(s>=32?1.6:1));addFans(fg);S.kit={w:0,base:Math.pow(s/40,2.1)*Math.pow(20+S.fans,.4)*21,h:[],tot:0,n:c.cu.n};fillStands();layout();return fg}
/* 時間 */
function weekEnd(){S.w++;staleWeek();repWeek();brWeek();duelWeek();svcWeek();autoPlan();if(S.cnt.sold>1&&Math.random()<.1)spawnCat();for(let q=0;q<(S.area>1?2:1)&&S.market.length<9;q++){S.market.push(lot1())}if(S.kit){const k=S.kit,tr=Math.pow(.8,k.w)*(k.w===0?.75:1)*rnd(.85,1.15),v=Math.max(1,Math.round(k.base*tr));k.h.push(v);k.tot+=v;k.w++;earn(v,'kit');const wk=S.works.find(x=>x.n===k.n);if(wk)wk.tot=k.tot;if(k.w>=8){note(`「${k.n}」の改造キットは合計${yen(k.tot)}の売上！`,'coin');S.kit=null}}
 if(S.sale>0&&--S.sale<=0){note('大売り出しが終わりました','flag');music()}if(S.ad&&--S.ad.w<=0){note('宣伝の効果が切れました','mega');S.ad=null}if(S.trend&&--S.trend.w<=0)S.trend=null;if(S.bf&&--S.bf.w<=0){note(`「${S.bf.n}」の効果が切れました`,'people');S.bf=null}
 if(S.camp&&--S.camp.w<=0){S.area=S.camp.a;S.camp=null;const nc=CUST.filter(c=>c.a===S.area),nm=MODELS.filter(m=>m.a===S.area);nc.forEach(c=>S.cust[c.k]={lv:1,h:0,n:0,v:0});addFans(25*Math.pow(S.area,2.2));market();R.evq.push(()=>areaModal(nc,nm))}
 claimWeek();reqWeek();fltWeek();if(S.cnt.sold>2&&Math.random()<.13&&canStock()&&!S.proj_)R.evq.push(()=>offerModal());
 if(S.w>4){S.w=1;monthEnd()}
 else if(!S.trend&&Math.random()<.14)newTrend();else if(Math.random()<.1)randEv();
 if((S.m===9||S.m===2)&&S.w===3)R.evq.push(()=>showModal());darkWeek();save()}
function newTrend(){const con=Math.random()<.6,ks=con?Object.keys(CONS):[...new Set(models().map(i=>MODELS[i].b))],k=pick(ks);S.trend={k,w:9,n:con?CONS[k].n:BODY[k].n};R.evq.push(()=>talk(SEC,`大変です！ 世の中で「${S.trend.n}」が大ブームになってます！ 今なら評価も売れ行きもアップしますよ！`,'流行情報'))}
function randEv(){const e=pick(['tv','gift','group','idea','kid']);if(e==='tv'){const f=8+Math.round(S.fans*.06);addFans(f);R.evq.push(()=>talk(SEC,`テレビの取材が来ました！ 人気が${f}人ふえましたよ！`,'できごと'))}
 if(e==='gift'){const n=8+S.rank*6;S.rp+=n;R.evq.push(()=>talk(SEC,`近所の方からお礼の手紙が届きました。みんなやる気が出て、研究ポイントが${n}ふえました！`,'できごと'))}
 if(e==='group'){for(let i=0;i<4;i++)setTimeout(()=>{if(S&&R)spawn()},i*500);note('団体のお客さんがやってきた！','people')}if(e==='idea'&&S.staff.length){const s=pick(S.staff),n=5+s.lv*3;S.rp+=n;note(`${s.n}が夢でひらめいた！ 研究+${n}`,'idea')}
 if(e==='kid'){addFans(3);note('小学生が社会科見学にきた！ 人気+3','people')}}
function monthEnd(){const up=upK();pay(up,'up');if(S.loan>0){const it=Math.max(1,Math.round(S.loan*.012));pay(it,'up');note(`融資の利息 ${yen(it)}を支払いました`,'bank')}if(!S.duel&&(S.y>1||S.m>=10)&&Math.random()<(GOALS[S.goal]&&GOALS[S.goal].t.includes('対決')?.45:.2)&&S.hist.length>2)duelOffer();const hl=half(),hend=hl.left===1,sal=hend?halfEnd():0;S.hist.push({l:S.m,i:S.mo.i,o:S.mo.o});if(S.hist.length>12)S.hist.shift();const d=S.mo.i-S.mo.o;note(`${S.m}月の収支 ${d>=0?'+':''}${yen(d)}（${sal?'給与 '+yen(sal):'維持費 '+yen(up)}）`,'coin');S.mo={i:0,o:0};
 const pm=S.m;S.m=S.m%12+1;msMonth();dmMonth();fltMonth();repMonth();hallMonth();if(half().left===1)R.evq.push(()=>payNotice());market();R.sig='';if(S.money<0){S.bust++;const ln=Math.round(300*Math.pow(1.65,S.area)+Math.abs(Math.min(0,S.money)));gain(ln,'loan');S.loan+=Math.round(ln);addFans(-S.fans*.1);R.evq.push(()=>talk(SEC,`社長、資金が底をつきました…。銀行にお願いして${yen(ln)}を借りましたが、人気が少し下がってしまいました。まずは安い車を整備して売りましょう！`,'ピンチ！'))}
 if(pm===3){yearEnd()}}
function yearEnd(){const y=S.y,mine=S.yr,wk=S.works.filter(w=>(w.y===y)),best=wk.sort((a,b)=>b.sc-a.sc)[0],q=yearRank();gain(q.pr);addFans((11-q.rk)*6*y*(1+q.lg*.3));let bp=0;if(best&&best.sc>=26){bp=best.sc*12*y;gain(bp);S.rp+=best.sc*2}
 S.lyr=mine;S.yr=0;S.gs=0;S.y++;awardEnd(y);R.evq.push(()=>yearModal(y,q,best,bp));if(q.up)R.evq.push(()=>lgModal(q));if(y===20&&S.clear!==20){S.clear=20;R.evq.push(()=>endModal())}}
function goalCheck(){const g=GOALS[S.goal];if(!g)return;const[a,b]=g.p();const ok=a>=b;if(ok){S.goal++;const r=g.r;if(r.m)gain(r.m);if(r.rp)S.rp+=r.rp;if(r.f)addFans(r.f);if(r.rank)S.rank=Math.max(S.rank,r.rank);if(r.fac)S.unl[r.fac]=1;R.evq.push(()=>goalModal(g,GOALS[S.goal]))}}
/* クレームと注文 */
function claimWeek(){for(const c of S.claims)c.w--;for(const c of S.claims.filter(c=>c.w<=0)){if(c.war){const f=Math.max(2,Math.round(c.p*.1));pay(f,'claim');HF().claim++;S.claims=S.claims.filter(q=>q!==c);S.trust=cl(S.trust+1,0,100);note(`${CUST.find(q=>q.k===c.k).n}の車が故障。保証で修理しました（${yen(f)}）`,'shield');continue}if(R.cs.some(e=>e.cl===c))continue;S.trust=cl(S.trust-3,0,100);HF().claim++;const e=spawn(c.k);e.plan=['claim'];e.cl=c;e.mood=0}}
function reqWeek(){for(const q of S.req)q.w--;const ex=S.req.filter(q=>q.w<=0);if(ex.length){S.req=S.req.filter(q=>q.w>0);ex.forEach(q=>note(`${CUST.find(c=>c.k===q.k).n}の注文は期限切れになった`,'order'))}
 if(S.cnt.sold>=2&&S.req.length<3&&Math.random()<.4){const k=custPick(),T=CUST.find(c=>c.k===k),bs=T.b.filter(b=>models().some(i=>MODELS[i].b===b)),cs=T.c.filter(c=>CONS[c].base||S.unl['con:'+c]),q={id:S.nid++,k,w:ri(8,13),cond:pick([60,75,90]),mul:1.35+Math.random()*.35};if(S.cnt.dev>1&&cs.length&&Math.random()<.45){q.con=pick(cs);q.sc=cl(Math.round(S.cnt.best*rnd(.4,.75)),8,30);q.mul+=.25}else if(bs.length)q.b=pick(bs);else return;if(q.b&&Math.random()<.4){q.col=pick(['白','黒','グレー','赤','青','水色','黄','緑','ピンク']);q.mul+=.15}S.req.push(q);if(!S.rq1){S.rq1=1;R.evq.push(()=>talk(SEC,`社長、${T.n}から「こんな車がほしい」と注文が来ました！ メニューの「注文」で条件を見られます。ふつうに売るより高く買ってくれますよ！`,'はじめての注文'))}else note(`${T.n}から注文が来た！`,'order')}}
const reqOk=(q,c)=>!c.svc&&c.loc!=='pit'&&!viewed(c)&&c.cond>=q.cond-.01&&!c.pt&&(!q.col||colN(c.col)===q.col)&&(!q.b||MODELS[c.mi].b===q.b)&&(!q.con||(c.cu&&c.cu.con===q.con&&c.cu.sc>=q.sc));
const reqPay=(q,c)=>Math.round(value(c)*q.mul);
function deliver(q,c){const v=reqPay(q,c),C=S.cust[q.k];earn(v,'req');saleRec(c,v);oldAdd(c,q.k);HF().req++;dexAdd(c);msAdd('sold');msAdd('req');if(c.cond>=89.99)msAdd('good');S.cars=S.cars.filter(x=>x!==c);S.req=S.req.filter(x=>x!==q);S.cnt.sold++;S.cnt.req=(S.cnt.req||0)+1;C.n++;C.h+=14;S.rp+=6+S.rank*3;S.trust=cl(S.trust+2.5,0,100);addFans(4+Math.sqrt(S.fans)*.35);const g=gateI();R.traffic.push({ax:'i',x:g+1,l:0,sp:3.6,b:MODELS[c.mi].b,col:c.col,d:deco(c)});fillStands();return v}
function tickSim(dt){R.t+=dt;S.wt+=dt;if(S.wt>=WEEK){S.wt-=WEEK;weekEnd()}
 for(const s of crew())if(!R.st[s.id]){const fz=s.job==='mech';R.st[s.id]={s,x:fz?S.sw+rnd(1,7):rnd(3,8),y:fz?6.5:3.5,path:[],act:'idle',t:rnd(.2,2),fl:false,bk:false}}for(const i in R.st)if(!S.staff.some(s=>s.id==i&&!s.br))delete R.st[i];
 for(const b of R.bq)if(b.t<=R.t&&!b.d){b.d=1;autoBuy(b.id)}if(R.bq.length>60)R.bq=R.bq.filter(b=>!b.d);
 R.spawnT-=dt;if(R.spawnT<=0){R.spawnT=WEEK/visitRate()*rnd(.6,1.4);if(R.cs.filter(e=>e.st!=='out').length<custMax())spawn()}
 for(const e of R.cs)custTick(e,dt);R.cs=R.cs.filter(e=>!e.dead);for(const i in R.st)staffTick(R.st[i],dt);devTick(dt);
 for(const p of R.pop)p.t+=dt;R.pop=R.pop.filter(p=>p.t<(p.life||1.6));for(const o of R.orb)o.t+=dt;R.orb=R.orb.filter(o=>o.t<1.1);
 if(Math.random()<dt*.28&&R.traffic.length<5){const ax=Math.random()<.7?'i':'j',l=Math.random()<.5?0:1;R.traffic.push({ax,l,x:l?(ax==='i'?S.gw:S.gd)+17:-15,sp:rnd(3.4,4.6),b:pick(['kei','compact','sedan','van','suv','truck','wagon']),col:colPick()})}
 for(const t of R.traffic){const d=t.l?-1:1;if(R.traffic.some(o=>o!==t&&o.ax===t.ax&&o.l===t.l&&(o.x-t.x)*d>0&&(o.x-t.x)*d<4))t.v=Math.max(0,(t.v||t.sp)-dt*9);else t.v=Math.min(t.sp,(t.v==null?t.sp:t.v)+dt*4);t.x+=d*t.v*dt}R.traffic=R.traffic.filter(t=>!(t.end!=null&&t.x>=t.end)&&t.x>-16&&t.x<(t.ax==='i'?S.gw:S.gd)+18);
 goalCheck()}
let live=false;
function save(){if(!S||!live)return;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function readSave(){try{const s=JSON.parse(localStorage.getItem(KEY));return s&&s.v===5?s:null}catch(e){return null}}
function migrate(){if(S.x7)return;const g0=S.goal;S.x7=1;S.nw7=1;S.gate=Math.floor(S.gw/2)-1;S.sw=S.gw;S.gw+=9;S.ex={shop:cl(Math.round((S.sw-10)/2),0,4),lot:cl(Math.round((S.gd-13)/2),0,4),fac:0};S.land=S.ex.shop+S.ex.lot;Object.assign(S,{br:[],duel:null,loan:0,svc:1,ab:{on:1,keep:Math.max(80,Math.round(S.money*.1)),cap:0,max:10,pref:'any',cond:'any'}});
 S.staff.forEach(s=>{if(s.buy==null)s.buy=ri(4,14)});const mv=S.obj.filter(o=>DEFS[o.k].z==='fac').sort((a,b)=>(b.k==='pit')-(a.k==='pit')||(b.k==='lift')-(a.k==='lift'));S.obj=S.obj.filter(o=>!mv.includes(o));if(S.gift||!mv.some(o=>o.k==='lift')){mv.push({id:S.nid++,k:'lift',f:0});delete S.gift}
 for(const o of mv){let ok=0;for(let j=0;j<WD-1&&!ok;j++)for(let i=S.sw;i<S.gw&&!ok;i++)for(const f of[0,1]){if(ok||(S.proj&&S.proj.ob===o.id&&f!==o.f&&0))continue;const[w,d]=fp2(o.k,f);if(j+d>WD-1&&o.k!=='pit')continue;if(!can(o.k,i,j,f)){o.i=i;o.j=j;o.f=f;S.obj.push(o);ok=1}}if(!ok){S.money+=DEFS[o.k].c;S.cars.forEach(c=>{if(c.ob===o.id){c.ob=0;c.loc='store'}})}}
 if(S.staff.length<maxStaff())S.staff.push(mkStaff('buy',14));const ni=GOALS.findIndex(g=>g.o===g0);S.goal=g0>=20?20:ni>=0?ni:0;if(S.clear)S.clear=10}
function resume(s){newRT();S=s;const old=!S.x6;if(old){Object.assign(S,{x6:1,claims:[],req:[],trust:50,pol:80,war:0})}S.cars.forEach(c=>{c.fix=0;if(old&&c.loc==='stand'&&c.cond<80){c.loc='store';c.ob=0}});S.staff.forEach(s=>{if(!s.tr_)s.tr_=pick(Object.keys(TRAITS))});
 if(old){let ok=0;for(let j=ID;j<S.gd&&!ok;j++)for(let i=0;i<S.gw&&!ok;i++)for(const f of[0,1])if(0)ok=1;if(!S.x7)S.gift=1}migrate();S.staff.forEach(s=>{if(s.jn==null)s.jn=absM();delete s.wage});if(S.ab.sal==null)S.ab.sal=1;if(!S.hf){newHalf();S.hf.mid=1;if(!S.nw7)S.nw9=1}layout();R.evq=[];if(!S.x8){Object.assign(S,{x8:1,dex:{},mc:{},mb:{},ms:null,msn:0,dl:1});for(const w of S.works)if(w.mi!=null&&!S.dex[w.mi])S.dex[w.mi]=1;newMs();R.evq.push(()=>talk(SEC,'新しいしくみがふえました！ 営業の接客の力が高いと、車といっしょに「オプション」が売れます。まよっているお客さんとの「商談チャンス」、毎月の「お題」、売った車がのる「車種図鑑」もありますよ。まねき猫を見かけたらタップしてくださいね！','アップデート'))}if(S.lg==null){lgInit();S.x10=1;R.evq.push(()=>talk(SEC,`3つお知らせです！ 業界ランキングが「地域→県内→地方→国内→世界」の5段階になりました。うちは「${LG[S.lg].n}」からのスタートです。それと、軽や軽トラ、ミニバンなどの実用車がよく売れるようになり、1台売れると追加注文も入ります。闇商人のレシピは、メニューの「レシピ帳」でいつでも見られますよ！`,'お知らせ'))}if(!S.x15){S.x15=1;oldSeed();R.evq.push(()=>talk(SEC,'新しいお楽しみがふえました！ 前に車を買ってくれたお客さんが、希望を3つ持って<b style="font-weight:400;color:#c8300f">乗り換え</b>に来ます。毎年3月には<b style="font-weight:400;color:#c8300f">年度末の表彰式</b>も開かれます。設備の「自慢の展示台」には、カスタムした作品を飾れますよ！','お知らせ'))}if(!S.x14){S.x14=1;R.evq.push(()=>talk(SEC,'経営に役立つしくみをふやしました！ 右上の所持金をタップすると「お金の見通し」が見られます。お任せ仕入れは赤字になる車を買わなくなり、年式や利益の条件もつけられます。売れ残りの自動値下げや、カスタム前の利益の見込みもありますよ！','お知らせ'))}if(!S.x13){S.x13=1;ageFix();R.evq.push(()=>talk(SEC,'車の値段を、実際の中古車相場をもとに見直しました！ 「ほぼ新車・5年もの・10年もの・かなり古い」の年式があり、それぞれ買う相場と売る相場がちがいます。整備で状態をよくすると、少し高く売れますよ。仕入れ画面の「相場表」で確かめられます！','お知らせ'))}if(!S.x12){S.x12=1;S.flt=null;S.fltc=0;R.evq.push(()=>talk(SEC,'整備工場で車の「塗装」ができるようになりました！ 車をタップして「塗装する」を選ぶだけです。色を指定した注文や、近所の会社からの「社用車」の依頼も届くようになりますよ！','お知らせ'))}if(!S.x11){S.x11=1;if(S.lg!=null)newRv();if(S.cnt.more){S.cnt.sold=Math.max(0,S.cnt.sold-S.cnt.more);S.cnt.more=0}R.evq.push(()=>talk(SEC,'お客さんの求める車がはっきりしました！ 来店の40%は軽自動車、45%はミニバンやSUVなどの実用車、15%が高級車やスポーツカー目当てです。ほしい種類が並んでいないと、そのまま帰ってしまいます。追加注文はなくなり、支店の利益はひかえめに、そのかわり進出や拡張の費用は安くなりました！','お知らせ'))}if(!S.hint){S.hint={};S.bf=null;S.dmH='';R.evq.push(()=>talk(SEC,'途中の目標で、とくに大変だったものの数をへらしました。それと、半期に1回「闇商人」が店に来るようになったみたいです…。相性のヒントや、ふしぎな道具を売ってくれるそうですよ！','お知らせ'))}if(!S.x9){S.x9=1;const n=mgMigrate();if(S.br.length)R.evq.push(()=>talk(SEC,`支店のしくみが新しくなりました！ 支店ごとに、その地域ならではの店長が着任しました。${n?`これまで店長をしていた${n}人は本店にもどってきました。利益が下がらないように、新しい店長はしっかり引き継ぎずみです。`:''}「営業・支店」→「支店」で会って、育ててあげてくださいね！`,'新しい店長'))}if(S.nw9){delete S.nw9;R.evq.push(()=>talk(SEC,`給与のしくみが「半期払い」に変わりました。4〜10月が前期、11〜3月が後期で、それぞれの終わりにまとめて支払います。同時に報告書もお見せしますね。今期の給与は合計${yen(dueAll())}の予定です（今月からの分だけ計算します）。`,'お知らせ'))}if(S.nw7){delete S.nw7;R.evq.push(()=>talk(SEC,'お店が大きく生まれ変わりました！ となりに「整備工場」ができて、ピットや工具はそちらへ引っ越しました。「仕入れ担当」が毎週車を買いつけてくれますし、車検や支店、ライバル対決も始まります！','大リニューアル'))}if(old)R.evq.push(()=>talk(SEC,'お店のしくみが新しくなりました！ 整備は「整備ピット」か「簡易リフト」で行い、その間は展示できません。整備不足の車はクレームのもとです。簡易リフトを1台プレゼントしますね！','お知らせ'))}
try{META_=JSON.parse(localStorage.getItem(META))||{}}catch(e){}
