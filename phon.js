/* Los! 독일어 — 자음 발음 코스 (교재 사진 기반) + 5일 블록 */
'use strict';
window.LOS_PH=(()=>{
/* 그룹 = 메모지 하나: {ipa, tip, r:[[표기, 예시 단어, 강조할 글자, 뜻, 'last'?]], x:[[연습 단어, 뜻]]} */
const G={
 b:{ipa:'b',tip:'ㅂ 발음',r:[['b','Ball','B','공'],['bb','Ebbe','bb','썰물']],x:[['Brot','빵'],['Bus','버스'],['aber','하지만']]},
 p:{ipa:'p',tip:'ㅍ 발음',r:[['p','Postkarte','P','엽서'],['pp','Suppe','pp','수프'],['-b','Dieb','b','도둑','last']],x:[['Papa','아빠'],['Pause','휴식'],['gelb','노란']]},
 d:{ipa:'d',tip:'ㄷ 발음',r:[['d','Dorf','D','마을'],['dd','addieren','dd','더하다']],x:[['danke','고마워요'],['du','너'],['oder','또는']]},
 t:{ipa:'t',tip:'ㅌ 발음',r:[['t','Turm','T','탑'],['tt','Butter','tt','버터'],['th','These','Th','논제'],['dt','Stadt','dt','도시']],x:[['Tee','차(마시는 차)'],['Hund','개'],['und','그리고']]},
 g:{ipa:'g',tip:'ㄱ 발음',r:[['g','Gast','G','손님'],['gg','Egge','gg','써레(농기구)']],x:[['gut','좋은'],['Geld','돈'],['sagen','말하다']]},
 k:{ipa:'k',tip:'ㅋ 발음',r:[['k','Küche','K','부엌'],['ck','Deckel','ck','뚜껑'],['kk','Akkordeon','kk','아코디언'],['ch','Chor','Ch','합창단'],['c','Container','C','컨테이너'],['-g','Berg','g','산','last']],x:[['Kind','아이'],['Zucker','설탕'],['Weg','길']]},
 f:{ipa:'f',tip:'영어 f 발음 — 윗니를 아랫입술에',r:[['f','fünf','f','5(다섯)'],['ff','Pfeffer','ff','후추'],['v','Vater','V','아버지'],['ph','Philosophie','Ph','철학']],x:[['Fenster','창문'],['vier','4(넷)'],['voll','가득 찬']]},
 v:{ipa:'v',tip:'영어 v 발음',r:[['v','Visum','V','비자'],['w','Wasser','W','물']],x:[['Wein','와인'],['wo','어디'],['Woche','주(일주일)']]},
 s:{ipa:'s',tip:'ㅅ 발음',r:[['s','aus','s','~에서, 밖으로','last'],['ss','Schloss','ss','성'],['ß','Schoß','ß','무릎(앉은 자리)']],x:[['Haus','집'],['essen','먹다'],['groß','큰']]},
 z:{ipa:'z',tip:'영어 z와 ㅈ의 중간 발음',r:[['s','sehen','s','보다']],x:[['Sonne','해'],['lesen','읽다'],['Saft','주스']]},
 sh:{ipa:'ʃ',tip:'슈/쉬 발음',r:[['sch','Schade','Sch','유감이에요'],['s(t)-','stehen','st','서 있다'],['s(p)-','sprechen','sp','말하다']],x:[['Schule','학교'],['Straße','거리'],['spielen','놀다']]},
 zh:{ipa:'ʒ',tip:'쥬/쥐 발음',r:[['g','Garage','g','차고','last'],['j','Jeans','J','청바지']],x:[['Etage','층'],['Orange','오렌지']]},
 h:{ipa:'h',tip:'ㅎ 발음',r:[['h','holen','h','가져오다']],x:[['Hand','손'],['heute','오늘'],['hier','여기']]},
 ich:{ipa:'ç',tip:'내뱉듯이 ㅎ 발음 — 혀를 입천장에 대고 "히"',r:[['ch','Ich','ch','나'],['-(i)g','farbig','ig','다채로운','last']],x:[['Milch','우유'],['nicht','~이 아니다'],['richtig','맞는']]},
 ach:{ipa:'x',tip:'ㅋㅎ를 빠르게 함께 — 목 안쪽에서',r:[['ch','acht','ch','8(여덟)']],x:[['Buch','책'],['Nacht','밤'],['kochen','요리하다']]},
 j:{ipa:'j',tip:'ㅇ 발음이면서 뒤 모음을 변화시킴 (야·유·요)',r:[['j','Jahr','J','해, 년']],x:[['ja','네'],['jung','젊은'],['Juni','6월']]},
 R:{ipa:'R',tip:'코를 약하게 골듯이 ㄱㄹㄹ — 목젖 R',r:[['r','Rose','R','장미'],['rr','zerren','rr','잡아당기다'],['rh','Rhythmus','Rh','리듬']],x:[['rot','빨간'],['Rad','자전거'],['rufen','부르다']]},
 er:{ipa:'ɐ',tip:'모음화되어 거의 묵음 — 가볍게 "어"',r:[['er-','erziehen','er','교육하다'],['-er','Arbeiter','er','노동자','last'],['-r','Uhr','r','시계','last']],x:[['Mutter','어머니'],['Bruder','형제'],['wir','우리']]},
 m:{ipa:'m',tip:'ㅁ 발음',r:[['m','Meer','M','바다'],['mm','Zimmer','mm','방']],x:[['Mama','엄마'],['kommen','오다'],['Name','이름']]},
 n:{ipa:'n',tip:'ㄴ 발음',r:[['n','Nase','N','코'],['nn','innen','nn','안에']],x:[['nein','아니요'],['neu','새로운'],['Mann','남자']]},
 ng:{ipa:'ŋ',tip:'받침 ㅇ 발음',r:[['ng','Singen','ng','노래하기'],['n(k)','trinken','n','마시다']],x:[['lang','긴'],['Zeitung','신문'],['Bank','은행']]},
 l:{ipa:'l',tip:'ㄹ 발음 — 혀끝을 윗니 뒤에',r:[['l','Lachen','L','웃음'],['ll','hell','ll','밝은']],x:[['Lampe','램프'],['alt','오래된, 늙은'],['viel','많은']]},
 kv:{ipa:'kv',tip:'크브를 빨리 발음',r:[['qu','Quark','Qu','크바르크(치즈)']],x:[['Qualität','품질'],['bequem','편안한']]},
 ks:{ipa:'ks',tip:'크스를 빨리 발음',r:[['x','Text','x','텍스트'],['chs','Sechs','chs','6(여섯)'],['ks','Links','ks','왼쪽'],['-gs','Sonntags','gs','일요일마다','last']],x:[['Taxi','택시'],['wachsen','자라다'],['Fuchs','여우']]},
 ts:{ipa:'ts',tip:'ㅊ와 ㅉ의 중간 발음',r:[['z','Zahl','Z','숫자'],['tz','Setzen','tz','앉히다'],['ts','Rechts','ts','오른쪽'],['-tion','Revolution','tion','혁명','last']],x:[['Zeit','시간'],['zehn','10(열)'],['Katze','고양이']]},
 pf:{ipa:'pf',tip:'ㅍ와 영어 f를 한 번에',r:[['pf','Pflanzen','Pf','식물들']],x:[['Apfel','사과'],['Kopf','머리'],['Pferd','말(동물)']]}
};
/* 예외 발음 총정리: 한국인이 헷갈리는 것만 [표기, 단어, 강조, 뜻, last?, 설명] */
const EXC={ipa:'!',tip:'글자와 다르게 소리 나는 것들',r:[
 ['-b → p','Dieb','b','도둑','last'],['-d → t','Hund','d','개','last'],['-g → k','Berg','g','산','last'],['-ig → 이히','richtig','ig','맞는','last'],
 ['v → f','Vater','V','아버지'],['w → v','Wasser','W','물'],['st- → 슈트','stehen','st','서 있다'],['sp- → 슈프','sprechen','sp','말하다'],
 ['s → z','Sonne','S','해'],['z → ts','Zeit','Z','시간'],['-er → 어','Arbeiter','er','노동자','last'],['-r → 어','Uhr','r','시계','last']],x:[]};
/* 레슨(하루) — 하루 2개 활동: 소리 카드 + 짝 맞추기. 5일째는 점검 */
const DAYS=[
 {t:'파열음 ① b · p · d · t',s:'Explosive — 터뜨리는 소리',g:['b','p','d','t']},
 {t:'파열음 ② g · k',s:'ck · ch · -g도 ㅋ가 돼요',g:['g','k']},
 {t:'마찰음 ① f · v · s · z',s:'Frikative — 바람 소리',g:['f','v','s','z']},
 {t:'마찰음 ② sch · ch · j · h',s:'슈 · 히 · 흐 소리',g:['sh','zh','h','ich','ach','j']},
 {t:'블록 1 점검',s:'5일 동안 배운 소리 테스트',test:[0,1,2,3]},
 {t:'R 발음',s:'R-Laut — 목젖 R과 모음화',g:['R','er']},
 {t:'콧소리 · 설측음',s:'m · n · ng · l',g:['m','n','ng','l']},
 {t:'자음연결음',s:'qu · x · z · pf',g:['kv','ks','ts','pf']},
 {t:'예외 발음 총정리',s:'한국인이 자주 틀리는 소리',g:['EXC']},
 {t:'블록 2 점검',s:'발음 코스 마무리 테스트',test:[5,6,7,8]}
];
const grp=k=>k==='EXC'?EXC:G[k];
return {G,EXC,DAYS,grp,PASS:80};
})();
