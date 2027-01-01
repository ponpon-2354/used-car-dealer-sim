/* ===== 品ぞろえと需要・規模別ランキング・レシピ帳 ===== */
// 車の種類：0実用車 1趣味の車 2高級車
const CLN=['実用車','趣味の車','高級車'],CLT=['g','b','p'],CL1=[6,7,8,10,15,16,17,18],CL0=[0,1,2,3,4,5,13,14,27,28,29,30];
const clsOf=mi=>CL0.includes(mi)?0:CL1.includes(mi)?1:2,clTag=mi=>`<span class="tg ${CLT[clsOf(mi)]}">${CLN[clsOf(mi)]}</span>`;
const CLW=[.58,.28,.14];
function wPick(a,w){let t=a.reduce((s,x)=>s+w(x),0)*Math.random();for(const x of a)if((t-=w(x))<=0)return x;return a[a.length-1]}
// 入荷する車：実用車が中心で、高級車は少しだけ
function wModel(only){const ms=models();let c=only;if(c==null)c=wPick([0,1,2].filter(k=>ms.some(i=>clsOf(i)===k)),k=>CLW[k]);let a=ms.filter(i=>clsOf(i)===c);if(!a.length)a=ms;if(c===2)a=a.slice(-5);return pick(a)}
// 来店するお客さん：ふだん使いの人が多い
const CUW=c=>['camp','surf','run','art','carp'].includes(c.k)?1.6:(c.a||0)>=4?.6:3;
const custPick=()=>wPick(CUST.filter(c=>S.cust[c.k]),CUW).k;
// 展示：種類のバランスがよくなるように並べる（VIPステージと黄金の展示台には高い車）
function standPick(o){const a=S.cars.filter(c=>c.loc==='store'&&!c.svc&&!needFix(c));if(!a.length)return null;const bp=(x,y)=>price(y)-price(x);if(o.k!=='stand')return a.sort(bp)[0];const on=[0,0,0];S.cars.forEach(c=>{if(c.loc==='stand')on[clsOf(c.mi)]++});const n=on[0]+on[1]+on[2]+1,ks=[0,1,2].filter(k=>a.some(c=>clsOf(c.mi)===k)).sort((x,y)=>(CLW[y]*n-on[y])-(CLW[x]*n-on[x]));return a.filter(c=>clsOf(c.mi)===ks[0]).sort(bp)[0]}
// 品ぞろえ：いろいろなタイプの車を並べるほど来店がふえる
const varN=()=>new Set(S.cars.filter(c=>c.loc==='stand').map(c=>MODELS[c.mi].b)).size,varP=()=>Math.min(.4,Math.max(0,varN()-2)*.04);
// 追加注文：実用車は同じ車をほしい人が多いので、1台売れるとまとめて注文が入る
const moreAvg=k=>[1,.4,0][k]*(S.area*.9+S.area*S.area*.08)*(.5+S.trust/200);
function moreSale(c,p,sp,x,y){if(c.cu||c.cond<60)return;const n=Math.floor(moreAvg(clsOf(c.mi))*rnd(.6,1.4)+Math.random());if(n<1)return;const b=buyers().sort((a,b)=>buyAb(b)-buyAb(a))[0],q=b?buyRange(buyAb(b)):[1.05,1.12],u=carBase(c)*(.4+.006*Math.max(60,c.cond))*(q[0]+q[1])/2*1.03,g=(p-u)*n;if(g<=0)return;
 earn(p*n,'more');pay(u*n,'buy');const h=HF();h.sold+=n;h.gp+=Math.round(g);h.mon=(h.mon||0)+n;S.cnt.sold+=n;S.cnt.more=(S.cnt.more||0)+n;if(sp){hS(sp.id,'sn',n);hS(sp.id,'v',p*n)}popAt(x,y,66,'car',`追加注文 ${n}台 +${yen(p*n)}`,'#a8ecff');R.pop[R.pop.length-1].life=2.3;note(`「${MODELS[c.mi].n}」に追加注文が${n}台！ +${yen(p*n)}`,'car')}
