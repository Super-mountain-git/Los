/* Los! 독일어 — 화면: 홈 · 프리톡 · 연습 · 챌린지 · 프로필 · 설정 */
'use strict';
const ACT={};
const TABS=[['home','홈',I.home],['talk','프리톡',I.talk],['prac','연습',I.prac],['chal','챌린지',I.chal],['me','프로필',I.prof]];
let route='home',sub=null,wq={q:'',f:'all',lim:60},tcat='all',ttab='rec',tchip='trend',pmode='voc',chTab='c',popId=null,scrolledCur=false,tmode='chat';
const {G:GRAM,MP}=window.LOS_GRAMMAR;

function nav(){
 const h=TABS.map(([k,n,ic])=>`<a href="#${k}" class="tab${route===k||(k==='me'&&(route==='set'||route==='fr'))?' on':''}">${ic}<span>${n}</span></a>`).join('');
 $('#tabs').innerHTML=h;
 $('#side').innerHTML=`<div class="logo"><i>Los</i>Los!</div>${h}<a href="#set" class="tab${route==='set'?' on':''}">${I.gear}<span>설정</span></a><div class="flame">${I.fire}<span>${streak()}</span></div>`;
 const fl=`<button class="flame big" data-act="gochal" aria-label="연속 학습 ${streak()}일">${I.fire}<span>${streak()}</span></button>`;
 let top;
 if(route==='home'){
  top=`<div class="tbar"><button class="cchip" data-act="course" aria-label="코스 선택"><span class="flag">🇩🇪</span><b>${S.set.lv} 코스</b><span class="mu">▾</span></button><div></div>${fl}</div>`;
 }else{
  const T={talk:'프리톡',prac:'연습',chal:'챌린지',me:'프로필',set:'설정',fr:sub?'친구와 비교':'친구'}[route];
  const right=route==='talk'?`<div class="row" style="gap:8px"><button class="rbtn" data-act="thist" aria-label="대화 기록">${I.hist}</button><button class="rbtn" data-act="tfavs" aria-label="즐겨찾기">${I.heartf}</button></div>`:route==='me'?`<a class="rbtn" href="#set" aria-label="설정">${I.gear}</a>`:route==='set'?`<a class="rbtn" href="#me" aria-label="프로필로">${I.x}</a>`:fl;
  top=`<div class="tbar big"><div class="ttl">${T}</div><div></div>${right}</div>`;
 }
 $('#top').innerHTML=top;
 $('#fab').innerHTML=I.bot;$('#fab').hidden=route!=='home';$('#calfab').innerHTML=I.cal;$('#calfab').hidden=route!=='home';
}
function go(){
 if(!ACC)return;
 closeSheet();
 const h=location.hash.slice(1);route=[...TABS.map(t=>t[0]),'set','fr'].includes(h)?h:'home';sub=null;scrolledCur=false;popId=null;render();window.scrollTo(0,0);
}
addEventListener('hashchange',go);
function render(){
 if(!ACC||!W.length)return;
 nav();
 $('#view').innerHTML=({home:vCourse,talk:vTalk,prac:vPrac,chal:vChal,me:vProfile,set:vSettings,fr:vFriends})[route]();
 paintSync();
 if(route==='home')afterCourse();
}

/* ---------- 홈 (코스) ---------- */
const OFF=[0,-70,-95,-60,0,70,95,60];
const LIC=[I.chat,I.book,I.mic,I.apply];
function vCourse(){
 const lv=S.set.lv,Ls=LORDER[lv],cur=curLesson(lv),dn=Ls.filter(lesDone).length;
 if(!Ls.length)return '<div class="empty">레슨을 준비 중이에요.</div>';
 const open=popId==='none'?null:popId?LESS[popId]:cur;
 let path='';
 for(const u of UNITS[lv]){
  path+=`<div class="udiv" data-u="${u.ci}"><span>${u.lab||'유닛 '+u.no}<b>${esc(CH[u.ci].ko)}</b></span></div>`;
  u.ls.forEach((L,i)=>{
   const d=lesDone(L),isCur=L===cur,r=S.les[L.id];
   path+=`<div class="nrow k${i%LIC.length}" style="transform:translateX(${OFF[i%OFF.length]}px)">${isCur?`<div class="nbub">${esc(L.title)}</div>`:''}<button class="cnode${d?' done':isCur?' cur':' todo'}" id="n-${L.id.replace('.','-')}" data-act="nodepop" data-id="${L.id}" aria-label="${esc(L.title)}">${d?I.check:L.test?'<b style="font-size:20px">🏅</b>':LIC[i%LIC.length]}</button>${!isCur?`<span class="nlab">${esc(L.title)}${d&&r&&r.st?' '+'★'.repeat(r.st):''}</span>`:''}</div>`;
   if(L===open)path+=popCard(L,OFF[i%OFF.length]);
  });
 }
 const u0=cur.unit;
 return `<div class="wrap">
 <div class="cprog"><div class="bar thin" aria-label="코스 진도"><b style="width:${dn/Ls.length*100}%"></b></div>
 <div class="uhd"><div><small id="uno">${u0.lab||'유닛 '+u0.no}</small><b id="uttl">${esc(CH[u0.ci].ko)}</b></div><button class="ubook" id="ubook" data-act="unitw" data-ci="${u0.ci}" aria-label="유닛 단어">${I.book}</button></div></div>
 <button class="dsban" data-act="dstoday"><span>💬 오늘의 독한문장</span><b lang="de">${esc(DS[dsToday()][0])}</b></button>
 <div class="path">${path}</div>
 <p class="xs mu" style="text-align:center">${lv} ${COURSES[lv].n} · ${Ls.length}개 레슨 중 ${dn}개 완료</p></div>`;
}
function popCard(L,ox){
 const r=S.les[L.id]||{a:[0,0,0,0]};const a=r.a||[0,0,0,0];const d=lesDone(L);
 return `<div class="pop2" style="--ax:calc(50% + ${ox||0}px)"><button class="pmore" data-act="lesson" data-id="${L.id}" aria-label="레슨 자세히">•••</button><div class="ks">${esc(L.ks.ex)}</div><div class="kk">${esc(L.ks.exk)}</div><div class="pact">${(L.test?['듣고 고르기','짝 맞추기']:L.ph?['소리 카드','짝 맞추기']:['수업','스피킹']).map((t,i)=>`<span class="${a[i]?'on':''}">${a[i]?'✓ ':''}${t}</span>`).join('')}</div>
 <button class="go" data-act="lesson" data-id="${L.id}">${d?'복습하기':a.some(Boolean)?'이어서 하기':'시작하기'}</button></div>`;
}
ACT.nodepop=b=>{const cur=curLesson(),id=b.dataset.id,openNow=popId==='none'?null:(popId||cur.id);popId=openNow===id?'none':id;const y=scrollY;render();scrollTo(0,y);if(popId!=='none')requestAnimationFrame(popIntoView)};
/* 말풍선이 탭바·떠 있는 버튼에 가리지 않게 스크롤 */
function popIntoView(){const p=$('.pop2');if(!p)return;const r=p.getBoundingClientRect(),lim=innerHeight-(window.innerWidth<900?190:40);if(r.bottom>lim)scrollBy({top:r.bottom-lim,behavior:'smooth'});else if(r.top<90)scrollBy({top:r.top-90,behavior:'smooth'})}
/* 말풍선 바깥(여백)을 누르면 닫기 */
document.addEventListener('click',e=>{if(route!=='home'||!$('.pop2'))return;if(e.target.closest('.pop2,.cnode,#sheet,#lsn,#ses,#chat,#voice,#tabs,#fab,#calfab,#top,.cprog,.onb'))return;popId='none';const y=scrollY;render();scrollTo(0,y)});
/* 말풍선 버튼이 떠 있는 버튼(달력·AI)과 겹치면 그 버튼들을 잠시 숨겨요 */
let fabRaf=0;function fabCheck(){fabRaf=0;const g=$('.pop2 .go'),fs=[$('#fab'),$('#calfab')];let hit=false;if(g&&route==='home'){const r=g.getBoundingClientRect();for(const f of fs){if(!f||f.hidden)continue;const q=f.getBoundingClientRect();if(r.bottom>q.top-6&&r.top<q.bottom+6&&r.right>q.left&&r.left<q.right)hit=true}}document.body.classList.toggle('fabhide',hit)}
addEventListener('scroll',()=>{if(!fabRaf)fabRaf=requestAnimationFrame(fabCheck)},{passive:true});addEventListener('resize',()=>fabCheck());
function afterCourse(){
 requestAnimationFrame(()=>requestAnimationFrame(fabCheck));
 const cur=curLesson();const el=document.getElementById('n-'+cur.id.replace('.','-'));
 if(el&&!scrolledCur){scrolledCur=true;requestAnimationFrame(()=>el.scrollIntoView({block:'center'}))}
 if(!('IntersectionObserver' in window))return;
 const io=new IntersectionObserver(es=>{for(const e of es){if(e.isIntersecting||e.boundingClientRect.top<120){const ci=+e.target.dataset.u;const u=UNITS[S.set.lv].find(x=>x.ci===ci);if(!u)continue;const a=$('#uno'),b=$('#uttl'),k=$('#ubook');if(a)a.textContent=u.lab||`유닛 ${u.no}`;if(b)b.textContent=CH[ci].ko;if(k)k.dataset.ci=ci}}},{rootMargin:'-120px 0px -55% 0px'});
 $$('.udiv').forEach(d=>io.observe(d));
}
ACT.gochal=()=>{location.hash='chal'};
ACT.course=()=>{
 const cards=LVS.map(lv=>{const C=COURSES[lv],Ls=LORDER[lv],dn=Ls.filter(lesDone).length,on=S.set.lv===lv;
  return `<div class="ccard"><span class="blob" style="width:140px;height:140px;background:${C.c[0]};left:-30px;top:20px"></span><span class="blob" style="width:110px;height:110px;background:${C.c[1]};right:-20px;top:-10px"></span>
  <div style="display:flex;position:relative">${avatar(C.tu[0],'ava')}<span class="ava2">${avatar(C.tu[1],'')}</span></div>
  <span class="pill ${C.nw?'new':''}" style="position:relative">${C.nw?'NEW · ':''}${lv} ${C.n}</span><h3>${esc(C.t)}</h3><div class="mu xs" style="position:relative">With ${AV[C.tu[0]].n} & ${AV[C.tu[1]].n}</div>
  <p>${esc(C.d)}</p><div class="cbar">${dn}일 / ${Ls.length}일 · 단어 ${W.filter(o=>CH[o.ci].lv===lv).length.toLocaleString()}개<div class="bar"><b style="width:${Ls.length?dn/Ls.length*100:0}%"></b></div></div>
  <button class="btn" style="position:relative;width:100%" data-act="setlv" data-v="${lv}" ${on?'disabled':''}>${on?'현재 코스':'코스 선택하기'}</button></div>`}).join('');
 openSheet(`<div style="display:grid;gap:12px"><div class="row" style="justify-content:space-between"><h2>코스 선택하기</h2><button class="chip" data-act="close">닫기</button></div><div class="cards">${cards}</div><button class="btn line" data-act="ltest">레벨 테스트로 추천받기</button></div>`);
 requestAnimationFrame(()=>{const c=$$('.ccard')[LVS.indexOf(S.set.lv)];if(c)c.scrollIntoView({inline:'center',block:'nearest'})});
};
ACT.setlv=b=>{S.set.lv=b.dataset.v;S.set.ts=Date.now();save();closeSheet();if(route!=='home')location.hash='home';else{scrolledCur=false;popId=null;render()}toast(`${b.dataset.v} ${COURSES[b.dataset.v].n} 코스로 바꿨어요`)};
ACT.unitw=b=>unitSheet(+b.dataset.ci);
function unitSheet(ci){
 if(ci===ALCI)return alphaSheet();
 if(PHCI.includes(ci))return phSheet(ci);
 const c=CH[ci],ws=BY[ci]||[],k=ws.filter(learned).length;
 openSheet(`<div style="display:grid;gap:12px"><div class="row" style="justify-content:space-between"><span class="pill">${c.lv} · ${ws.length}단어 · ${k}개 학습</span><button class="chip" data-act="close">닫기</button></div>
 <h2 style="font-size:24px">${esc(c.ko)}</h2><div class="mu">${esc(c.de)}</div><div class="bar"><b style="width:${ws.length?k/ws.length*100:0}%"></b></div>
 <div class="row"><button class="btn" data-act="themego" data-ci="${ci}">이 유닛 카드 ${Math.min(S.set.n,ws.length)}장</button><button class="btn ghost" data-act="cloze" data-ci="${ci}">빈칸 문장</button></div>
 <div class="wlist">${ws.map(wRow).join('')}</div></div>`);
}
function alphaSheet(){
 const AL=window.LOS_GRAMMAR.AL;
 openSheet(`<div style="display:grid;gap:14px"><div class="row" style="justify-content:space-between"><span class="pill">A1 왕초보 · 유닛 0</span><button class="chip" data-act="close">닫기</button></div>
 <h2 style="font-size:24px">알파벳과 발음</h2><div class="mu sm">글자를 눌러 소리를 들어 보세요. 레슨을 고르면 듣고 고르기·따라 말하기·스펠링까지 연습해요.</div>
 <div class="mlist">${AL.map((a,k)=>{const L=LESS['al.'+k];return `<button class="mrow" data-act="lesson" data-id="al.${k}"><span class="mic2" style="font-weight:900;font-size:17px">${lesDone(L)?'✓':k+1}</span><b>${esc(a.t)}<small class="mu" style="display:block;font-weight:600;font-size:13px">${esc(a.s)}</small></b><span class="mu">›</span></button>`}).join('')}</div>
 ${AL.slice(0,3).map(a=>`<div class="algrid">${a.it.map(x=>`<button class="alc" data-act="say" data-t="${esc(x[1]||x[3])}"><b>${esc(x[0])}</b><small>${esc(x[2])}</small></button>`).join('')}</div>`).join('')}</div>`);
}
ACT.alpha=()=>unitSheet(ALCI);
/* 발음 블록 — 교재처럼 표로 보고, 단어를 누르면 발음 */
function phTable(gks){const P=window.LOS_PH;return gks.map(k=>{const g=P.grp(k);return `<div class="phw sm"><div class="phbar"><i></i><i></i><i class="o"></i><span class="phtag">${esc(g.ipa)} · ${esc(g.tip)}</span></div>${g.r.map(r=>`<div class="phrow"><div class="phl"><b>${esc(r[0])}</b></div><button class="phword" data-act="say" data-t="${esc(r[1])}">${phHi(r)}</button></div>`).join('')}</div>`}).join('')}
function phSheet(ci){
 const u=UNITS.A1.find(x=>x.ci===ci);if(!u)return;
 openSheet(`<div style="display:grid;gap:12px"><div class="row" style="justify-content:space-between"><span class="pill">${esc(u.lab)} · 5일</span><button class="chip" data-act="close">닫기</button></div>
 <h2 style="font-size:23px">${esc(CH[ci].ko)}</h2><div class="mu sm">하루 2개 활동 · 5일째 점검에서 ${PASS}% 이상이면 다음 단계로 넘어가요</div>
 <div class="mlist">${u.ls.map(L=>`<button class="mrow" data-act="lesson" data-id="${L.id}"><span class="mic2" style="font-weight:900">${lesDone(L)?'✓':L.test?'🏅':L.no}</span><b>${esc(L.title)}<small class="mu" style="display:block;font-weight:600;font-size:13px">${esc(L.ph.s)}</small></b><span class="mu">›</span></button>`).join('')}</div>
 ${phTable([].concat(...u.ls.filter(L=>!L.test).map(L=>L.ph.g)))}</div>`);
}
ACT.calendar=()=>{
 const d=new Date(),y=d.getFullYear(),m=d.getMonth();let html='';
 for(let k=0;k<2;k++){const yy=m-k<0?y-1:y,mm=(m-k+12)%12,first=new Date(yy,mm,1),days=new Date(yy,mm+1,0).getDate(),off=(first.getDay()+6)%7;let cells='';for(let i=0;i<off;i++)cells+='<i></i>';for(let dd=1;dd<=days;dd++){const key=yy+'-'+String(mm+1).padStart(2,'0')+'-'+String(dd).padStart(2,'0'),x=S.days[key],on=x&&(x.n||x.t||x.l||x.s||x.g);cells+=`<i class="${on?'on':''}${key===today()?' td':''}">${on?'🔥':dd}</i>`}html=`<div class="calm2"><b>${yy}년 ${mm+1}월</b><div class="calg">${'월화수목금토일'.split('').map(x=>`<span>${x}</span>`).join('')}${cells}</div></div>`+html}
 openSheet(`<div style="display:grid;gap:14px"><div class="row" style="justify-content:space-between"><h2>학습 달력</h2><button class="chip" data-act="close">닫기</button></div><div class="row" style="gap:14px"><span style="font-size:40px">🔥</span><div><b style="font-size:24px">${streak()}일 연속</b><div class="sm mu">${S.prof&&S.prof.goal?`목표: ${S.prof.goal.slice(5).replace('-','월 ')}일까지 ${esc(S.prof.next||'')}`:'매일 조금씩 이어 가요'}</div></div></div>${html}</div>`);
};

