/* ===== 経営の見通し・売れ残り・車種別の成績 ===== */
const upK=()=>Math.round(8+S.obj.length*.6+S.land*30*Math.pow(1.25,S.area));
const ownC=()=>S.cars.filter(c=>!c.svc);
const sgn=v=>`<span style="color:${v>=0?'#1f7a3a':'#c8300f'}">${v<0?'−':''}${yen(Math.abs(Math.round(v)))}</span>`;
// 1台あたりの平均利益（今期3台以上売れていれば実績、まだなら在庫の見込み）
function avgPf(){const h=HF(),q=ownC();return h.sold>=3?{v:h.gp/h.sold,t:'今期の実績'}:q.length?{v:q.reduce((a,c)=>a+shopP(c),0)/q.length,t:'在庫の見込み'}:{v:0,t:''}}
function outUI(){const h=half(),due=dueAll(),up=upK()*h.left,it=S.loan>0?Math.max(1,Math.round(S.loan*.012))*h.left:0,st=ownC().filter(c=>c.loc!=='pit').reduce((a,c)=>a+price(c)-warC(price(c)),0),base=S.money-due-up-it,a=avgPf(),H=HF(),oth=(H.i.svc||0)+(H.i.opt||0)+(H.i.fee||0)+(H.i.br||0)+(H.i.kit||0),fix=due+upK()*h.len,rest=fix-H.gp-oth,nd=a.v>0?Math.ceil(rest/a.v):0,tr=(x,y)=>`<tr><td>${x}</td><td style="text-align:right">${y}</td></tr>`;
 return`<h3 style="margin-top:0">給与日までの見通し（${h.end}）</h3><table>${tr('いまの所持金',yen(S.money))}${tr('給与（'+S.staff.length+'人）','−'+yen(due))}${tr(`維持費${it?'と利息':''}（あと${h.left}か月）`,'−'+yen(up+it))}${tr('<b>このまま何も売れないと</b>',sgn(base))}${tr('<b>いまの在庫が全部売れると</b>',sgn(base+st))}</table>${base+st<0?'<p class="nt cen" style="color:#c8300f">在庫を売り切っても足りません。仕入れや設備投資をひかえて、利益の出る車をふやしましょう。</p>':''}<div class="say" style="margin-top:8px">${face_(SEC,52)}<p>${rest<=0?`${h.n}は、もう給与と維持費ぶんをかせぎました！ ここからは全部もうけです。`:a.v>0?`${h.n}を黒字にするには、あと約${nd}台です。<br><small style="font-size:13px">必要なもうけ ${yen(rest)} ÷ 1台の平均利益 ${yen(a.v)}（${a.t}）</small>`:'平均の利益が出ていません。買値と値付けを見直しましょう。'}</p></div>`}
function mOut(){win({title:'お金の見通し',body:()=>outUI()+smUI(5)})}
// 車種ごとの成績
function smRec(c,p){S.sm=S.sm||{};const q=S.sm[c.mi]||(S.sm[c.mi]=[0,0]);q[0]++;q[1]+=Math.round(p-(c.cost||0));S.sa=S.sa||[[0,0],[0,0],[0,0],[0,0]];const a=S.sa[ag_(c)];a[0]++;a[1]+=Math.round(p-(c.cost||0))}
function smUI(n){const r=Object.entries(S.sm||{}).map(([i,q])=>({i:+i,n:q[0],v:q[1]/q[0]})).sort((a,b)=>b.v-a.v),row=(t,n,v)=>`<tr><td>${t}</td><td style="text-align:right">${n}台</td><td style="text-align:right">${sgn(v)}</td></tr>`;if(!r.length)return'<h3>もうかっている車</h3><p class="nt">車が売れると、車種と年式ごとの平均利益がここに出ます。</p>';
 return`<h3>もうかっている車（1台の平均利益）</h3><table>${(n?r.slice(0,n):r).map(q=>row(MODELS[q.i].n,q.n,q.v)).join('')}</table><h3>年式ごとの平均利益</h3><table>${S.sa.map((a,k)=>a[0]?row(AGN[k],a[0],a[1]/a[0]):'').join('')}</table>`}
// 売れ残り：展示した週を数え、設定がオンなら3週ごとに5%ずつ下げる（赤字になる値段にはしない）
function staleWeek(){for(const c of S.cars)if(c.loc==='stand'&&!c.svc){c.wd=(c.wd||0)+1;if(S.dn&&c.wd%3===0&&!viewed(c)&&c.mk>-.3){const q={...c,mk:Math.round((c.mk-.05)*100)/100};if(shopP(q)>=0)c.mk=q.mk}}}
const wdTx=c=>c.loc==='stand'&&c.wd?`<span style="${c.wd>=4?'color:#c8300f':''}">${c.wd}週目</span>`:'';
// カスタムの見込み
function cuEst(c,pl){return[15,22,30].map(sc=>{const q={...c,cond:100,cu:{sc}},p=Math.round(price(q));return`<tr><td>評価${sc}点</td><td style="text-align:right">${yen(p)}</td><td style="text-align:right">${pfTx(shopP(c,p,devCost(pl)))}</td></tr>`}).join('')}