function mixUI(){const on=[0,0,0],al=[0,0,0];S.cars.filter(c=>!c.svc).forEach(c=>{al[clsOf(c.mi)]++;if(c.loc==='stand')on[clsOf(c.mi)]++});return`<h3 style="margin-top:0">品ぞろえ</h3><div class="ad">${CLN.map((n,k)=>`<span class="tg ${CLT[k]}">${n} 展示${on[k]}・在庫${al[k]}</span>`).join('')}</div><p class="nt">展示中の車のタイプ ${varN()}種類 → 来店客+${Math.round(varP()*100)}%（3種類目から1種類ごとに+4%、最大40%）<br>実用車は1台売れると同じ車の追加注文が入ります（いま平均${n1(moreAvg(0))}台、趣味の車は${n1(moreAvg(1))}台）。高級車は利益が大きいかわりに、買えるお客さんが少なめです。</p>`}
/* 業界ランキング：1位になると次の規模へ */
const LG=[
 {n:'地域',lo:2500,hi:30000,r:['カーランド風見','ミナト自販','まるやま商会','オートさくら','ピットイン石田','カーズ北斗','トップギア','大河モータース','ホイール太郎']},
 {n:'県内',lo:25000,hi:180000,r:['県北カーセンター','ひだまり自動車','やまびこオート','アサガオ自販','ロードサイド村上','カーパーク銀河','フレンド自動車','県央モーターズ','くるま市場キング']},
 {n:'地方',lo:150000,hi:900000,r:['東風オートグループ','すずらんモータース','みちしお自販','ブルーリーフ車両','オートプラザ大地','ヨツバ自動車販売','カーメイト連合会','北斗七星グループ','メガカー平野']},
 {n:'国内',lo:800000,hi:20000000,r:['日の出カーネット','オート桜前線','カーステーション和','全国くるま便','ダイチ自動車流通','ミライドライブ','スバヤイ自販','クルマニア本舗','ジパングモーター']},
 {n:'世界',lo:12000000,hi:180000000,r:['ユーロカー・ミュラー','パシフィック・ホイールズ','マハラジャ・モータース','オージーオート','ドラゴン汽車','ノルディック・カーズ','サンバ・アウトス','リバティ・オートモール','ワールドカー・エンパイア']}];