/* ---------- 프리톡 ---------- */
const MYROLE={travel:'여행 중인 나',food:'손님인 나',shop:'손님인 나',home:'독일에 사는 나',health:'환자인 나',work:'직장인·학생인 나',social:'나',culture:'나',exam:'수험생인 나',mine:'나'};
const CGRAD={travel:['#7fb2ff','#2f55ff'],food:['#ffb877','#d9603b'],shop:['#ff9fc8','#c94e8f'],home:['#9be0c4','#2f9a7a'],health:['#9fd8ff','#3d8bd4'],work:['#c7b6ff','#6a4fd8'],social:['#ffd36e','#e08a1e'],culture:['#ff9b9b','#c9474b'],exam:['#a8b4c8','#4b5b78'],mine:['#b9c4ff','#5a6cf0']};
const TAV=['lena','jonas','mia','emil'];
function topicCard(t,i){
 const g=CGRAD[t.cat]||CGRAD.mine,fav=S.fav[t.id];
 return `<button class="fcard" data-act="topic" data-id="${t.id}" style="background:linear-gradient(160deg,${g[0]},${g[1]})"><span class="fheart${fav?' on':''}" data-act="tfav" data-id="${t.id}" role="button" aria-label="즐겨찾기">${fav?I.heartf:I.heart}${S.talk[t.id]?`<em>${S.talk[t.id]}</em>`:''}</span><span class="fava">${avatar(TAV[i%4],'')}</span><span class="femo">${t.emo||'🪄'}</span><span class="fshade"></span><span class="ftxt"><small>${t.cat==='mine'?'@'+esc(ACC.nick):t.lv+' · '+esc(t.de)}</small><b>${esc(t.ko)}</b><span>${esc(t.goal)}</span></span></button>`;
}
function allTopics(){return [...(S.notes.myscen||[]),...TOPICS]}
function vTalk(){
 const tabs=`<div class="utabs">${[['rec','추천'],['cat','주제별']].map(([k,t])=>`<button class="${ttab===k?'on':''}" data-act="ttab" data-v="${k}">${t}</button>`).join('')}</div>`;
 let body;
 if(ttab==='rec'){
  let list;const mine=S.notes.myscen||[];
  if(tchip==='new')list=[...mine,...TOPICS.slice().reverse()];
  else if(tchip==='fav')list=allTopics().filter(t=>S.fav[t.id]);
  else{const pop=['free','cafe','rest-order','air-checkin','first-meet','wg-casting','job-interview','bakery','doctor','sunday-plan','hotel-checkin','xmas-market','b1-teil1','smalltalk-work','date','tandem'];list=[...pop.map(id=>TOPICS.find(t=>t.id===id)).filter(Boolean),...mine,...TOPICS.filter(t=>!pop.includes(t.id))]}
  body=`<div class="scroll fchips"><div class="row" style="flex-wrap:nowrap">${[['trend','🔥 트렌딩'],['new','☆ 신규'],['fav','♥ 즐겨찾기']].map(([k,t])=>`<button class="chip big${tchip===k?' on':''}" data-act="tchip" data-v="${k}">${t}</button>`).join('')}</div></div>
  ${list.length?`<div class="fgrid">${list.map(topicCard).join('')}</div>`:'<div class="empty">카드의 ♡를 누르면 여기에 모여요.</div>'}`;
 }else{
  const list=TOPICS.filter(t=>tcat==='all'||t.cat===tcat);
  body=`<div class="scroll fchips"><div class="row" style="flex-wrap:nowrap">${CATS.map(([k,t,e])=>`<button class="chip${tcat===k?' on':''}" data-act="tcat" data-v="${k}">${e} ${t}</button>`).join('')}</div></div>
  <div class="tgrid">${list.map(t=>`<button class="tcard" data-act="topic" data-id="${t.id}"><b>${esc(t.ko)}</b><span class="xs mu" style="margin-top:2px">${esc(t.de)}</span><span class="e">${t.emo}</span>${S.talk[t.id]?'<span class="done">✓</span>':`<span class="pill lvp">${t.lv}</span>`}</button>`).join('')}</div>`;
 }
 return `<div class="wrap wide">${tabs}${hasAI()?'':`<div class="notice" style="margin-top:12px">AI 대화는 서버에 연결된 계정에서 쓸 수 있어요. <a href="#set" style="color:var(--pri);font-weight:800">설정 보기</a></div>`}${body}<div style="height:80px"></div></div>
 <button class="mkbtn" data-act="mkscen">＋ 나만의 시나리오 만들기</button>`;
}
ACT.ttab=b=>{ttab=b.dataset.v;render()};
ACT.tchip=b=>{tchip=b.dataset.v;render()};
ACT.tcat=b=>{tcat=b.dataset.v;render()};
ACT.tfav=(b,e)=>{e.stopPropagation();const id=b.dataset.id;if(S.fav[id])delete S.fav[id];else S.fav[id]=1;save();if(route==='talk'){const y=scrollY;render();scrollTo(0,y)}};
ACT.tfavs=()=>{ttab='rec';tchip='fav';render()};
ACT.topic=(b,e)=>{if(e&&e.target.closest('[data-act=tfav]'))return;const t=allTopics().find(x=>x.id===b.dataset.id);if(t)topicSheet(t)};
ACT.myscen=b=>{const t=(S.notes.myscen||[]).find(x=>x.id===b.dataset.id);if(t)topicSheet(t)};
function topicSheet(t){
 const mine=t.cat==='mine',i=allTopics().indexOf(t);
 openSheet(`<div class="tsheet">
 <div class="tsh"><span class="tsav">${avatar(TAV[i%4],'')}</span><div style="flex:1"><b>${esc(t.ko)}</b><small>${mine?'@'+esc(ACC.nick)+' 작성':'Los! 추천 · '+esc(t.de)}${S.talk[t.id]?` · 💬 ${S.talk[t.id]}번`:''}</small></div>${mine?`<button class="chip" data-act="editscen" data-id="${t.id}">${I.edit} 수정</button>`:`<button class="ib" data-act="tfav" data-id="${t.id}" aria-label="즐겨찾기" style="color:${S.fav[t.id]?'#ff4d61':'var(--mu)'}">${S.fav[t.id]?I.heartf:I.heart}</button>`}</div>
 <div class="trole"><span>${I.user}</span><div><small>나의 역할</small><b>${esc(t.me||MYROLE[t.cat]||'나')}</b></div></div>
 <div class="trole"><span>${I.botf}</span><div><small>AI의 역할</small><b>${esc(t.role)}</b></div></div>
 <div class="trole"><span>${I.wand}</span><div><small>상황 및 대화 주제</small><b>${esc(t.goal)}</b></div></div>
 <div class="row" style="gap:8px"><span class="sm mu" style="font-weight:700">대화 레벨</span><div class="seg" style="flex:1">${LVS.map(l=>`<button class="${(t._lv||t.lv)===l?'on':''}" data-act="tlv" data-id="${t.id}" data-v="${l}">${l}</button>`).join('')}</div></div>
 <div class="mseg">${[['chat','기본 모드',I.chat],['voice','비주얼 모드',I.talk]].map(([k,n,ic])=>`<button class="${tmode===k?'on':''}" data-act="tmode" data-v="${k}" data-id="${t.id}">${ic}<span>${n}</span></button>`).join('')}</div>
 <div class="xs mu" style="text-align:center">${tmode==='chat'?'채팅으로 대화하고, 문장마다 교정과 번역을 볼 수 있어요':'캐릭터와 얼굴 보듯 말로 대화해요 (마이크 사용)'}</div>
 <button class="btn big" data-act="rp" data-id="${t.id}" data-m="${tmode}">대화 시작</button>
 ${mine?`<button class="btn line" data-act="delscen" data-id="${t.id}">이 시나리오 삭제</button>`:''}</div>`);
}
ACT.tmode=b=>{tmode=b.dataset.v;const t=allTopics().find(x=>x.id===b.dataset.id);if(t)topicSheet(t)};
ACT.tlv=b=>{const t=allTopics().find(x=>x.id===b.dataset.id);if(!t)return;t._lv=b.dataset.v;$$('[data-act=tlv]').forEach(x=>x.classList.toggle('on',x===b))};
ACT.delscen=b=>confirmBox('이 시나리오를 삭제할까요?',()=>{S.notes.myscen=(S.notes.myscen||[]).filter(x=>x.id!==b.dataset.id);save();render()});
ACT.mkscen=()=>scenForm();
ACT.editscen=b=>scenForm((S.notes.myscen||[]).find(x=>x.id===b.dataset.id));
function scenForm(t){
 t=t||{};
 openSheet(`<form id="scenf" data-id="${t.id||''}" style="display:grid;gap:14px"><div class="row" style="justify-content:space-between"><h2>${t.id?'시나리오 수정':'나만의 시나리오'}</h2><button type="button" class="chip" data-act="close">닫기</button></div>
 <p class="mu sm" style="margin:0">연습하고 싶은 상황을 한국어로 적으면 AI가 그 역할을 맡아 독일어로 대화해요.</p>
 <label class="f"><span>제목</span><input class="inp" name="ko" required maxlength="40" value="${esc(t.ko||'')}" placeholder="예) 독일 카페 아르바이트 면접"></label>
 <label class="f"><span>나의 역할</span><input class="inp" name="me" maxlength="60" value="${esc(t.me||'')}" placeholder="예) 바리스타 경력이 있는 지원자"></label>
 <label class="f"><span>AI의 역할</span><input class="inp" name="role" required maxlength="80" value="${esc(t.role||'')}" placeholder="예) 베를린 카페 사장님"></label>
 <label class="f"><span>상황 및 대화 주제</span><textarea name="goal" maxlength="400" placeholder="예) 경력을 설명하고 근무 시간과 시급을 정하기">${esc(t.goal||'')}</textarea></label>
 <label class="f"><span>레벨</span><select class="inp" name="lv">${LVS.map(l=>`<option ${l===(t.lv||S.set.lv)?'selected':''}>${l}</option>`).join('')}</select></label>
 <button class="btn big">${t.id?'저장':'만들기'}</button></form>`);
}
document.addEventListener('submit',e=>{
 if(e.target.id!=='scenf')return;e.preventDefault();const f=new FormData(e.target),id=e.target.dataset.id;
 const t={id:id||'my-'+uid(),cat:'mine',emo:'🪄',ko:f.get('ko').trim(),de:'Eigenes Szenario',lv:f.get('lv'),me:(f.get('me')||'').trim(),role:f.get('role').trim(),goal:(f.get('goal')||'').trim()||'상황에 맞게 자유롭게 대화하기',start:''};
 const L=S.notes.myscen||[];S.notes.myscen=id?L.map(x=>x.id===id?t:x):[t,...L].slice(0,40);save();closeSheet();render();topicSheet(t);
});
ACT.thist=()=>{
 const H=S.hist||[];
 openSheet(`<div style="display:grid;gap:12px"><div class="row" style="justify-content:space-between"><h2>대화 기록</h2><button class="chip" data-act="close">닫기</button></div>
 ${H.length?H.map(h=>`<button class="hrow" data-act="hview" data-id="${h.id}"><span class="hemo">${h.emo||'💬'}</span><span style="flex:1;text-align:left"><b>${esc(h.title)}</b><small>${esc(h.d)} · ${h.turns}문장${h.score?` · ${h.score}점`:''}</small></span><span class="mu">›</span></button>`).join(''):'<div class="empty">아직 대화 기록이 없어요.</div>'}</div>`);
};
ACT.hview=b=>{
 const h=(S.hist||[]).find(x=>x.id===b.dataset.id);if(!h)return;
 openSheet(`<div style="display:grid;gap:10px"><div class="row" style="justify-content:space-between"><button class="chip" data-act="thist">← 기록</button><button class="chip" data-act="close">닫기</button></div><h2>${esc(h.title)}</h2><div class="sm mu">${esc(h.d)} · ${h.turns}문장</div>
 <div class="msgs" style="max-height:none;padding:0">${(h.lines||[]).map(l=>`<div class="m ${l[0]==='me'?'me':'ai'}"><div class="mb">${esc(l[1])}${l[2]?`<span class="ko">✏️ ${esc(l[2])}</span>`:''}</div></div>`).join('')}</div>
 ${h.tid&&allTopics().find(t=>t.id===h.tid)?`<button class="btn big" data-act="topic" data-id="${h.tid}">이 주제로 다시 대화하기</button>`:''}</div>`);
};

