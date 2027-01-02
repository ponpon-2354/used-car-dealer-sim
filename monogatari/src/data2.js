/* ===== 追加データ ===== */
const CX={race:'120',cute:'301',out:'230',fam:'311',retro:'212',wa:'213',shop:'330',fire:'131',wood:'230',resc:'221',lux:'013',idol:'203'};for(const k in CX)CONS[k].c+=CX[k];
// 並び: 軽 コンパクト セダン ミニバン SUV スポーツ オープン 軽トラ 旧車 スーパー キャンパー ワゴン 軽ハイト ピックアップ リムジン
Object.assign(CONS,{
 beach:{n:'ビーチ',d:{pat:'wave',pc:'#3ac0e8',roof:'#fff4dc',rack:1},w:[.8,1.3,1.2,1.1],c:'210231311023'+'230',rp:260},
 sweet:{n:'スイーツ',d:{pat:'dot',pc:'#fff4e0',roof:'#8a4a2a',stripe:'#ffb0c8'},w:[.4,1.6,1.1,1.5],c:'331200222122'+'310',rp:360},
 ninja:{n:'忍者',d:{pat:'zig',pc:'#c8302a',roof:'#1a1a24',low:1},w:[1.5,1.1,.5,1.5],c:'212133120301'+'121',rp:520},
 night:{n:'ナイト',d:{pat:'moon',pc:'#ffe27a',roof:'#1e2250',stripe:'#3a4ab0'},w:[.9,1.5,1.2,1.1],c:'112322323212'+'013',rp:680},
 cyber:{n:'サイバー',d:{pat:'line',pc:'#4af0e0',stripe:'#4af0e0',wing:1,low:1},w:[1.5,1.4,.7,1.4],c:'121023200311'+'012',rp:900},
 royal:{n:'ロイヤル',d:{gold:1,pat:'star',pc:'#f6c430',roof:'#6a1a3a',stripe:'#f6c430'},w:[.8,1.7,1.7,1.4],c:'003211213320'+'003',rp:1300}});
for(const m of[{n:'ハコマル',b:'tall',v:110,s:[2,2,5,2]},{n:'ノビノビ',b:'tall',v:180,s:[3,3,6,3],a:1},{n:'ドカント',b:'pickup',v:420,s:[7,4,4,6],a:2},{n:'ツバメ',b:'compact',v:560,s:[9,6,3,4],a:3},{n:'マウンテ',b:'pickup',v:980,s:[11,7,6,8],a:4},
 {n:'シラカバ',b:'wagon',v:1900,s:[11,10,15,8],a:5},{n:'ユキオー',b:'suv',v:3400,s:[20,12,16,12],a:6},{n:'フブキ',b:'sports',v:4200,s:[26,16,6,14],a:6},{n:'シネマ',b:'classic',v:6000,s:[10,30,12,24],a:7},{n:'ロングラン',b:'limo',v:7500,s:[12,22,34,20],a:7},
 {n:'オアシス',b:'camper',v:10000,s:[14,18,42,26],a:8},{n:'スルタン',b:'super',v:16000,s:[46,40,12,40],a:8,c:['#e8c050','#f4f4f0','#1e5a3a']},{n:'ギンガ',b:'open',v:24000,s:[44,54,22,50],a:9,c:['#3a3a8a','#aab2c2','#7a4ac0']},{n:'コメット',b:'super',v:36000,s:[70,58,20,60],a:9,c:['#aab2c2','#3ab4d8','#f4f4f0']},
 {n:'にもつん',b:'kvan',v:97,s:[2,1,4,3],c:['#f4f4f0','#c8ccd4','#7ec0e8']},{n:'エコリス',b:'compact',v:228,s:[4,4,6,3],a:2},{n:'ダンラン',b:'van',v:496,s:[5,5,11,4],a:3,c:['#f4f4f0','#2a2c38','#8a94a8','#6a3a4a']},{n:'ヤマネコ',b:'ksuv',v:155,s:[5,5,3,5],a:2,c:['#4a7a4a','#e8e4d0','#d8a030','#3a6ab0','#e0542e']},
 {n:'ラムネ',b:'kretro',v:131,s:[2,5,4,4],a:1,c:['#9ad8d0','#f0e6c8','#f4b0b8','#a8c8e8','#c84a3a']},{n:'ミツバチ',b:'kopen',v:200,s:[5,6,2,5],a:2,c:['#f4c430','#e23a2e','#f4f4f0','#2a6ab8','#4aa06a']},{n:'ピリカ',b:'kev',v:196,s:[4,5,4,8],a:3,c:['#8ae0c8','#f4f4f0','#f08a5a','#b8a0e8','#7ec0f0']},{n:'やどかり',b:'kcamp',v:374,s:[2,3,8,7],a:4,c:['#f4f0e0','#e8d8b0','#b8d0c0','#a8c0d8']}])MODELS.push(m);
