/* Los! 독일어 — 프리톡 주제, 문법, 말하기 자료 */
window.LOS_DATA = (() => {
/* 프리톡 주제: [id, 카테고리, 이모지, 한국어 제목, 독일어 제목, 레벨, AI 역할, 상황·미션(한국어), AI 첫마디] */
const T = [
// ✈️ 여행·교통
['air-checkin','travel','🛫','공항 체크인','Check-in am Flughafen','A2','Mitarbeiterin am Check-in-Schalter der Lufthansa','짐을 부치고 창가 자리를 받아 보세요.','Guten Morgen! Ihren Reisepass, bitte. Wohin fliegen Sie heute?'],
['air-security','travel','🛂','보안 검색대','Sicherheitskontrolle','A2','Sicherheitsbeamter am Flughafen','가방 검사 질문에 답하고 무사히 통과하세요.','Hallo! Haben Sie Flüssigkeiten oder einen Laptop in Ihrem Handgepäck?'],
['air-passport','travel','🛃','입국 심사','Passkontrolle','A2','Grenzbeamter bei der Einreise nach Deutschland','방문 목적과 체류 기간, 숙소를 설명하세요.','Guten Tag. Was ist der Zweck Ihrer Reise?'],
['air-lostbag','travel','🧳','수하물 분실 신고','Gepäck verloren','B1','Mitarbeiter bei der Gepäckermittlung','가방 모양을 설명하고 배송받을 주소를 알려 주세요.','Guten Tag, wie kann ich Ihnen helfen? Ist Ihr Koffer nicht angekommen?'],
['air-plane','travel','✈️','기내에서','Im Flugzeug','A1','freundlicher Flugbegleiter','음료와 식사를 주문하고 담요를 부탁하세요.','Möchten Sie etwas trinken? Wir haben Wasser, Saft, Kaffee und Tee.'],
['air-delay','travel','⏰','항공편 지연·결항','Flug verspätet','B1','Mitarbeiterin am Service-Schalter','다른 비행기로 바꾸고 보상에 대해 물어보세요.','Es tut mir leid, Ihr Flug wurde gestrichen. Wie kann ich Ihnen helfen?'],
['hotel-checkin','travel','🏨','호텔 체크인','Check-in im Hotel','A1','Rezeptionist in einem Hotel in München','예약을 확인하고 조식 시간과 와이파이를 물어보세요.','Herzlich willkommen im Hotel Sonne! Haben Sie reserviert?'],
['hotel-complaint','travel','🛎️','호텔 방 문제 항의','Beschwerde im Hotel','B1','Hotelmanagerin','방이 시끄럽고 에어컨이 고장 났다고 항의해 방을 바꾸세요.','Guten Abend, was kann ich für Sie tun?'],
['tourist-info','travel','🗺️','관광 안내소','In der Touristeninformation','A2','Mitarbeiter der Touristeninformation in Heidelberg','추천 명소와 시내 지도를 받고 투어를 예약하세요.','Hallo und willkommen in Heidelberg! Wie kann ich Ihnen helfen?'],
['ask-way','travel','🧭','길 묻기','Nach dem Weg fragen','A1','hilfsbereite Passantin auf der Straße','기차역까지 가는 길을 물어보세요.','Ja, bitte? Kann ich Ihnen helfen?'],
['taxi','travel','🚕','택시 타기','Im Taxi','A1','Taxifahrer in Berlin','목적지를 말하고 요금을 카드로 낼 수 있는지 물어보세요.','Guten Tag! Wohin soll es gehen?'],
['train-ticket','travel','🚆','기차표 사기','Fahrkarte kaufen','A2','Mitarbeiterin im DB-Reisezentrum','함부르크행 왕복표를 사고 좌석을 예약하세요.','Guten Tag! Wohin möchten Sie fahren?'],
['train-delay','travel','🚉','기차 지연·환승','Zug verspätet','B1','Zugbegleiter im ICE','연결 기차를 놓칠 것 같아 다른 방법을 물어보세요.','Die Fahrkarten, bitte! … Haben Sie eine Frage?'],
['rent-car','travel','🚗','렌터카 빌리기','Mietwagen abholen','B1','Mitarbeiter einer Autovermietung','보험과 연료 규정을 확인하고 차를 빌리세요.','Hallo! Haben Sie einen Wagen bei uns reserviert?'],
['ev-charge','travel','🔌','전기차 충전소에서','An der Ladestation','B1','hilfsbereiter Fahrer an einer Ladestation','충전기 사용법과 결제 방법을 물어보세요.','Hallo! Brauchen Sie Hilfe mit der Ladesäule?'],
['museum','travel','🏛️','박물관 입장','Im Museum','A2','Kassiererin im Museum','학생 할인과 오디오 가이드를 물어보세요.','Guten Tag! Wie viele Karten möchten Sie?'],
['money-exchange','travel','💱','환전하기','Geld wechseln','A2','Bankangestellter in einer Wechselstube','원화를 유로로 바꾸고 수수료를 확인하세요.','Guten Tag! Welche Währung möchten Sie wechseln?'],
// 🍽️ 음식
['rest-reserve','food','📞','식당 예약 전화','Tisch reservieren','A2','Kellnerin am Telefon eines italienischen Restaurants','토요일 저녁 4명 자리를 예약하세요.','Ristorante Da Marco, guten Tag! Was kann ich für Sie tun?'],
['rest-order','food','🍝','식당 주문','Im Restaurant bestellen','A1','freundlicher Kellner in einem deutschen Restaurant','음료, 메인 요리, 디저트를 주문하세요.','Guten Abend! Haben Sie schon gewählt? Was möchten Sie trinken?'],
['rest-allergy','food','🥜','알레르기 말하기','Allergien im Restaurant','B1','Kellnerin in einem Restaurant','견과류 알레르기가 있다고 설명하고 안전한 메뉴를 고르세요.','Hallo! Darf ich Ihre Bestellung aufnehmen?'],
['rest-pay','food','💳','계산하기','Bezahlen im Restaurant','A2','Kellner beim Bezahlen','따로 계산하고 팁을 주세요.','Möchten Sie zusammen oder getrennt zahlen?'],
['rest-complain','food','🍲','음식 불만 말하기','Beschwerde über das Essen','B1','Kellner in einem Restaurant','음식이 식었고 주문과 다르다고 정중히 말하세요.','Ist alles in Ordnung bei Ihnen?'],
['cafe','food','☕','카페 주문','Im Café bestellen','A1','Barista in einem gemütlichen Café','귀리 우유 라테와 케이크를 포장 주문하세요.','Hallo! Was darf es sein?'],
['bakery','food','🥨','빵집에서','In der Bäckerei','A1','Verkäuferin in einer Bäckerei','브뢰트헨 4개와 프레첼을 사세요.','Guten Morgen! Was hätten Sie gern?'],
['supermarket','food','🛒','슈퍼마켓','Im Supermarkt','A1','Mitarbeiter im Supermarkt','찾는 물건의 위치를 묻고 계산대에서 봉투를 사세요.','Hallo! Suchen Sie etwas?'],
['market','food','🍓','시장에서 장보기','Auf dem Wochenmarkt','A2','Obst- und Gemüsehändler auf dem Markt','딸기 1킬로와 채소를 사고 가격을 물어보세요.','Frische Erdbeeren heute! Was darf ich Ihnen geben?'],
['delivery','food','🛵','배달 음식 주문 전화','Essen bestellen','A2','Mitarbeiter eines Pizza-Lieferdienstes','피자 두 판을 주문하고 주소와 도착 시간을 확인하세요.','Pizza Express, hallo! Was möchten Sie bestellen?'],
['beer-garden','food','🍺','비어가든에서','Im Biergarten','A2','Kellnerin im Biergarten in München','맥주와 바이에른 음식을 주문하고 추천을 받아 보세요.','Servus! Was darf\'s sein?'],
['cooking','food','👩‍🍳','친구와 요리하기','Zusammen kochen','A2','deutsche Freundin, die mit dir kocht','함께 한국 요리를 하며 재료와 순서를 설명하세요.','Hey! Ich habe alles eingekauft. Was kochen wir heute?'],
// 🛍️ 쇼핑
['clothes','shop','👕','옷 사고 입어 보기','Kleidung kaufen','A2','Verkäuferin in einem Bekleidungsgeschäft','다른 사이즈를 요청하고 탈의실 위치를 물어보세요.','Hallo! Kann ich Ihnen helfen?'],
['return','shop','🔁','교환·환불하기','Umtausch und Rückgabe','B1','Mitarbeiter an der Kasse','고장 난 제품을 환불받거나 교환하세요.','Guten Tag! Was kann ich für Sie tun?'],
['electronics','shop','💻','전자제품 상담','Im Elektronikmarkt','B1','Verkäufer im Elektronikmarkt','노트북 두 대를 비교하고 할인을 물어보세요.','Hallo! Suchen Sie etwas Bestimmtes?'],
['pharmacy','shop','💊','약국에서','In der Apotheke','A2','Apothekerin','감기 증상을 설명하고 약 복용법을 물어보세요.','Guten Tag! Wie kann ich Ihnen helfen?'],
['drugstore','shop','🧴','드러그스토어','In der Drogerie','A2','Mitarbeiterin in der Drogerie','민감한 피부용 크림을 추천받으세요.','Hallo! Suchen Sie etwas?'],
['flowers','shop','💐','꽃집에서 선물 고르기','Im Blumenladen','A2','Florist','엄마 생일 선물로 꽃다발을 주문하세요.','Guten Tag! Für welchen Anlass suchen Sie Blumen?'],
['flea-market','shop','🏷️','벼룩시장에서 흥정','Auf dem Flohmarkt','B1','Verkäufer auf dem Flohmarkt','중고 램프 값을 흥정하세요.','Die Lampe? Die ist echt schön, nur 30 Euro!'],
// 🏠 생활·행정
['wg-casting','home','🛋️','셰어하우스(WG) 면접','WG-Casting','B1','Mitbewohnerin in einer WG in Berlin','자기소개를 하고 생활 습관과 월세를 물어보세요.','Hi, komm rein! Schön, dass du da bist. Erzähl mal ein bisschen von dir!'],
['flat-viewing','home','🔑','집 보러 가기','Wohnungsbesichtigung','B1','Vermieter bei einer Wohnungsbesichtigung','관리비, 보증금, 입주 날짜를 물어보세요.','Guten Tag! Kommen Sie herein, das ist die Wohnung.'],
['landlord-repair','home','🔧','집주인에게 고장 신고','Reparatur melden','B1','Vermieterin am Telefon','난방이 고장 났다고 알리고 수리 날짜를 잡으세요.','Hallo, hier Schneider. Was gibt es?'],
['neighbor-noise','home','🔊','이웃과 소음 문제','Ärger mit dem Nachbarn','B1','Nachbar, der nachts laute Musik hört','정중하게 밤에 조용히 해 달라고 부탁하세요.','Ja? Oh, hallo. Was ist los?'],
['buergeramt','home','🏢','전입 신고 (주민센터)','Anmeldung im Bürgeramt','B1','Sachbearbeiterin im Bürgeramt','전입 신고에 필요한 서류를 내고 질문에 답하세요.','Guten Tag. Sie möchten sich anmelden? Haben Sie die Wohnungsgeberbestätigung dabei?'],
['bank-account','home','🏦','은행 계좌 개설','Konto eröffnen','B1','Bankberater','입출금 계좌와 카드를 만들고 수수료를 물어보세요.','Guten Tag! Sie möchten ein Konto eröffnen? Bitte nehmen Sie Platz.'],
['phone-contract','home','📱','휴대폰 개통','Handyvertrag abschließen','B1','Verkäufer im Handyladen','데이터 요금제를 비교하고 계약 기간을 물어보세요.','Hallo! Suchen Sie einen neuen Tarif?'],
['post-office','home','📦','우체국에서 소포 보내기','Paket aufgeben','A2','Mitarbeiterin bei der Post','한국으로 소포를 보내고 요금과 기간을 물어보세요.','Guten Tag! Was möchten Sie verschicken?'],
['hairdresser','home','💇','미용실','Beim Friseur','A2','Friseurin','원하는 헤어스타일을 설명하세요.','Hallo! Was machen wir heute?'],
['handyman','home','🛠️','수리 기사 부르기','Handwerker anrufen','B1','Handwerker am Telefon','세탁기 고장을 설명하고 방문 시간과 비용을 확인하세요.','Firma Müller, guten Tag! Worum geht es?'],
['lost-found','home','🧤','분실물 센터','Im Fundbüro','A2','Mitarbeiter im Fundbüro','버스에 두고 내린 가방을 찾으세요.','Guten Tag! Was haben Sie verloren?'],
['police-theft','home','👮','경찰에 도난 신고','Diebstahl melden','B1','Polizistin auf der Wache','지갑을 도난당한 상황을 자세히 설명하세요.','Guten Tag. Was ist passiert?'],
['recycling','home','♻️','분리수거 물어보기','Mülltrennung','A2','freundlicher Nachbar im Hof','어떤 쓰레기를 어느 통에 버리는지 물어보세요.','Hallo! Brauchen Sie Hilfe mit dem Müll?'],
// 🏥 건강
['doctor-call','health','☎️','병원 예약 전화','Arzttermin vereinbaren','A2','Arzthelferin in einer Hausarztpraxis','증상을 말하고 가장 빠른 예약을 잡으세요.','Praxis Dr. Wagner, guten Tag! Was kann ich für Sie tun?'],
['doctor','health','🩺','진료 받기','Beim Arzt','A2','Hausärztin','어디가 아픈지, 언제부터인지 설명하세요.','Guten Tag! Was fehlt Ihnen denn?'],
['dentist','health','🦷','치과','Beim Zahnarzt','B1','Zahnarzt','치통을 설명하고 치료 비용을 물어보세요.','Hallo! Wo genau tut es weh?'],
['emergency','health','🚑','응급 상황 신고','Notruf 112','B1','Mitarbeiterin der Notrufzentrale','친구가 다쳤다고 위치와 상황을 침착하게 알리세요.','Notruf, Feuerwehr und Rettungsdienst. Wo genau ist der Notfall?'],
['sick-call','health','🤒','회사에 병가 연락','Krankmeldung','B1','Teamleiterin am Telefon','아파서 출근 못 한다고 알리고 업무를 정리하세요.','Hallo! Was gibt es? Sie klingen nicht gut.'],
['fitness','health','🏋️','헬스장 등록','Im Fitnessstudio','A2','Trainer im Fitnessstudio','회원권 종류를 묻고 운동 계획을 상담하세요.','Hi! Willkommen im FitStudio! Interessierst du dich für eine Mitgliedschaft?'],
// 💼 일·학교
['job-interview','work','👔','취업 면접','Vorstellungsgespräch','B1','Personalchefin eines Start-ups','자기소개, 강점과 약점, 지원 동기를 말하세요.','Schön, dass Sie da sind! Erzählen Sie doch bitte etwas über sich.'],
['first-day','work','🤝','첫 출근 자기소개','Erster Arbeitstag','A2','neuer Kollege im Büro','자기소개를 하고 팀과 업무를 물어보세요.','Hallo! Du bist bestimmt die neue Kollegin oder der neue Kollege, oder?'],
['smalltalk-work','work','☕','동료와 스몰톡','Smalltalk in der Kaffeeküche','A2','gesprächige Kollegin in der Kaffeeküche','주말 이야기와 점심 메뉴로 가볍게 대화하세요.','Morgen! Und, wie war dein Wochenende?'],
['meeting','work','📊','회의에서 의견 말하기','Im Meeting','B2','Projektleiter in einer Teambesprechung','새 마케팅 아이디어를 제안하고 반대 의견에 대응하세요.','Gut, dann fangen wir an. Wer hat Ideen für die neue Kampagne?'],
['salary','work','💶','연봉 협상','Gehaltsverhandlung','B2','Chef bei einem Gehaltsgespräch','성과를 근거로 연봉 인상을 요청하세요.','Sie wollten mit mir sprechen? Worum geht es?'],
['customer-call','work','📧','고객 문의 응대','Kundenanfrage','B1','Kunde, der eine Veranstaltung plant','행사 견적 문의에 답하고 필요한 정보를 물어보세요.','Guten Tag, ich plane ein Firmenfest und brauche ein Angebot.'],
['language-school','work','🏫','어학원 레벨 상담','In der Sprachschule','A2','Beraterin in einer Sprachschule','내 레벨을 설명하고 맞는 수업을 고르세요.','Hallo! Sie möchten einen Deutschkurs machen? Wie lange lernen Sie schon Deutsch?'],
['uni-office','work','🎓','대학 학사 사무실','Im Studierendensekretariat','B1','Mitarbeiter im Studierendensekretariat','입학 등록 서류와 기한을 물어보세요.','Guten Tag! Wie kann ich Ihnen helfen?'],
['professor','work','👩‍🏫','교수 면담','In der Sprechstunde','B2','Professorin in ihrer Sprechstunde','리포트 주제를 상의하고 마감 연장을 부탁하세요.','Kommen Sie herein! Worum geht es?'],
// 👥 사교·일상
['first-meet','social','👋','처음 만난 사람과 대화','Jemanden kennenlernen','A1','offene Studentin auf einer Party','이름, 출신, 직업, 취미를 서로 물어보세요.','Hi! Ich bin Lea. Und wie heißt du?'],
['sunday-plan','social','☀️','일요일 약속 잡기','Verabredung am Sonntag','A2','guter Freund','일요일에 뭘 할지, 몇 시에 어디서 만날지 정하세요.','Hey! Hast du am Sonntag schon was vor?'],
['party-invite','social','🎉','파티 초대하기','Zur Party einladen','A2','Nachbarin','생일 파티에 초대하고 날짜와 장소를 알려 주세요.','Oh hallo! Schön, dich zu sehen. Was gibt\'s?'],
['birthday','social','🎂','생일 축하하기','Geburtstag feiern','A1','Freund, der heute Geburtstag hat','생일을 축하하고 선물을 건네세요.','Hey, schön, dass du gekommen bist!'],
['date','social','💕','첫 데이트','Das erste Date','B1','nette Person beim ersten Date in einem Café','서로의 관심사와 꿈에 대해 이야기하세요.','Hallo! Schön, dass es geklappt hat. Hast du gut hergefunden?'],
['comfort','social','🫂','친구 위로하기','Eine Freundin trösten','B1','traurige Freundin, die ihren Job verloren hat','친구의 이야기를 들어 주고 위로와 조언을 하세요.','Ach, hallo … Mir geht es heute gar nicht gut.'],
['apology','social','🙏','사과하기','Sich entschuldigen','A2','Freund, der verärgert ist, weil du zu spät gekommen bist','늦은 이유를 설명하고 진심으로 사과하세요.','Da bist du ja endlich! Ich warte schon eine Stunde!'],
['tandem','social','🗣️','언어 교환(탠덤)','Sprachtandem','A2','Deutsche, die Koreanisch lernen möchte','서로 언어를 가르쳐 주기로 하고 만남 방식을 정하세요.','Hallo! Ich bin Mia. Ich möchte so gern Koreanisch lernen!'],
['weather-talk','social','🌦️','날씨 스몰톡','Smalltalk über das Wetter','A1','älterer Herr an der Bushaltestelle','날씨와 주말 계획에 대해 가볍게 대화하세요.','Na, heute ist es aber kalt, nicht wahr?'],
['sports-club','social','⚽','운동 동호회 가입','Im Sportverein','A2','Trainer eines Fußballvereins','동호회 가입 방법과 연습 시간을 물어보세요.','Hallo! Du willst bei uns mitspielen? Super!'],
['hobby-talk','social','🎹','취미 이야기','Über Hobbys sprechen','A2','neuer Bekannter','서로의 취미와 주말에 하는 일을 이야기하세요.','Und, was machst du so in deiner Freizeit?'],
['neighbor-hello','social','🏡','새 이웃에게 인사','Neue Nachbarn','A1','freundliche Nachbarin im Treppenhaus','자기소개를 하고 동네 정보를 물어보세요.','Oh, hallo! Sind Sie neu hier eingezogen?'],
['family-talk','social','👨‍👩‍👧','가족 소개하기','Über die Familie sprechen','A1','neugierige Kollegin','가족 구성원과 사는 곳을 소개하세요.','Hast du Geschwister? Erzähl mal von deiner Familie!'],
// 🎄 문화·여가
['xmas-market','culture','🎄','크리스마스 시장','Auf dem Weihnachtsmarkt','A2','Verkäufer an einem Glühweinstand','글뤼바인을 주문하고 컵 보증금(Pfand)을 물어보세요.','Frohe Weihnachten! Einen Glühwein?'],
['oktoberfest','culture','🍻','옥토버페스트','Auf dem Oktoberfest','B1','Münchnerin im Bierzelt','옥토버페스트의 전통과 음식에 대해 이야기하세요.','Servus! Bist du zum ersten Mal auf der Wiesn?'],
['football','culture','🏟️','축구 경기 관람','Im Fußballstadion','A2','begeisterter Fan neben dir im Stadion','좋아하는 팀과 선수에 대해 이야기하세요.','Was für ein Spiel! Für wen bist du?'],
['concert','culture','🎫','콘서트 표 사기','Konzertkarten kaufen','A2','Mitarbeiter an der Theaterkasse','좌석을 고르고 학생 할인을 물어보세요.','Guten Tag! Für welche Vorstellung möchten Sie Karten?'],
['movie','culture','🎬','영화 고르기','Einen Film aussuchen','A2','Freund, der mit dir ins Kino will','보고 싶은 영화 장르와 시간을 정하세요.','Lust auf Kino heute Abend? Was willst du sehen?'],
['travel-plan','culture','🧳','여행 계획 세우기','Eine Reise planen','B1','Freundin, die mit dir reisen will','함께 갈 여행지, 예산, 숙소를 정하세요.','Ich habe im Juli zwei Wochen Urlaub. Wollen wir zusammen verreisen?'],
['denmark','culture','🇩🇰','외국 생활 경험 이야기','Erfahrungen im Ausland','B1','neugieriger Gesprächspartner','외국에서 살았던 경험과 배운 점을 이야기하세요.','Du hast im Ausland gelebt? Wie war das?'],
['coffee-talk','culture','🫘','커피에 대해 이야기하기','Über Kaffee sprechen','B1','Kaffeeliebhaber in einer Rösterei','좋아하는 원두와 추출 방법에 대해 이야기하세요.','Willkommen in unserer Rösterei! Wie trinkst du deinen Kaffee am liebsten?'],
// 📝 시험·토론
['b1-teil1','exam','🗓️','B1 말하기 Teil 1 · 함께 계획하기','Gemeinsam etwas planen','B1','Prüfungspartnerin in der Goethe-B1-Prüfung','친구 생일 파티를 함께 계획하세요 (언제, 어디서, 음식, 선물).','Hallo! Wir sollen ja zusammen die Geburtstagsparty für Anna planen. Wann wollen wir sie machen?'],
['b1-teil2','exam','🎤','B1 말하기 Teil 2 · 발표','Ein Thema präsentieren','B1','Prüferin in der Goethe-B1-Prüfung','주어진 주제로 5단계 발표를 하고 질문에 답하세요.','Guten Tag! Bitte stellen Sie Ihr Thema vor. Ihr Thema ist: „Braucht man ein Haustier?“ Bitte beginnen Sie.'],
['b1-teil3','exam','❓','B1 말하기 Teil 3 · 질문 답하기','Fragen zum Vortrag','B1','Prüfer, der Fragen zum Vortrag stellt','발표에 대한 질문에 답하고 피드백하세요.','Vielen Dank für Ihren Vortrag. Ich habe eine Frage: Haben Sie selbst ein Haustier?'],
['debate','exam','⚖️','자유 토론','Eine Diskussion führen','B2','kritischer Diskussionspartner','"온라인 쇼핑 vs 매장 쇼핑"에 대해 근거를 들어 토론하세요.','Ich finde, Online-Shopping zerstört die Innenstädte. Was meinst du?'],
['free','exam','🔮','자유 토픽 롤플레이','Freies Rollenspiel','A2','freundlicher Gesprächspartner, der Fragen über dein Leben stellt','오늘 하루와 요즘 관심사에 대해 자유롭게 이야기하세요.','Hallo! Schön, dich zu sehen. Wie war dein Tag heute?']
];
const CATS = [['all','전체','✨'],['travel','여행·교통','✈️'],['food','음식','🍽️'],['shop','쇼핑','🛍️'],['home','생활·행정','🏠'],['health','건강','🏥'],['work','일·학교','💼'],['social','사교·일상','👥'],['culture','문화·여가','🎄'],['exam','시험·토론','📝']];
const PRON=['ich','du','er/sie/es','wir','ihr','sie/Sie'];
const VERBS={sein:['bin','bist','ist','sind','seid','sind','~이다, 있다'],haben:['habe','hast','hat','haben','habt','haben','가지고 있다'],kommen:['komme','kommst','kommt','kommen','kommt','kommen','오다'],gehen:['gehe','gehst','geht','gehen','geht','gehen','가다'],lernen:['lerne','lernst','lernt','lernen','lernt','lernen','배우다'],lesen:['lese','liest','liest','lesen','lest','lesen','읽다'],sehen:['sehe','siehst','sieht','sehen','seht','sehen','보다'],essen:['esse','isst','isst','essen','esst','essen','먹다'],nehmen:['nehme','nimmst','nimmt','nehmen','nehmt','nehmen','잡다, 타다'],schlafen:['schlafe','schläfst','schläft','schlafen','schlaft','schlafen','자다'],fahren:['fahre','fährst','fährt','fahren','fahrt','fahren','(타고) 가다'],geben:['gebe','gibst','gibt','geben','gebt','geben','주다'],helfen:['helfe','hilfst','hilft','helfen','helft','helfen','돕다'],waschen:['wasche','wäschst','wäscht','waschen','wascht','waschen','씻다'],sprechen:['spreche','sprichst','spricht','sprechen','sprecht','sprechen','말하다'],vergessen:['vergesse','vergisst','vergisst','vergessen','vergesst','vergessen','잊다'],reisen:['reise','reist','reist','reisen','reist','reisen','여행하다'],laufen:['laufe','läufst','läuft','laufen','lauft','laufen','달리다'],tanzen:['tanze','tanzt','tanzt','tanzen','tanzt','tanzen','춤추다'],schreiben:['schreibe','schreibst','schreibt','schreiben','schreibt','schreiben','쓰다'],reden:['rede','redest','redet','reden','redet','reden','이야기하다'],arbeiten:['arbeite','arbeitest','arbeitet','arbeiten','arbeitet','arbeiten','일하다'],wissen:['weiß','weißt','weiß','wissen','wisst','wissen','알다'],werden:['werde','wirst','wird','werden','werdet','werden','~이 되다'],können:['kann','kannst','kann','können','könnt','können','~할 수 있다'],müssen:['muss','musst','muss','müssen','müsst','müssen','~해야 한다'],wollen:['will','willst','will','wollen','wollt','wollen','~하려 하다'],mögen:['mag','magst','mag','mögen','mögt','mögen','좋아하다']};
const T1=[['우리 언제 만날까?','Wann wollen wir uns treffen?'],['이번 주 금요일 18시 어때?','Wie wäre es mit diesem Freitag um 18 Uhr?'],['미안해. 나는 이미 선약이 있어. 미룰 수가 없어.','Tut mir leid, ich habe schon einen Termin. Ich kann ihn nicht verschieben.'],['월요일 저녁에 시간 있니?','Hast du am Montagabend Zeit?'],['물론이지. 나는 하루 종일 시간 있어.','Natürlich! Ich habe den ganzen Tag Zeit.'],['우리가 언제 파티를 하면 좋을까? 좋은 생각 있니?','Wann sollen wir die Party machen? Hast du eine gute Idee?'],['어떤 요일에 우리가 만날 수 있을까?','An welchem Tag können wir uns treffen?'],['어디에서 만날까?','Wo sollen wir uns treffen?'],['우리는 아직 학생이잖아. 나는 돈이 많지 않아. 우리 집에서 파티 하는 건 어때?','Wir sind doch noch Studenten. Ich habe nicht viel Geld. Wie wäre es, wenn wir die Party bei mir zu Hause machen?'],['여기에 몇 가지 선택지가 있어. 예를 들면 버스나 자동차야.','Hier gibt es ein paar Möglichkeiten, zum Beispiel den Bus oder das Auto.'],['우리 무엇을 장 볼지 아직 이야기해 봐야 해.','Wir müssen noch besprechen, was wir einkaufen.'],['너는 뭘 사 오고 싶어?','Was möchtest du mitbringen?'],['나는 여러 종류의 음료수를 사 올게.','Ich bringe verschiedene Getränke mit.'],['좋은 생각이야! 그래, 그렇게 하자.','Das ist eine gute Idee! Ja, so machen wir das.'],['우리 이제 다 이야기해 본 것 같다. 그럼 다음 주 금요일에 봐!','Ich glaube, wir haben jetzt alles besprochen. Dann sehen wir uns nächsten Freitag!'],['벌써 기대된다! 그때 보자.','Ich freue mich schon darauf! Bis dann!']];
const T2=[['Soll jeder Englisch sprechen?','모두가 영어를 할 줄 알아야 할까?'],['Braucht man ein Haustier?','반려동물이 꼭 필요할까?'],['Fertigessen','즉석식품'],['Große Liebe im Internet','인터넷에서 만난 진정한 사랑'],['Schulsport','학교 체육'],['Braucht man Geschwister?','형제자매가 꼭 있어야 할까?'],['Soll man in der Kindheit Instrumente lernen?','어릴 때 악기를 배워야 할까?'],['Karriere oder Kind?','커리어냐 아이냐?'],['Ist Fernsehen schädlich für Kinder?','TV는 아이들에게 해로울까?'],['Mittagsschlaf im Büro – ja oder nein?','사무실 낮잠, 찬성 또는 반대?'],['Bis wann sollen Kinder bei den Eltern wohnen?','자녀는 몇 살까지 부모와 살아야 할까?'],['Leben – auf dem Land oder in der Stadt?','시골에서 살까, 도시에서 살까?'],['Sollte man die Mahlzeiten gemeinsam am Familientisch essen?','가족이 함께 식사해야 할까?'],['Dürfen Eltern entscheiden, was ihre Kinder anziehen?','부모가 자녀의 옷을 정해도 될까?'],['Wie viele Fremdsprachen muss man lernen?','외국어는 몇 개나 배워야 할까?'],['Internet an Schulen','학교에서의 인터넷'],['Wie wirkt Musik auf den Menschen?','음악은 사람에게 어떤 영향을 줄까?'],['Wie wichtig ist der Beruf im Leben?','인생에서 직업은 얼마나 중요할까?'],['Filme genießen – im Kino oder zu Hause?','영화는 극장에서? 집에서?'],['Sollte man Fremdsprachen im Ausland lernen?','외국어는 해외에서 배워야 할까?'],['Extremsport','익스트림 스포츠'],['Braucht man das Einkaufszentrum?','쇼핑센터가 꼭 필요할까?'],['Ist Online-Shopping wirklich besser als Einkaufen im Laden?','온라인 쇼핑이 정말 매장 쇼핑보다 나을까?'],['Neue oder gebrauchte Möbel?','새 가구 vs 중고 가구'],['Alles, was im Internet steht, stimmt, oder?','인터넷에 있는 건 다 사실일까?'],['Wer soll sich um den Haushalt kümmern?','집안일은 누가 해야 할까?'],['WG oder eigene Wohnung?','셰어하우스 vs 내 집'],['E-Book oder gedruckte Bücher?','전자책 vs 종이책'],['Rauchverbot im Restaurant und Café','식당·카페 흡연 금지'],['Autos im Stadtzentrum','도심의 자동차'],['Vegetarische Ernährung','채식'],['Haben Kinder zu wenig Freizeit?','아이들의 여가 시간이 너무 적을까?'],['Wie viel Sport ist gesund?','운동은 얼마나 해야 건강할까?'],['Wie streng sollten Eltern sein?','부모는 얼마나 엄격해야 할까?'],['Kontakt mit Nachbarn','이웃과의 교류'],['Mit dem Auto oder mit öffentlichen Verkehrsmitteln?','자동차 vs 대중교통'],['Brauchen alle Klassenräume Computer?','모든 교실에 컴퓨터가 필요할까?']];
return {
  TOPICS: T.map(t => ({id:t[0],cat:t[1],emo:t[2],ko:t[3],de:t[4],lv:t[5],role:t[6],goal:t[7],start:t[8]})),
  CATS, PRON, VERBS, T1, T2
};
})();
