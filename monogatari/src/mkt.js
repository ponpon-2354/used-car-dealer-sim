/* ===== 品ぞろえと需要・規模別ランキング・レシピ帳 ===== */
// 車の種類：0軽自動車 1実用車 2高級・スポーツ
const CLN=['軽自動車','実用車','高級・スポーツ'],CLT=['g','b','p'],CL0=[0,1,13,14,27,30,31,32,33,34],CL1=[2,3,4,5,6,15,16,17,18,19,28,29];
const clsOf=mi=>CL0.includes(mi)?0:CL1.includes(mi)?1:2,clTag=mi=>`<span class="tg ${CLT[clsOf(mi)]}">${CLN[clsOf(mi)]}</span>`;
// 来店客のほしい車の割合（入荷と展示もこの割合が基本）
const CLW=[.4,.45,.15];
function wPick(a,w){let t=a.reduce((s,x)=>s+w(x),0)*Math.random();for(const x of a)if((t-=w(x))<=0)return x;return a[a.length-1]}
// 入荷する車：実用車が中心で、高級車は少しだけ
function wModel(only){const ms=models();let c=only;if(c==null)c=wPick([0,1,2].filter(k=>ms.some(i=>clsOf(i)===k)),k=>CLW[k]);let a=ms.filter(i=>clsOf(i)===c);if(!a.length)a=ms;if(c===2)a=a.slice(-5);return pick(a)}
// 来店するお客さん：まず「何がほしいか」を決め、それに合う人が来る
const clsHas=()=>{const ms=models();return[0,1,2].filter(k=>ms.some(i=>clsOf(i)===k))};
const wantPick=()=>wPick(clsHas(),k=>CLW[k]);
const CUW=c=>(c.a||0)>=4?.7:1.5;
function custPick(w){const cs=CUST.filter(c=>S.cust[c.k]);if(w==null||w<0)return custPick(wantPick());const bs=new Set(models().filter(i=>clsOf(i)===w).map(i=>MODELS[i].b)),q=cs.filter(c=>c.b.some(b=>bs.has(b)));return wPick(q.length?q:cs,CUW).k}
const dmd=()=>S.dm||(S.dm={v:[0,0,0],x:[0,0,0]});
// 品ぞろえの評判（0〜1）：ほしい車がない客がつづくと下がり、来店と店内の人数がへる
const satF=()=>cl(1.15*(S.sat==null?1:S.sat)-.05,.1,1);
function satUp(k){if(k<0||!S.cars.some(c=>c.loc==='stand'))return;const ok=S.cars.some(c=>c.loc==='stand'&&clsOf(c.mi)===k);S.sat=(S.sat==null?1:S.sat)*.98+(ok?.02:0);if(!ok)S.trust=Math.max(0,S.trust-.08)}
// ほしい種類が1台も並んでいない：そのまま帰る
function noWant(e){if(!e.nw){e.nw=1;dmd().x[e.wt]++;say(e,[['軽はないのか…','軽自動車がほしいのに'],['ミニバンやSUVは…？','ふつうの車がないな'],['すごい車はないのか','スポーツカーは…？']][e.wt][ri(0,1)],2)}e.plan=[];e.st='wait';e.t=1.5}
function dmMonth(){const d=dmd(),k=d.x.indexOf(Math.max(...d.x));if(d.x[k]>=3)note(`「${CLN[k]}」がなくて帰ったお客さんが${d.x[k]}組いました`,'people');S.dm0=d;S.dm={v:[0,0,0],x:[0,0,0]}}
// 展示：種類のバランスがよくなるように並べる（VIPステージと黄金の展示台には高い車）
function standPick(o){const a=S.cars.filter(c=>c.loc==='store'&&!c.svc&&!c.hold&&!needFix(c));if(!a.length)return null;const bp=(x,y)=>price(y)-price(x);if(o.k!=='stand')return a.sort(bp)[0];const on=[0,0,0];S.cars.forEach(c=>{if(c.loc==='stand')on[clsOf(c.mi)]++});const n=on[0]+on[1]+on[2]+1,ks=[0,1,2].filter(k=>a.some(c=>clsOf(c.mi)===k)).sort((x,y)=>(CLW[y]*n-on[y])-(CLW[x]*n-on[x]));return a.filter(c=>clsOf(c.mi)===ks[0]).sort(bp)[0]}
// 品ぞろえ：いろいろなタイプの車を並べるほど来店がふえる
const varN=()=>new Set(S.cars.filter(c=>c.loc==='stand').map(c=>MODELS[c.mi].b)).size,varP=()=>Math.min(.4,Math.max(0,varN()-2)*.04);
function mixUI(){const on=[0,0,0],al=[0,0,0],d=dmd(),p=S.dm0||{v:[0,0,0],x:[0,0,0]};S.cars.filter(c=>!c.svc).forEach(c=>{al[clsOf(c.mi)]++;if(c.loc==='stand')on[clsOf(c.mi)]++});const has=clsHas(),t=has.reduce((a,k)=>a+CLW[k],0);return`<h3 style="margin-top:0">お客さんの求める車</h3><table><tr><td></td><td style="text-align:right">お客さん</td><td style="text-align:right">展示</td><td style="text-align:right">在庫</td><td>帰った客</td></tr>${CLN.map((n,k)=>`<tr><td><span class="tg ${CLT[k]}">${n}</span></td><td style="text-align:right">${has.includes(k)?Math.round(CLW[k]/t*100)+'%':'−'}</td><td style="text-align:right;${on[k]||!has.includes(k)?'':'color:#c8300f'}">${on[k]}台</td><td style="text-align:right">${al[k]}台</td><td style="${d.x[k]+p.x[k]?'color:#c8300f':''}">${d.x[k]+p.x[k]}組</td></tr>`).join('')}</table>${bar('評判',(S.sat==null?1:S.sat)*100,100,cc((S.sat==null?1:S.sat)*100-10))}<p class="nt">品ぞろえの評判により、来店は本来の<b>${Math.round(satF()*100)}%</b>です。ほしい種類が1台も並んでいないと、お客さんは帰ってしまい、評判が下がって来店がへります（「帰った客」は先月と今月の合計）。<br>展示中の車のタイプは${varN()}種類で、来店客+${Math.round(varP()*100)}%（3種類目から1種類ごとに+4%）</p>`}
/* 業界ランキング：1位になると次の規模へ */
const LG=[
 {n:'地域',lo:2500,hi:30000,r:['カーランド風見','ミナト自販','まるやま商会','オートさくら','ピットイン石田','カーズ北斗','トップギア','大河モータース','ホイール太郎']},
 {n:'県内',lo:25000,hi:180000,r:['県北カーセンター','ひだまり自動車','やまびこオート','アサガオ自販','ロードサイド村上','カーパーク銀河','フレンド自動車','県央モーターズ','くるま市場キング']},
 {n:'地方',lo:150000,hi:900000,r:['東風オートグループ','すずらんモータース','みちしお自販','ブルーリーフ車両','オートプラザ大地','ヨツバ自動車販売','カーメイト連合会','北斗七星グループ','メガカー平野']},
 {n:'国内',lo:800000,hi:15000000,r:['日の出カーネット','オート桜前線','カーステーション和','全国くるま便','ダイチ自動車流通','ミライドライブ','スバヤイ自販','クルマニア本舗','ジパングモーター']},
 {n:'世界',lo:8000000,hi:80000000,r:['ユーロカー・ミュラー','パシフィック・ホイールズ','マハラジャ・モータース','オージーオート','ドラゴン汽車','ノルディック・カーズ','サンバ・アウトス','リバティ・オートモール','ワールドカー・エンパイア']}];