CUST.push(
 {k:'wife',n:'主婦さん',l:L_('bob','#6a4a30','#5ab0a0',{skirt:1,bot:'#a86a4a'}),b:['tall','kei','van'],c:['cute','fam','sweet'],m:380,a:1},
 {k:'carp',n:'大工さん',l:L_('cap','#2a2028','#f0f0ea',{acc:'#3a5aa0',bot:'#3a4a7a',beard:1}),b:['pickup','truck'],c:['out','wood','resc'],m:900,a:3},
 {k:'ski',n:'スキーヤー',l:L_('cap','#5a3a24','#e84a6a',{acc:'#f4f4f4',bot:'#2a4a8a'}),b:['suv','wagon','pickup'],c:['out','beach','ninja'],m:7000,a:6},
 {k:'racer',n:'雪道レーサー',l:L_('spiky','#8ad0f0','#3a6ae0',{bot:'#f0f4fa'}),b:['sports','suv'],c:['race','ninja','fire'],m:9500,a:6},
 {k:'dir',n:'映画監督',l:L_('hat','#8a8a90','#6a4a3a',{acc:'#3a3440',gl:'#1a1820',beard:1}),b:['classic','camper'],c:['night','retro','idol'],m:13000,a:7},
 {k:'act',n:'大女優',l:L_('long','#f0c850','#d8284a',{skirt:1,bot:'#d8284a'}),b:['limo','open'],c:['royal','lux','night'],m:17000,a:7},
 {k:'prince',n:'王子さま',l:L_('part','#e8c060','#f8f8fa',{tie:'#f0c030',bot:'#f8f8fa'}),b:['super','limo'],c:['royal','lux','race'],m:38000,a:8},
 {k:'merch',n:'大商人',l:L_('hat','#3a2418','#8a4ac0',{acc:'#f0c030',beard:1,skin:'#c88a5a',bot:'#f0e0c0'}),b:['camper','pickup','suv'],c:['shop','royal','wa'],m:30000,a:8},
 {k:'alien',n:'宇宙人',l:L_('bald','#7ae07a','#7a5ae0',{skin:'#9af08a',bot:'#5a3ac0'}),b:['super','open','tall'],c:['cyber','night','cute'],m:80000,a:9},
 {k:'prof',n:'宇宙博士',l:L_('afro','#e8e8ee','#f4f8fc',{gl:'#3a6ad0',bot:'#8a94a8'}),b:['open','limo','camper'],c:['cyber','resc','sweet'],m:95000,a:9});
