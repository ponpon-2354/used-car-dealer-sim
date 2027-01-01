/* ===== 支店の店長（地域ごとの固有キャラ） ===== */
// job=得意分野  sk={n:名前, t:説明(段階), f:効果の種類, v:[3段階の値]}
const pc=v=>Math.round(v*100)+'%';
const MGR=[null,
 {n:'園田 ひまり',ti:'元保育士の店長',job:'sales',l:L_('tail','#c8783a','#ffb84a',{out:'apron',ribbon:1}),hi:'はじめまして、ひまりです！ 子どもたちと遊んでいたら、ママさんの知り合いが200人になっちゃいました！',q:['今日も元気にごあいさつ！','町じゅうがお友だちです！'],sk:{n:'口コミの輪',f:'mfan',v:[.5,1,1.8],t:v=>`毎週、本店の人気が上がる（いまなら+${Math.round(v*Math.sqrt(S.fans))}人）`}},
 {n:'浜口 リク',ti:'海育ちの整備バカ',job:'mech',l:L_('spiky','#f0c050','#2a8ac8',{skin:'#d89a68',bot:'#2a4a7a',out:'over'}),hi:'よう社長！ 潮風でサビた車なら百台は直してきたぜ。コツは本店のみんなにも教えてやるよ！',q:['サビ落としなら任せな！','波と工具が友だちさ'],sk:{n:'海風仕込みの整備術',f:'fix',v:[.08,.16,.28],t:v=>`本店の整備が${pc(v)}速くなる`}},
 {n:'神崎 レイ',ti:'伝説のトップ営業',job:'sales',l:L_('part','#2a2434','#3a3a5a',{out:'suit',tie:'#e8433a'}),hi:'神崎です。前の会社では「断られたことがない男」と呼ばれていました。数字でお見せしましょう。',q:['契約書はこちらです','今月も記録更新です'],sk:{n:'神話のトーク術',f:'sell',v:[2,4,7],t:v=>`本店の接客で車が売れやすくなる（+${v}）`}},
 {n:'西園寺 マリア',ti:'名車に目がない令嬢',job:'des',l:L_('long','#e8b850','#a83a6a',{skirt:1,bot:'#a83a6a'}),hi:'ごきげんよう。わたくし、3歳のころからクラシックカーの図鑑が愛読書ですの。本物はひと目でわかりますわ。',q:['まあ、すてきな曲線…','本物だけを並べますわ'],sk:{n:'本物を見ぬく目',f:'buy',v:[3,6,10],t:v=>`仕入れ担当の能力が+${v}`}},
 {n:'キャプテン・ロッソ',ti:'七つの海の元船長',job:'sales',l:L_('hat','#b8b8c0','#c83a2e',{out:'vest',acc:'#26304e',beard:1}),hi:'ワッハッハ！ 世界中の港にワシの友がおる。船いっぱいの客を連れてきてやろう！',q:['面舵いっぱーい！','良い風が吹いとる！'],sk:{n:'世界の友だち',f:'pull',v:[.1,.2,.35],t:v=>`本店の来店が${pc(v)}ふえる`}},
 {n:'雪村 シロ',ti:'雪道を知りつくす案内人',job:'mech',l:L_('bob','#dfe8f4','#5a8ad0',{out:'over',bot:'#3a5a90'}),hi:'…シロです。雪の日も、車が止まらないように。車検は…ていねいに、やります。',q:['…今日も、雪です','…点検、よし'],sk:{n:'ていねいな点検',f:'svc',v:[.12,.25,.4],t:v=>`本店に来る車検・修理がふえる（+${pc(v)}）`}},
 {n:'ジャック・スターン',ti:'映画の車をつくった男',job:'des',l:L_('afro','#3a2a3a','#6a3ac0',{gl:'#f0482a',bot:'#26202e'}),hi:'カメラ、回ってる？ 空飛ぶ車も、しゃべる車も、ぜんぶボクが作ったのさ。本店の開発も手伝うよ！',q:['カーット！ 最高だ！','主役は車さ！'],sk:{n:'銀幕のアイデア',f:'dev',v:[.1,.2,.35],t:v=>`カスタム開発の力が${pc(v)}アップ`}},
 {n:'ザイード',ti:'砂漠の大商人の息子',job:'sales',l:L_('hat','#2a1a18','#f0e0b8',{acc:'#fff8e8',skin:'#b87848',bot:'#f0e0b8',out:'plain',tie:'#d8a020'}),hi:'父は絨毯を、祖父はラクダを売りました。わたしは車です。もうけの秘密は、全部の支店に教えましょう。',q:['友よ、良い取引を','砂の数だけ売りましょう'],sk:{n:'大商人の教え',f:'ball',v:[.06,.12,.2],t:v=>`すべての支店の利益が${pc(v)}アップ`}},
 {n:'ゼータ9号',ti:'宇宙生まれの店長ロボ',job:'mech',l:{sp:'robot',top:'#4a5ae0',bot:'#2a3070'},hi:'ピピッ。ゼータ9号、起動シマシタ。地球ノ車、全型式ヲ記録ズミ。研究データヲ、本店ニ送信シマス。',q:['ピピッ、販売モード','宇宙モ、安全運転デ'],sk:{n:'銀河データベース',f:'mrp',v:[4,9,16],t:v=>`毎週、研究ポイント+${v}`}}];