/* ---------- 연습 (전체 학습) ---------- */
const PM=[['voc','어휘','#8a5cff','#b28cff'],['gram','문법','#3aa7f7','#6cc6ff'],['expr','표현','#ff6fa0','#ff9bbd'],['talk','실전 회화','#86c440','#aedb5d'],['listen','리스닝','#ff8a3d','#ffb067']];
function vPrac(){
 if(sub)return vPracSub();
 const d=S.days[today()]||{},st=streak(),dow=(new Date().getDay()+6)%7,base=dayNo();
 const wk=[...Array(7)].map((_,i)=>{const k=noToStr(base-dow+i),x=S.days[k],on=x&&(x.n||x.t||x.l||x.s||x.g);return i===6?`<span class="wkf gift">🎁</span>`:`<span class="wkf${on?' on':''}${i===dow?' td':''}"><i>${'월화수목금토'[i]}</i></span>`}).join('');
 const M=PM.find(m=>m[0]===pmode);
 const goal={voc:[d.n||0,S.set.n,'하루 목표',`${S.set.n}개`],gram:[d.g||0,S.set.gn,'하루 목표',`${S.set.gn}개`],expr:[0,0,'',''],talk:[d.t||0,5,'오늘 대화',`${d.t||0}문장`],listen:[d.ss||0,10,'오늘 들은 문장',`${d.ss||0}개`]}[pmode];
 const big={voc:['어휘 학습','pstart'],gram:['문법 학습','gstart'],expr:['표현 학습','estart'],talk:['실전 회화 학습','ctalk'],listen:['리스닝 학습','lstart']}[pmode];
 const menus={
  voc:[['📕','단어장 5800 (사전 중요도)','d5'],['❤️','내가 좋아하는 문장','likes'],['❌','오답노트','wrong'],['⏳','내가 학습한 어휘','learned'],['🔖','내 단어장','stars'],['🧠','AI 질문 답변 모아보기','ai']],
  gram:[['⏳','내가 학습한 문법','glearn'],['🔁','동사 현재형 변화','verbs'],['🧱','불규칙동사 144개','irv'],['🧠','AI 질문 답변 모아보기','ai']],
  expr:[['💬','매일 독한문장 30','ds'],['⏳','내가 학습한 표현','elearn'],['🗓️','B1 말하기 Teil 1 표현','t1']],
  talk:[['⏳','최근 대화 에피소드','hist'],['🎤','B1 말하기 Teil 2 발표','t2'],['🧠','AI 질문 답변 모아보기','ai']],
  listen:[['🔤','알파벳 발음 연습','alpha'],['👂','발음 구분 연습','mp'],['🎙️','따라 말하기','repsav']]
 }[pmode];
 const pct=goal[1]?Math.min(100,Math.round(goal[0]/goal[1]*100)):0;
 return `<div class="wrap">
 <div class="card stk"><div class="row" style="justify-content:space-between"><b style="font-size:20px">연속 학습 · <span style="color:${st?'var(--fl)':'var(--mu)'}">${st}일</span></b><button class="ib" data-act="calendar" aria-label="달력">›</button></div><div class="wkfl">${wk}</div></div>
 <h2 class="sech">학습 모드</h2>
 <div class="scroll"><div class="row pmtabs" style="flex-wrap:nowrap">${PM.map(([k,t])=>`<button class="chip${pmode===k?' on':''}" data-act="pmode" data-v="${k}">${t}</button>`).join('')}</div></div>
 <div class="pmcard" style="background:linear-gradient(120deg,${M[2]},${M[3]})" data-act="${big[1]}" role="button" tabindex="0"><div><b>${big[0]}</b>${goal[2]?`<small>${goal[2]} <b>${goal[3]}</b> ${pmode==='voc'||pmode==='gram'?`<span class="pedit" data-act="${pmode==='voc'?'goaled':'ggoaled'}" role="button" aria-label="목표 바꾸기">✎</span>`:''}</small>`:'<small>회화에 자주 쓰는 표현 익히기</small>'}</div>${goal[1]?`<div class="pring" style="--p:${pct}"><span>${pct}<em>%</em></span></div>`:''}<span class="pplay">${I.play}</span></div>
 <div class="mlist">${menus.map(([e,t,k])=>`<button class="mrow" data-act="psub" data-v="${k}"><span class="mic2">${e}</span><b>${t}</b><span class="mu">›</span></button>`).join('')}</div>
 <h2 class="sech">사전</h2>
 <div class="mlist"><button class="mrow" data-act="psub" data-v="dict"><span class="mic2">🔎</span><b>단어 사전</b><span class="mu">${W.length.toLocaleString()}개 ›</span></button><button class="mrow" data-act="psub" data-v="gdict"><span class="mic2">📕</span><b>문법 사전</b><span class="mu">${GRAM.length}개 ›</span></button></div>
 <h2 class="sech">기타</h2>
 <div class="mlist"><button class="mrow" data-act="alpha"><span class="mic2" style="font-weight:900">Aä</span><b>알파벳 발음 연습</b><span class="mu">왕초보 ›</span></button><button class="mrow" data-act="psub" data-v="mp"><span class="mic2">🎙️</span><b>발음 구분 연습</b><span class="mu">›</span></button><button class="mrow" data-act="ltest"><span class="mic2">🧭</span><b>레벨 테스트</b><span class="mu">›</span></button><button class="mrow" data-act="artq"><span class="mic2">🎨</span><b>관사 퀴즈</b><span class="mu">›</span></button><button class="mrow" data-act="order"><span class="mic2">🧩</span><b>문장 배열</b><span class="mu">›</span></button><button class="mrow" data-act="cloze"><span class="mic2">✍️</span><b>빈칸 문장 쓰기</b><span class="mu">›</span></button><button class="mrow" data-act="rev" ${due().length?'':'disabled'}><span class="mic2">🔁</span><b>오늘 복습할 단어</b><span class="mu">${due().length}개 ›</span></button></div>
 </div>`;
}
ACT.pmode=b=>{pmode=b.dataset.v;render()};
ACT.pstart=(b,e)=>{if(e&&e.target.closest('.pedit'))return;startDaily()};
ACT.goaled=(b,e)=>{e.stopPropagation();goalSheet('n')};
ACT.ggoaled=(b,e)=>{e.stopPropagation();goalSheet('gn')};
function goalSheet(k){
 const isV=k==='n',min=isV?10:5,max=isV?50:30;
 openSheet(`<div style="display:grid;gap:14px"><div class="row" style="justify-content:space-between"><h2>${isV?'하루 어휘 목표':'하루 문법 목표'}</h2><button class="chip" data-act="close">닫기</button></div>
 <div style="display:flex;align-items:center;justify-content:space-between"><button class="pm" data-act="gstep" data-k="${k}" data-d="-1">−</button><div style="text-align:center"><b id="gval" style="font-size:60px;font-weight:900;color:var(--pri)">${S.set[k]}</b><div class="sm mu">개</div></div><button class="pm" data-act="gstep" data-k="${k}" data-d="1">+</button></div>
 <input type="range" id="grange" data-k="${k}" min="${min}" max="${max}" step="1" value="${S.set[k]}" style="width:100%;accent-color:var(--pri)">
 ${isV?`<div style="display:grid;gap:6px"><span class="sm mu" style="font-weight:700">문제 방식</span><div class="seg">${[['choice','4지선다'],['type','타이핑'],['mix','섞기']].map(([v,t])=>`<button class="${S.set.mode===v?'on':''}" data-act="setq" data-k="mode" data-v="${v}">${t}</button>`).join('')}</div></div>
 <div style="display:grid;gap:6px"><span class="sm mu" style="font-weight:700">방향</span><div class="seg">${[['k2d','뜻→독일어'],['d2k','독일어→뜻'],['mix','섞기']].map(([v,t])=>`<button class="${S.set.dir===v?'on':''}" data-act="setq" data-k="dir" data-v="${v}">${t}</button>`).join('')}</div></div>`:''}
 <button class="btn big" data-act="close">완료</button></div>`);
}
ACT.gstep=b=>{const k=b.dataset.k,isV=k==='n';S.set[k]=Math.max(isV?10:5,Math.min(isV?50:30,S.set[k]+ +b.dataset.d));S.set.ts=Date.now();save();$('#gval').textContent=S.set[k];$('#grange').value=S.set[k];render()};
ACT.setq=b=>{S.set[b.dataset.k]=b.dataset.v;S.set.ts=Date.now();save();$$(`[data-act=setq][data-k=${b.dataset.k}]`).forEach(x=>x.classList.toggle('on',x===b))};
ACT.psub=b=>{const v=b.dataset.v;if(v==='alpha'){ACT.alpha();return}if(v==='mp'){startMP();return}if(v==='repsav'){ACT.repsav();return}if(route!=='prac'){location.hash='prac';setTimeout(()=>{sub={k:v};render()},0);return}sub={k:v};render();scrollTo(0,0)};
ACT.xback=()=>{sub=null;render()};
ACT.ctalk=()=>{location.hash='talk'};
const backBtn=`<button class="chip" data-act="xback">← 연습</button>`;
function vPracSub(){
 const k=sub.k;
 if(k==='verbs')return vVerbs();if(k==='irv')return vIrv();if(k==='ds')return vDs();if(k==='d5')return vD5();if(k==='t1')return vT1();if(k==='t2')return vT2(sub.i);
 if(k==='gdict')return vGdict();
 if(k==='dict')return `<div class="wrap" style="padding-top:8px">${backBtn}<h1 class="subh">단어 사전</h1><input class="inp" id="wq" type="search" placeholder="🔎 ${W.length.toLocaleString()}개 단어 검색 (독일어 · 한국어 · 영어)" value="${esc(wq.q)}" autocapitalize="off" autocorrect="off" spellcheck="false"><div id="wres">${wResults()}</div></div>`;
 const T={likes:'내가 좋아하는 문장',wrong:'오답노트',learned:'내가 학습한 어휘',stars:'내 단어장',ai:'AI 질문 답변 모아보기',glearn:'내가 학습한 문법',elearn:'내가 학습한 표현',hist:'최근 대화 에피소드'}[k];
 let body='';
 if(k==='likes'||k==='ai'){const L=S.saved.filter(x=>(x.k||'s')===(k==='likes'?'s':'ai'));const F=k==='likes'?S.saved.filter(x=>x.k==='fix'):[];
  body=(L.length||F.length)?`<div class="saved">${[...L,...F].map(x=>`<div class="sv"><div class="row" style="flex-wrap:nowrap;align-items:flex-start"><div style="flex:1;display:grid;gap:4px">${x.k==='fix'?`<span class="pill" style="width:max-content">교정</span>${x.src?`<s class="sm" style="color:var(--bad)">${esc(x.src)}</s>`:''}`:''}${x.q?`<div class="sm mu">Q. ${esc(x.q)}</div>`:''}<div class="de">${esc(x.de)}</div>${x.ko?`<div class="sm mu" style="white-space:pre-wrap">${esc(x.ko)}</div>`:''}<small>${esc(x.d||'')}</small></div>${x.de&&x.k!=='ai'?spkBtn(x.de):''}<button class="ib" data-act="unsave" data-id="${x.id}" aria-label="삭제">${I.x}</button></div></div>`).join('')}</div>${k==='likes'?`<button class="btn big" style="margin-top:16px" data-act="repsav">${I.mic} 이 문장들로 말하기 연습</button>`:''}`
  :`<div class="empty">${k==='likes'?'문제나 대화 말풍선의 🔖를 누르면 여기에 모여요.':'AI 튜터 답변의 🔖를 누르면 여기에 모여요.'}</div>`}
 else if(k==='wrong'){const L=W.filter(o=>{const p=P(o.id);return p&&p.w>0}).sort((a,b)=>P(b.id).w-P(a.id).w);body=L.length?`<button class="btn big" data-act="wrongs" style="margin-bottom:12px">틀린 단어 다시 풀기</button><div class="wlist">${L.slice(0,200).map(wRow).join('')}</div>`:'<div class="empty">아직 틀린 단어가 없어요.</div>'}
 else if(k==='learned'){const L=W.filter(learned).sort((a,b)=>P(b.id).t-P(a.id).t);body=L.length?`<div class="sm mu">${L.length}개</div><div class="wlist">${L.slice(0,300).map(wRow).join('')}</div>`:'<div class="empty">아직 학습한 어휘가 없어요.</div>'}
 else if(k==='stars'){const L=W.filter(o=>{const p=P(o.id);return p&&p.st});body=L.length?`<button class="btn big" data-act="starq" style="margin-bottom:12px">단어장 카드 풀기</button><div class="wlist">${L.map(wRow).join('')}</div>`:'<div class="empty">단어 옆 ★을 누르면 내 단어장에 담겨요.</div>'}
 else if(k==='glearn'){const L=GRAM.filter(g=>S.gq[g[0]]);body=L.length?`<div class="mlist">${L.map(g=>`<button class="mrow" data-act="gopen" data-id="${g[0]}"><span class="pill">${g[1]}</span><b>${esc(g[2])}</b><span class="mu">✓ ${S.gq[g[0]]} ›</span></button>`).join('')}</div>`:'<div class="empty">문법 학습을 하면 여기에 쌓여요.</div>'}
 else if(k==='elearn'){const L=W.filter(o=>o.t==='p'&&learned(o));body=L.length?`<div class="wlist">${L.map(wRow).join('')}</div>`:'<div class="empty">표현 학습을 하면 여기에 쌓여요.</div>'}
 else if(k==='hist'){const H=S.hist||[];body=H.length?H.map(h=>`<button class="hrow" data-act="hview" data-id="${h.id}"><span class="hemo">${h.emo||'💬'}</span><span style="flex:1;text-align:left"><b>${esc(h.title)}</b><small>${esc(h.d)} · ${h.turns}문장</small></span><span class="mu">›</span></button>`).join(''):'<div class="empty">프리톡에서 대화하면 여기에 쌓여요.</div>'}
 return `<div class="wrap" style="padding-top:8px">${backBtn}<h1 class="subh">${T}</h1>${body}</div>`;
}
function vGdict(){
 if(sub.id){const g=GRAM.find(x=>x[0]===sub.id);return `<div class="wrap" style="padding-top:8px"><button class="chip" data-act="psub" data-v="gdict">← 문법 사전</button>
  <div class="sec" style="margin-top:14px;display:grid;gap:10px"><span class="pill" style="width:max-content">${g[1]}</span><h1 style="font-size:28px">${esc(g[2])}</h1><div class="mu" style="font-weight:700">${esc(g[3])}</div>
  <div class="card" style="white-space:pre-wrap;line-height:1.75">${esc(g[4])}</div>
  <h2 style="font-size:18px;margin-top:8px">예문</h2>${g[5].map(([d,k])=>`<div class="sv"><div class="row" style="flex-wrap:nowrap"><div style="flex:1"><div class="de">${esc(d)}</div><small>${esc(k)}</small></div>${spkBtn(d)}<button class="ib" data-act="savex" data-de="${esc(d)}" data-ko="${esc(k)}" aria-label="저장">${isSaved(d)?I.markf:I.mark}</button></div></div>`).join('')}
  <button class="btn big" data-act="gquiz" data-id="${g[0]}">이 문법 퀴즈 ${g[6].length}문제</button><button class="btn big ghost" data-act="gask" data-id="${g[0]}">🤖 AI에게 더 묻기</button></div></div>`}
 return `<div class="wrap" style="padding-top:8px">${backBtn}<h1 class="subh">문법 사전</h1>${LVS.map(l=>{const L=GRAM.filter(g=>g[1]===l);return L.length?`<h2 class="sech">${l}</h2><div class="mlist">${L.map(g=>`<button class="mrow" data-act="gopen" data-id="${g[0]}"><b style="flex:1;text-align:left">${esc(g[2])}<small class="mu" style="display:block;font-weight:600;font-size:13px">${esc(g[3])}</small></b><span class="mu">${S.gq[g[0]]?'✓ ':''}›</span></button>`).join('')}</div>`:''}).join('')}</div>`;
}
ACT.gopen=b=>{if(route!=='prac'){location.hash='prac'}setTimeout(()=>{sub={k:'gdict',id:b.dataset.id};closeSheet();render();scrollTo(0,0)},0)};
ACT.savex=b=>{const on=saveSentence(b.dataset.de,b.dataset.ko,'문법 사전','s');toast(on?'좋아하는 문장에 담았어요':'저장을 취소했어요');b.innerHTML=on?I.markf:I.mark};
ACT.gask=b=>{const g=GRAM.find(x=>x[0]===b.dataset.id);if(!hasAI())return needAI();openChat({mode:'tutor',ask:`문법 “${g[2]}”(${g[3]})을 예문과 함께 쉽게 더 설명해 줘. 자주 하는 실수도 알려줘.`})};
function wResults(){
 const q=wq.q.trim().toLowerCase(),qn=norm(q);
 const F=[['all','전체'],...LVS.map(l=>[l,l]),['plus','추가 단어'],['star','★ 단어장'],['wrong','틀린 단어'],['new','안 배운 단어']];
 let r=W.filter(o=>{const p=P(o.id);
  if(wq.f==='star'&&!(p&&p.st))return false;if(wq.f==='wrong'&&!(p&&p.w>0))return false;if(wq.f==='new'&&p&&p.s>0)return false;if(wq.f==='plus'&&!o.nt.includes('+'))return false;
  if(LVS.includes(wq.f)&&CH[o.ci].lv!==wq.f)return false;
  if(!q)return true;return norm(o.w).includes(qn)||o.ko.includes(q)||o.en.toLowerCase().includes(q)});
 const n=r.length;r=r.slice(0,wq.lim);
 return `<div class="scroll" style="margin-top:12px"><div class="row" style="flex-wrap:nowrap">${F.map(([k,t])=>`<button class="chip${wq.f===k?' on':''}" data-act="wf" data-v="${k}">${t}</button>`).join('')}</div></div>
 <div class="mu sm" style="margin-top:10px">${n.toLocaleString()}개</div><div class="wlist">${r.map(wRow).join('')||'<div class="empty">찾는 단어가 없어요.</div>'}</div>${n>wq.lim?'<div style="text-align:center;margin-top:16px"><button class="btn ghost" data-act="more">더 보기</button></div>':''}`;
}
ACT.wf=b=>{wq.f=b.dataset.v;wq.lim=60;$('#wres').innerHTML=wResults()};
ACT.more=()=>{wq.lim+=80;$('#wres').innerHTML=wResults()};
function wRow(o){
 const p=P(o.id);const cls=!p||!p.s?'':p.w>0&&p.b<=1?'bad':p.b>=4?'b3':p.b>=2?'b2':'b1';
 return `<div class="wl"><button style="text-align:left" data-act="word" data-id="${o.id}"><div class="w">${dispH(o)} <span class="dot ${cls}"></span>${o.nt.includes('+')?' <span class="plus">추가</span>':''}</div><div class="k">${esc(o.ko)}</div></button><button class="star${p&&p.st?' on':''}" data-act="star" data-id="${o.id}" aria-label="단어장">★</button></div>`;
}