function newRv(){const L=LG[S.lg];S.rv=L.r.map((n,i)=>({n,v:Math.round(L.lo*Math.pow(L.hi/L.lo,i/8)*rnd(.9,1.1))}))}
// 以前のデータは、去年の売上にみあった規模から始める
function lgInit(){if(S.lg==null){S.lg=0;while(S.lg<4&&(S.lyr||0)>LG[S.lg].hi)S.lg++}if(!S.rv)newRv()}
const yrFrac=()=>(((S.m+8)%12)*4+S.w-1+S.wt/WEEK)/48;
function yearRank(){lgInit();const L=LG[S.lg],all=[...S.rv,{n:S.name,v:S.yr+(S.gs||0),me:1}].sort((a,b)=>b.v-a.v),rk=all.findIndex(q=>q.me)+1,pr=Math.round([900,2500,6000,14000,30000][S.lg]*([0,1,.5,.35][rk]||.08)),up=rk===1&&S.lg<4,lg=S.lg;S.lrk=rk;S.lgh=S.lgh||[];S.lgh.unshift({y:S.y,lg,rk,v:S.yr+(S.gs||0)});S.lgh.length=Math.min(30,S.lgh.length);if(rk===1){S.cnt.top=1;if(lg===4)S.cnt.wtop=(S.cnt.wtop||0)+1}if(up){S.lg++;S.rp+=40*S.lg}newRv();return{all,rk,pr,up,lg}}
function mRank(){lgInit();win({title:'業界ランキング',body:()=>{const f=yrFrac(),L=LG[S.lg],all=[...S.rv.map(q=>({...q,v:q.v*f})),{n:S.name,v:S.yr+(S.gs||0),me:1}].sort((a,b)=>b.v-a.v),rk=all.findIndex(q=>q.me)+1,top=Math.max(...S.rv.map(q=>q.v));return`<div class="ad" style="gap:3px">${LG.map((l,i)=>`<span class="tg ${i<S.lg?'g':i===S.lg?'p':''}" style="${i>S.lg?'opacity:.55':''}">${i<S.lg?'✓ ':''}${l.n}</span>${i<4?'→':''}`).join('')}</div><div class="cen"><span class="nt">${S.y}年目 ${L.n}ランキング（いまの途中経過）</span><div class="huge">${rk}位</div></div><p class="nt cen">${S.lg<4?`年度末（3月末）に1位になると「${LG[S.lg+1].n}」へ進めます。`:'世界の頂点です。1位をめざしましょう！'}<br>1位の会社の年間売上は約${yen(top)}です。${S.br.length?`<br>順位は支店をふくむグループ売上できまります（本店 ${yen(S.yr)}・支店 ${yen(S.gs||0)}）。`:''}</p><table>${all.map((q,i)=>`<tr class="${q.me?'me':''}"><td>${i+1}位　${esc(q.n)}</td><td>${yen(q.v)}</td></tr>`).join('')}</table>${S.lgh&&S.lgh.length?`<h3>これまでの成績</h3><table>${S.lgh.map(q=>`<tr><td>${q.y}年目 ${LG[q.lg].n}</td><td>${q.rk}位　${yen(q.v)}</td></tr>`).join('')}</table>`:''}`}})}
function lgModal(q){sfx('fan');ban(LG[S.lg].n+'進出！');win({title:`${LG[q.lg].n}ナンバーワン！`,lock:1,body:`<div class="say">${face_(SEC,68)}<p>社長、ついに${LG[q.lg].n}で1位です！！ 来年度からは「${LG[S.lg].n}」のランキングで戦うことになりました！</p></div><div class="cen"><div class="ad">${ic('idea',16)} 研究+${40*S.lg}</div><p class="nt">次の相手は、1位の売上が約${yen(LG[S.lg].hi)}の強豪ぞろい。最初は下のほうからのスタートです。</p></div>`,foot:btn('のぞむところだ！',()=>close())})}
/* レシピ帳 */
const bestK=b=>Object.keys(CONS).filter(k=>S.known[k+b]===3&&(CONS[k].base||S.unl['con:'+k]));
function spotBody(){return`<p class="nt">決まった設備3つを4マス以内に集めると、店全体にうれしい効果が生まれます。見つけた数 ${S.spots.length}／${SPOTS.length}<br>半期に1回来る闇商人から、答えを買うこともできます。</p>`+[...SPOTS].sort((a,b)=>{const q=s=>S.spots.includes(s.k)?1:S.hint[s.k]?0:2;return q(a)-q(b)}).map(s=>{const g=S.spots.includes(s.k),h=S.hint[s.k],T=!g&&h?'button':'div';return`<${T} class="it" ${T==='button'?on(()=>spotInfo(s)):''}>${ic(g?'star':h?'map':'eye',30)}<div class="m">${g||h?s.n:'？？？'} ${g?'<span class="tg g">完成</span>':h?'<span class="tg p">レシピあり</span>':''}<small>${g||h?s.t:'ヒント：'+DEFS[s.s[0]].n+' と…'}</small>${g||h?s.s.map(k=>`<span class="tg ${!g&&S.obj.some(o=>o.k===k)?'g':''}">${!g&&S.obj.some(o=>o.k===k)?'✓':''}${DEFS[k].n}</span>`).join(''):''}</div></${T}>`}).join('')}
function comboBody(){const ms=models(),L=[];for(const k in CONS)for(const b of BK){const m=S.known[k+b];if(m>=2)L.push([m,k,b])}L.sort((a,b)=>b[0]-a[0]);return`<p class="nt">これまでにわかった、よい組み合わせです。闇商人から買った「相性◎の極秘メモ」もここに残ります。</p>`+(L.map(([m,k,b])=>{const mi=MODELS.map((_,i)=>i).filter(i=>MODELS[i].b===b),hv=mi.filter(i=>ms.includes(i)),i=hv[0]!=null?hv[0]:mi[0],st=S.cars.filter(c=>!c.cu&&!c.svc&&MODELS[c.mi].b===b).length;return`<div class="it">${carU({mi:i,col:(MODELS[i].c||CARCOL)[0],cu:{con:k}})}<div class="m">${CONS[k].n} × ${BODY[b].n}<small>${CONS[k].base||S.unl['con:'+k]?'':'テーマは未研究・'}車種：${hv.map(i=>MODELS[i].n).join('・')||'まだ仕入れできません'}${st?`<br><span style="color:#1f7a3a">在庫に${st}台あります</span>`:''}</small></div><div class="r big" style="color:${m===3?'#e8300f':'#1f7a3a'}">${CM[m]}</div></div>`}).join('')||'<p class="cen">まだありません。カスタム開発で試してみましょう。</p>')}
function mRecipe(t){let tab=typeof t==='number'?t:0;win({title:'レシピ帳',body:()=>`<div class="tabs">${['相性スポット','カスタムの相性'].map((n,i)=>`<button class="${i===tab?'on':''}" ${on(()=>{tab=i;redraw()})}>${n}</button>`).join('')}</div>`+(tab?comboBody():spotBody())})}
const mSpot=()=>mRecipe(0);
// 店づくりの画面に、買ったレシピの進み具合を出す
const recBar=()=>SPOTS.filter(s=>S.hint[s.k]&&!S.spots.includes(s.k)).map(s=>`<button class="it" ${on(()=>spotInfo(s))} style="background:#fff3fb;border-color:#e8a0c8">${ic('map',26)}<div class="m" style="font-size:15px">レシピ「${s.n}」<br>${s.s.map(k=>`<span class="tg ${S.obj.some(o=>o.k===k)?'g':''}">${S.obj.some(o=>o.k===k)?'✓':''}${DEFS[k].n}</span>`).join('')}</div></button>`).join('');