function newRv(){const L=LG[S.lg];S.rv=L.r.map((n,i)=>({n,v:Math.round(L.lo*Math.pow(L.hi/L.lo,i/8)*rnd(.9,1.1))}))}
// 以前のデータは、去年の売上にみあった規模から始める
function lgInit(){if(S.lg==null){S.lg=0;while(S.lg<4&&(S.lyr||0)>LG[S.lg].hi)S.lg++}if(!S.rv)newRv()}
const yrFrac=()=>(((S.m+8)%12)*4+S.w-1+S.wt/WEEK)/48;
function yearRank(){lgInit();const L=LG[S.lg],all=[...S.rv,{n:S.name,v:S.yr,me:1}].sort((a,b)=>b.v-a.v),rk=all.findIndex(q=>q.me)+1,pr=Math.round(L.hi*([0,.03,.015,.01][rk]||.002)),up=rk===1&&S.lg<4,lg=S.lg;S.lrk=rk;S.lgh=S.lgh||[];S.lgh.unshift({y:S.y,lg,rk,v:S.yr});S.lgh.length=Math.min(30,S.lgh.length);if(rk===1){S.cnt.top=1;if(lg===4)S.cnt.wtop=(S.cnt.wtop||0)+1}if(up){S.lg++;S.rp+=40*S.lg}newRv();return{all,rk,pr,up,lg}}
function mRank(){lgInit();win({title:'業界ランキング',body:()=>{const f=yrFrac(),L=LG[S.lg],all=[...S.rv.map(q=>({...q,v:q.v*f})),{n:S.name,v:S.yr,me:1}].sort((a,b)=>b.v-a.v),rk=all.findIndex(q=>q.me)+1,top=Math.max(...S.rv.map(q=>q.v));return`<div class="ad" style="gap:3px">${LG.map((l,i)=>`<span class="tg ${i<S.lg?'g':i===S.lg?'p':''}" style="${i>S.lg?'opacity:.55':''}">${i<S.lg?'✓ ':''}${l.n}</span>${i<4?'→':''}`).join('')}</div><div class="cen"><span class="nt">${S.y}年目 ${L.n}ランキング（いまの途中経過）</span><div class="huge">${rk}位</div></div><p class="nt cen">${S.lg<4?`年度末（3月末）に1位になると「${LG[S.lg+1].n}」へ進めます。`:'世界の頂点です。1位をめざしましょう！'}<br>1位の会社の年間売上は約${yen(top)}です。</p><table>${all.map((q,i)=>`<tr class="${q.me?'me':''}"><td>${i+1}位　${esc(q.n)}</td><td>${yen(q.v)}</td></tr>`).join('')}</table>${S.lgh&&S.lgh.length?`<h3>これまでの成績</h3><table>${S.lgh.map(q=>`<tr><td>${q.y}年目 ${LG[q.lg].n}</td><td>${q.rk}位　${yen(q.v)}</td></tr>`).join('')}</table>`:''}`}})}
function lgModal(q){sfx('fan');ban(LG[S.lg].n+'進出！');win({title:`${LG[q.lg].n}ナンバーワン！`,lock:1,body:`<div class="say">${face_(SEC,68)}<p>社長、ついに${LG[q.lg].n}で1位です！！ 来年度からは「${LG[S.lg].n}」のランキングで戦うことになりました！</p></div><div class="cen"><div class="ad">${ic('idea',16)} 研究+${40*S.lg}</div><p class="nt">次の相手は、1位の売上が約${yen(LG[S.lg].hi)}の強豪ぞろい。最初は下のほうからのスタートです。</p></div>`,foot:btn('のぞむところだ！',()=>close())})}
/* レシピ帳 */
const bestK=b=>Object.keys(CONS).filter(k=>S.known[k+b]===3&&(CONS[k].base||S.unl['con:'+k]));
function spotBody(){return`<p class="nt">決まった設備3つを4マス以内に集めると、店全体にうれしい効果が生まれます。見つけた数 ${S.spots.length}／${SPOTS.length}<br>半期に1回来る闇商人から、答えを買うこともできます。</p>`+[...SPOTS].sort((a,b)=>{const q=s=>S.spots.includes(s.k)?1:S.hint[s.k]?0:2;return q(a)-q(b)}).map(s=>{const g=S.spots.includes(s.k),h=S.hint[s.k],T=!g&&h?'button':'div';return`<${T} class="it" ${T==='button'?on(()=>spotInfo(s)):''}>${ic(g?'star':h?'map':'eye',30)}<div class="m">${g||h?s.n:'？？？'} ${g?'<span class="tg g">完成</span>':h?'<span class="tg p">レシピあり</span>':''}<small>${g||h?s.t:'ヒント：'+DEFS[s.s[0]].n+' と…'}</small>${g||h?s.s.map(k=>`<span class="tg ${!g&&S.obj.some(o=>o.k===k)?'g':''}">${!g&&S.obj.some(o=>o.k===k)?'✓':''}${DEFS[k].n}</span>`).join(''):''}</div></${T}>`}).join('')}
function comboBody(){const ms=models(),L=[];for(const k in CONS)for(const b of BK){const m=S.known[k+b];if(m>=2)L.push([m,k,b])}L.sort((a,b)=>b[0]-a[0]);return`<p class="nt">これまでにわかった、よい組み合わせです。闇商人から買った「相性◎の極秘メモ」もここに残ります。</p>`+(L.map(([m,k,b])=>{const mi=MODELS.map((_,i)=>i).filter(i=>MODELS[i].b===b),hv=mi.filter(i=>ms.includes(i)),i=hv[0]!=null?hv[0]:mi[0],st=S.cars.filter(c=>!c.cu&&!c.svc&&MODELS[c.mi].b===b).length;return`<div class="it">${carU({mi:i,col:(MODELS[i].c||CARCOL)[0],cu:{con:k}})}<div class="m">${CONS[k].n} × ${BODY[b].n}<small>${CONS[k].base||S.unl['con:'+k]?'':'テーマは未研究・'}車種：${hv.map(i=>MODELS[i].n).join('・')||'まだ仕入れできません'}${st?`<br><span style="color:#1f7a3a">在庫に${st}台あります</span>`:''}</small></div><div class="r big" style="color:${m===3?'#e8300f':'#1f7a3a'}">${CM[m]}</div></div>`}).join('')||'<p class="cen">まだありません。カスタム開発で試してみましょう。</p>')}
function mRecipe(t){let tab=typeof t==='number'?t:0;win({title:'レシピ帳',body:()=>`<div class="tabs">${['相性スポット','カスタムの相性'].map((n,i)=>`<button class="${i===tab?'on':''}" ${on(()=>{tab=i;redraw()})}>${n}</button>`).join('')}</div>`+(tab?comboBody():spotBody())})}
const mSpot=()=>mRecipe(0);
// 店づくりの画面に、買ったレシピの進み具合を出す
const recBar=()=>SPOTS.filter(s=>S.hint[s.k]&&!S.spots.includes(s.k)).map(s=>`<button class="it" ${on(()=>spotInfo(s))} style="background:#fff3fb;border-color:#e8a0c8">${ic('map',26)}<div class="m" style="font-size:15px">レシピ「${s.n}」<br>${s.s.map(k=>`<span class="tg ${S.obj.some(o=>o.k===k)?'g':''}">${S.obj.some(o=>o.k===k)?'✓':''}${DEFS[k].n}</span>`).join('')}</div></button>`).join('');
