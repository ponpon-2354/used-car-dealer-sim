/* ===== 設備の改良：効果の計算・表示・まとめて改良 ===== */
// kまではそのまま、そこから先はゆるやかにmへ近づく（改良がムダにならない）
function soft(x,k,m){return x<=k?x:k+(m-k)*(1-Math.exp(-(x-k)/(m-k)))}
const lvF=l=>1+.25*(l-1),n1=v=>String(+v.toFixed(1)),p1=v=>n1(v*100)+'%';
const isSt=k=>k==='stand'||k==='vip'||k==='gold';
const safeAll=()=>soft(sumDef('safe')+spotSum('safe'),.45,.85),partAll=()=>soft(sumDef('part'),.4,.75),sellAll=()=>soft(sumDef('sell'),12,26)+spotSum('sell'),pullEq=()=>soft(sumDef('pull'),1.8,3.4);
const restAll=()=>1+.5*Math.max(0,...S.obj.filter(o=>o.k==='sofa').map(lvm))+soft(sumDef('rest'),2,4);
const buyEq=()=>soft(S.obj.filter(o=>o.k==='buydesk').reduce((a,o)=>a+4*lvm(o),0),8,26);
const feeOf=(D,l)=>D.fee*lvF(l)*(1+spotSum('fee'))*Math.pow(1.25,S.area);
// [効果の名前, Lvでの値, 表示のしかた, 店全体の表示]
const EFF={
 bay:['この場所の整備の速さ',(k,l)=>lvF(l)*(DEFS[k].spd||1),p1,()=>`工具などこみ ${p1(fixMul())}`],
 keep:['保管できる台数',(k,l)=>DEFS[k].keep*lvF(l),v=>'+'+n1(v)+'台',()=>`上限 ${capS()}台（いま${stock()}台）`],
 fix:['整備の速さ',(k,l)=>DEFS[k].fix*lvF(l),v=>'+'+p1(v),()=>p1(fixMul())],
 dev:['カスタムのポイント',(k,l)=>DEFS[k].dev*lvF(l),v=>'+'+p1(v),()=>p1(devMul())],
 hl:['展示台のファン（毎月）',(k,l)=>lvF(l)*100,v=>Math.round(v)+'%',()=>'+'+Math.round(hallAll())+'人'],
 pull:['来店客',(k,l)=>DEFS[k].pull*lvF(l),v=>'+'+p1(v),()=>`+${p1(pullEq()+spotSum('pull'))}`],
 sell:['商談の売れやすさ',(k,l)=>DEFS[k].sell*lvF(l),v=>'+'+n1(v),()=>'+'+n1(sellAll())],
 safe:['クレーム率',(k,l)=>DEFS[k].safe*lvF(l),v=>'-'+p1(v),()=>'-'+p1(safeAll())],
 part:['整備の部品代',(k,l)=>DEFS[k].part*lvF(l),v=>'-'+p1(v),()=>'-'+p1(partAll())],
 svc:['車検・修理の依頼',(k,l)=>DEFS[k].svc*lvF(l),v=>'+'+p1(v),()=>'+'+p1(sumDef('svc')+mgAct('svc'))],
 buyd:['仕入れ担当の能力',(k,l)=>4*lvF(l),v=>'+'+n1(v),()=>'+'+n1(buyEq()+spotSum('buy'))],
 pnt:['塗装の速さ',(k,l)=>1+lvF(l),v=>n1(v)+'倍',()=>n1(paintMul())+'倍'],
 rest:['スタッフの回復',(k,l)=>(k==='sofa'?.5:DEFS[k].rest)*lvF(l),v=>'+'+p1(v),()=>p1(restAll())],
 a:['魅力',(k,l)=>(DEFS[k].a||0)*lvF(l)+(isSt(k)?(l-1)*3:0),v=>'+'+n1(v),null],
 use:['お客さんの気分',(k,l)=>DEFS[k].use*lvF(l),v=>'+'+n1(v),null],
 fam:['家族連れはさらに',(k,l)=>14*lvF(l),v=>'+'+n1(v),null],
 fan:['1回使うごとの人気',(k,l)=>lvF(l),v=>'+'+n1(v)+'人',null],
 fee:['利用料（1回）',(k,l)=>feeOf(DEFS[k],l),v=>v<100?n1(v)+'万円':yen(v),null]};