Object.assign(AREAS[2],{c:1200,w:8,f:400});Object.assign(AREAS[3],{c:4500,w:10,f:1300});Object.assign(AREAS[4],{c:14000,w:12,f:3200});Object.assign(AREAS[5],{c:34000,w:14,f:7000});Object.assign(AREAS[1],{c:350,w:5,f:80});
AREAS.push({n:'雪の国',c:90000,w:16,f:13000},{n:'映画の都',c:300000,w:20,f:24000},{n:'砂漠の王国',c:1000000,w:22,f:42000},{n:'宇宙基地',c:3000000,w:26,f:70000});
CATS.push('工場');const WD=7;
for(const k of['pit','lift','tire','tool'])Object.assign(DEFS[k],{z:'fac',cat:4});
Object.assign(DEFS,{
 hyper:{n:'ハイパーリフト',w:3,d:2,z:'fac',c:3500,t:'最新の整備設備。整備の速さ1.8倍',cat:4,bay:1,spd:1.8,rp:280},
 parts:{n:'部品棚',w:2,d:1,z:'fac',c:120,part:.1,t:'整備の部品代 -10%',cat:4},
 comp:{n:'エアコンプレッサー',w:1,d:1,z:'fac',c:160,fix:.06,t:'整備の速さ+6%',cat:4,rp:25},
 weld:{n:'溶接機',w:1,d:1,z:'fac',c:240,fix:.05,dev:.03,t:'整備の速さ+5%・カスタム+3%',cat:4,rp:50},
 diag:{n:'診断コンピューター',w:1,d:1,z:'fac',c:380,safe:.15,t:'故障を見のがさない。クレーム率 -15%',cat:4,rp:80},
 keep:{n:'2段式 車両ラック',w:3,d:2,z:'fac',c:420,keep:4,t:'保管できる車が4台ふえる',cat:4,rp:60},
 dyno:{n:'パワー測定機',w:3,d:2,z:'fac',c:900,dev:.07,t:'カスタムのポイント+7%',cat:4,rp:150},
 paint:{n:'塗装ブース',w:3,d:3,z:'fac',c:1600,dev:.1,t:'カスタムのポイント+10%。塗装も2倍の速さに',cat:4,rp:220},
 crane:{n:'ミニクレーン',w:2,d:2,z:'fac',c:2200,fix:.14,t:'整備の速さ+14%',cat:4,rp:240},
 robot:{n:'整備ロボアーム',w:2,d:1,z:'fac',c:7000,fix:.22,dev:.04,t:'整備の速さ+22%・カスタム+4%',cat:4,rp:480},
 front:{n:'車検受付カウンター',w:2,d:1,z:'in',c:200,svc:.3,t:'車検・修理の依頼がふえる',cat:2},
 buydesk:{n:'仕入れデスク',w:2,d:1,z:'in',c:260,buy:4,t:'仕入れ担当の能力+4',cat:2,rp:30},
 brk:{n:'休憩スペース',w:2,d:1,z:'any',c:130,rest:.35,t:'スタッフの回復が速くなる',cat:2},
 catalog:{n:'カタログ台',w:1,d:1,z:'in',c:90,sell:2,t:'商談の成功率アップ',cat:0},
 trial:{n:'試乗コーナー',w:3,d:2,z:'out',c:800,a:4,sell:6,t:'乗って納得。買う気アップ',cat:0,rp:140},
 tv:{n:'大型テレビ',w:2,d:1,z:'in',c:220,a:4,use:12,t:'レース中継で大盛り上がり',cat:1,rp:40},
 massage:{n:'マッサージチェア',w:1,d:1,z:'in',c:280,a:2,fee:4,use:15,t:'極楽気分で長居したくなる',cat:1,rp:65},
 slide:{n:'すべり台',w:2,d:2,z:'out',c:240,a:5,use:14,t:'子どもたちが集まる',cat:1,rp:45},
 ev:{n:'充電スタンド',w:1,d:1,z:'out',c:350,a:2,fee:7,use:8,t:'充電ついでに立ち寄る人がふえる',cat:1,rp:100},
 ramen:{n:'ラーメン屋台',w:2,d:2,z:'out',c:700,a:6,fee:14,use:22,t:'深夜まで行列ができる',cat:1,rp:170},
 gas:{n:'給油スタンド',w:3,d:2,z:'out',c:3000,a:4,fee:32,use:10,pull:.06,t:'大きな副収入になる',cat:1,rp:320},
 aqua:{n:'大きな水槽',w:2,d:1,z:'in',c:300,a:10,t:'まわりの魅力アップ',cat:3,rp:55},
 hall:{n:'自慢の展示台',w:3,d:2,z:'any',c:180,a:4,pull:.02,hl:1,t:'カスタムした作品を飾れる。評価が高いほど毎月ファンがふえる',cat:3},
 mascot:{n:'マスコット像',w:1,d:1,z:'any',c:400,a:7,pull:.05,t:'記念写真の人気スポット',cat:3,rp:90},
 pond:{n:'コイの池',w:2,d:2,z:'out',c:500,a:14,t:'まわりの魅力アップ',cat:3,rp:120},
 balloon:{n:'アドバルーン',w:1,d:1,z:'out',c:900,a:2,pull:.12,t:'遠くからでもよく見える',cat:3,rp:160},
 illum:{n:'イルミネーション',w:1,d:1,z:'out',c:650,a:11,t:'まわりの魅力アップ',cat:3,rp:200},
 garden2:{n:'シンボルガーデン',w:2,d:2,z:'any',c:1800,a:24,t:'広い範囲の魅力アップ',cat:3,rp:300},
 arch:{n:'歓迎アーチ',w:3,d:1,z:'out',c:4000,a:10,pull:.2,t:'来店客が大きく増える',cat:3,rp:400}});
