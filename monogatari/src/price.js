/* ===== 車の値段：モデル車の新車価格と、年式ごとの店頭相場（万円） ===== */
const AGN=['ほぼ新車','5年もの','10年もの','かなり古い'],AGT=['g','b','','p'],AGM=[84,64,45,26],AGW=[.15,.35,.33,.17];
// 車種:[新車, ほぼ新車, 5年, 10年, かなり古い]
const PRC={
 'ミニット':[125,100,60,40,20],'マメトラ':[130,115,85,60,30],'ハコマル':[150,125,80,50,25],'ノビノビ':[190,170,115,70,35],'にもつん':[180,160,115,70,35],
 'ヤマネコ':[162,150,110,65,30],'ラムネ':[170,140,95,55,25],'ミツバチ':[220,190,145,95,60],'ピリカ':[260,150,100,65,35],'やどかり':[320,290,220,160,100],
 'ポッケ':[210,180,125,70,30],'エコリス':[240,205,140,80,35],'ツバメ':[230,215,165,105,60],'シズカ':[300,260,180,100,45],'トコトコ':[270,240,165,90,40],'シラカバ':[420,370,250,130,60],
 'ファミーユ':[340,320,240,130,55],'ダンラン':[600,570,430,250,100],'ゴロー':[380,360,280,170,80],'ユキオー':[600,580,480,340,200],'ドカント':[430,410,330,230,130],'マウンテ':[1100,1000,750,480,250],
 'そよかぜ':[310,290,220,150,90],'ハヤテ':[340,320,250,170,100],'ロンド':[380,350,300,260,240],'たびまる':[900,820,620,420,250],'リュクス':[1500,1250,650,350,150],
 'ライデン':[3500,3200,2600,2000,1500],'フブキ':[2000,1900,1700,1300,950],'シネマ':[2500,2300,2000,1800,1700],'ロングラン':[2500,2200,1500,900,500],'オアシス':[2200,2000,1500,950,500],
 'スルタン':[5500,5200,4200,3200,2400],'ギンガ':[6500,6000,4500,3000,1800],'コメット':[12000,11500,10000,8500,7000]};
for(const m of MODELS){const p=PRC[m.n];m.v=p[0];m.sp=p.slice(1)}
// 仕入れの相場は店頭の何割か：新しいほど利幅がうすく、古いほど厚い
const BRT=[.8,.5,.5,.25],BRU=[.05,.18,.12,.2],BR0=[100,60,40,20];
// 買値を直接きめている車種
const BUYP={'ミニット':[80,30,20,5],'ハコマル':[95,40,25,7]};
const buyT=(mi,a)=>{const s=MODELS[mi].sp[a],q=BUYP[MODELS[mi].n];return q?q[a]:s*Math.min(a?.78:.9,BRT[a]+BRU[a]*Math.log10(s/BR0[a]))};
const rollAge=cond=>{const w=AGW.map((q,a)=>q*Math.exp(-Math.pow((cond-AGM[a])/16,2)));return wPick([0,1,2,3],a=>w[a])};
// お客さんの予算も、新しい相場にあわせる
for(const c of CUST)c.m=Math.round(c.m*(c.m<2000?.55:.9)/10)*10;
const agTag=c=>`<span class="tg ${AGT[c.ag]}">${AGN[c.ag]}</span>`;
function prcTable(mi,ag){const M=MODELS[mi];return`<table class="prc"><tr><td></td>${AGN.map((n,a)=>`<td style="text-align:right;${a===ag?'font-weight:bold;color:#c8300f':''}">${n}</td>`).join('')}</tr><tr><td>売る</td>${M.sp.map((v,a)=>`<td style="text-align:right;${a===ag?'font-weight:bold;color:#c8300f':''}">${v.toLocaleString()}</td>`).join('')}</tr><tr><td>買う</td>${M.sp.map((v,a)=>`<td style="text-align:right;${a===ag?'font-weight:bold;color:#c8300f':''}">${Math.round(buyT(mi,a)).toLocaleString()}</td>`).join('')}</tr></table>`}
function mPrice(){win({title:'相場表',body:()=>`<p class="nt">年式ごとのふつうの状態での相場です（万円）。整備で状態をよくすると、売る値段が少し上がります。</p>${models().map(i=>`<h3>${MODELS[i].n} <small style="font-size:13px">${BODY[MODELS[i].b].n}・新車 ${yen(MODELS[i].v)}</small></h3>${prcTable(i)}`).join('')}`})}
// 年式がなかったころのデータ：かかった費用で損をしない年式にする
function ageFix(){for(const c of[...S.cars,...(S.market||[])])if(c.ag==null){const k=c.cu||c.svc?1:[3,2,1,0].find(a=>MODELS[c.mi].sp[a]>=(c.cost||0))??0;c.ag=k}S.market=(S.market||[]).map(()=>lot1())}
// 1台の売上が下がったぶん、進出と拡張の費用も下げる
for(let i=1;i<AREAS.length;i++)AREAS[i].c=Math.round(AREAS[i].c*.65/50)*50;
for(const k in EXP)EXP[k].c=EXP[k].c.map(v=>Math.round(v*.7/50)*50);
/* ===== 買値と利益の表示 ===== */
// 店で売るときは、保証をつけていれば売値の3%もひく
const warC=p=>S.war?Math.max(1,Math.round(p*.03)):0;
const pft=(c,p,sub)=>Math.round(p-(c.cost||0)-(sub||0));
const shopP=(c,p,sub)=>pft(c,p==null?price(c):p,(sub||0)+warC(p==null?price(c):p));
const pfTx=v=>`<span style="white-space:nowrap;color:${v>=0?'#1f7a3a':'#c8300f'}">${v>=0?'利益 +':'赤字 −'}${yen(Math.abs(v))}</span>`;
// 買値と、あとからかけた費用（ex：部品・塗装・カスタム）
const costTx=c=>{const x=c.ex||0,b=(c.cost||0)-x;return c.ex==null?(c.cost?`買値と整備 ${yen(c.cost)}`:'買値 なし'):(b>0?`買値 ${yen(b)}`:'買値 なし')+(x?`＋整備など ${yen(x)}`:'')};
function addCost(c,v){c.cost=(c.cost||0)+v;if(c.ex!=null)c.ex=Math.max(0,c.ex+v)}
// 仕入れ前の見込み：いまの整備の基準まで直して店頭で売った場合
const fixTo=c=>Math.max(c.cond,S.pol||0),partC=(c,to)=>to-c.cond<.5?0:Math.max(1,Math.round(MODELS[c.mi].sp[ag_(c)]*.1*(1-partAll())*(to-c.cond)/100));
const estP=c=>Math.round(valAt(c,fixTo(c))*S.mk),estG=(c,buy)=>{const p=estP(c);return Math.round(p-buy-partC(c,fixTo(c))-warC(p))};
const pfMk=(c,d)=>`<small style="font-size:12px">${pfTx(shopP({...c,mk:cl(c.mk+d,-.5,1)}))}</small>`;