const SKL=[5,15,30],mgTier=g=>SKL.filter(l=>g.lv>=l).length,mgOf=b=>MGR[b.a],mgAct=f=>(S.br||[]).reduce((a,b)=>{const M=mgOf(b);if(!b.mg||M.sk.f!==f)return a;const t=mgTier(b.mg);return a+(t?M.sk.v[t-1]:0)},0);
function newMg(a){const M=MGR[a],m=14+a*9,g={job:M.job,lv:1,tr:0,xp:0};for(const k of['sales','mech','des','buy'])g[k]=Math.round(k===M.job?m:m*.55);g.buy=Math.min(100,g.buy);return g}
const mgPow=g=>{const o=['sales','mech','des','buy'].reduce((a,k)=>a+(k===g.job?0:g[k]),0);return .45+Math.pow(g[g.job]*1.3+o*.6,.7)/70};
const brInc=b=>BRP[b.a]*Math.pow(b.lv,.8)*(b.mg?Math.pow(mgPow(b.mg),.7):.5)*(.6+S.trust/150)*(1+mgAct('ball'));
const mgC=g=>Math.round(lvC(g)*.7),mgTC=(b,k)=>Math.max(20,Math.round(BRC[b.a]*.03*k*Math.pow(1.13,b.mg.tr)));
const MTR=[['接客の特訓','sales',1],['整備の講習','mech',1],['美術館めぐり','des',1],['市場の視察','buy',1],['経営者合宿','all',3.2]];
function mgLevel(b){const g=b.mg,t=mgTier(g);g.lv++;lvUp(g);return mgTier(g)>t}
const mgNeed=g=>6+g.lv*2;
// 毎週の仕事と研修で経験がたまり、自然にもレベルが上がる
function mgExp(b,n){const g=b.mg;if(g.lv>=50)return;g.xp=(g.xp||0)+n;while(g.lv<50&&g.xp>=mgNeed(g)){g.xp-=mgNeed(g);const up=mgLevel(b),M=mgOf(b);if(up){if(live){ban('特技アップ！');sfx('fan')}note(`${M.n}がLv${g.lv}に！ 特技「${M.sk.n}」${'★'.repeat(mgTier(g))}`,'star')}else note(`${AREAS[b.a].n}支店の${M.n}がLv${g.lv}になった`,'shop')}}
function mgTrain(b,k){const g=b.mg;g.tr++;const n=7+Math.floor(b.a*1.3);for(const q of k==='all'?['sales','mech','des','buy']:[k])g[q]+=n;g.buy=Math.min(100,g.buy);mgExp(b,k==='all'?12:4);return n}
function mgWeek(){for(const b of S.br)mgExp(b,b.lv);const f=mgAct('mfan'),r=mgAct('mrp');if(f)addFans(Math.max(1,Math.round(Math.sqrt(S.fans)*f)));S.rp+=r}
// グループ売上（ランキング用）。本店に入るお金は利益の分だけ
const brSale=b=>brInc(b)*BRS[b.a];
// 以前のデータ：店長だったスタッフは本店へもどし、利益が下がらないところまで新しい店長を育てておく
function mgMigrate(){let n=0;for(const b of S.br){if(b.mg)continue;const m=S.staff.find(s=>s.id===b.m),old=m?.45+Math.pow(m.sales*1.3+m.buy+m.mech*.6+m.des*.4,.7)/70:0;b.mg=newMg(b.a);while(b.mg.lv<50&&mgPow(b.mg)<old)mgLevel(b);if(m)n++;delete b.m}S.staff.forEach(s=>{delete s.br});return n}