SPOTS.push({k:'line',n:'量産ライン',s:['hyper','robot','crane'],t:'整備の速さ +40%',fix:.4},{k:'labo',n:'カスタム研究所',s:['paint','dyno','weld'],t:'カスタムのポイント +20%',dev:.2},{k:'office',n:'敏腕オフィス',s:['buydesk','front','brk'],t:'仕入れ能力 +5',buy:5},{k:'lounge',n:'極上ラウンジ',s:['massage','aqua','tv'],t:'気分アップ・商談アップ',mood:8,sell:4},{k:'yokocho',n:'グルメ横丁',s:['ramen','cafe','bench'],t:'来店客 +15%・利用料アップ',pull:.15,fee:.3},{k:'dream',n:'ゆめの遊園地',s:['slide','mascot','balloon'],t:'来店客 +20%',pull:.2},{k:'park',n:'四季の庭園',s:['pond','garden2','illum'],t:'店全体の魅力が大きくアップ',env:12},{k:'check',n:'安心の整備場',s:['diag','parts','comp'],t:'クレーム率 -15%',safe:.15});
RESE.splice(0,RESE.length,...[...Object.entries(CONS).filter(([,c])=>c.rp).map(([k,c])=>({t:'con',k,n:'改造テーマ「'+c.n+'」',rp:Math.round(c.rp*1.35)})),...Object.entries(DEFS).filter(([,d])=>d.rp).map(([k,d])=>({t:'fac',k,n:'設備「'+d.n+'」',rp:Math.round(d.rp*1.25)}))].sort((a,b)=>a.rp-b.rp));
ADS.push({n:'有名人とコラボ',c:9000,f:1200,p:1.3,w:7,r:6},{n:'世界中継CM',c:60000,f:4500,p:1.8,w:8,r:8});
JOBS.buy='仕入れ担当';JCOL.buy='#3f9a6a';
TRAIN.forEach((t,i)=>t.g.push(i===6?4:i>2?1:0));TRAIN.splice(3,0,{n:'中古車市場めぐり',c:30,g:[0,0,0,2]});TRAIN.splice(7,0,{n:'目利きの師匠に学ぶ',c:220,g:[2,2,2,5],r:3});TRAIN.push({n:'世界一周の修行',c:12000,g:[30,30,30,8],r:7});
// 3つのエリアの拡張
const EXP={shop:{n:'販売店',u:'横に2マス',c:[500,2600,14000,80000],r:[2,4,6,8]},lot:{n:'展示場',u:'奥行き2マス',c:[700,3600,20000,110000],r:[2,4,6,8]},fac:{n:'整備工場',u:'横に2マス',c:[600,3000,17000,95000],r:[2,3,5,7]}};
const BRC=[0,900,1500,2400,3800,5600,8000,11000,15000,20000];
// 支店：本店に入る週の利益の基本額と、グループ売上の倍率（規模の大きい地域ほど売上が大きい）
const BRP=[0,8,12,17,23,31,42,56,74,96],BRS=[0,10,14,20,35,70,150,300,600,1200];
const CHAP=['町の小さな中古車屋','評判の店','名店への道','全国にその名を','伝説の中古車屋'];
// 目標の並べ直し（idは旧データの引き継ぎ用）
{const o=GOALS.slice(),G=(t,p,r,h)=>({t,p,r,h});o.forEach((g,i)=>g.o=i);
 o[3].t='設備を4つ設置する';o[3].p=()=>[S.cnt.build,4];o[4].t='スタッフを6人にする';o[4].p=()=>[S.staff.length,6];o[4].h='「スタッフ」→「募集」で人をふやそう。整備士とリフトがふえると、いっぺんに何台もなおせるよ。';o[4].p=()=>[S.staff.length,5];o[4].t='スタッフを5人にする';
 o[2].p=()=>[S.cnt.dev,2];o[2].t='カスタム開発を2回完成させる';o[1].t='車を5台売る';o[1].p=()=>[S.cnt.sold,5];o[8].t='お客さんの種類を1つ、レベル4にする';o[8].p=()=>[Math.max(...Object.values(S.cust).map(c=>c.lv)),4];o[17].p=()=>[Math.floor(S.trust),80];o[17].t='信用を80にする';o[11].t='人気を2000人にする';o[11].p=()=>[S.fans,2000];o[9].p=()=>[+(S.cnt.show<=3),1];o[10].t='どれかのエリアを広げる';o[10].h='「店づくり」のいちばん下から、販売店・展示場・整備工場をそれぞれ広げられるよ。1回ごとにスタッフの定員も1人ふえる！';
 o[14].t='「世界の港」に進出する';o[14].p=()=>[S.area,5];o[14].h='あの「ライデン」も仕入れられるようになるらしい…！';o[15].r={m:20000,f:1000};
 const lv5=()=>Object.values(S.cust).filter(c=>c.lv>=5).length,bl=()=>(S.br||[]).reduce((a,b)=>a+b.lv,0),bb=()=>Math.max(0,...S.staff.map(s=>s.buy||0));
 const N=[o[0],o[1],o[2],o[3],G('車検・修理を5台こなす',()=>[S.cnt.svc||0,5],{m:60,rp:15},'お客さんの車を預かって整備すると、整備代がもらえるよ。ピットやリフトが空いていれば自動で進むからね。'),{...o[4],r:{m:120,rank:2}},o[5],o[6],
  G('お任せ仕入れで20台仕入れる',()=>[S.cnt.auto||0,20],{rp:30},'仕入れ担当がいると、毎週自動で車を仕入れてきてくれるよ。「仕入れ」→「お任せ」で条件を決められる！'),o[7],o[8],o[9],o[10],o[16],G('ライバルとの対決に1回勝つ',()=>[S.cnt.duel||0,1],{m:800,rp:40},'2年目から、ライバル店が売上勝負をいどんでくるよ。期間中は大売り出しをぶつけよう！'),{...o[11],r:{m:1500,rank:4}},
  o[12],o[17],G('仕入れ能力50の担当者を育てる',()=>[bb(),50],{rp:120},'能力50なら相場より3〜10%安く、週3台も仕入れてくるよ。研修も使って育てよう。'),o[13],o[18],G('支店を1つ出す',()=>[(S.br||[]).length,1],{rp:150,rank:6},'「営業・支店」から、進出した地域にお店を出せるよ。その地域ならではの店長が着任するよ。'),o[14],o[19],
  G('相性の組み合わせを20通り見つける',()=>[Object.keys(S.known).length,20],{rp:300},'いろいろな車とテーマを試してみよう。'),G('「雪の国」に進出する',()=>[+(S.area>=6),1],{m:30000,rank:7},'たくさんの人気と資金が必要だよ。'),G('相性スポットを5か所見つける',()=>[S.spots.length,5],{rp:400},'メニューの「レシピ帳」にヒントがあるよ。半期に1回来る闇商人から、答えを買うこともできる！'),G('殿堂入りを5作品出す',()=>[S.cnt.hall||0,5],{f:3000},'評価32点以上で殿堂入り。'),G('車検・修理を200台こなす',()=>[S.cnt.svc||0,200],{m:60000},'整備工場を広げてリフトをふやそう。'),G('支店のレベルを合計8にする',()=>[bl(),8],{m:80000,rank:8},'支店の改装には大金がかかるけど、毎週の利益がぐっとふえるよ。'),G('「映画の都」に進出する',()=>[+(S.area>=7),1],{rp:600},'大女優がリムジンを探しているらしい…。'),G('ライバルとの対決に3回勝つ',()=>[S.cnt.duel||0,3],{m:120000},'対決の前に在庫をしっかりためておこう。'),
  G('レベル5以上のお客さんを10種類にする',()=>[lv5(),10],{rp:800},'好みに合う車をそろえて、注文にもこたえよう。'),G('「砂漠の王国」に進出する',()=>[+(S.area>=8),1],{f:6000,rank:9},'王子さまは黄金の車がお好き。'),G('車を累計5000台売る',()=>[S.cnt.sold,5000],{m:500000},'実用車の追加注文も台数に入るよ。まだまだ売るよ！'),G('カーショーで8回優勝する',()=>[S.cnt.win||0,8],{rp:1000},'最高のカスタムカーで連覇をねらおう。'),G('人気を5万人にする',()=>[S.fans,50000],{rank:10},'世界中に名前が知れわたるころ…。'),G('「宇宙基地」に進出する',()=>[+(S.area>=9),1],{rp:1500},'ついに宇宙へ！？'),G('お金を100億円ためる',()=>[Math.floor(S.money/10000),100],{f:20000},'伝説の社長の仲間入り！')];
 N.splice(36,0,{...o[15],t:'国内ランキングで1位になる',p:()=>[+((S.lg||0)>=4),1],h:'「メニュー」→「ランキング」で順位が見られるよ。1位になるたびに、地域→県内→地方→国内→世界と舞台が大きくなる！',r:{m:3000000}});if(N.length!==40)console.log('goals',N.length);GOALS.splice(0,GOALS.length,...N)}

