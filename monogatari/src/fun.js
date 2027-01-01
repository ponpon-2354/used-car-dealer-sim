/* ===== オプション販売・商談・図鑑・お題・連続販売・まねき猫 ===== */
// 接客した営業の「接客」の能力で、つく確率と金額がきまる（3種類それぞれ別に判定）
const OPTS=[{k:'coat',n:'コーティング',a:5,b:30},{k:'ext',n:'延長保証',a:3,b:10},{k:'eq',n:'各種装備',a:2,b:25}];
const optP=v=>v<=20?.15:v<=35?.3:v<=50?.4:v<=70?.55:v<=90?.65:.7;
const optM=v=>cl(.1+(v-15)*.0108,.03,.95);
const optAt=(o,m)=>Math.round(o.a+(o.b-o.a)*cl(m,0,1));
const rollOpt=v=>OPTS.filter(()=>Math.random()<optP(v)).map(o=>({n:o.n,v:optAt(o,optM(v)+(Math.random()+Math.random()-1)*.28)}));
const avgInc=()=>{const h=S.hist.slice(-4);return h.length?h.reduce((a,q)=>a+q.i,0)/h.length:200};
const weekNo=()=>absM()*4+S.w;
/* 車種図鑑：売った台数で★がつき、その車種が売れやすくなる */
const DEXN=[1,5,15],DEXR=[5,10,25];
const dexStar=mi=>DEXN.filter(n=>(S.dex[mi]||0)>=n).length,dexAll=()=>MODELS.reduce((a,m,i)=>a+dexStar(i),0);
function dexAdd(c){const n=S.dex[c.mi]=(S.dex[c.mi]||0)+1,k=DEXN.indexOf(n);if(k<0)return;S.rp+=DEXR[k];note(`図鑑「${MODELS[c.mi].n}」が${'★'.repeat(k+1)}に！ 研究+${DEXR[k]}`,'star');
 const t=dexAll();if(t%10===0){const rp=20+t*2,f=Math.round(20+S.fans*.03);S.rp+=rp;addFans(f);R.evq.push(()=>{sfx('fan');ban('図鑑ボーナス！');talk(SEC,`車種図鑑の★が合計${t}個になりました！ 業界紙で紹介されて、人気が${f}人、研究ポイントが${rp}ふえましたよ！`,'図鑑ボーナス')})}}
/* 今月のお題 */
const MSD={sold:['車を売る','台',2],good:['状態90以上の車を売る','台',2],opt:['オプションをつける','件',1],svc:['車検・修理をする','台',1],fix:['車を整備する','台',3],req:['注文の車を納品する','件',1],dev:['カスタムカーを完成させる','台',1]};
function newMs(){const bay=S.obj.some(o=>DEFS[o.k].bay)&&crew().some(s=>s.job==='mech'),ok={sold:1,good:S.cnt.sold>3&&bay,opt:crew().some(s=>s.job==='sales'),svc:S.svc&&bay&&S.cnt.sold>3,fix:bay,req:S.req.length>0,dev:S.cnt.dev>0&&!S.proj},ks=Object.keys(MSD).filter(k=>ok[k]&&!(S.ms&&S.ms.k===k)),k=S.ms?pick(ks):'sold',n=k==='req'||k==='dev'?1:Math.max(MSD[k][2],Math.round((S.mb[k]||0)*1.12+.3)),x=1+Math.min(5,S.msn||0)*.2;
 S.ms={k,n,v:0,m:Math.round(Math.max(20,avgInc()*.06)*x),rp:Math.round((6+S.rank*4)*x)}}