/* ---------- 챌린지 ---------- */
function vChal(){
 const tabs=`<div class="utabs">${[['c','챌린지'],['w','주간 기록']].map(([k,t])=>`<button class="${chTab===k?'on':''}" data-act="chtab" data-v="${k}">${t}</button>`).join('')}</div>`;
 const d=S.days[today()]||{},st=streak();
 if(chTab==='w'){
  const weeks=[];const dow=(new Date().getDay()+6)%7;for(let w=0;w<8;w++){let xp=0,days=0;for(let i=0;i<7;i++){const x=S.days[noToStr(dayNo()-dow-w*7+i)];if(x){const v=(x.n||0)+(x.t||0)*3+(x.l||0)*20+(x.g||0)*2+(x.ss||0);xp+=v;if(v)days++}}weeks.push([w,xp,days])}
  const mx=Math.max(1,...weeks.map(w=>w[1]));
  return `<div class="wrap">${tabs}<p class="mu sm">XP = 카드 1 · 문법 2 · 대화 문장 3 · 레슨 20 · 리스닝 1</p><div class="mlist">${weeks.map(([w,xp,days])=>`<div class="mrow" style="cursor:default"><b style="width:76px">${w===0?'이번 주':w===1?'지난주':w+'주 전'}</b><div class="bar" style="flex:1;height:12px"><b style="width:${xp/mx*100}%"></b></div><span class="sm" style="width:92px;text-align:right"><b>${xp}</b> XP · ${days}일</span></div>`).join('')}</div></div>`;
 }
 const goals=[[`단어 카드 ${S.set.n}장`,(d.n||0)>=S.set.n,`${d.n||0}/${S.set.n}`,'start'],['레슨 1개 완료',(d.l||0)>=1,`${d.l||0}/1`,'gohome'],['AI와 5문장 대화',(d.t||0)>=5,`${d.t||0}/5`,'gotalk'],['독일어 30단어 말하기',(d.s||0)>=30,`${d.s||0}/30`,'repsav'],[`문법 ${S.set.gn}문제`,(d.g||0)>=S.set.gn,`${d.g||0}/${S.set.gn}`,'gstart']];
 const all=W.filter(learned).length,les=Object.values(LESS).filter(lesDone).length;let ts=0,tt=0;for(const k in S.days){ts+=S.days[k].s||0;tt+=S.days[k].t||0}
 const B=[['🔥','3일 연속',st>=3],['🏅','7일 연속',st>=7],['👑','30일 연속',st>=30],['🌱','첫 단어 10개',all>=10],['📗','단어 100개',all>=100],['📚','단어 500개',all>=500],['🧠','단어 1000개',all>=1000],['🎯','첫 레슨',les>=1],['🏁','레슨 20개',les>=20],['💬','첫 AI 대화',tt>=1],['🌍','프리톡 10개 주제',Object.keys(S.talk).length>=10],['🗣️','1000단어 말하기',ts>=1000],['📕','문법 10개 주제',Object.keys(S.gq).length>=10]];
 return `<div class="wrap">${tabs}
 <div class="card" style="display:flex;align-items:center;gap:16px"><span style="font-size:52px;line-height:1">🔥</span><div style="flex:1"><b style="font-size:24px">불꽃 기록부</b><div class="mu sm">${st}일 연속 · 1일 1레슨으로 불꽃 유지!</div></div><button class="ib" data-act="calendar">›</button></div>
 ${chalFriendsH()}
 <div class="sec"><h2>오늘의 챌린지</h2><div class="chal">${goals.map(([t,ok,p,a])=>`<div><span class="cb ${ok?'on':''}">✓</span><b style="flex:1">${t}</b><span class="sm mu">${p}</span>${ok?'':`<button class="chip" data-act="${a}">하기</button>`}</div>`).join('')}</div></div>
 <div class="sec"><h2>배지</h2><div class="badges">${B.map(([e,t,on])=>`<div class="badge${on?' on':''}"><span class="e">${e}</span>${t}</div>`).join('')}</div></div></div>`;
}
ACT.chtab=b=>{chTab=b.dataset.v;render()};
ACT.gohome=()=>{location.hash='home'};
ACT.gotalk=()=>{location.hash='talk'};

/* ---------- 프로필 ---------- */
function vProfile(){
 if(ACC.srv&&hasAI()&&(!FR||Date.now()-FRT>45000))setTimeout(()=>frRefresh(),0);
 let ts=0,tm=0,tt=0;for(const k in S.days){const x=S.days[k];ts+=x.s||0;tm+=x.m||0;tt+=x.t||0}
 const said=S.hist.reduce((a,h)=>a+(h.turns||0),0)+Math.round(ts/6);
 const ps=W.map(o=>P(o.id)).filter(Boolean),sN=ps.filter(p=>p.s>0);
 const newN=W.filter(o=>{const p=P(o.id);return p&&p.s>0&&p.b<=1}).length,doneN=sN.filter(p=>p.b>=2&&p.b<5).length,masN=sN.filter(p=>p.b>=5).length;
 const known=sN.length;
 const rank=known>=3000?'B2':known>=1700?'B1':known>=800?'A2':'A1';
 /* 어휘 레벨별(20단계) — 학습 순서대로 나눔 */
 const bins=20,per=Math.ceil(W.length/bins);const bars=[...Array(bins)].map((_,i)=>{const sl=W.slice(i*per,(i+1)*per);const a=sl.filter(learned).length;return [a/sl.length,sl.filter(o=>{const p=P(o.id);return p&&p.b>=4}).length/sl.length]});
 const mastery=[['매우 숙달된 단어',sN.filter(p=>p.b>=5).length,'#7b61ff'],['숙달된 단어',sN.filter(p=>p.b>=3&&p.b<5).length,'#a996ff'],['아직 서툰 단어',sN.filter(p=>p.b<3&&!(p.w>0&&p.b<=1)).length,'#d4cbff'],['재학습 필요 단어',sN.filter(p=>p.w>0&&p.b<=1).length,'#ece8ff']];
 const ini=(ACC.nick||'?').slice(0,1).toUpperCase();
 return `<div class="wrap">
 <div class="phead"><button class="pava2" data-act="photo" aria-label="프로필 사진 바꾸기">${avatarH(myPhoto(),S.set.name||ACC.nick,72)}<span class="pedit">✎</span></button><div><b>${esc(S.set.name||ACC.nick)}</b><div class="sm mu">@${esc(ACC.nick)} · ${S.set.lv} ${COURSES[S.set.lv].n}${S.prof&&S.prof.created?' · '+esc(S.prof.created)+' 시작':''}</div><div class="xs" style="color:${ACC.srv?'var(--ok)':'var(--mu)'};font-weight:800">${ACC.srv?'☁️ 구글 드라이브 계정':'📱 이 기기 계정'}</div></div></div>
${ACC.srv&&hasAI()?`<button class="frbtn" data-act="gofr"><span class="fri">👥</span><div style="flex:1;text-align:left"><b>친구</b><div class="xs mu">${FR&&FR.me?esc(FR.me.tag)+' · '+(FR.friends||[]).length+'명':'친구 추가 · 학습 비교 · 함께 챌린지'}</div></div>${FR&&FR.inReq&&FR.inReq.length?`<span class="cnt">${FR.inReq.length}</span>`:''}<span class="mu">›</span></button>`:''}
 <h2 class="sech" style="text-align:center;font-weight:700;color:var(--mu)">학습 하이라이트</h2>
 <div class="hl2"><div class="hlc"><span class="hli" style="background:#8a5cff">❝</span><small>말한 문장</small><b>${said.toLocaleString()}</b></div><div class="hlc"><span class="hli" style="background:#4cc08f">${I.hist}</span><small>공부한 시간</small><b>${tm>=60?Math.floor(tm/60)+'시간 '+(tm%60)+'분':tm+'분'}</b></div></div>
 <div class="hlc wide"><span class="hli" style="background:#e0566e">A</span><small>어휘 및 표현</small><div class="hl3"><div><b>${newN}</b>신규</div><div><b>${doneN}</b>학습 완료</div><div><b>${masN}</b>마스터 완료</div></div></div>
 <div class="vcard"><div class="vtop"><b>나의 어휘력</b><span class="pill">${today().replace(/-/g,'.')} 측정</span></div><div class="vin"><div class="mu">내가 알고 있는 어휘</div><b class="vn">🌿 ${known.toLocaleString()} 개 🌿</b><div class="mu">나의 어휘 등급</div><b class="vn">🌿 ${known?rank:'-'} 🌿</b><div class="xs mu">${known<10?'새로운 어휘 10개 이상 학습하면 측정돼요':'학습한 단어 수와 레벨로 추정한 값이에요'}</div></div></div>
 <div class="card"><b style="font-size:18px">어휘 레벨별 학습 현황</b><div class="lgd"><span><i style="background:#7b61ff"></i>외운 어휘</span><span><i style="background:#d4cbff"></i>학습한 어휘</span><span><i style="background:var(--sf2)"></i>아직 안 배운 어휘</span></div><div class="vbars">${bars.map(([a,m])=>`<span><i style="height:${a*100}%"></i><em style="height:${m*100}%"></em></span>`).join('')}</div><div class="row xs mu" style="justify-content:space-between"><span>레벨1 (A1)</span><span>레벨20 (B2)</span></div></div>
 <div class="card" style="margin-top:12px"><b style="font-size:18px">어휘 숙련도별 학습 현황</b><div class="mbar">${mastery.map(([t,n,c])=>`<i style="flex:${n||0.0001};background:${c}"></i>`).join('')}</div>${mastery.map(([t,n,c])=>`<div class="row" style="justify-content:space-between;padding:6px 0"><span><i class="ldot" style="background:${c}"></i>${t} :</span><b>${n||'-'}</b></div>`).join('')}<div class="dvd"></div><div class="row" style="justify-content:space-between"><span class="mu">총 학습 단어</span><b style="font-size:22px">${known} 개</b></div></div>
 <div class="card lvc" data-act="ltest" role="button" tabindex="0"><span class="lvq">?</span><div><b>내 독일어 레벨 확인하기</b><div class="sm mu">총 20문항 · 3~5분</div></div><span class="mu">›</span></div>
 <div class="card lvc" data-act="calendar" role="button" tabindex="0"><span class="lvq" style="background:#f3f3f3">🔥</span><div><b>불꽃 기록부</b><div class="sm mu">1일 1레슨으로 불꽃 유지!</div></div><span class="mu">›</span></div>
 </div>`;
}