MODELS[14].b='khigh';MODELS[14].c=['#b8a0d8','#f4f4f0','#e88aa8','#5a8ad0','#3a3c4a'];
// 軽SUVの相性はSUVと同じ
// （ほかの軽も、似た形の車の相性をもとにする）
{const LIKE={ksuv:'suv',kvan:'truck',kretro:'classic',kopen:'open',kcamp:'camper',kev:'compact',khigh:'tall'};for(const k in CONS){const c=CONS[k];for(let i=c.c.length;i<BK.length;i++)c.c+=c.c[BK.indexOf(LIKE[BK[i]])]}
 const P={ksuv:['stu','camp','surf','wife'],kvan:['farm','carp','merch','wife'],kretro:['ol','grand','mom','art'],kopen:['ol','surf','run','stu'],kcamp:['camp','grand','dir'],kev:['mom','stu','prof','alien','ol'],khigh:['wife','mom','dad','alien']};for(const b in P)for(const c of CUST)if(P[b].includes(c.k))c.b.push(b)}
// 半期給与に合わせた相場
{const F=[1.7,1.6,1.45,1.25,1.15];for(const m of MODELS)m.v=Math.round(m.v*(F[m.a||0]||1)/5)*5;for(const c of CUST)c.m=Math.round(c.m*(F[c.a||0]||1)/10)*10}