const effK=k=>{const D=DEFS[k];return Object.keys(EFF).filter(e=>e==='buyd'?k==='buydesk':e==='pnt'?k==='paint':e==='rest'?D.rest||k==='sofa':e==='fam'?k==='kids':e==='fan'?k==='toilet':e==='a'?D.a||isSt(k):D[e])};
const ownK=k=>S.obj.filter(o=>o.k===k);
// 改良の費用
const upL=(k,l)=>Math.round(Math.max(30,DEFS[k].c)*.35*Math.pow(l,1.1)),upC=o=>upL(o.k,o.lv||1);
function effTable(k,l){const mx=l>=5;return`<table class="ef"><tr><td>効果</td><td>いま</td>${mx?'':'<td>改良後</td>'}</tr>${effK(k).map(e=>{const[n,f,t]=EFF[e];return`<tr><td>${n}</td><td><b>${t(f(k,l))}</b></td>${mx?'':`<td style="color:#1f7a3a">${t(f(k,l+1))}</td>`}</tr>`}).join('')}</table>`}
const shopTot=k=>{const q=effK(k).filter(e=>EFF[e][3]);return q.length?`<p class="nt">${q.map(e=>`店全体の${EFF[e][0].replace('この場所の','')}：<b>${EFF[e][3]()}</b>`).join('<br>')}</p>`:''};
// 同じ種類の合計（一覧用）
const kindTot=k=>{const os=ownK(k);return effK(k).filter(e=>!['bay','pnt','use','fee','fam','fan','rest'].includes(e)||(e==='rest'&&k!=='sofa')).slice(0,2).map(e=>{const[n,f,t]=EFF[e];return e==='a'&&effK(k).length>1?'':`${n} 合計${t(os.reduce((a,o)=>a+f(k,o.lv||1),0))}`}).filter(Boolean).join('・')};
const upUI=o=>{const l=o.lv||1,n=ownK(o.k).length;return`<div class="ad"><span class="tg g">Lv${l}</span>${l>=5?'<span class="tg p">最大レベル</span>':btn(`改良する ${yen(upC(o))}`,()=>buyAs('inv',upC(o),()=>{o.lv=l+1;layout();sfx('lv');const[x,y]=mid(o);popAt(x,y,34,'star','Lv'+o.lv+'！','#ffe14a');redraw()}),'sm')}${n>1?btn(`まとめて改良（${n}個）`,()=>upAll(o.k),'y sm'):''}</div>${effTable(o.k,l)}${shopTot(o.k)}`};
// まとめて改良：レベルの低いものから順に、目標のレベルまで
function upPlan(k,to){const a=ownK(k).map(o=>({o,l:o.lv||1})),st=[];for(;;){const q=a.filter(x=>x.l<to).sort((x,y)=>x.l-y.l)[0];if(!q)break;st.push([q.o,upL(k,q.l)]);q.l++}return st}
function upDo(st){let n=0,c=0;const hit=new Set();for(const[o,v]of st){if(S.money-c<v)break;c+=v;o.lv=(o.lv||1)+1;n++;hit.add(o)}if(!n)return 0;pay(c,'inv');layout();sfx('fan');ban('まとめて改良！');for(const o of hit){const[x,y]=mid(o);popAt(x,y,34,'star','Lv'+o.lv+'！','#ffe14a')}toast(`${hit.size}個を改良した（${yen(c)}）`,'build');return n}
const lvDist=k=>[1,2,3,4,5].map(l=>[l,ownK(k).filter(o=>(o.lv||1)===l).length]).filter(q=>q[1]).map(([l,n])=>`<span class="tg ${l>=5?'p':'g'}">Lv${l}×${n}</span>`).join('');
function upAll(k){win({title:'まとめて改良',body:()=>{const os=ownK(k),mn=Math.min(5,...os.map(o=>o.lv||1)),ks=effK(k);if(!os.length)return'<p class="cen">まだ置いていません</p>';return`<div class="say" style="align-items:center">${objU(k)}<p>${DEFS[k].n} ${os.length}個<br>${lvDist(k)}</p></div>${shopTot(k)}${mn>=5?'<p class="cen">すべて最大レベルです！</p>':`<h3>どこまで改良する？</h3>${[2,3,4,5].filter(l=>l>mn).map(l=>{const st=upPlan(k,l),c=st.reduce((a,q)=>a+q[1],0),ok=S.money>=c,cnt=new Set(st.map(q=>q[0])).size;return`<button class="it" ${ok?on(()=>{upDo(st);redraw()}):'disabled'}><div class="m">全部Lv${l}にする<small>${cnt}個を改良<br>${ks.slice(0,3).map(e=>{const[n,f,t]=EFF[e];return`${n} ${t(f(k,mn))}→${t(f(k,l))}`}).join('<br>')}</small></div><div class="r">${yen(c)}${ok?'':'<small>お金が足りません</small>'}</div></button>`}).join('')}${S.money<upPlan(k,5).reduce((a,q)=>a+q[1],0)?`<div class="ad">${btn('買えるぶんだけ改良する',()=>{const st=upPlan(k,5);let c=0,n=0;for(const q of st){if(S.money-c<q[1])break;c+=q[1];n++}if(!n)return cant('お金が足りません！');ask(`レベルの低いものから順に、${n}回分（${yen(c)}）改良しますか？ 残りは${yen(S.money-c)}になります。`,()=>{upDo(st);redraw()})},'w')}</div>`:''}<p class="nt">→の数字は1個あたりの効果です。</p>`}`}})}
function upList(){win({title:'設備の改良',body:()=>{const ks=[...new Set(S.obj.map(o=>o.k))].sort((a,b)=>DEFS[a].cat-DEFS[b].cat);return`<p class="nt">種類ごとに、まとめて改良できます。所持金 ${yen(S.money)}</p>`+ks.map(k=>{const mn=Math.min(...ownK(k).map(o=>o.lv||1)),c=mn<5?upPlan(k,mn+1).reduce((a,q)=>a+q[1],0):0;return`<button class="it" ${on(()=>upAll(k))}>${objU(k)}<div class="m">${DEFS[k].n}<small>${kindTot(k)}</small>${lvDist(k)}</div><div class="r">${c?`${yen(c)}<small>全部Lv${mn+1}に</small>`:'<small>最大</small>'}</div></button>`}).join('')}})}
const eqAll=()=>`<h3>お店の効果（設備・相性・店長の合計）</h3><table>${[['整備の速さ',EFF.fix[3]()],['カスタムのポイント',EFF.dev[3]()],['来店客',EFF.pull[3]()],['商談の売れやすさ',EFF.sell[3]()],['クレーム率',EFF.safe[3]()],['整備の部品代',EFF.part[3]()],['車検・修理の依頼',EFF.svc[3]()],['仕入れ担当の能力',EFF.buyd[3]()],['スタッフの回復',EFF.rest[3]()],['保管できる台数',capS()+'台']].map(([a,b])=>`<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</table>`;