/* ---------- 설정 ---------- */
function vSettings(){
 const s=S.set;loadVoices();
 const seg=(k,opts)=>`<div class="seg">${opts.map(([v,t])=>`<button class="${s[k]===v?'on':''}" data-act="set" data-k="${k}" data-v="${v}">${t}</button>`).join('')}</div>`;
 const pr=S.prof||{};
 return `<div class="wrap" style="display:grid;gap:16px">
 <div class="card" style="display:grid;gap:14px"><b style="font-size:18px">계정</b>
  <div class="row" style="justify-content:space-between"><span>닉네임</span><b>@${esc(ACC.nick)}</b></div>
  <div class="row" style="justify-content:space-between"><span>저장 위치</span><b>${ACC.srv?'구글 드라이브':'이 기기'}</b></div>
  <div class="sm"><span class="mu">저장 상태</span> · <b id="syncst"></b></div>
  <label class="f"><span>부를 이름</span><input class="inp" id="sname" value="${esc(s.name)}"></label>
  <div class="row">${ACC.srv?`<button class="btn ghost" data-act="syncnow">지금 동기화</button><button class="btn ghost" data-act="chpw">비밀번호 바꾸기</button>`:''}<button class="btn line" data-act="logout">로그아웃</button></div>
 </div>
 <div class="card" style="display:grid;gap:14px"><b style="font-size:18px">학습</b>
  <div style="display:grid;gap:6px"><span class="sm mu" style="font-weight:700">현재 코스</span>${seg('lv',LVS.map(l=>[l,l+' '+COURSES[l].n]))}</div>
  <div style="display:grid;gap:6px"><span class="sm mu" style="font-weight:700">고르기 제한 시간</span>${seg('tc',[[5,'5초'],[7,'7초'],[10,'10초']])}</div>
  <div style="display:grid;gap:6px"><span class="sm mu" style="font-weight:700">쓰기 제한 시간</span>${seg('tt',[[10,'10초'],[15,'15초'],[20,'20초']])}</div>
  <div style="display:grid;gap:6px"><span class="sm mu" style="font-weight:700">정답이면 자동으로 다음</span>${seg('auto',[[1,'켜기'],[0,'끄기']])}</div>
  <button class="btn ghost" data-act="goaled">하루 어휘 목표 ${s.n}개 바꾸기</button>
  <button class="btn ghost" data-act="redoob">처음 설정 다시 하기</button>
 </div>
 <div class="card" style="display:grid;gap:14px"><b style="font-size:18px">알림</b>
  ${(()=>{const ps=pushState();return ps==='off'?`<p class="xs mu" style="margin:0">${ACC.srv?'알림 서버가 아직 준비되지 않았어요.':'알림은 서버 계정(구글 드라이브 저장)에서만 쓸 수 있어요.'}</p>`
  :ps==='ios'?`<div class="sm">📲 아이폰은 <b>Safari 공유 버튼 → 홈 화면에 추가</b>한 뒤, 홈 화면의 <b>Los!</b> 앱에서 알림을 켤 수 있어요.</div>`
  :ps==='unsupported'?`<p class="xs mu" style="margin:0">이 브라우저는 알림을 지원하지 않아요.</p>`
  :ps==='denied'?`<div class="sm">🔕 알림이 차단돼 있어요. ${IS_IOS?'아이폰 설정 → 알림 → Los!':'브라우저 사이트 설정'}에서 허용해 주세요.</div>`
  :ps==='granted'?`<div class="row" style="justify-content:space-between"><span>🔔 이 기기 알림</span><b style="color:var(--ok)">켜짐</b></div>`
  :`<button class="btn big" data-act="pushon">🔔 이 기기에서 알림 켜기</button>`})()}
  <div style="display:grid;gap:6px"><span class="sm mu" style="font-weight:700">알림 종류</span><div class="seg">${[['all','모든 알림'],['lesson','레슨·연속 학습만'],['none','받지 않기']].map(([k,t])=>`<button class="${(pr.notif||'all')===k?'on':''}" data-act="pnotif" data-v="${k}">${t}</button>`).join('')}</div></div>
  ${pr.notif!=='none'?`<label class="f"><span>알림 시간 (매일, 그날 아직 공부 안 했으면 알려 드려요)</span><input class="inp" type="time" id="pntime" value="${esc(pr.ntime||'20:00')}" step="3600"></label>`:''}
  ${pushState()==='granted'&&pr.notif!=='none'?`<button class="btn ghost" data-act="pushtest">테스트 알림 보내기</button>`:''}
 </div>
 <div class="card" style="display:grid;gap:14px"><b style="font-size:18px">소리 · 말하기</b>
  <div style="display:grid;gap:6px"><span class="sm mu" style="font-weight:700">발음 자동 재생</span>${seg('voice',[[1,'켜기'],[0,'끄기']])}</div>
  <div style="display:grid;gap:6px"><span class="sm mu" style="font-weight:700">말하기 속도</span>${seg('rate',[[.8,'천천히'],[.95,'보통'],[1.05,'빠르게']])}</div>
  ${VOICES.length&&!hasGoodVoice()?`<div class="sm" style="background:var(--bg2,rgba(127,127,127,.08));border-radius:14px;padding:12px 14px">🎧 더 자연스러운 발음을 원하면<br><b>${IS_IOS?'아이폰 설정 → 손쉬운 사용 → 읽기 및 말하기 → 음성 → 독일어':'시스템 설정 → 손쉬운 사용 → 읽기 및 말하기'}</b>에서 <b>Anna (향상된 음질)</b>을 내려받아 주세요. 받은 뒤 앱을 다시 열면 자동으로 써요.</div>`:''}<label class="f"><span>독일어 목소리 (${VOICES.length}개 설치됨)</span><select class="inp" id="vname"><option value="">자동 선택</option>${VOICES.map(v=>`<option ${v.name===s.vname?'selected':''} value="${esc(v.name)}">${esc(v.name)} (${esc(v.lang)})</option>`).join('')}</select></label>
  <button class="btn ghost" data-act="say" data-t="Hallo! Schön, dich kennenzulernen. Wie geht es dir heute?">${I.spk} 목소리 들어 보기</button>
  <div style="display:grid;gap:6px"><span class="sm mu" style="font-weight:700">비주얼 모드 — 핸즈프리</span>${seg('hf',[[1,'켜기'],[0,'끄기']])}</div>
  <div style="display:grid;gap:6px"><span class="sm mu" style="font-weight:700">비주얼 모드 — 자막</span>${seg('cap',[[1,'독일어 자막'],[0,'숨기기']])}</div>
  <div style="display:grid;gap:6px"><span class="sm mu" style="font-weight:700">채팅 — 한국어 번역 항상 보기</span>${seg('tko',[[1,'켜기'],[0,'끄기']])}</div>
  <div style="display:grid;gap:6px"><span class="sm mu" style="font-weight:700">AI 모델</span>${seg('model',[['claude-haiku-5-5','빠르고 저렴'],['claude-sonnet-5-5','더 자연스러움']])}</div>
  <div class="xs mu">음성 인식: ${STT_OK?'이 브라우저에서 사용 가능 ✓':'지원하지 않아요 — 키보드의 🎤 받아쓰기를 써 주세요'}</div>
 </div>
 <div class="card" style="display:grid;gap:10px"><b style="font-size:18px">기록</b>
  <div class="row"><button class="btn ghost" data-act="export">백업 파일 받기</button><label class="btn ghost" style="cursor:pointer">백업 불러오기<input type="file" id="imp" accept="application/json" hidden></label></div>
  <button class="btn line" data-act="reset" style="width:max-content">학습 기록 초기화</button></div>
 <p class="xs mu">단어·예문: 독일어 A2·B1 필수어휘(WORTLISTE) 교재, 직접 정리한 A1·추가 어휘(<span class="plus">추가</span>) · 말하기 자료: 과외 자료 · 한글 발음은 참고용 근사 표기 · 발음 점수는 음성 인식 결과와 정답 문장의 단어 일치율이에요.</p></div>`;
}
ACT.pushon=b=>{pushAsk().then(ok=>{toast(ok?'알림을 켰어요 🔔':'알림이 켜지지 않았어요');render()})};
ACT.pnotif=b=>{S.prof=S.prof||{};S.prof.notif=b.dataset.v;S.prof.ntime=S.prof.ntime||'20:00';save();render();if(b.dataset.v!=='none'&&pushState()==='default')pushAsk().then(()=>render())};
ACT.pushtest=async b=>{b.disabled=true;try{await api('pushtest',{});toast('보냈어요! 몇 초 안에 도착해요')}catch(e){toast('보내지 못했어요: '+e.message)}b.disabled=false};
document.addEventListener('change',e=>{if(e.target.id==='pntime'){S.prof=S.prof||{};S.prof.ntime=(e.target.value||'20:00').slice(0,2)+':00';e.target.value=S.prof.ntime;save();toast('매일 '+S.prof.ntime+'에 알려 드릴게요')}});
ACT.set=b=>{const v=b.dataset.v;const k=b.dataset.k;S.set[k]=isNaN(+v)?v:+v;S.set.ts=Date.now();save();render()};
ACT.syncnow=async()=>{await initSync();await pushSync();toast('동기화했어요')};
ACT.redoob=()=>confirmBox('처음 설정(목표·레벨)을 다시 할까요? 학습 기록은 그대로예요.',()=>startOnboarding());
ACT.chpw=()=>{openSheet(`<form id="pwf" style="display:grid;gap:12px"><div class="row" style="justify-content:space-between"><h2>비밀번호 바꾸기</h2><button type="button" class="chip" data-act="close">닫기</button></div><input class="inp" type="password" name="o" placeholder="지금 비밀번호" required><input class="inp" type="password" name="n" placeholder="새 비밀번호 (4자 이상)" minlength="4" required autocomplete="new-password"><button class="btn big">바꾸기</button></form>`)};
document.addEventListener('submit',async e=>{if(e.target.id!=='pwf')return;e.preventDefault();const f=new FormData(e.target);try{const oph=await pwHash(ACC.nick,f.get('o'));if(oph!==ACC.ph)throw new Error('지금 비밀번호가 맞지 않아요');const nph=await pwHash(ACC.nick,f.get('n'));await api('password',{newPh:nph});ACC.ph=nph;localStorage.setItem('los.session',JSON.stringify(ACC));closeSheet();toast('비밀번호를 바꿨어요')}catch(er){toast(er.message,3000)}});
ACT.export=()=>{const blob=new Blob([JSON.stringify(syncBody())],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='los-deutsch-'+ACC.nick+'-'+today()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)};
ACT.reset=()=>confirmBox('학습 기록을 모두 지울까요? 되돌릴 수 없어요.',()=>{const keep={set:S.set,prof:S.prof,notes:{myscen:S.notes.myscen||[]}};S={...blank(),...keep};S.resetAt=Date.now();S.set.ts=Date.now();save();render();toast('초기화했어요')});
ACT.unsave=b=>{S.saved=S.saved.filter(x=>x.id!==b.dataset.id);save();render()};