// 本店の販売を主役にするための後半の金額調整（高級車・予算・進出・拡張・目標）
{const V={12:2400,18:750,19:980,20:2600,21:3000,22:3600,23:2800,24:5000,25:6500,26:9000};for(const i in V)MODELS[i].v=V[i];
 const B={ski:1400,racer:3600,dir:3800,act:4600,prince:6500,merch:3600,alien:9000,prof:9000};for(const c of CUST)if(B[c.k])c.m=B[c.k];
 [[4,12000],[5,26000],[6,40000],[7,60000],[8,90000],[9,130000]].forEach(([i,c])=>AREAS[i].c=c);
 EXP.shop.c=[500,2600,9000,24000];EXP.lot.c=[700,3600,12000,32000];EXP.fac.c=[600,3000,10000,28000];
 const M={'「世界の港」に進出する':3000,'車を累計300台売る':8000,'「雪の国」に進出する':8000,'車検・修理を200台こなす':10000,'支店のレベルを合計8にする':12000,'ライバルとの対決に3回勝つ':15000,'車を累計5000台売る':25000,'国内ランキングで1位になる':50000};for(const g of GOALS)if(M[g.t])g.r.m=M[g.t];
 const q=GOALS.find(g=>g.t==='車を累計5000台売る');q.t='車を累計1500台売る';q.p=()=>[S.cnt.sold,1500];q.h='まだまだ売るよ！';
 const w=GOALS.find(g=>g.t==='お金を100億円ためる');w.t='お金を30億円ためる';w.p=()=>[Math.floor(S.money/10000),30]}
