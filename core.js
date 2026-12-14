/* Los! 독일어 — core: 유틸, 발음, 데이터, 저장·동기화, 음성 */
'use strict';
const {TOPICS,CATS,PRON,VERBS,T1,T2}=window.LOS_DATA;

/* ---------- icons ---------- */
const sv=(p,f)=>`<svg viewBox="0 0 24 24" fill="${f||'none'}" stroke="${f?'none':'currentColor'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const I={
home:sv('<path d="M4 10 12 4l8 6v9a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>'),
talk:sv('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M17 5.5a4 4 0 0 1 0 6M19.5 3a7.5 7.5 0 0 1 0 11"/>'),
explore:sv('<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>'),
saved:sv('<path d="M6 3.5h12a1 1 0 0 1 1 1V21l-7-4.5L5 21V4.5a1 1 0 0 1 1-1z"/>'),
prac:sv('<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>'),
prof:sv('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
cal:sv('<rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01"/>'),
hist:sv('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>'),
heart:sv('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>'),
heartf:sv('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>','currentColor'),
sliders:sv('<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>'),
user:sv('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>','currentColor'),
botf:sv('<path d="M6 20c-1.5-2-2-5-2-8a8 8 0 0 1 16 0c0 3-.5 6-2 8-1 1-2-.5-3 0s-2 1-3 1-2-.5-3-1-2 1-3 0z"/>','currentColor'),
wand:sv('<path d="m4 20 11-11M14 4v3M12.5 5.5h3M19 9v3M17.5 10.5h3M8 3v2M7 4h2"/>'),
edit:sv('<path d="M4 20h4L19 9l-4-4L4 16z"/>'),
chal:sv('<path d="M7 4h10v4a5 5 0 0 1-10 0z"/><path d="M7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3M12 13v4M8 21h8M9.5 17h5"/>'),
fire:'<svg viewBox="0 0 24 24" fill="#ff7a1a"><path d="M12 2s5 4.6 5 10.2A5 5 0 0 1 7 12c0-2 .8-3.4 2-4.6 0 2 1 3.2 2 3.6C11 7.6 12 2 12 2z"/><path d="M12 22a6 6 0 0 1-6-6c0-1.4.4-2.6 1-3.6.4 2.6 2.4 4 5 4s4.6-1.4 5-4c.6 1 1 2.2 1 3.6a6 6 0 0 1-6 6z" opacity=".55"/></svg>',
spk:sv('<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>'),
mic:sv('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),
send:sv('<path d="M5 12h14M13 6l6 6-6 6"/>'),
play:sv('<path d="M8 5v14l11-7z"/>','currentColor'),
chat:sv('<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>'),
apply:sv('<path d="M12 3v4M12 17v4M3 12h4M17 12h4"/><circle cx="12" cy="12" r="4"/>'),
book:sv('<path d="M4 4h11a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z"/><path d="M4 17a3 3 0 0 1 3-3h11"/>'),
check:sv('<path d="m5 12 5 5 9-10"/>'),
back:sv('<path d="m15 5-7 7 7 7"/>'),
x:sv('<path d="M6 6l12 12M18 6 6 18"/>'),
tr:sv('<path d="M4 5h8M8 3v2M6 5c0 4 3 7 6 8M10 5c-1 4-3 7-6 8"/><path d="m13 21 4-9 4 9M14.5 18h5"/>'),
eye:sv('<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><path d="M3 3l18 18"/>'),
mark:sv('<path d="M6 3.5h12a1 1 0 0 1 1 1V21l-7-4.5L5 21V4.5a1 1 0 0 1 1-1z"/>'),
markf:sv('<path d="M6 3.5h12a1 1 0 0 1 1 1V21l-7-4.5L5 21V4.5a1 1 0 0 1 1-1z"/>','currentColor'),
gear:sv('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),
phone:sv('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>'),
kb:sv('<rect x="2.5" y="6" width="19" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>'),
cc:sv('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 10.5a2.5 2.5 0 1 0 0 3M17 10.5a2.5 2.5 0 1 0 0 3"/>'),
hands:sv('<path d="M3 12a9 9 0 0 1 18 0"/><rect x="2" y="12" width="5" height="8" rx="2"/><rect x="17" y="12" width="5" height="8" rx="2"/>'),
blank:sv('<path d="M3 7h18M3 12h5M14 12h7M3 17h18"/><path d="M9 12h4" stroke-dasharray="1 2"/>'),
art:sv('<circle cx="6" cy="12" r="3"/><circle cx="12" cy="12" r="3"/><circle cx="18" cy="12" r="3"/>'),
order:sv('<rect x="3" y="4" width="7" height="6" rx="2"/><rect x="14" y="4" width="7" height="6" rx="2"/><rect x="3" y="14" width="18" height="6" rx="2"/>'),
redo:sv('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>'),
bot:'<svg viewBox="0 0 48 48"><path d="M24 6V3" stroke="#ffb020" stroke-width="2" stroke-linecap="round"/><circle cx="24" cy="3" r="2.6" fill="#ffc23d"/><path d="M7 14a7 7 0 0 1 7-7h20a7 7 0 0 1 7 7v13a7 7 0 0 1-7 7H22l-9 7v-7h-1a5 5 0 0 1-5-5z" fill="#2f55ff"/><rect x="12" y="12" width="24" height="15" rx="7.5" fill="#fff"/><ellipse cx="19.5" cy="18.5" rx="2.2" ry="2.8" fill="#16206b"/><ellipse cx="28.5" cy="18.5" rx="2.2" ry="2.8" fill="#16206b"/><ellipse cx="15.5" cy="23" rx="1.8" ry="1.2" fill="#ff8a65"/><ellipse cx="32.5" cy="23" rx="1.8" ry="1.2" fill="#ff8a65"/><path d="M21 22.5q3 2.6 6 0" stroke="#16206b" stroke-width="1.4" fill="none" stroke-linecap="round"/></svg>'
};

/* ---------- tutor avatars (original illustrations) ---------- */
const AV={
lena:{n:'Lena',bg:'#dbe5ff',skin:'#f7d4bb',hair:'#f0bf4f',shirt:'#2f55ff',st:'bob'},
jonas:{n:'Jonas',bg:'#ffe5c4',skin:'#eab896',hair:'#6b4226',shirt:'#0f9f63',st:'beard'},
mia:{n:'Mia',bg:'#ffdbe3',skin:'#c98d63',hair:'#2b1d16',shirt:'#8b5cf6',st:'curly'},
emil:{n:'Emil',bg:'#d6f4e5',skin:'#f1caa6',hair:'#24242c',shirt:'#ff7a1a',st:'glasses'}
};
function avatar(k,cls){
 const A=AV[k]||AV.lena,h=A.hair,s=A.skin;let back='',front='',extra='';
 if(A.st==='bob'){back=`<ellipse cx="50" cy="47" rx="28" ry="29" fill="${h}"/><rect x="22" y="44" width="56" height="24" rx="10" fill="${h}"/>`;front=`<path d="M30 45c1-14 10-21 21-21s19 7 20 19c-9-7-19-9-28-5-5 2-8 5-13 7z" fill="${h}"/>`}
 else if(A.st==='beard'){front=`<path d="M30 45c-1-15 9-22 20-22s20 7 19 22c-3-7-8-10-15-11-9 1-17 4-24 11z" fill="${h}"/>`;extra=`<path d="M31 51c1 14 9 21 19 21s18-7 19-21c-3 6-9 9-19 9s-16-3-19-9z" fill="${h}"/><path d="M44 60q6 4 12 0" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".85"/>`}
 else if(A.st==='curly'){back=[[30,38],[70,38],[25,52],[75,52],[28,66],[72,66],[40,26],[60,26],[50,22]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="11" fill="${h}"/>`).join('');front=[[36,33],[46,29],[56,29],[65,34]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="${h}"/>`).join('')}
 else{front=`<path d="M30 46c-2-15 8-23 21-23 12 0 20 8 19 21-6-9-14-11-22-11-7 0-13 5-18 13z" fill="${h}"/>`;extra=`<g fill="none" stroke="#24242c" stroke-width="2"><circle cx="43" cy="49" r="5.6"/><circle cx="57" cy="49" r="5.6"/><path d="M48.6 49h2.8"/></g>`}
 return `<svg class="${cls||'av'}" viewBox="0 0 100 100" style="border-radius:50%;overflow:hidden;display:block" aria-label="${A.n}" role="img"><rect width="100" height="100" fill="${A.bg}"/>${back}<rect x="44" y="62" width="12" height="13" rx="4" fill="${s}" style="filter:brightness(.93)"/><path d="M16 102c2-19 16-28 34-28s32 9 34 28z" fill="${A.shirt}"/><ellipse cx="50" cy="48" rx="19" ry="21.5" fill="${s}"/><circle cx="43" cy="49" r="2.3" fill="#2a2230"/><circle cx="57" cy="49" r="2.3" fill="#2a2230"/><circle cx="38.5" cy="56" r="3.2" fill="#ff8a95" opacity=".35"/><circle cx="61.5" cy="56" r="3.2" fill="#ff8a95" opacity=".35"/><path d="M44 58q6 5 12 0" stroke="#2a2230" stroke-width="2" fill="none" stroke-linecap="round"/>${front}${extra}</svg>`;
}

/* ---------- utils ---------- */
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const josa=(s,a,b)=>{const m=String(s).match(/[가-힣](?=[^가-힣]*$)/);if(!m)return b;return (m[0].charCodeAt(0)-0xAC00)%28?a:b};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
function toast(m,ms){$$('.toast').forEach(t=>t.remove());const t=document.createElement('div');t.className='toast';t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),ms||2300)}

/* ---------- hangul pronunciation (참고용 근사 표기) ---------- */
const KO={ON:{b:'ㅂ',p:'ㅍ',d:'ㄷ',t:'ㅌ',g:'ㄱ',k:'ㅋ',f:'ㅍ',v:'ㅂ',s:'ㅅ',z:'ㅈ',ts:'ㅊ',tsh:'ㅊ',sh:'ㅅ',ç:'ㅎ',x:'ㅎ',h:'ㅎ',l:'ㄹ',r:'ㄹ',m:'ㅁ',n:'ㄴ',ng:'ㅇ',j:'ㅇ',pf:'ㅍ'},
SOLO:{b:'브',p:'프',d:'드',t:'트',g:'그',k:'크',f:'프',v:'브',s:'스',z:'즈',ts:'츠',tsh:'치',sh:'슈',ç:'히',x:'흐',h:'흐',r:'르',j:'이',pf:'프'},
CODA:{l:'ㄹ',m:'ㅁ',n:'ㄴ',ng:'ㅇ'},V:{a:'ㅏ',e:'ㅔ',i:'ㅣ',o:'ㅗ',u:'ㅜ',ä:'ㅔ',ö:'ㅚ',ü:'ㅟ',ɐ:'ㅓ'},Y:{a:'ㅑ',e:'ㅖ',i:'ㅣ',o:'ㅛ',u:'ㅠ',ä:'ㅖ',ö:'ㅚ',ü:'ㅟ',ɐ:'ㅕ'}};
const CHO='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ',JUNG='ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ',JONG=['','ㄱ','ㄲ','ㄳ','ㄴ','ㄵ','ㄶ','ㄷ','ㄹ','ㄺ','ㄻ','ㄼ','ㄽ','ㄾ','ㄿ','ㅀ','ㅁ','ㅂ','ㅄ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
const syl=(c,v,f)=>String.fromCharCode(0xAC00+(CHO.indexOf(c)*21+JUNG.indexOf(v))*28+JONG.indexOf(f||''));
function toPh(w){
 w=w.toLowerCase().replace(/ß/g,'ss').replace(/é/g,'e').replace(/y/g,'ü');
 const out=[];let i=0;const isV=c=>!!c&&'aeiouäöü'.includes(c);let lastV=false;const at=s=>w.startsWith(s,i);
 while(i<w.length){
  if(i>0&&!isV(w[i-1])&&w[i-1]!=='h')lastV=false;
  const c=w[i],prev=lastV?'a':(w[i-1]||''),start=i===0;
  if(at('tsch')){out.push(['C','tsh']);i+=4;continue}
  if(at('sch')){out.push(['C','sh']);i+=3;continue}
  if(start&&(at('st')||at('sp'))){out.push(['C','sh']);i+=1;continue}
  if(at('tion')){out.push(['C','ts'],['V','i'],['V','o'],['C','n']);i+=4;continue}
  if(at('chs')){out.push(['C','k'],['C','s']);i+=3;continue}
  if(at('ch')){out.push(['C','aou'.includes(w[i-1]||'')?'x':'ç']);i+=2;continue}
  if(at('ig')&&i+2===w.length){out.push(['V','i'],['C','ç']);i+=2;continue}
  if(at('ei')||at('ai')){out.push(['V','a'],['V','i']);i+=2;continue}
  if(at('ie')){out.push(['V','i']);i+=2;continue}
  if(at('eu')||at('äu')){out.push(['V','o'],['V','i']);i+=2;continue}
  if(at('au')){out.push(['V','a'],['V','u']);i+=2;continue}
  if(at('er')&&i+2===w.length&&i>0){if(w.length<=4)out.push(['V','e']);out.push(['V','ɐ']);i+=2;continue}
  if(at('dt')){out.push(['C','t']);i+=2;continue}
  if(at('ll')&&isV(w[i+2])){out.push(['C','l'],['C','l']);i+=2;continue}
  if(at('ng')){out.push(['C','ng']);i+=2;continue}
  if(at('nk')){out.push(['C','ng'],['C','k']);i+=2;continue}
  if(at('pf')){out.push(['C','pf']);i+=2;continue}
  if(at('ph')){out.push(['C','f']);i+=2;continue}
  if(at('th')){out.push(['C','t']);i+=2;continue}
  if(at('qu')){out.push(['C','k'],['C','v']);i+=2;continue}
  if(at('tz')||c==='z'){out.push(['C','ts']);i+=at('tz')?2:1;continue}
  if(at('ck')){out.push(['C','k']);i+=2;continue}
  if(c==='x'){out.push(['C','k'],['C','s']);i++;continue}
  if(isV(c)){if(w[i+1]===c&&c!=='i'&&c!=='u')i++;if(c==='e'&&i===w.length-1&&i>0){out.push(['V','e']);i++;continue}
   out.push(['V',c]);i++;if(w[i]==='h')i++;lastV=true;continue}
  if(c==='r'&&isV(prev)&&!isV(w[i+1])){out.push(['V','ɐ']);i++;continue}
  let k=c;if(c==='w')k='v';else if(c==='v')k='f';else if(c==='c')k='k';
  else if(c==='s')k=isV(w[i+1])&&(start||isV(prev)||'lnmr'.includes(prev))?'z':'s';
  if(w[i+1]===c)i++;
  if(!isV(w[i+1])&&w[i+1]!=='l'&&w[i+1]!=='r'||i===w.length-1){if(k==='b')k='p';else if(k==='d')k='t';else if(k==='g')k='k'}
  if(!KO.ON[k]){i++;continue}
  out.push(['C',k]);i++;
 }
 return out;
}
function hWord(w){
 const ph=toPh(w);let res='';
 const coda=vi=>{const a=ph[vi+1],b=ph[vi+2];return a&&a[0]==='C'&&KO.CODA[a[1]]&&(!b||b[0]==='C')?KO.CODA[a[1]]:''};
 const addCoda=c=>{const l=res.charCodeAt(res.length-1)-0xAC00;if(res&&l>=0&&l%28===0){res=res.slice(0,-1)+String.fromCharCode(0xAC00+l+JONG.indexOf(c));return true}return false};
 for(let i=0;i<ph.length;i++){
  const [t,v]=ph[i];
  if(t==='V'){const cd=coda(i);res+=syl('ㅇ',KO.V[v],cd);if(cd)i++;continue}
  const n=ph[i+1];
  if(n&&n[0]==='V'){if(v==='ng')addCoda('ㅇ');let ch=KO.ON[v]||'ㅇ',vv=KO.V[n[1]];if(v==='sh'||v==='j')vv=KO.Y[n[1]];if(v==='j')ch='ㅇ';const cd=coda(i+1);res+=syl(ch,vv,cd);i+=cd?2:1;continue}
  if(KO.CODA[v]&&addCoda(KO.CODA[v]))continue;
  res+=({l:'르',m:'므',n:'느',ng:'응'})[v]||KO.SOLO[v]||'';
 }
 return res;
}
const hangul=s=>String(s).replace(/([A-Za-zäöüß])['’]s\b/g,'$1s').replace(/\b(jmdm|jmdn|jmds|Akk|Dat|etw|ugs|frml)\./g,'').replace(/\(.*?\)/g,' ').split(/[^A-Za-zÄÖÜäöüßé]+/).filter(Boolean).map(hWord).join(' ');

/* ---------- data ---------- */
let CH=[],W=[],BY={},WID={};
const LVS=['A1','A2','B1','B2'];
const COURSES={
 A1:{n:'왕초보',t:'독일어 첫마디 떼기',tu:['lena','jonas'],d:'인사, 숫자, 가족, 장보기처럼 매일 쓰는 말부터 시작해요. 짧은 문장을 듣고 따라 말하며 독일어 소리에 익숙해져요.',c:['#dbe5ff','#ffe5c4']},
 A2:{n:'초급',t:'일상 대화 자신 있게',tu:['mia','jonas'],d:'여행, 집, 건강, 일 같은 상황에서 필요한 표현을 익혀요. A2 필수어휘 교재 단어와 예문으로 구성했어요.',c:['#ffdbe3','#ffe5c4']},
 B1:{n:'중급',t:'내 생각을 말하는 독일어',tu:['emil','lena'],d:'의견을 말하고 계획을 세우고 경험을 이야기해요. B1 필수어휘와 Goethe B1 말하기 자료를 바탕으로 했어요.',c:['#d6f4e5','#dbe5ff']},
 B2:{n:'고급',t:'깊이 있는 독일어',tu:['mia','emil'],d:'사회, 환경, 일, 토론 표현까지. 자연스러운 구어와 관용 표현으로 대화의 폭을 넓혀요.',c:['#ffdbe3','#d6f4e5'],nw:1}
};
const TY={n:'명사',v:'동사',a:'형용사·부사',p:'표현'};
const disp=o=>(o.a?o.a+' ':'')+o.w;
const dispH=o=>(o.a?`<span class="art ${o.a.split('/')[0]}">${esc(o.a)}</span> `:'')+esc(o.w);
let LESS={},UNITS={A1:[],A2:[],B1:[],B2:[]},LORDER={A1:[],A2:[],B1:[],B2:[]};
let ALCI=-1,PHCI=[];
const spellOut=w=>[...String(w)].filter(c=>/[\p{L}]/u.test(c)).map(c=>c==='ß'?'Eszett':c.toUpperCase()).join(', ');
function buildLessons(){
 LESS={};UNITS={A1:[],A2:[],B1:[],B2:[]};LORDER={A1:[],A2:[],B1:[],B2:[]};
 const AL=window.LOS_GRAMMAR.AL;
 if(ALCI<0){CH.push({lv:'A1',de:'Alphabet & Aussprache',ko:'알파벳과 발음',tp:''});ALCI=CH.length-1;BY[ALCI]=[]}
 /* 발음 5일 블록 2개 — 왕초보 첫 10일 */
 const PH=window.LOS_PH;
 if(PH&&!PHCI.length)[['Aussprache · Block 1','발음 블록 1 · 파열음·마찰음'],['Aussprache · Block 2','발음 블록 2 · R·콧소리·연결음']].forEach(([de,ko])=>{CH.push({lv:'A1',de,ko,tp:''});PHCI.push(CH.length-1);BY[CH.length-1]=[]});
 if(PH)[0,1].forEach(b=>{
  const pu={ci:PHCI[b],no:0,lab:'발음 '+(b+1),ls:[],tu:COURSES.A1.tu[b%2],alpha:true,ph:true};
  PH.DAYS.slice(b*5,b*5+5).forEach((d,j)=>{const k=b*5+j;const g=(d.g||[]).map(PH.grp);
   const L={id:'ph.'+k,ci:PHCI[b],k,no:j+1,unit:pu,words:[],ph:d,test:!!d.test,lv:'A1',title:d.t,ks:{ex:d.test?'Kleiner Test':g.map(x=>x.r[0][1]).join(' · '),exk:d.t}};
   pu.ls.push(L);LESS[L.id]=L;LORDER.A1.push(L)});
  UNITS.A1.push(pu);
 });
 const au={ci:ALCI,no:0,lab:'알파벳',ls:[],tu:'lena',alpha:true};
 AL.forEach((a,k)=>{const L={id:'al.'+k,ci:ALCI,k,no:k+1,unit:au,words:[],al:a,ks:{ex:a.ks[0],exk:a.ks[1]},lv:'A1',day:k+1,title:a.t};au.ls.push(L);LESS[L.id]=L;LORDER.A1.push(L)});
 UNITS.A1.push(au);
 CH.forEach((c,ci)=>{
  const ws=BY[ci]||[];if(!ws.length)return;
  const n=Math.max(1,Math.round(ws.length/8)),sz=Math.ceil(ws.length/n);
  const lv=c.lv,nu=UNITS[lv].filter(x=>!x.alpha).length,u={ci,no:nu+1,ls:[],tu:COURSES[lv].tu[nu%2]};
  for(let k=0;k<n;k++){
   const words=ws.slice(k*sz,(k+1)*sz);if(!words.length)continue;
   const ks=words.find(o=>{const n=o.ex.split(/\s+/).length;return n>=3&&n<=9})||words[0];
   const L={id:ci+'.'+k,ci,k,no:u.ls.length+1,unit:u,words,ks,lv,day:LORDER[lv].length+1,title:c.ko+(n>1?' '+(k+1):'')};
   u.ls.push(L);LESS[L.id]=L;LORDER[lv].push(L);
  }
  UNITS[lv].push(u);
 });
 /* 5일 단위: 레슨 4개마다 점검 레슨 1개 — 80% 이상이면 통과, 아니면 보충 후 재점검 */
 for(const lv of Object.keys(LORDER)){
  const out=[];let run=[];
  for(const L of LORDER[lv]){out.push(L);if(L.al||L.ph)continue;run.push(L);
   if(run.length===4){const u=L.unit,id='chk.'+L.id;
    const C={id,ci:L.ci,k:L.k,unit:u,words:[].concat(...run.map(x=>x.words)),chk:true,test:true,src:run.map(x=>x.id),lv,title:'5일 점검',ks:{ex:'Wiederholung',exk:'지난 4일 복습 테스트'}};
    u.ls.splice(u.ls.indexOf(L)+1,0,C);LESS[id]=C;out.push(C);run=[]}}
  out.forEach((L,i)=>L.day=i+1);LORDER[lv]=out;
 }
 for(const lv of Object.keys(UNITS))UNITS[lv].forEach(u=>u.ls.forEach((L,i)=>L.no=i+1));
}
const PASS=80;
/* 오늘의 새 단어: 지금 레슨부터 3개 레슨 안의 단어를 사전 중요도(★) 높은 순으로 먼저 */
function newWords(n){
 const out=[],seen=new Set(),ls=LORDER[S.set.lv]||[],i=Math.max(0,ls.indexOf(curLesson()));
 const add=o=>{if(!learned(o)&&!seen.has(o.id)){seen.add(o.id);out.push(o)}return out.length>=n};
 const near=[].concat(...ls.slice(i,i+3).map(L=>L.words));near.sort((a,b)=>(b.s||0)-(a.s||0));
 for(const o of near)if(add(o))return out;
 for(const L of ls.slice(i+3))for(const o of L.words)if(add(o))return out;
 return out;
}
function plan(n){const d=due();const nw=newWords(n);let r=Math.min(d.length,nw.length?Math.ceil(n*.6):n);let k=Math.min(nw.length,n-r);if(r+k<n)r=Math.min(d.length,n-k);return{rev:d.slice(0,r),nw:nw.slice(0,k)}}
/* 단어장 5800 — 필요할 때만 불러와요 */
let DW=[],DWID={},DWP=null;
const DLV={3:'A2',2:'B1',1:'B2'};
function loadDict(){if(DW.length)return Promise.resolve(DW);
 const cw=W.filter(o=>o.s>0&&/^d\d/.test(o.id));if(cw.length){DW=cw;cw.forEach(o=>{o.lv=o.lv||(CH[o.ci]&&CH[o.ci].lv)||DLV[o.s];DWID[o.id]=o});return Promise.resolve(DW)}
 if(DWP)return DWP;
 DWP=fetch('dict.json',{cache:'no-cache'}).then(r=>r.json()).then(j=>{DW=j.w.map(r=>({id:r[0],a:r[1]||null,w:r[2],ko:r[3],s:r[4],t:r[5],lv:DLV[r[4]],dict:1,ex:'',exk:'',en:'',nt:[],ci:null}));DW.forEach(o=>DWID[o.id]=o);return DW}).catch(e=>{DWP=null;throw e});return DWP}

/* ---------- state (계정별) ---------- */
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const dayNo=s=>{const [y,m,d]=(s||today()).split('-').map(Number);return Math.round(Date.UTC(y,m-1,d)/864e5)};
const noToStr=n=>{const d=new Date(n*864e5);return d.getUTCFullYear()+'-'+String(d.getUTCMonth()+1).padStart(2,'0')+'-'+String(d.getUTCDate()).padStart(2,'0')};
const DEF={n:20,gn:10,mode:'mix',dir:'mix',tc:7,tt:15,voice:1,auto:1,name:'',lv:'A1',rate:.95,vname:'',model:'claude-haiku-5-5',sync:1,hf:0,cap:1,tko:0,ts:0};
const blank=()=>({set:{...DEF},p:{},days:{},notes:{},saved:[],les:{},talk:{},hist:[],prof:null,gq:{},fav:{}});
let S=blank();
/* 계정: ACC={nick,key,ph,srv} — srv=true면 서버(구글 드라이브) 계정 */
let ACC=null;
const API_URL=()=>(localStorage.getItem('los.api')||(window.LOS_CONFIG&&LOS_CONFIG.API_URL)||'').trim();
const nickKey=n=>String(n).trim().toLowerCase();
const LSK=()=>'los.u.'+encodeURIComponent(ACC?ACC.key:'guest');
async function sha(t){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
const pwHash=(nick,pw)=>sha('los-deutsch:'+nickKey(nick)+':'+pw);
function loadLocal(){S=blank();try{const j=JSON.parse(localStorage.getItem(LSK())||'null');if(j)S={...S,...j,set:{...DEF,...j.set}}}catch(e){}}
const P=id=>{const v=S.p[id];if(!v)return null;const a=v.split(',');return{b:+a[0],d:+a[1],w:+a[2],s:+a[3],t:+a[4],st:+a[5]||0}};
const setP=(id,o)=>{S.p[id]=[o.b,o.d,o.w,o.s,Date.now(),o.st?1:0].join(',')};
const INT=[0,1,3,7,14,30,60];
function dayRec(){const k=today();return S.days[k]=S.days[k]||{n:0,c:0,m:0,s:0,t:0,l:0,g:0,ss:0}}
function bump(f,v){const d=dayRec();d[f]=(d[f]||0)+v;save()}
function save(){if(!ACC)return;try{localStorage.setItem(LSK(),JSON.stringify(S))}catch(e){}queueSync()}
const learned=o=>{const p=P(o.id);return p&&p.s>0};
function streak(){let n=0,d=dayNo();const act=x=>x&&(x.n||x.t||x.l||x.s||x.g);if(!act(S.days[today()]))d--;while(act(S.days[noToStr(d)])){n++;d--}return n}
function due(){const t=dayNo();return W.filter(o=>{const p=P(o.id);return p&&p.s>0&&p.d<=t}).sort((a,b)=>P(a.id).d-P(b.id).d||P(a.id).b-P(b.id).b)}
/* 하루 2개 활동이면 완료. 점검 레슨은 통과해야 완료 (예전 진도: 다음 레슨을 이미 시작했으면 통과로 봐요) */
const lesDone=L=>{const r=S.les[L.id];
 if(L.chk&&!(r&&r.pass)){const ls=LORDER[L.lv],n=ls[ls.indexOf(L)+1],rn=n&&S.les[n.id];if(rn&&rn.a&&rn.a[0])return true}
 if(!r||!r.a)return false;if(L.test)return !!r.pass;return !!(r.a[0]&&r.a[1])};
function curLesson(lv){lv=lv||S.set.lv;return LORDER[lv].find(L=>!lesDone(L))||LORDER[lv][LORDER[lv].length-1]}

/* ---------- 서버 (Google Apps Script) ---------- */
const hasAI=()=>!!(ACC&&ACC.srv&&API_URL());
async function rawApi(action,data,opt){
 const url=API_URL();if(!url)throw new Error('noapi');
 const r=await fetch(url,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({action,...data}),keepalive:!!(opt&&opt.keep)});
 const t=await r.text();let j;try{j=JSON.parse(t)}catch(e){throw new Error('서버 응답을 읽지 못했어요')}
 if(!j.ok)throw new Error(j.error||'서버 오류');return j;
}
async function api(action,data,opt){if(!hasAI())throw new Error('noapi');return rawApi(action,{nick:ACC.nick,ph:ACC.ph,...data},opt)}
async function aiChatR(system,messages,max,lv){const j=await api('chat',{system,messages,max_tokens:max||500,model:S.set.model,lv:lv||''});return{text:j.text||'',stop:j.stop||''}}
async function aiChat(system,messages,max,lv){return(await aiChatR(system,messages,max,lv)).text}
/* JSON 답을 엄격하게 읽기 — 실패하면 null */
function parseStrict(t){
 t=String(t||'').replace(/^\s*```(json)?/i,'').replace(/```\s*$/,'').trim();
 try{const j=JSON.parse(t);if(j&&typeof j==='object')return j}catch(e){}
 const a=t.indexOf('{'),b=t.lastIndexOf('}');if(a>=0&&b>a){try{const j=JSON.parse(t.slice(a,b+1));if(j&&typeof j==='object')return j}catch(e){}}
 return null;
}
/* 잘린 JSON에서 완성된 문장만 건져내기 */
function jField(t,k){const m=String(t).match(new RegExp('"'+k+'"\\s*:\\s*"((?:[^"\\\\]|\\\\.)*)("?)'));if(!m)return{v:'',done:false};let v=m[1];try{v=JSON.parse('"'+v.replace(/\\$/,'')+'"')}catch(e){v=v.replace(/\\n/g,'\n').replace(/\\"/g,'"')}return{v,done:m[2]==='"'}}
function wholeSent(s){s=String(s).trim();const m=s.match(/^[\s\S]*[.!?…](?=\s|$|["“”»])/);return m?m[0].trim():''}
function salvageJ(t){
 t=String(t||'');
 if(!/^\s*(```(json)?\s*)?\{/i.test(t)){const s=t.replace(/```/g,'').trim();return s?{de:s,ko:'',fix:null,hints:[]}:null}
 const d=jField(t,'de'),k=jField(t,'ko');
 const de=d.done?d.v:wholeSent(d.v);const ko=k.done?k.v:wholeSent(k.v);
 return de||ko?{de,ko,fix:null,hints:[],partial:true}:null;
}
function parseJ(t){return parseStrict(t)||salvageJ(t)||{de:'',ko:'',fix:null,hints:[]}}


/* ---------- 알림 (OneSignal 웹 푸시) ---------- */
const OS_ID=()=>((window.LOS_CONFIG&&LOS_CONFIG.ONESIGNAL_APP_ID)||'').trim();
const IS_IOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const IS_STANDALONE=()=>!!(navigator.standalone||(window.matchMedia&&matchMedia('(display-mode: standalone)').matches));
let OS_READY=false;
const pushExt=()=>ACC?'los_'+encodeURIComponent(ACC.key):'';
function pushLoad(){
 if(!OS_ID()||!ACC||!ACC.srv||window.__osLoading)return;window.__osLoading=true;
 if(IS_IOS&&!IS_STANDALONE())return; // 아이폰은 홈 화면 앱에서만 알림 가능
 window.OneSignalDeferred=window.OneSignalDeferred||[];
 OneSignalDeferred.push(async OS=>{
  try{await OS.init({appId:OS_ID(),safari_web_id:(window.LOS_CONFIG&&LOS_CONFIG.ONESIGNAL_SAFARI_ID)||undefined,serviceWorkerParam:{scope:location.pathname.replace(/[^/]*$/,'')},serviceWorkerPath:location.pathname.replace(/[^/]*$/,'').slice(1)+'OneSignalSDKWorker.js'});OS_READY=true;
   if(ACC&&ACC.srv)try{await OS.login(pushExt())}catch(e){}
   try{OS.Notifications.addEventListener('permissionChange',()=>{if(location.hash==='#set')render()})}catch(e){}
  }catch(e){console.warn('OneSignal',e)}
 });
 const s=document.createElement('script');s.src='https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js';s.defer=true;document.head.appendChild(s);
}
function pushState(){
 if(!OS_ID()||!ACC||!ACC.srv)return'off';
 if(IS_IOS&&!IS_STANDALONE())return'ios';
 if(!('Notification' in window))return'unsupported';
 return Notification.permission; // granted | denied | default
}
/* 반드시 버튼 클릭 안에서 바로 불러야 해요 (아이폰 규칙) */
function pushAsk(){
 const st=pushState();
 if(st==='ios'){toast('Safari 공유 버튼 → 홈 화면에 추가 후, 홈 화면의 Los! 앱에서 켜 주세요');return Promise.resolve(false)}
 if(st!=='default'&&st!=='granted')return Promise.resolve(false);
 let p;
 try{p=(window.OneSignal&&OneSignal.Notifications)?OneSignal.Notifications.requestPermission():Notification.requestPermission()}catch(e){p=Promise.resolve()}
 return Promise.resolve(p).then(async()=>{
  const ok=('Notification' in window)&&Notification.permission==='granted';
  if(ok&&window.OneSignal&&OS_READY){try{await OneSignal.login(pushExt());if(OneSignal.User&&OneSignal.User.PushSubscription)await OneSignal.User.PushSubscription.optIn()}catch(e){}}
  return ok;
 });
}
function pushLogout(){try{if(window.OneSignal&&OS_READY)OneSignal.logout()}catch(e){}}

/* ---------- 로그인 · 가입 ---------- */
function localAccounts(){try{return JSON.parse(localStorage.getItem('los.accounts')||'{}')}catch(e){return{}}}
async function signIn(nick,pw,mode,invite){
 nick=String(nick).trim();if(!/^[\p{L}\p{N}_.\-]{1,16}$/u.test(nick))throw new Error('닉네임은 1~16자 (한글·영문·숫자·_ . -)로 정해 주세요');
 if(String(pw).length<4)throw new Error('비밀번호는 4자 이상이에요');
 const ph=await pwHash(nick,pw),key=nickKey(nick);
 if(API_URL()){
  const j=await rawApi(mode==='signup'?'signup':'login',{nick,ph,invite:invite||''});
  ACC={nick:j.nick||nick,key,ph,srv:true};loadLocal();if(j.data)mergeRemote(j.data);
 }else{
  const accs=localAccounts();
  if(mode==='signup'){if(accs[key])throw new Error('이미 이 기기에 있는 닉네임이에요');accs[key]={nick,ph,c:today()};localStorage.setItem('los.accounts',JSON.stringify(accs))}
  else{if(!accs[key])throw new Error('이 기기에 없는 닉네임이에요. “처음이에요”로 만들어 주세요');if(accs[key].ph!==ph)throw new Error('비밀번호가 맞지 않아요')}
  ACC={nick:accs[key].nick,key,ph,srv:false};loadLocal();
 }
 localStorage.setItem('los.session',JSON.stringify(ACC));
 if(!S.set.name)S.set.name=ACC.nick;
 save();syncState=ACC.srv?'구글 드라이브와 동기화 중':'이 기기에만 저장';
 return ACC;
}
function restoreSession(){try{const a=JSON.parse(localStorage.getItem('los.session')||'null');if(a&&a.key){ACC=a;loadLocal();return true}}catch(e){}return false}
function signOut(){pushLogout();try{FR=null;FRERR=0}catch(e){}if(syncT){clearTimeout(syncT);syncT=0}localStorage.removeItem('los.session');ACC=null;S=blank()}

/* ---------- 동기화 ---------- */
let syncT=0,syncState='이 기기에만 저장',syncBusy=false;
const syncBody=()=>({v:2,resetAt:S.resetAt||0,set:S.set,p:S.p,days:S.days,notes:S.notes,saved:S.saved,les:S.les,talk:S.talk,hist:S.hist,prof:S.prof,gq:S.gq,fav:S.fav});
function mergeRemote(d){
 if(!d)return;
 if((d.resetAt||0)<(S.resetAt||0))return;
 if((d.resetAt||0)>(S.resetAt||0)){const keep=S.set;S={...blank(),...d,set:{...DEF,...(d.set||keep)}};return}
 if(d.set&&(d.set.ts||0)>(S.set.ts||0))S.set={...S.set,...d.set};
 for(const id in d.p||{}){const r=d.p[id],l=S.p[id];if(!l||(+r.split(',')[4]>+l.split(',')[4]))S.p[id]=r}
 for(const k in d.days||{}){const a=S.days[k]||{},b=d.days[k],o={};for(const f of ['n','c','m','s','t','l','g','ss'])o[f]=Math.max(a[f]||0,b[f]||0);S.days[k]=o}
 for(const k in d.notes||{})if(!(k in S.notes))S.notes[k]=d.notes[k];
 const ids=new Set(S.saved.map(x=>x.id));for(const x of d.saved||[])if(!ids.has(x.id))S.saved.push(x);
 for(const k in d.les||{}){const a=S.les[k],b=d.les[k];if(!a){S.les[k]=b;continue}a.a=(a.a||[0,0,0,0]).map((v,i)=>Math.max(v,(b.a||[])[i]||0));a.st=Math.max(a.st||0,b.st||0)}
 for(const k in d.talk||{})S.talk[k]=Math.max(S.talk[k]||0,d.talk[k]);
 const hs=new Set(S.hist.map(x=>x.id));for(const x of d.hist||[])if(!hs.has(x.id))S.hist.push(x);S.hist.sort((a,b)=>b.t-a.t);S.hist=S.hist.slice(0,40);
 if(d.prof&&!S.prof)S.prof=d.prof;
 for(const k in d.gq||{})S.gq[k]=Math.max(S.gq[k]||0,d.gq[k]);
 for(const k in d.fav||{})if(!(k in S.fav))S.fav[k]=d.fav[k];
}
async function initSync(){
 if(!hasAI()||!S.set.sync){syncState=hasAI()?'동기화 꺼짐 — 이 기기에만 저장':'이 기기에만 저장';return}
 syncState='불러오는 중…';paintSync();
 try{const j=await api('load',{});mergeRemote(j.data);try{localStorage.setItem(LSK(),JSON.stringify(S))}catch(e){}syncState='구글 드라이브와 동기화 중';paintSync();if(typeof render==='function'&&!$('#onb.on'))render();queueSync()}
 catch(e){syncState='동기화 실패 — '+e.message;paintSync()}
}
function queueSync(){if(!hasAI()||!S.set.sync)return;clearTimeout(syncT);syncT=setTimeout(pushSync,4000)}
async function pushSync(keep){
 if(!hasAI()||!S.set.sync||syncBusy)return;syncBusy=true;
 try{await api('save',{data:syncBody()},{keep});syncState='구글 드라이브와 동기화 중 · '+new Date().toLocaleTimeString('ko-KR',{hour:'2-digit',minute:'2-digit'})}
 catch(e){syncState='동기화 실패 — '+e.message}
 syncBusy=false;paintSync();
}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&syncT){clearTimeout(syncT);syncT=0;pushSync(true)}});
function paintSync(){const e=$('#syncst');if(e)e.textContent=syncState}

/* ---------- speech: TTS ---------- */
let VOICES=[];
const GOODV=/premium|enhanced|verbessert|erweitert|향상|고음질|프리미엄|neural|natural/i;
function loadVoices(){try{VOICES=speechSynthesis.getVoices().filter(v=>/^de(-|_|$)/i.test(v.lang))}catch(e){}}
if('speechSynthesis' in window){loadVoices();try{speechSynthesis.addEventListener('voiceschanged',loadVoices)}catch(e){speechSynthesis.onvoiceschanged=loadVoices}}
/* 아이폰은 목소리 목록을 늦게 줘요 — 준비될 때까지 잠깐 기다려요 (최대 1.5초) */
function voicesReady(){
 if(VOICES.length||!('speechSynthesis' in window))return Promise.resolve();
 return new Promise(r=>{let n=0;const t=setInterval(()=>{loadVoices();if(VOICES.length||++n>15){clearInterval(t);r()}},100)});
}
function pickVoice(){
 if(!VOICES.length)loadVoices();
 if(S.set.vname){const v=VOICES.find(v=>v.name===S.set.vname);if(v)return v}
 const de=VOICES.filter(v=>/de[-_]DE/i.test(v.lang));const pool=de.length?de:VOICES;
 const pref=[GOODV,/anna|helena|petra|markus|yannick|katja|marlene|vicki|hans/i,/google/i];
 for(const r of pref){const v=pool.find(v=>r.test(v.name)&&!/eloquence|grandma|grandpa|rocko|shelley|flo|reed|sandy/i.test(v.name));if(v)return v}
 return pool.find(v=>v.localService)||pool[0]||null;
}
const hasGoodVoice=()=>VOICES.some(v=>GOODV.test(v.name));
const ABBR=[[/\bz\.\s?B\./g,'zum Beispiel'],[/\bd\.\s?h\./g,'das heißt'],[/\bu\.\s?a\./g,'unter anderem'],[/\busw\./g,'und so weiter'],[/\bbzw\./g,'beziehungsweise'],[/\bca\./g,'circa'],[/\bNr\./g,'Nummer'],[/\bStr\./g,'Straße'],[/\bjmdm\./g,'jemandem'],[/\bjmdn\./g,'jemanden'],[/\bjmds\./g,'jemandes'],[/\betw\./g,'etwas'],[/\bugs\./g,''],[/\bAkk\./g,''],[/\bDat\./g,'']];
const cleanTTS=t=>{
 let s=String(t||'');
 s=s.replace(/\([^)]*[가-힣][^)]*\)|\[[^\]]*\]/g,' ');                 // 괄호 속 한글·발음 표기
 s=s.replace(/[가-힣ㄱ-ㅎㅏ-ㅣ]+/g,' ');                                   // 남은 한글
 s=s.replace(/\b(der|die|das|ein|eine)\/(der|die|das|ein|eine)\b/gi,'$1'); // der/die → der
 s=s.replace(/(\p{L})\/(\p{L}+)/gu,'$1 oder $2');                          // 나머지 A/B → A oder B
 for(const [r,v] of ABBR)s=s.replace(r,v);
 s=s.replace(/[*_#>`~„“”«»"]/g,'').replace(/\p{Extended_Pictographic}/gu,'').replace(/\s*[—–]\s*/g,', ').replace(/\.\.\.|…/g,'.');
 return s.replace(/\s+/g,' ').replace(/\s+([,.!?])/g,'$1').trim();
};
/* 긴 글은 문장 단위로 나눠 이어 읽어요 (아이폰은 긴 글을 단조롭게 읽거나 끊어요) */
const ttsChunks=s=>{const out=[];for(const p of s.match(/[^.!?]+[.!?]*/g)||[s]){const q=p.trim();if(!q)continue;if(out.length&&(out[out.length-1].length+q.length<90))out[out.length-1]+=' '+q;else out.push(q)}return out};
/* 오디오 모드는 처음 한 번만 정하고 바꾸지 않아요 — 모드를 바꿀 때마다 아이폰 볼륨 표시가 떠요 */
let AUD_SET=false;
function audioPlay(){if(AUD_SET)return;AUD_SET=true;try{if(navigator.audioSession&&navigator.audioSession.type==='auto')navigator.audioSession.type='playback'}catch(e){}}
let SAYID=0;
function say(t,opt){
 opt=opt||{};
 return new Promise(async res=>{
  if(!t||!('speechSynthesis' in window)){res();return}
  try{
   audioPlay();
   const id=++SAYID;
   const txt=cleanTTS(t);if(!txt){res();return}
   if(speechSynthesis.speaking||speechSynthesis.pending){speechSynthesis.cancel();await new Promise(r=>setTimeout(r,80))}
   if(!VOICES.length)await voicesReady();
   if(id!==SAYID){res();return}
   const base=S.set.rate||.95,word=!/\s/.test(txt.replace(/^(der|die|das)\s/i,''));
   const rate=opt.rate||(word?base*.92:Math.min(1.25,base*1.05));
   const v=pickVoice(),parts=ttsChunks(txt);
   for(const part of parts){
    if(id!==SAYID)break;
    await new Promise(done=>{
     const u=new SpeechSynthesisUtterance(part);u.lang=(v&&v.lang)||'de-DE';if(v)u.voice=v;u.rate=rate;u.pitch=1;
     let ok=false;const fin=()=>{if(!ok){ok=true;clearTimeout(g);done()}};
     const g=setTimeout(fin,Math.max(3500,part.length*120/rate));
     u.onend=fin;u.onerror=fin;
     try{speechSynthesis.resume()}catch(e){}
     try{speechSynthesis.speak(u)}catch(e){fin()}
    });
   }
   res();
  }catch(e){res()}
 });
}
function speak(t){if(S.set.voice)say(t)}
function speakNow(t){say(t)}
/* 효과음: 띠링(정답) / 뚜둥(오답) — 파일 없이 Web Audio로 만들어요 */
let ACX=null;
function acx(){try{if(!ACX){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;ACX=new C()}if(ACX.state==='suspended')ACX.resume();return ACX}catch(e){return null}}
document.addEventListener('pointerdown',()=>{audioPlay();acx()},{capture:true});
function chime(ok){
 const c=acx();if(!c)return;audioPlay();
 const t0=c.currentTime+.02;
 const notes=ok?[[1318.5,0,.5],[1975.5,.11,.75]]:[[311,0,.16],[233,.15,.32]];
 for(const [f,d,len] of notes){
  const o=c.createOscillator(),g=c.createGain();o.type=ok?'sine':'triangle';o.frequency.value=f;
  g.gain.setValueAtTime(0,t0+d);g.gain.linearRampToValueAtTime(ok?.28:.22,t0+d+.012);g.gain.exponentialRampToValueAtTime(.0008,t0+d+len);
  o.connect(g);g.connect(c.destination);o.start(t0+d);o.stop(t0+d+len+.05);
  if(ok){const o2=c.createOscillator(),g2=c.createGain();o2.type='sine';o2.frequency.value=f*2;g2.gain.setValueAtTime(0,t0+d);g2.gain.linearRampToValueAtTime(.06,t0+d+.012);g2.gain.exponentialRampToValueAtTime(.0008,t0+d+len*.6);o2.connect(g2);g2.connect(c.destination);o2.start(t0+d);o2.stop(t0+d+len)}
 }
 try{navigator.vibrate&&navigator.vibrate(ok?30:[40,60,40])}catch(e){}
}

/* ---------- speech: STT (Safari/Chrome SpeechRecognition) ---------- */
const SRC=window.SpeechRecognition||window.webkitSpeechRecognition;
let STT_OK=!!SRC;
function listen(h){
 if(!SRC)return null;
 let r;try{r=new SRC()}catch(e){STT_OK=false;return null}
 r.lang='de-DE';r.interimResults=true;r.continuous=false;r.maxAlternatives=1;
 let fin='',ended=false;
 r.onresult=e=>{let inter='';for(let i=e.resultIndex;i<e.results.length;i++){const t=e.results[i][0].transcript;if(e.results[i].isFinal)fin+=(fin?' ':'')+t.trim();else inter+=t}h.onPart&&h.onPart((fin+' '+inter).trim())};
 r.onerror=e=>{if(e.error==='not-allowed'||e.error==='service-not-allowed'){STT_OK=false;h.onErr&&h.onErr(e.error==='not-allowed'?'마이크 권한이 꺼져 있어요. 설정에서 마이크를 허용해 주세요.':'이 환경에서는 음성 인식을 쓸 수 없어요. 키보드의 🎤 받아쓰기를 이용해 주세요.')}else if(e.error!=='no-speech'&&e.error!=='aborted'){h.onErr&&h.onErr('음성 인식 오류: '+e.error)}};
 r.onend=()=>{if(ended)return;ended=true;h.onEnd&&h.onEnd(fin.trim())};
 try{speechSynthesis.cancel()}catch(e){}
 try{r.start()}catch(e){return null}
 return r;
}

/* ---------- answer checking & explanations ---------- */
function norm(s){return String(s).toLowerCase().replace(/\(.*?\)/g,'').replace(/\b(jmdm|jmdn|jmds|akk|dat|etw)\./g,'').replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').replace(/é/g,'e').replace(/[^a-z0-9 /]/g,' ').replace(/\s+/g,' ').trim()}
function typedOk(inp,o){
 let a=norm(inp).replace(/^(der|die|das) /,'');if(!a)return false;
 const w=norm(o.w);const alts=[w,...w.split(' / '),...w.split('/').map(s=>s.trim())].filter(Boolean);
 if(o.f)alts.push(norm(o.f));
 if(o.t==='n'&&o.a){const ga=norm(inp).match(/^(der|die|das) /);if(ga&&!o.a.includes(ga[1]))return false}
 return alts.some(x=>x===a||x.replace(/ /g,'')===a.replace(/ /g,''));
}
function matchScore(target,said){
 const tw=norm(target).split(' ').filter(Boolean),sw=norm(said).split(' ').filter(Boolean);
 const pool=sw.slice();let hit=0;const marks=tw.map(w=>{const i=pool.findIndex(x=>x===w||(w.length>4&&x.length>4&&(x.startsWith(w.slice(0,-1))||w.startsWith(x.slice(0,-1)))));if(i>=0){pool.splice(i,1);hit++;return 1}return 0});
 return{pct:tw.length?Math.round(hit/tw.length*100):0,marks,words:sw.length};
}
function heardHTML(target,marks){const raw=target.split(/\s+/);let k=0;return raw.map(t=>{const n=norm(t);if(!n)return esc(t);const m=marks[k++];return `<span class="${m?'hit':'miss'}">${esc(t)}</span>`}).join(' ')}
function enExp(o){
 const g={der:'masculine',die:'feminine',das:'neuter','der/die':'masculine or feminine'}[o.a];let s;
 if(o.t==='n'&&o.a){s=`“${o.a} ${o.w}” is a ${g} noun, so it takes the article “${o.a}”. It means “${o.en}”.`;
  if(o.nt.includes('nur Pl.'))s+=' It is only used in the plural.';else if(o.pl)s+=o.pl===o.w?` The plural looks the same: “die ${o.pl}”.`:` The plural is “die ${o.pl}”.`;
  if(o.f)s+=` The female form is “die ${o.f}”.`}
 else if(o.t==='v')s=`“${o.w}” is a verb. It means “${o.en}”.`;
 else if(o.t==='a')s=`“${o.w}” is an adjective or adverb. It means “${o.en}”.`;
 else s=`“${o.w}” is an expression. It means “${o.en}”.`;
 if(o.nt.includes('ugs.'))s+=' It is casual, spoken German.';if(o.nt.includes('frml.'))s+=' It is formal German.';
 return s;
}
function koExp(o){
 const g={der:'남성',die:'여성',das:'중성','der/die':'남성·여성'}[o.a];const m=o.ko;let s;
 if(o.t==='n'&&o.a){s=`‘${o.w}’는 ${g} 명사라서 관사 ${o.a}${josa(o.a,'을','를')} 붙여요. 뜻은 ‘${m}’${josa(m,'이에요','예요')}.`;
  if(o.nt.includes('nur Pl.'))s+=' 복수형으로만 써요.';else if(o.pl)s+=` 복수형은 die ${o.pl}예요.`;if(o.f)s+=` 여성형은 die ${o.f}.`}
 else if(o.t==='v')s=`‘${o.w}’는 동사로, ‘${m}’라는 뜻이에요.`;
 else if(o.t==='a')s=`‘${o.w}’는 형용사·부사로, ‘${m}’라는 뜻이에요.`;
 else s=`‘${o.w}’는 ‘${m}’라는 뜻의 표현이에요.`;
 if(o.nt.includes('ugs.'))s+=' 일상 회화에서 쓰는 말이에요.';if(o.nt.includes('frml.'))s+=' 격식을 갖춘 말이에요.';
 return s;
}
const spkBtn=t=>`<button class="spk" data-act="say" data-t="${esc(t)}" aria-label="발음 듣기">${I.spk}</button>`;
function expBlock(o,miss){
 const en=`<div class="exp"><span class="tag">ENGLISH</span><div>${esc(enExp(o))}</div><div class="exs">${esc(o.ex)}</div></div>`;
 const ko=`<div class="exp"><span class="tag">한국어 설명</span><div>${esc(koExp(o))}</div><div>발음 <b>[${esc(hangul(disp(o)))}]</b></div><div class="exs">${esc(o.ex)}<br>${esc(o.exk)}</div></div>`;
 return miss>=2?ko+en:en;
}

/* ---------- saved sentences ---------- */
function saveSentence(de,ko,src,kind){
 de=String(de||'').trim();if(!de)return false;
 const ex=S.saved.find(x=>x.de===de);if(ex){S.saved=S.saved.filter(x=>x!==ex);save();return false}
 S.saved.unshift({id:uid(),de,ko:ko||'',src:src||'',k:kind||'s',d:today()});save();return true;
}
const isSaved=de=>S.saved.some(x=>x.de===String(de||'').trim());