const msT=()=>`${MSD[S.ms.k][0]} ${Math.min(S.ms.v,S.ms.n)}/${S.ms.n}${MSD[S.ms.k][1]}`;
function msAdd(k,n=1){S.mc[k]=(S.mc[k]||0)+n;const q=S.ms;if(!q||q.k!==k||q.ok)return;q.v+=n;if(q.v>=q.n){q.ok=1;S.msn=(S.msn||0)+1;S.cnt.ms=(S.cnt.ms||0)+1;gain(q.m);S.rp+=q.rp;if(live){ban('お題達成！');sfx('fan')}note(`今月のお題を達成！ ${yen(q.m)}と研究+${q.rp}${S.msn>1?`（${S.msn}か月連続）`:''}`,'flag')}}
function msMonth(){if(S.ms&&!S.ms.ok)S.msn=0;for(const k in MSD)S.mb[k]=S.mb[k]==null?(S.mc[k]||0):(S.mb[k]+(S.mc[k]||0))/2;S.mc={};newMs();note(`今月のお題「${MSD[S.ms.k][0]}」${S.ms.n}${MSD[S.ms.k][1]}`,'flag')}
/* 連続販売 */
function combo(x,y){R.cb=R.t-(R.cbT==null?-99:R.cbT)<3.2?(R.cb||1)+1:1;R.cbT=R.t;const n=R.cb;S.cnt.cb=Math.max(S.cnt.cb||1,n);if(n<2)return;S.rp+=Math.min(10,n);if(S.sale<=0)S.fever=Math.min(100,S.fever+Math.min(10,n*2));popAt(x,y,50,'fire',n+'連続販売！','#ffb06a');if(n>=3&&live)sfx('lv');if(n>=5&&live)ban(n+'連続販売！')}
/* まねき猫 */
const CATL={sp:'cat',hair:'#f8f4ea',top:'#d8322c'};
function spawnCat(){if(R.cs.some(e=>e.cat))return;const g=gateI();R.cs.push({cat:1,k:'cat',T:{n:'まねき猫',l:CATL},look_:CATL,x:-8,y:S.gd+.5,path:[[g+1.5,S.gd+.5],[g+1.5,S.gd-.5]],n:5,spd:1.7,mood:30,seen:{},plan:[]});if(live)sfx('ok');note('まねき猫がやってきた！ タップするといいことが…','star')}
function catTick(e,dt){if(e.bt>0&&(e.bt-=dt)<=0)e.bub=null;if(e.cheer>0){e.cheer-=dt;return}if(!step(e,dt,e.spd))return;if(e.bye){e.dead=1;return}if(e.n-->0&&!e.got){wander(e,'out');if(Math.random()<.6)say(e,pick(['にゃ〜ん','ごろごろ…','にゃっ！']))}else{const g=gateI();e.bye=1;goTile(e,g+1,S.gd-1);e.path.push([g+1.5,S.gd+.5],[S.gw+8,S.gd+.5]);e.look=null}}
function catTap(e){if(e.got)return say(e,'にゃ〜ん');e.got=1;e.cheer=1.5;say(e,'にゃにゃーん！',2);S.cnt.cat=(S.cnt.cat||0)+1;sfx('fan');const k=ri(0,S.sale>0?2:3);if(k===0){const v=Math.round(Math.max(15,avgInc()*.05));gain(v);popAt(e.x,e.y,34,'coin','+'+yen(v),'#ffe24a')}else if(k===1){const n=10+S.rank*6;S.rp+=n;popAt(e.x,e.y,34,'idea','研究+'+n,'#c8f0ff')}else if(k===2){const n=Math.round(6+S.fans*.02);addFans(n);popAt(e.x,e.y,34,'heart','人気+'+n,'#ff8ab0')}else{S.fever=Math.min(100,S.fever+35);popAt(e.x,e.y,34,'fire','売り出し+35%','#ffb06a')}}
/* 商談チャンス：迷っているお客さんの気持ちを読んで、ひと押しする */
const DLN=['値段','車の状態','乗り心地','決め手','色'],DLQ=[['いい車なんだけど、もう少しだけ安ければなぁ…','お財布と相談しないと…。うーん、あとちょっと…'],['長く乗りたいんだけど、すぐにこわれたりしない？','前に買った車が故障ばかりでね…。この車は大丈夫？'],['見た目は好きなんだけど、運転しやすいのかな？','毎日乗るものだから、座った感じが気になるなぁ…'],['ほかの店の車ともまよっていて、なかなか決められない…','いいとは思うんだよ。でも、なんというか、あと一歩…']],
 DLA=[['8%値引きする','もうけは減るが、だれにでもそこそこ効く','coin'],['整備の記録を見せる','車の状態がいいほど説得力がある','wrench'],['試乗してもらう','乗れば良さがわかるはず','car'],['熱意でおすすめする','営業の接客の力がものをいう','fire'],['好きな色に塗って納車','色さえ合えば決まりそうなときに','star']];
const dealP=(a,need,c,s)=>cl((a===need?(a===4?.72:.6):a===0?.36:.14)+Math.min(.28,Math.sqrt(s.sales)*(a===3?.026:.018))+(a===1?(c.cond-75)*.004:0)+(s.tr_==='smile'?.05:0),.08,.96);
const dealOn=(e,c,s,r)=>live&&S.dl!==0&&s&&r.s!=null&&!e.dl1&&weekNo()-(S.dlw==null?-99:S.dlw)>=4&&S.cnt.sold>0&&Math.random()<.7;
function dealDo(e,c,s,a,need){const ok=Math.random()<dealP(a,need,c,s);if(ok){if(a===4){const v=paintC(c);pay(v,'part');addCost(c,v);c.col=palC(e.wc);S.cnt.pt=(S.cnt.pt||0)+1}say(e,pick(['よし、買った！','その言葉を待ってた！','決めました！']),2);e.cheer=1.6;S.cnt.deal=(S.cnt.deal||0)+1;if(a===need){S.rp+=3+S.rank*2;S.cust[e.k].h+=6}sellCar(e,c,s,a===0?.92:1)}else{say(e,'また考えます…',2);e.mood-=3}e.dd=1;return ok}