function vIrv(){
 const q=(sub.q||'').trim(),qn=norm(q);const L=IRV.filter(v=>!q||norm(v[0]).includes(qn)||v[6].includes(q));
 const mk=f=>`${f}`;
 return `<div class="wrap" style="padding-top:8px">${backBtn}<h1 class="subh">불규칙동사 144개</h1><p class="mu" style="margin-top:-6px">부정형 → 과거 → 과거분사, 그리고 haben/sein을 함께 외워요.</p>
 <div class="row"><button class="btn big" style="flex:1" data-act="irvgo">랜덤 8개 퀴즈</button><button class="btn big ghost" style="flex:1" data-act="irvgo" data-s="1">sein 동사만</button></div>
 <input class="inp" id="irvq" type="search" placeholder="🔎 동사 · 뜻 검색" value="${esc(q)}" style="margin-top:12px" autocapitalize="off">
 <div class="irvl" id="irvl">${irvList(L)}</div></div>`;
}
function irvList(L){return L.map(v=>`<div class="irvr"><button class="spk" data-act="say" data-t="${esc(v[0]+', '+v[1]+', '+(v[3]==='S'?'ist ':'hat ')+v[2])}" aria-label="듣기">${I.spk}</button><div><b lang="de">${esc(v[0])}</b> · ${esc(v[1])} · <span class="${v[3]==='H'?'':'irvs'}">${v[3]==='S'?'ist':v[3]==='H/S'?'hat/ist':'hat'}</span> ${esc(v[2])}<div class="xs mu">${esc(v[6])} · er ${esc(v[4])}</div></div></div>`).join('')||'<div class="empty">찾는 동사가 없어요.</div>'}
document.addEventListener('input',e=>{if(e.target.id==='irvq'){sub.q=e.target.value;const q=sub.q.trim(),qn=norm(q);$('#irvl').innerHTML=irvList(IRV.filter(v=>!q||norm(v[0]).includes(qn)||v[6].includes(q)))}});
ACT.irvgo=b=>startIrv(b.dataset.s?IRV.filter(v=>v[3]!=='H'):null);
function vDs(){
 const t=dsToday();
 return `<div class="wrap" style="padding-top:8px">${backBtn}<h1 class="subh">매일 독한문장 30</h1><p class="mu" style="margin-top:-6px">하루 한 문장씩 — 오늘은 #${t+1}이에요. 듣고 따라 말한 뒤 짝 맞추기로 확인해요.</p>
 <div class="row"><button class="btn big" style="flex:1" data-act="dsgo" data-i="${t}">오늘부터 5문장</button><button class="btn big ghost" style="flex:1" data-act="dsall">30문장 짝 맞추기</button></div>
 <div class="mlist" style="margin-top:12px">${DS.map((d,i)=>`<div class="dsr${i===t?' on':''}"><span class="dsn">${i+1}</span><div style="flex:1"><b lang="de">${esc(d[0])}</b><div class="sm mu">${esc(d[1])}</div></div>${spkBtn(d[0])}<button class="chip" data-act="dsgo" data-i="${i}" data-n="1">연습</button></div>`).join('')}</div></div>`;
}
function vD5(){
 if(!DW.length){loadDict().then(()=>{if(sub&&sub.k==='d5')render()}).catch(()=>toast('단어장을 불러오지 못했어요'));return `<div class="wrap" style="padding-top:8px">${backBtn}<div class="empty">단어장 불러오는 중…</div></div>`}
 const t=dayNo(),dueN=DW.filter(o=>{const p=P(o.id);return p&&p.s>0&&p.d<=t}).length;
 const deck=st=>{const L=DW.filter(o=>o.s===st),k=L.filter(learned).length;return `<button class="mrow" data-act="d5go" data-s="${st}"><span class="mic2" style="font-size:13px;font-weight:900;color:#f5a623">${'★'.repeat(st)}</span><b>${['','덜 중요한 어휘','중요 어휘','필수 어휘'][st]} · ${DLV[st]} 수준<small class="mu" style="display:block;font-weight:600;font-size:13px">${k.toLocaleString()} / ${L.length.toLocaleString()}개 학습 · 10개씩</small></b><span class="mu">›</span></button>`};
 return `<div class="wrap" style="padding-top:8px">${backBtn}<h1 class="subh">단어장 5800</h1><p class="mu" style="margin-top:-6px">독한사전의 중요 어휘예요. 예문을 붙인 단어는 차례로 코스 레슨(A2 필수 어휘 · B1 중요 어휘 · B2 심화 어휘 유닛)으로 옮겨 가요. 아직 옮기지 않은 ${DW.length.toLocaleString()}개는 여기서 카드와 짝 맞추기로 미리 익힐 수 있어요.</p>
 ${dueN?`<button class="btn big" data-act="d5go" data-s="0" style="width:100%">오늘 복습할 사전 단어 ${dueN}개</button>`:''}
 <div class="mlist" style="margin-top:10px">${[3,2,1].filter(st=>DW.some(o=>o.s===st)).map(deck).join('')}</div>
 <p class="xs mu">원본 단어장에 예문이 없어서 단어와 뜻만 있어요. 철자가 이상한 단어를 발견하면 알려 주세요.</p></div>`;
}
function vVerbs(){
 const names=Object.keys(VERBS);const v=sub.v||names[0];const f=VERBS[v];
 return `<div class="wrap" style="padding-top:8px"><button class="chip" data-act="xback">← 연습</button>
 <div class="sec" style="margin-top:14px"><h1 style="font-size:28px">동사 현재형 변화</h1><p class="mu">빈칸에 알맞은 형태를 써 보세요. sie/Sie 형태는 미리 채워 뒀어요.</p></div>
 <div class="scroll" style="margin-top:12px"><div class="row" style="flex-wrap:nowrap">${names.map(n=>`<button class="chip${n===v?' on':''}" data-act="verb" data-v="${n}">${n}</button>`).join('')}</div></div>
 <div class="card sec" style="max-width:560px"><div class="row" style="justify-content:space-between"><div><b style="font-size:26px">${v}</b> <span class="mu">${esc(f[6])}</span></div>${spkBtn(v)}</div>
 <table class="vt" style="margin-top:10px"><tbody>${PRON.map((p,i)=>`<tr><td>${p}</td><td>${i===5?`<input value="${f[5]}" disabled>`:`<input data-i="${i}" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" lang="de">`}</td></tr>`).join('')}</tbody></table>
 <div class="row" style="margin-top:14px"><button class="btn" data-act="vcheck" data-v="${v}">채점하기</button><button class="btn ghost" data-act="vshow" data-v="${v}">정답 보기</button></div><p id="vres" class="mu"></p></div></div>`;
}
ACT.verb=b=>{sub={k:'verbs',v:b.dataset.v};render()};
ACT.vcheck=ACT.vshow=b=>{const a=b.dataset.act,f=VERBS[b.dataset.v];let ok=0;$$('.vt input[data-i]').forEach(inp=>{const i=+inp.dataset.i;if(a==='vshow'){inp.value=f[i];inp.className='';return}const g=norm(inp.value)===norm(f[i]);inp.className=g?'ok':'no';if(g)ok++});$('#vres').textContent=a==='vshow'?'정답을 채웠어요. 소리 내어 읽어 보세요.':`5개 중 ${ok}개 정답${ok===5?' — 완벽해요!':''}`};
function vT1(){
 return `<div class="wrap" style="padding-top:8px"><button class="chip" data-act="xback">← 연습</button>
 <div class="sec" style="margin-top:14px"><h1 style="font-size:28px">B1 말하기 Teil 1 · 함께 계획하기</h1><p class="mu">한국어를 보고 독일어로 먼저 말해 본 뒤 눌러서 확인해요.</p>
 <div class="row"><button class="btn" data-act="speak1">카드로 연습하기</button><button class="btn ghost" data-act="rp" data-id="b1-teil1" data-m="voice">${I.mic} AI 파트너와 실전</button></div></div>
 <div class="sec grid2">${T1.map(([k,d],i)=>`<div class="card" style="display:grid;gap:8px"><div class="mu sm">${i+1}</div><b>${esc(k)}</b><details><summary class="sm" style="cursor:pointer;color:var(--pri);font-weight:800;min-height:32px">독일어 보기</summary><div class="row" style="margin-top:6px;flex-wrap:nowrap;align-items:flex-start"><div style="font-weight:700;flex:1">${esc(d)}</div>${spkBtn(d)}</div></details></div>`).join('')}</div></div>`;
}
const SLIDES=[['주제 소개','Ich möchte heute über das Thema „{t}“ sprechen.','Meine Präsentation besteht aus fünf Teilen.'],['내 경험','Ich habe damit folgende Erfahrung gemacht: …','Als ich jünger war, …'],['한국의 상황','In meinem Heimatland Korea ist das so: …','Bei uns in Korea …'],['장단점과 내 생각','Ein Vorteil ist, dass … Ein Nachteil ist, dass …','Meiner Meinung nach …'],['마무리와 인사','Zum Schluss möchte ich sagen, dass …','Vielen Dank für Ihre Aufmerksamkeit!']];
function vT2(i){
 if(i==null)return `<div class="wrap" style="padding-top:8px"><button class="chip" data-act="xback">← 연습</button>
 <div class="sec" style="margin-top:14px"><h1 style="font-size:28px">B1 말하기 Teil 2 · 발표하기</h1><p class="mu">주제를 고르면 5단계 발표 틀, 3분 타이머, AI 시험관 연습이 나와요.</p></div>
 <div class="sec wlist">${T2.map(([d,k],j)=>`<button class="wl" data-act="t2" data-i="${j}"><div><div class="w">${esc(d)}</div><div class="k">${esc(k)}</div></div><span class="mu">›</span></button>`).join('')}</div></div>`;
 const [d,k]=T2[i];
 return `<div class="wrap" style="padding-top:8px"><button class="chip" data-act="t2" >← 주제 목록</button>
 <div class="sec" style="margin-top:14px;display:grid;gap:8px"><div class="row" style="flex-wrap:nowrap;align-items:flex-start"><h1 style="font-size:26px;flex:1">${esc(d)}</h1>${spkBtn(d)}</div><div class="mu">${esc(k)}</div></div>
 <div class="sec card" style="display:flex;align-items:center;gap:14px;flex-wrap:wrap"><b id="t2clock" style="font-size:40px;font-variant-numeric:tabular-nums">3:00</b><button class="btn" data-act="t2timer">발표 시작</button><button class="btn ghost" data-act="t2ai" data-i="${i}">${I.mic} AI 시험관과 연습</button></div>
 <div class="sec grid2">${SLIDES.map(([h,a,b],j)=>`<div class="card" style="display:grid;gap:6px"><span class="pill" style="width:max-content">${j+1}. ${h}</span><div>${esc(a.replace('{t}',d))}</div><div class="mu">${esc(b)}</div></div>`).join('')}</div>
 <div class="sec"><h2>내 발표 메모</h2><textarea id="t2note" data-i="${i}" lang="de" placeholder="여기에 발표 내용을 써 두면 이 주제에 저장돼요">${esc(S.notes['t2-'+i]||'')}</textarea></div></div>`;
}
ACT.t2=b=>{sub={k:'t2',i:b.dataset.i!=null?+b.dataset.i:null};render();scrollTo(0,0)};
let T2T=null;
ACT.t2timer=b=>{if(T2T){clearInterval(T2T);T2T=null;b.textContent='발표 시작';return}let s=180;b.textContent='멈추기';const c=$('#t2clock');T2T=setInterval(()=>{s--;if(!document.body.contains(c)){clearInterval(T2T);T2T=null;return}c.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');if(s<=0){clearInterval(T2T);T2T=null;b.textContent='다시 시작';toast('3분이 지났어요')}},1000)};

document.addEventListener('change',async e=>{
 if(e.target.id==='vname'){S.set.vname=e.target.value;save();say('Hallo, ich bin deine Stimme.')}
 if(e.target.id==='imp'){const f=e.target.files[0];if(!f)return;try{mergeRemote(JSON.parse(await f.text()));save();render();toast('백업을 합쳤어요')}catch(er){toast('백업 파일을 읽지 못했어요')}}
});

/* ---------- word sheet ---------- */
function wordSheet(id){
 const o=WID[id];if(!o)return;const p=P(id);const c=CH[o.ci];
 const stt=!p?'아직 안 배운 단어':`복습 단계 ${p.b} · ${p.d<=dayNo()?'오늘 복습':noToStr(p.d)+' 복습 예정'}${p.w?` · ${p.w}번 틀림`:''}`;
 openSheet(`<div style="display:grid;gap:14px">
 <div class="row" style="justify-content:space-between"><span class="pill">${c.lv} · ${esc(c.ko)} · ${TY[o.t]}${o.nt.includes('+')?' · 추가 단어':''}</span><button class="chip" data-act="close">닫기</button></div>
 <div class="row" style="flex-wrap:nowrap"><div style="font-size:clamp(28px,7vw,38px);font-weight:900;flex:1;line-height:1.15">${dispH(o)}</div>${spkBtn(disp(o))}</div>
 <div class="mu">[${esc(hangul(disp(o)))}]${o.pl?` · 복수 die ${esc(o.pl)}`:''}${o.f?` · 여성형 die ${esc(o.f)}`:''}${o.nt.filter(x=>x!=='+').length?' · '+esc(o.nt.filter(x=>x!=='+').join(' ')):''}</div>
 <div style="font-size:20px;font-weight:800">${esc(o.ko)}${o.s?` <span class="mu" style="font-size:14px">사전 중요도 ${'★'.repeat(o.s)}</span>`:''}</div><div class="mu">${esc(o.en)}</div>${IRVM[o.w]?`<div><div class="sm mu" style="font-weight:800;margin-bottom:6px">불규칙동사 변화</div>${irvTable(IRVM[o.w])}</div>`:''}
 <div class="exp" style="background:var(--sf)"><div class="row" style="flex-wrap:nowrap;align-items:flex-start"><div style="flex:1"><div style="font-weight:700">${esc(o.ex)}</div><div class="mu sm">${esc(o.exk)}</div></div>${spkBtn(o.ex)}</div></div>
 <div class="sm mu">${stt}</div>
 <div class="row"><button class="btn${p&&p.st?' ghost':''}" data-act="star" data-id="${id}">${p&&p.st?'★ 별표됨':'☆ 별표'}</button><button class="btn ghost" data-act="askw" data-id="${id}">🤖 AI에게 더 묻기</button></div></div>`);
}
ACT.word=b=>wordSheet(b.dataset.id);
ACT.star=b=>{const id=b.dataset.id;const p=P(id)||{b:0,d:dayNo(),w:0,s:0,st:0};p.st=p.st?0:1;setP(id,p);save();if($('#sheet').classList.contains('on')&&$('#shc [data-act=askw]'))wordSheet(id);$$(`.star[data-id="${id}"]`).forEach(s=>s.classList.toggle('on',!!p.st));toast(p.st?'별표했어요':'별표를 뺐어요')};

/* ---------- sheet & dialogs ---------- */
function openSheet(h){const c=$('#shc');c.innerHTML='<div class="grab" aria-hidden="true"></div>'+h;c.style.transform='';c.scrollTop=0;$('#sheet').classList.add('on')}
function closeSheet(){const s=$('#sheet');s.classList.remove('on');$('#shc').style.transform=''}
/* 시트: 위쪽(손잡이·여백)을 잡고 아래로 끌면 닫혀요. 내용이 맨 위일 때는 어디를 잡아도 돼요 */
(()=>{const c=$('#shc');let y0=0,x0=0,dy=0,t0=0,drag=false,cand=false;
 c.addEventListener('touchstart',e=>{const t=e.touches[0];const top=c.getBoundingClientRect().top;cand=(t.clientY-top<64)||c.scrollTop<=0;if(e.target.closest('input,textarea,select,.hscroll,.nrow'))cand=t.clientY-top<64;y0=t.clientY;x0=t.clientX;dy=0;t0=Date.now();drag=false},{passive:true});
 c.addEventListener('touchmove',e=>{if(!cand)return;const t=e.touches[0],d=t.clientY-y0;if(!drag){if(d>8&&Math.abs(d)>Math.abs(t.clientX-x0)&&(c.scrollTop<=0||y0-c.getBoundingClientRect().top<64)){drag=true;c.style.transition='none'}else if(d<-4){cand=false;return}else return}
  dy=Math.max(0,d);c.style.transform=`translateY(${dy}px)`;e.preventDefault()},{passive:false});
 const end=()=>{if(!drag)return;drag=false;const v=dy/Math.max(1,Date.now()-t0);c.style.transition='transform .22s ease';
  if(dy>110||v>.6){c.style.transform='translateY(100%)';setTimeout(()=>{closeSheet();c.style.transition=''},200)}else{c.style.transform='';setTimeout(()=>c.style.transition='',230)}};
 c.addEventListener('touchend',end);c.addEventListener('touchcancel',end);
 /* 마우스(PC)로도 손잡이를 끌어 닫을 수 있어요 */
 c.addEventListener('mousedown',e=>{if(!e.target.closest('.grab'))return;const top=c.getBoundingClientRect().top;y0=e.clientY;t0=Date.now();dy=0;drag=true;c.style.transition='none';
  const mv=ev=>{dy=Math.max(0,ev.clientY-y0);c.style.transform=`translateY(${dy}px)`},up=()=>{removeEventListener('mousemove',mv);removeEventListener('mouseup',up);end()};addEventListener('mousemove',mv);addEventListener('mouseup',up)});
})();
/* ---------- 뒤로 가기 (왼쪽 가장자리에서 오른쪽으로 밀기) ---------- */
const vis=id=>{const e=document.getElementById(id);return e&&e.classList.contains('on')};
function backTarget(){
 if(vis('sheet'))return{el:null,go:closeSheet};
 if(vis('voice'))return{el:$('#voice'),go:()=>ACT.voff()};
 if(vis('chat'))return{el:$('#chat'),go:()=>ACT.cclose()};
 if(vis('ses'))return{el:$('#ses'),go:()=>ACT.sclose()};
 if(vis('lsn'))return{el:$('#lsn'),go:()=>ACT.lclose()};
 const ob=$('#onb');if(ob&&getComputedStyle(ob).display!=='none'){if(OB&&OB.i>0&&!['loading','final'].includes(OBSTEPS[OB.i]))return{el:ob,go:()=>{OB.i--;obDraw()},stay:true};return null}
 if(!ACC)return null;
 if(sub)return{el:$('#view'),go:()=>{sub=null;render();scrollTo(0,0)},stay:true};
 if(route==='set')return{el:$('#view'),go:()=>{location.hash='me'},stay:true};
 if(route==='fr')return{el:$('#view'),go:()=>{location.hash='me'},stay:true};
 return null;
}
function goBack(){const t=backTarget();if(t)t.go();return !!t}
(()=>{let sx=0,sy=0,tg=null,on=false,dx=0,t0=0;const EDGE=28;
 addEventListener('touchstart',e=>{const t=e.touches[0];tg=null;on=false;if(t.clientX>EDGE||e.touches.length>1)return;tg=backTarget();sx=t.clientX;sy=t.clientY;dx=0;t0=Date.now()},{passive:true});
 addEventListener('touchmove',e=>{if(!tg)return;const t=e.touches[0],x=t.clientX-sx,y=t.clientY-sy;
  if(!on){if(x>10&&Math.abs(x)>Math.abs(y)*1.3){on=true;if(tg.el){tg.el.style.transition='none';tg.el.style.boxShadow='-8px 0 24px rgba(0,0,0,.12)'}}else if(Math.abs(y)>12){tg=null;return}else return}
  dx=Math.max(0,x);if(tg.el)tg.el.style.transform=`translateX(${dx}px)`;e.preventDefault()},{passive:false});
 const end=()=>{if(!tg||!on){tg=null;return}const el=tg.el,v=dx/Math.max(1,Date.now()-t0),ok=dx>innerWidth*.33||v>.55;const T=tg;tg=null;on=false;
  if(!el){if(ok)T.go();return}
  el.style.transition='transform .2s ease';
  if(ok){el.style.transform=`translateX(${innerWidth}px)`;setTimeout(()=>{T.go();el.style.transition='none';el.style.transform='';el.style.boxShadow='';if(T.stay){el.style.opacity='0';requestAnimationFrame(()=>{el.style.transition='opacity .15s';el.style.opacity='';setTimeout(()=>el.style.transition='',160)})}},190)}
  else{el.style.transform='';setTimeout(()=>{el.style.transition='';el.style.boxShadow=''},210)}};
 addEventListener('touchend',end);addEventListener('touchcancel',end);
 /* PC: 마우스 뒤로 버튼·Alt+← 도 같은 동작 */
 addEventListener('keydown',e=>{if(e.altKey&&e.key==='ArrowLeft'&&goBack())e.preventDefault();if(e.key==='Escape'&&vis('sheet'))closeSheet()});
 addEventListener('mouseup',e=>{if(e.button===3&&goBack())e.preventDefault()});
})();
ACT.close=closeSheet;
$('#sheet').addEventListener('click',e=>{if(e.target.id==='sheet')closeSheet()});
function confirmBox(msg,yes){openSheet(`<div style="display:grid;gap:16px"><b style="font-size:19px">${esc(msg)}</b><div class="row"><button class="btn" id="cyes">네</button><button class="btn ghost" data-act="close">아니요</button></div></div>`);$('#cyes').onclick=()=>{closeSheet();yes()}}

/* ---------- global events ---------- */
document.addEventListener('click',e=>{
 const tb=e.target.closest('a.tab');if(tb&&tb.getAttribute('href')==='#'+route&&location.hash==='#'+route){e.preventDefault();sub=null;render();scrollTo(0,0);return}
 const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act;
 if(a==='say'){speakNow(b.dataset.t);return}
 if(ACT[a]){ACT[a](b,e)}
});
document.addEventListener('input',e=>{
 const id=e.target.id;
 if(id==='grange'){const k=e.target.dataset.k;S.set[k]=+e.target.value;S.set.ts=Date.now();save();const g=$('#gval');if(g)g.textContent=S.set[k]}
 if(id==='wq'){wq.q=e.target.value;wq.lim=60;$('#wres').innerHTML=wResults()}
  if(id==='sname'){S.set.name=e.target.value.slice(0,20);S.set.ts=Date.now();save()}
 if(id==='t2note'){S.notes['t2-'+e.target.dataset.i]=e.target.value;save()}
});
/* ---------- lesson screen ---------- */
let curL=null;
ACT.lesson=b=>openLesson(b.dataset.id);
function openLesson(id){
 const L=LESS[id];if(!L)return;curL=L;closeSheet();
 const r=S.les[id]||{a:[0,0,0,0]};const a=r.a||[0,0,0,0];const n=L.words.length;
 const A0=L.al?[['오늘의 수업',Math.round(L.al.it.length*.6)+'분','var(--yel)',I.play,'글자 카드 '+L.al.it.length+'개 + 듣고 고르기'],['따라 말하기',Math.round(L.al.it.length*.4)+'분','var(--red)',I.mic,'예시 단어 소리 내어 말하기'],['듣고 받아쓰기','4분','var(--pur)',I.apply,'오늘 배운 단어를 듣고 철자 쓰기'],['실전 대화','5분','#7c6cf2',I.chat,hasAI()?'AI와 이름·단어 철자 말하기':'철자 표현 따라 말하기']]:[['오늘의 수업',Math.round(n*.9)+'분','var(--yel)',I.play,'새 단어 '+n+'개 익히고 바로 퀴즈'],['스피킹 연습',Math.round(n*.6)+'분','var(--red)',I.mic,'예문 듣고 따라 말하기'],['상황별 응용 연습',Math.round(n*.7)+'분','var(--pur)',I.apply,'빈칸 채우기 · 문장 만들기'],['실전 대화','5분','#7c6cf2',I.chat,hasAI()?'AI 튜터와 이번 단어로 대화':'따라 말하기 대화 (AI 연결 시 자유 대화)']];
 const A=L.test?[['듣고 고르기','3분','var(--yel)',I.spk,(L.chk?'지난 4일 단어':'5일 동안 배운 소리')+' 10개 듣고 고르기'],['짝 맞추기','3분','var(--red)',I.apply,'한국어 ↔ 독일어 15쌍 맞추기']]
  :L.ph?[['소리 카드','5분','var(--yel)',I.play,'단어를 누르면 발음 · 따라 말하기'],['짝 맞추기','3분','var(--red)',I.apply,'한국어 ↔ 독일어 칸 맞추기']]:A0.slice(0,2);
 const X=L.ph||L.test?[]:A0.slice(2).map((x,k)=>[...x,k+2]);
 const tr=L.test&&r.a&&r.a[0]&&r.a[1]&&!r.pass?`<div class="card" style="text-align:center;display:grid;gap:8px"><b>지난 점검 ${r.sc}% — ${PASS}% 이상이면 통과예요</b><button class="btn" data-act="lbo">보충 수업 하고 다시 점검하기</button></div>`:'';
 const wl=L.ph?(L.test?'':phTable(L.ph.g)):L.al?`<div class="algrid">${L.al.it.map(x=>`<button class="alc" data-act="say" data-t="${esc(x[1]||x[3])}"><b>${esc(x[0])}</b><small>${esc(x[2])}</small></button>`).join('')}</div>`:L.words.map(wRow).join('');
 $('#lsn').innerHTML=`<div class="lhd"><button class="ib" data-act="lclose" aria-label="뒤로">${I.back}</button><span class="sm mu" style="font-weight:800">${L.lv} · 레슨 ${L.day}/${LORDER[L.lv].length}</span><button class="ib" data-act="unitw" data-ci="${L.ci}" aria-label="유닛 단어">${I.book}</button></div>
 <div class="lbody">
 <div class="lhero"><span class="bg1"></span><span class="bg2"></span>${avatar(L.unit.tu,'ava')}<small>${L.unit.lab||'유닛 '+L.unit.no} · DAY ${L.no}</small><h1>${esc(L.ks.exk)}</h1><div class="de row" style="justify-content:center;gap:6px">${esc(L.ks.ex)} ${spkBtn(L.ks.ex)}</div></div>
 <div class="sm mu" style="font-weight:800;margin-top:6px">오늘의 활동 2개${L.test?` · ${PASS}% 이상이면 다음 단계로`:''}</div>
 <div class="acts">${A.map(([t,m,c,ic,d],i)=>`<button class="act" data-act="lact" data-i="${i}"><span class="ic" style="background:${c}">${ic}</span><span><b>${t}</b><small>${m} · ${d}</small></span><span class="ok${a[i]?' on':''}">${I.check}</span></button>`).join('')}</div>${tr}
 ${X.length?`<div class="sm mu" style="font-weight:800;margin-top:4px">더 연습하고 싶다면 (선택)</div><div class="acts">${X.map(([t,m,c,ic,d,i])=>`<button class="act" data-act="lact" data-i="${i}" style="opacity:.85"><span class="ic" style="background:${c}">${ic}</span><span><b>${t}</b><small>${m} · ${d}</small></span><span class="ok${a[i]?' on':''}">${I.check}</span></button>`).join('')}</div>`:''}
 ${r.st?`<div class="row" style="justify-content:center"><span class="starsbig" style="font-size:28px">${[1,2,3].map(k=>`<i class="${k<=r.st?'on':''}">★</i>`).join('')}</span></div>`:''}
 ${wl?`<div class="sec" style="margin-top:6px"><h2 style="font-size:17px;margin-bottom:6px">${L.al?'이번 레슨 글자':L.ph?'이번 레슨 소리':L.chk?'점검할 단어':'이번 레슨 단어'}</h2><div class="wlist">${wl}</div></div>`:''}
 </div>`;
 $('#lsn').classList.add('on');$('#lsn').scrollTop=0;document.body.style.overflow='hidden';
}
ACT.lclose=()=>{$('#lsn').classList.remove('on');document.body.style.overflow='';curL=null;render()};

/* ---------- 친구 · 함께 하는 챌린지 ---------- */
const PRESET=[['🦊','#ffb36b'],['🐻','#c9a27a'],['🐼','#cfd8e3'],['🐯','#ffcf5c'],['🐰','#ffc4d6'],['🐸','#9be37b'],['🐧','#9ec5ff'],['🦁','#ffd35c'],['🐨','#c3c9d6'],['🐵','#e0b48a'],['🐙','#ff9eb0'],['🦄','#d7b8ff']];
const AVC=['#ff8a65','#ffb020','#4cc08f','#3b82f6','#8b5cf6','#ec4899','#14b8a6','#f97316'];
function avatarH(photo,name,sz){
 sz=sz||44;const st=`width:${sz}px;height:${sz}px;font-size:${Math.round(sz*.46)}px`;
 if(photo&&photo.startsWith('data:image/'))return `<span class="av" style="${st}"><img src="${photo}" alt=""></span>`;
 const m=String(photo||'').match(/^p:(\d+)$/);if(m&&PRESET[+m[1]]){const [e,bg]=PRESET[+m[1]];return `<span class="av" style="${st};background:${bg}">${e}</span>`}
 const n=String(name||'?');let h=0;for(const ch of n)h=(h*31+ch.codePointAt(0))>>>0;
 return `<span class="av" style="${st};background:${AVC[h%AVC.length]};color:#fff;font-weight:900">${esc(n.slice(0,1).toUpperCase())}</span>`;
}
let FR=null,FRT=0,FRBUSY=null,FRERR=0;
const myPhoto=()=>{try{return localStorage.getItem('los.photo.'+(ACC&&ACC.key))||''}catch(e){return ''}};
function setMyPhoto(p){try{localStorage.setItem('los.photo.'+ACC.key,p||'')}catch(e){}if(FR&&FR.me)FR.me.photo=p}
function loadFR(force){
 if(!ACC||!ACC.srv||!hasAI())return Promise.resolve(null);
 if(!force&&FR&&Date.now()-FRT<45000)return Promise.resolve(FR);
 if(FRBUSY)return FRBUSY;
 FRBUSY=api('friends',{}).then(j=>{FR=j;FRT=Date.now();if(j.me)setMyPhoto(j.me.photo);return j}).catch(e=>{FRERR=Date.now();return FR}).finally(()=>{FRBUSY=null});
 return FRBUSY;
}
function frRefresh(force){if(!force&&!FR&&FRERR&&Date.now()-FRERR<20000)return;loadFR(force).then(()=>{if(['fr','chal','me'].includes(route))render()})}
/* 사진 고르기: 가운데를 정사각형으로 잘라 192px로 줄여요 */
function pickPhoto(){
 const inp=document.createElement('input');inp.type='file';inp.accept='image/*';
 inp.onchange=async()=>{const f=inp.files&&inp.files[0];if(!f)return;
  try{const url=URL.createObjectURL(f);const img=new Image();img.src=url;await img.decode();
   const s=Math.min(img.naturalWidth,img.naturalHeight),cv=document.createElement('canvas');cv.width=cv.height=192;
   cv.getContext('2d').drawImage(img,(img.naturalWidth-s)/2,(img.naturalHeight-s)/2,s,s,0,0,192,192);URL.revokeObjectURL(url);
   await savePhoto(cv.toDataURL('image/jpeg',.82));
  }catch(e){toast('사진을 불러오지 못했어요')}};
 inp.click();
}
async function savePhoto(p){
 closeSheet();setMyPhoto(p);render();
 if(ACC.srv&&hasAI()){try{await api('photo',{photo:p});toast(p?'프로필 사진을 바꿨어요':'사진을 지웠어요')}catch(e){toast('저장하지 못했어요: '+e.message)}}
}
ACT.photo=()=>{openSheet(`<b style="font-size:20px">프로필 사진</b>
 <div style="display:grid;gap:10px;margin-top:14px"><button class="btn big" data-act="photopick">📷 앨범에서 고르기</button>
 <div class="sm mu" style="margin-top:6px">또는 캐릭터 고르기</div><div class="pgrid">${PRESET.map(([e,bg],i)=>`<button data-act="photopre" data-i="${i}" style="background:${bg}" aria-label="캐릭터 ${i+1}">${e}</button>`).join('')}</div>
 ${myPhoto()?`<button class="btn ghost" data-act="photodel">사진 지우기</button>`:''}</div>`)};
ACT.photopick=()=>{closeSheet();pickPhoto()};
ACT.photopre=b=>savePhoto('p:'+b.dataset.i);
ACT.photodel=()=>savePhoto('');
ACT.gofr=()=>{location.hash='fr'};

const weekXP=p=>(p.week||[]).reduce((a,x)=>a+x.xp,0),weekM=p=>(p.week||[]).reduce((a,x)=>a+x.m,0);
function vFriends(){
 if(!ACC.srv||!hasAI())return `<div class="wrap"><div class="empty">친구 기능은 서버 계정에서만 쓸 수 있어요.</div></div>`;
 if(!FR){if(FRERR&&Date.now()-FRERR<20000)return `<div class="wrap"><div class="empty">친구 정보를 불러오지 못했어요.<br><button class="btn sm" style="margin-top:12px" data-act="frretry">다시 시도</button></div></div>`;frRefresh();return `<div class="wrap"><div class="empty">친구 정보를 불러오는 중…</div></div>`}
 if(sub)return vCompare(sub);
 const me=FR.me,fs=FR.friends||[],ins=FR.inReq||[],outs=FR.outReq||[];
 const relBtn=u=>u.rel==='self'?'<span class="pill">나</span>':u.rel==='friend'?'<span class="pill ok">친구</span>':u.rel==='sent'?'<span class="pill">요청 보냄</span>':u.rel==='got'?`<button class="btn sm" data-act="facc" data-n="${esc(u.nick)}" data-y="1">수락</button>`:`<button class="btn sm" data-act="freq" data-t="${esc(u.tag)}">친구 요청</button>`;
 return `<div class="wrap frw">
 <div class="myid"><div class="row" style="gap:14px">${avatarH(me.photo,me.name,56)}<div style="flex:1;min-width:0"><small>내 아이디</small><b id="mytag">${esc(me.tag)}</b></div><button class="btn sm ghost" data-act="cptag">복사</button></div><p class="xs" style="margin:10px 0 0;opacity:.85">친구에게 이 아이디를 알려 주세요. 검색창에 그대로 넣으면 찾을 수 있어요.</p></div>
 <form class="frsearch" id="frsf"><input class="inp" id="frq" placeholder="친구 아이디 (예: 민지#2)" autocomplete="off" autocapitalize="off" enterkeyhint="search"><button class="btn">검색</button></form>
 <div id="frres">${FR._found===undefined?'':FR._found?`<div class="frow card">${avatarH(FR._found.photo,FR._found.name,48)}<div class="fi"><b>${esc(FR._found.tag)}</b><span class="sm mu">🔥 ${FR._found.streak}일 연속 · ${esc(FR._found.lv)}</span></div>${relBtn(FR._found)}</div>`:`<div class="empty sm">그 아이디를 찾을 수 없어요. 닉네임과 # 뒤 번호를 확인해 주세요.</div>`}</div>
 ${ins.length?`<div class="sec"><h2>받은 친구 요청 <span class="cnt">${ins.length}</span></h2>${ins.map(u=>`<div class="frow card">${avatarH(u.photo,u.name,48)}<div class="fi"><b>${esc(u.tag)}</b><span class="sm mu">🔥 ${u.streak}일 연속</span></div><button class="btn sm" data-act="facc" data-n="${esc(u.nick)}" data-y="1">수락</button><button class="btn sm ghost" data-act="facc" data-n="${esc(u.nick)}" data-y="">거절</button></div>`).join('')}</div>`:''}
 <div class="sec"><h2>친구 ${fs.length}명</h2>${fs.length?`<div class="frlist">${fs.sort((a,b)=>weekXP(b)-weekXP(a)).map((u,i)=>`<button class="frow" data-act="fropen" data-n="${esc(u.nick)}">${avatarH(u.photo,u.name,48)}<div class="fi"><b>${esc(u.name)}</b><span class="xs mu">${esc(u.tag)}</span></div><div class="fst"><span class="fire">🔥 ${u.streak}</span><span class="xs mu">이번 주 ${weekXP(u)} XP</span></div><span class="mu">›</span></button>`).join('')}</div>`:`<div class="empty sm">아직 친구가 없어요. 위에서 친구 아이디를 검색해 보세요!</div>`}</div>
 ${outs.length?`<div class="sec"><h2 class="mu" style="font-size:15px">보낸 요청</h2>${outs.map(u=>`<div class="frow">${avatarH(u.photo,u.name,36)}<div class="fi"><b class="sm">${esc(u.tag)}</b><span class="xs mu">수락을 기다리는 중</span></div><button class="chip" data-act="fdel" data-n="${esc(u.nick)}">취소</button></div>`).join('')}</div>`:''}
 </div>`;
}
function vCompare(nick){
 const me=FR.me,f=(FR.friends||[]).find(u=>u.nick===nick);
 if(!f){sub=null;return vFriends()}
 const days=['월','화','수','목','금','토','일'],mx=Math.max(1,...me.week.map(x=>x.xp),...f.week.map(x=>x.xp));
 const rows=[['🔥 연속 학습',me.streak,f.streak,'일'],['⚡ 오늘 XP',me.today.xp,f.today.xp,''],['🏆 이번 주 XP',weekXP(me),weekXP(f),''],['⏱ 이번 주 학습',weekM(me),weekM(f),'분'],['📚 배운 단어',me.total.n,f.total.n,'개'],['✅ 완료 레슨',me.total.l,f.total.l,'개']];
 const win=weekXP(me)===weekXP(f)?0:weekXP(me)>weekXP(f)?1:2;
 return `<div class="wrap frw">
 <div class="vs card"><div class="vsp">${avatarH(me.photo,me.name,64)}<b>나</b>${win===1?'<span class="crown">👑</span>':''}</div><div class="vsx">VS</div><div class="vsp">${avatarH(f.photo,f.name,64)}<b>${esc(f.name)}</b>${win===2?'<span class="crown">👑</span>':''}</div></div>
 <div class="card"><b>이번 주 XP</b><div class="lgd" style="margin:8px 0"><span><i style="background:var(--pri)"></i>나</span><span><i style="background:#ff9f43"></i>${esc(f.name)}</span></div>
 <div class="wkc">${days.map((d,i)=>`<div class="wkd"><div class="wkb"><i style="height:${me.week[i].xp/mx*100}%;background:var(--pri)" title="${me.week[i].xp}"></i><i style="height:${f.week[i].xp/mx*100}%;background:#ff9f43" title="${f.week[i].xp}"></i></div><small>${d}</small></div>`).join('')}</div></div>
 <div class="card cmpt">${rows.map(([t,a,b,u])=>`<div><span class="${a>b?'w':''}">${a.toLocaleString()}${u}</span><small>${t}</small><span class="${b>a?'w':''}">${b.toLocaleString()}${u}</span></div>`).join('')}</div>
 <button class="btn big" data-act="chnew" data-n="${esc(f.nick)}">🏆 ${esc(f.name)}님과 챌린지 하기</button>
 <button class="btn ghost" data-act="fdel" data-n="${esc(f.nick)}" data-c="1">친구 삭제</button></div>`;
}
document.addEventListener('submit',async e=>{if(e.target.id!=='frsf')return;e.preventDefault();const q=$('#frq').value.trim();if(!q)return;
 try{const j=await api('find',{tag:q});FR._found=j.user||null}catch(err){toast(err.message);return}render();const i=$('#frq');if(i)i.value=q});
ACT.cptag=()=>{const t=FR&&FR.me&&FR.me.tag;if(!t)return;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('아이디를 복사했어요: '+t),()=>toast(t))};
ACT.freq=async b=>{b.disabled=true;try{const j=await api('freq',{tag:b.dataset.t});toast(j.rel==='friend'?'친구가 됐어요! 🎉':'친구 요청을 보냈어요');if(FR._found)FR._found.rel=j.rel;await loadFR(true);render()}catch(e){toast(e.message);b.disabled=false}};
ACT.facc=async b=>{b.disabled=true;try{await api('facc',{nick:b.dataset.n,yes:!!b.dataset.y});toast(b.dataset.y?'친구가 됐어요! 🎉':'요청을 거절했어요');FR._found=undefined;await loadFR(true);render()}catch(e){toast(e.message);b.disabled=false}};
ACT.fdel=b=>{const go=async()=>{try{await api('fdel',{nick:b.dataset.n});sub=null;await loadFR(true);render()}catch(e){toast(e.message)}};if(b.dataset.c)confirmBox('친구를 삭제할까요?',go);else go()};
ACT.fropen=b=>{sub=b.dataset.n;render();scrollTo(0,0)};

/* 챌린지 탭: 친구와 함께 */
const CHT={m:['⏱','학습 시간','분'],n:['📚','배운 단어','개'],d:['📅','매일 공부','일'],xp:['⚡','XP','XP']};
function chalFriendsH(){
 if(!ACC.srv||!hasAI())return '';
 if(!FR){if(FRERR&&Date.now()-FRERR<20000)return '';frRefresh();return `<div class="sec"><h2>친구와 함께</h2><div class="empty sm">불러오는 중…</div></div>`}
 const cs=FR.chals||[],inv=cs.filter(c=>c.mine==='inv'),on=cs.filter(c=>c.mine==='in'&&c.state!=='done'),done=cs.filter(c=>c.mine==='in'&&c.state==='done').slice(0,3);
 const card=c=>{const [ic,nm,u]=CHT[c.type]||CHT.m,ins=c.rows.filter(r=>r.st==='in'),mx=Math.max(1,...ins.map(r=>r.score));
  return `<div class="chc card${c.state==='done'?' done':''}"><div class="chh"><span class="chi">${ic}</span><div style="flex:1"><b>${c.days}일 ${nm} 챌린지</b><div class="xs mu">${c.state==='done'?'끝났어요 · '+c.end.slice(5).replace('-','/'):c.dayNo+'일째 / '+c.days+'일 · '+c.end.slice(5).replace('-','/')+' 까지'}</div></div>${c.state!=='done'?`<button class="chip" data-act="chleave" data-id="${c.id}">나가기</button>`:''}</div>
  <div class="lb">${c.rows.map((r,i)=>`<div class="lbr${r.nick===FR.me.nick?' me':''}${r.st!=='in'?' wait':''}"><span class="rk r${i+1}">${r.st!=='in'?'…':c.state==='done'&&i===0?'👑':i+1}</span>${avatarH(r.photo,r.name,36)}<div class="lbn"><b>${r.nick===FR.me.nick?'나':esc(r.name)}</b>${r.st==='in'?`<div class="lbbar"><i style="width:${r.score/mx*100}%"></i></div>`:'<span class="xs mu">초대 수락 대기 중</span>'}</div><b class="lbs">${r.st==='in'?r.score.toLocaleString()+'<small>'+u+'</small>':''}</b></div>`).join('')}</div></div>`};
 return `<div class="sec"><div class="row" style="justify-content:space-between;align-items:center"><h2 style="margin:0">친구와 함께</h2>${(FR.friends||[]).length?`<button class="btn sm" data-act="chnew">+ 새 챌린지</button>`:''}</div>
 ${inv.map(c=>{const [ic,nm]=CHT[c.type]||CHT.m;return `<div class="chinv card"><span class="chi">${ic}</span><div style="flex:1"><b>${esc(c.owner)}님의 초대</b><div class="sm mu">${c.days}일 ${nm} 챌린지</div></div><button class="btn sm" data-act="chacc" data-id="${c.id}" data-y="1">참가</button><button class="chip" data-act="chacc" data-id="${c.id}" data-y="">거절</button></div>`}).join('')}
 ${on.map(card).join('')}
 ${!(FR.friends||[]).length?`<div class="card frcta"><span style="font-size:40px">👥</span><div style="flex:1"><b>친구와 같이 공부해요</b><div class="sm mu">친구를 추가하면 학습량을 비교하고 함께 챌린지를 할 수 있어요</div></div><button class="btn sm" data-act="gofr">친구 추가</button></div>`:!on.length&&!inv.length?`<div class="empty sm">진행 중인 챌린지가 없어요. 친구와 새 챌린지를 시작해 보세요!</div>`:''}
 ${done.length?`<details class="chdone"><summary class="sm mu">지난 챌린지 ${done.length}개</summary>${done.map(card).join('')}</details>`:''}</div>`;
}
let CHN={type:'m',days:7,sel:[]};
ACT.chnew=b=>{const fs=(FR&&FR.friends)||[];if(!fs.length){location.hash='fr';return}CHN={type:'m',days:7,sel:b&&b.dataset&&b.dataset.n?[b.dataset.n]:[]};chnSheet()};
function chnSheet(){const fs=FR.friends||[];openSheet(`<b style="font-size:20px">새 챌린지</b>
 <div class="sm mu" style="margin:14px 0 8px">함께할 친구 (최대 10명)</div><div class="chsel">${fs.map(u=>`<button class="${CHN.sel.includes(u.nick)?'on':''}" data-act="chsel" data-n="${esc(u.nick)}">${avatarH(u.photo,u.name,44)}<span>${esc(u.name)}</span></button>`).join('')}</div>
 <div class="sm mu" style="margin:16px 0 8px">무엇으로 겨룰까요?</div><div class="seg">${Object.entries(CHT).map(([k,[ic,nm]])=>`<button class="${CHN.type===k?'on':''}" data-act="chtype" data-v="${k}">${ic} ${nm}</button>`).join('')}</div>
 <div class="sm mu" style="margin:16px 0 8px">기간</div><div class="seg">${[3,7,14].map(d=>`<button class="${CHN.days===d?'on':''}" data-act="chdays" data-v="${d}">${d}일</button>`).join('')}</div>
 <button class="btn big" style="margin-top:20px;width:100%" data-act="chmake" ${CHN.sel.length?'':'disabled'}>챌린지 시작하기</button>`)}
ACT.chsel=b=>{const n=b.dataset.n,i=CHN.sel.indexOf(n);if(i>=0)CHN.sel.splice(i,1);else if(CHN.sel.length<10)CHN.sel.push(n);chnSheet()};
ACT.chtype=b=>{CHN.type=b.dataset.v;chnSheet()};
ACT.chdays=b=>{CHN.days=+b.dataset.v;chnSheet()};
ACT.chmake=async b=>{b.disabled=true;try{await api('chnew',{type:CHN.type,days:CHN.days,members:CHN.sel});closeSheet();toast('챌린지를 시작했어요! 친구가 수락하면 함께 겨뤄요 🏆');await loadFR(true);sub=null;location.hash='chal';render()}catch(e){toast(e.message);b.disabled=false}};
ACT.chacc=async b=>{b.disabled=true;try{await api('chacc',{id:b.dataset.id,yes:!!b.dataset.y});toast(b.dataset.y?'챌린지에 참가했어요! 🔥':'초대를 거절했어요');await loadFR(true);render()}catch(e){toast(e.message);b.disabled=false}};
ACT.chleave=b=>confirmBox('이 챌린지에서 나갈까요?',async()=>{try{await api('chleave',{id:b.dataset.id});await loadFR(true);render()}catch(e){toast(e.message)}});

ACT.frretry=()=>{FRERR=0;frRefresh(true);render()};
