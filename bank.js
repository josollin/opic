/* 원더스피크 OPIc 문제 은행 — practice.html / assign.html 공용 (index.html의 문제 은행과 같은 내용) */
/* =========================================================
   문제 은행
   d: 묘사 / r: 루틴·습관 / p: 과거 경험 / c: 비교·변화 / i: 이슈·의견
   ========================================================= */
const TOPICS = {
  home:{kr:"집",d:"You indicated in the survey that you live in a house or an apartment. Please describe your home to me. What does it look like? How many rooms does it have, and which room do you like the most?",r:"What do you usually do at home on weekdays and on weekends? Tell me about a typical day at home from beginning to end.",p:"Have you made any changes to your home since you moved in, such as buying new furniture or redecorating? Tell me about the changes in as much detail as possible.",c:"Compare the home you lived in as a child with the home you live in now. What are the similarities and differences?",i:"Housing is a big issue in many countries. What problems do people in your country face when they look for a place to live? What do you think should be done about it?"},
  neighborhood:{kr:"동네",d:"Please describe your neighborhood. What is it like, and what kinds of places and buildings are there?",r:"What do people usually do in your neighborhood? Where do you like to go in your neighborhood, and why?",p:"Tell me about a memorable experience you had in your neighborhood. What happened, who were you with, and why was it so memorable?",c:"How has your neighborhood changed over the years? Compare what it was like in the past with what it is like now.",i:"Many old neighborhoods are being redeveloped these days. What do people think about redevelopment, and what problems can it cause?"},
  movies:{kr:"영화 보기",d:"You indicated in the survey that you like to go to the movies. What kinds of movies do you like to watch? Who is your favorite actor or actress, and why do you like them?",r:"Tell me about what you usually do when you go to the movies. Who do you go with? What do you do before and after the movie?",p:"Tell me about the most memorable movie you have seen recently. What was it about, and why was it so memorable?",c:"How have movies changed compared to when you were younger? Think about the kinds of movies, the theaters, and how people watch movies.",i:"These days many people watch movies on streaming services instead of going to theaters. What do you think about this trend? How does it affect the movie industry?"},
  concert:{kr:"공연·콘서트 보기",d:"You indicated that you like to go to concerts or performances. What kinds of performances do you enjoy? Where do you usually go to see them?",r:"Tell me about what you typically do when you go to a concert. How do you get tickets, who do you go with, and what do you do afterwards?",p:"Tell me about the first concert or performance you ever went to. When was it, who did you go with, and how did you feel?",c:"Compare concerts in the past with concerts today. How have ticket prices, venues, or audiences changed?",i:"Ticket scalping is a big problem for popular concerts. Why does this happen, and what can be done to solve it?"},
  park:{kr:"공원 가기",d:"You indicated that you like to go to the park. Please describe a park you often go to. What does it look like, and what can people do there?",r:"What do you usually do when you go to the park? Who do you go with, and how often do you go?",p:"Tell me about a memorable experience you had at a park. What happened, and why do you still remember it?",c:"How have parks in your country changed over the years? Compare parks in the past and parks today.",i:"Some people say cities need more green spaces. Why are parks important for people living in cities, and what problems do parks face these days?"},
  beach:{kr:"해변·캠핑 가기",d:"You indicated that you like to go to the beach or go camping. Describe a beach or campsite you like. Where is it, and what is it like?",r:"What do you usually do when you go to the beach or go camping? What do you bring with you, and who do you go with?",p:"Tell me about a memorable trip to the beach or a camping trip. What happened from beginning to end?",c:"How has camping or going to the beach changed in your country compared to the past?",i:"Many beaches and campsites have problems with trash and pollution. What causes these problems, and how can we protect these places?"},
  cafe:{kr:"카페 가기",d:"You indicated that you like to go to cafes. Describe your favorite cafe. Where is it, what does it look like, and why do you like it?",r:"What do you usually do at a cafe? When do you go, who do you go with, and what do you usually order?",p:"Tell me about a memorable experience you had at a cafe. What happened, and why was it special?",c:"Cafes have changed a lot in recent years. Compare cafes in the past with cafes today.",i:"There are too many cafes in some areas these days. Why do you think there are so many cafes, and what problems can this cause?"},
  shopping:{kr:"쇼핑하기",d:"You indicated that you like to go shopping. Where do you like to go shopping? Describe the place in detail.",r:"Tell me about your shopping habits. What do you usually buy, how often do you shop, and who do you go with?",p:"Tell me about a memorable shopping experience. Maybe you found a great deal or had a problem with something you bought. What happened?",c:"How has shopping changed compared to when you were younger? Compare shopping in the past with shopping today.",i:"Online shopping has become very popular. What are the advantages and disadvantages of online shopping for consumers and for small businesses?"},
  tv:{kr:"TV·리얼리티쇼 시청",d:"You indicated that you like to watch TV. What kinds of TV programs do you enjoy the most? Tell me about your favorite program.",r:"When and where do you usually watch TV? Who do you watch with, and what do you do while you watch?",p:"Tell me about a TV program that you remember well. When did you watch it, and why was it so memorable?",c:"How have TV programs changed over the years? Compare the programs people watched in the past with the programs they watch today.",i:"Some people worry that reality shows give a false picture of real life. What do you think about this? What effect do these shows have on viewers?"},
  music:{kr:"음악 감상",d:"You indicated that you like to listen to music. What kinds of music do you like? Who are your favorite singers or musicians?",r:"When and where do you usually listen to music? How do you listen to it, and how does it make you feel?",p:"Tell me about how you first became interested in music. What kind of music did you listen to when you were young, and how has your taste changed?",c:"How has the way people listen to music changed over the years? Compare the past with today.",i:"Many musicians say streaming services don't pay them enough. What do you think about this issue? How does it affect the music industry?"},
  cooking:{kr:"요리하기",d:"You indicated that you like to cook. What kinds of food do you like to cook? Tell me about a dish you are good at making.",r:"Tell me about your cooking routine. When do you cook, who do you cook for, and how do you prepare?",p:"Tell me about a time when you cooked something memorable. Maybe it went very well or very badly. What happened?",c:"How have people's eating and cooking habits changed compared to the past?",i:"Many people eat fast food or delivery food instead of cooking at home these days. Why is this happening, and what problems can it cause?"},
  reading:{kr:"독서",d:"You indicated that you like to read. What kinds of books do you like to read? Who is your favorite author?",r:"When and where do you usually read? How often do you read, and how do you choose your books?",p:"Tell me about a book that left a strong impression on you. What was it about, and how did it affect you?",c:"How have people's reading habits changed compared to the past? Think about paper books, e-books, and audiobooks.",i:"Some people say that people don't read as much as they used to. Why do you think this is happening, and is it a problem?"},
  jogging:{kr:"조깅",d:"You indicated that you go jogging. Where do you usually jog? Describe the place and tell me why you like jogging there.",r:"Tell me about your jogging routine. When do you jog, how long do you jog for, and what do you do before and after?",p:"Tell me about how you first started jogging. Was there a memorable moment or a problem you had while jogging?",c:"How has the way people exercise changed compared to the past?",i:"More and more people are interested in health and fitness. Why do you think this is, and what are some problems related to this trend?"},
  walking:{kr:"걷기",d:"You indicated that you like to take walks. Where do you usually walk? Describe the place in detail.",r:"Tell me about your walking routine. When do you walk, who do you walk with, and what do you think about while walking?",p:"Tell me about a memorable walk you took. Where were you, and what happened?",c:"How have walking paths or walking habits in your country changed over the years?",i:"Many cities are trying to become more walkable. Why is this important, and what makes it difficult?"},
  gym:{kr:"헬스",d:"You indicated that you go to the gym. Describe the gym you go to. What does it look like, and what equipment does it have?",r:"Tell me about your workout routine at the gym. What exercises do you do, and how often do you go?",p:"Tell me about how you started going to the gym. Has anything memorable or unexpected ever happened at the gym?",c:"Compare gyms in the past with gyms today. How have they changed?",i:"Some people spend a lot of money on fitness, such as personal training and supplements. What do you think about this? Is it worth it?"},
  yoga:{kr:"요가",d:"You indicated that you do yoga. Where do you do yoga, and what is the place like?",r:"Tell me about a typical yoga session. What do you do from the beginning to the end?",p:"How did you first get into yoga? Tell me about your first yoga class and how you felt.",c:"How has yoga become more popular in your country compared to the past? What has changed?",i:"Many people suffer from stress these days. Why do people feel so much stress, and how can activities like yoga help?"},
  cycling:{kr:"자전거",d:"You indicated that you like to ride a bike. Where do you usually ride, and what kind of bike do you have?",r:"Tell me about your biking routine. When do you ride, how far do you go, and who do you ride with?",p:"Tell me about a memorable experience you had while riding a bike. Did anything unexpected happen?",c:"How has cycling changed in your country? Compare the past with today, including bike paths and bike-sharing services.",i:"Bike accidents are increasing in many cities. What causes these accidents, and what can be done to make cycling safer?"},
  swimming:{kr:"수영",d:"You indicated that you like to swim. Where do you usually swim? Describe the place in detail.",r:"Tell me about your swimming routine. When do you go, and what do you do before and after swimming?",p:"Tell me about how you learned to swim, or a memorable experience you had while swimming.",c:"How have swimming pools or swimming habits changed compared to the past?",i:"Water safety is an important issue every summer. Why do swimming accidents happen, and how can we prevent them?"},
  domestic:{kr:"국내 여행",d:"You indicated that you like to travel within your country. Where do you like to go, and what is special about that place?",r:"Tell me about how you usually prepare for a trip. What do you do before you leave, and what do you pack?",p:"Tell me about a memorable domestic trip. Where did you go, who did you go with, and what happened?",c:"How has domestic travel changed in your country compared to the past?",i:"Some popular tourist spots suffer from overtourism. What problems does this cause for local residents, and what can be done?"},
  overseas:{kr:"해외 여행",d:"You indicated that you like to travel abroad. Tell me about a country you have visited. What was it like, and how was it different from your country?",r:"What do you usually do to prepare for an overseas trip? Tell me about the steps you take before you leave.",p:"Tell me about a memorable experience from a trip abroad. Something special or unexpected may have happened. Give me as many details as possible.",c:"How has traveling abroad changed compared to the past? Think about booking, prices, and how people travel.",i:"Some people say traveling abroad helps people understand other cultures. Others say it harms the environment. What do you think?"},
  staycation:{kr:"집에서 보내는 휴가",d:"You indicated that you like to spend your vacation at home. Tell me about the people you like to see and the things you like to do during a vacation at home.",r:"What do you usually do on the first day of a vacation at home? Tell me about a typical vacation day from morning to night.",p:"Tell me about a memorable vacation you spent at home. What did you do, and why was it memorable?",c:"How have the ways people spend their vacations changed compared to the past?",i:"Many people in your country don't use all of their vacation days. Why do you think this happens, and what should companies do about it?"},
  /* ----- 돌발 주제 ----- */
  recycling:{kr:"재활용",u:1,d:"I'd like to know about recycling in your country. How do people recycle? What kinds of things do they recycle?",r:"Tell me about how you recycle at home. What do you do, and how often do you do it?",p:"Have you ever had a problem with recycling or seen something interesting related to recycling? Tell me what happened.",c:"How has recycling changed in your country compared to the past?",i:"Plastic waste is a serious environmental problem. What causes it, and what should individuals and companies do?"},
  weather:{kr:"날씨·계절",u:1,d:"Tell me about the weather in your country. What are the seasons like, and which season do you like the most?",r:"What do people in your country usually do in each season? What do you do when the weather is bad?",p:"Tell me about a memorable experience you had because of the weather, such as a typhoon, heavy snow, or a heat wave.",c:"How has the weather in your country changed compared to when you were young?",i:"Climate change is affecting the weather all over the world. What changes have people noticed, and what can be done?"},
  technology:{kr:"기술·전자기기",u:1,d:"Tell me about a piece of technology you use often, like a smartphone or a computer. What do you use it for?",r:"How do you usually use technology in your daily life? Tell me about a typical day from morning to night.",p:"Tell me about the first time you used a new piece of technology. How did you feel, and was it difficult to learn?",c:"Compare the technology people used when you were young with the technology people use today.",i:"Some people worry that we depend too much on technology. What problems can this cause, and what can we do about it?"},
  transport:{kr:"교통",u:1,d:"Tell me about transportation in your country. What kinds of transportation do people use?",r:"How do you usually get around? Tell me about your typical commute or how you travel around your city.",p:"Tell me about a memorable experience you had while using public transportation. What happened?",c:"How has transportation in your city changed over the years?",i:"Traffic jams are a big problem in many cities. What causes them, and what solutions can you suggest?"},
  holidays:{kr:"명절·기념일",u:1,d:"Tell me about a holiday that is important in your country. What do people do on that day?",r:"What do you usually do during holidays? Who do you spend time with?",p:"Tell me about a memorable holiday from your childhood. What happened, and why do you remember it?",c:"How has the way people celebrate holidays changed compared to the past?",i:"Some people feel stressed during holidays. Why do you think this happens?"},
  restaurant:{kr:"식당·외식",u:1,d:"Tell me about a restaurant you like to go to. Where is it, and what kind of food does it serve?",r:"How often do you eat out, and who do you usually go with? What do you usually do when you eat out?",p:"Tell me about a memorable experience at a restaurant. Maybe the food was amazing or there was a problem.",c:"How have restaurants and eating-out habits changed compared to the past?",i:"Food prices at restaurants keep going up. Why is this happening, and how does it affect people?"},
  bank:{kr:"은행",u:1,d:"Tell me about the banks in your country. What do they look like, and what services do they offer?",r:"What do you usually do when you go to the bank? Tell me about the steps from beginning to end.",p:"Tell me about a time when you had a problem at a bank or with your bank account. What happened, and how did you solve it?",c:"How has banking changed compared to the past? Think about mobile banking and online services.",i:"Many bank branches are closing because of mobile banking. What problems does this cause, especially for older people?"},
  hotel:{kr:"호텔",u:1,d:"Tell me about the hotels in your country. What are they like, and where are they usually located?",r:"What do you usually do when you check into a hotel? Tell me about the steps from arrival to check-out.",p:"Tell me about a memorable experience you had at a hotel.",c:"How have hotels changed compared to the past?",i:"Short-term rental services are becoming popular. How do they affect hotels and local neighborhoods?"},
  health:{kr:"건강",u:1,d:"Tell me about a healthy person you know. What does that person do to stay healthy?",r:"What do you usually do to stay healthy? Tell me about your habits.",p:"Tell me about a time when you changed something in your life to become healthier. What did you do, and what happened?",c:"How have people's ideas about health changed compared to the past?",i:"Many young people have unhealthy lifestyles these days. Why is this, and what should be done?"}
};

/* 롤플레이 세트: ask(질문하기, 저레벨) / a(상황 질문하기) / b(문제 해결) / c(관련 경험) */
const RP = {
  movies:{ask:"I also like to go to the movies. Ask me three or four questions about the movies I like.",a:"I'd like to give you a situation and ask you to act it out. You want to see a movie with a friend this weekend. Call your friend and ask three or four questions to make plans.",b:"I'm sorry, but there is a problem I need you to resolve. When you arrive at the theater, you find out that the tickets you booked are for the wrong day. Explain the situation to the staff and offer two or three alternatives.",c:"That's the end of the situation. Have you ever had a problem when you made plans with someone? Tell me what happened and how you dealt with it."},
  concert:{ask:"I also enjoy concerts. Ask me three or four questions about the concerts I go to.",a:"I'd like you to act out a situation. You want to buy tickets for a concert. Call the ticket office and ask three or four questions about the concert.",b:"There is a problem. You and your friend can't go to the concert because something urgent came up. Call your friend, explain the situation, and suggest two or three alternatives.",c:"That's the end of the situation. Have you ever had to cancel plans because of something unexpected? Tell me what happened."},
  park:{ask:"I like going to parks too. Ask me three or four questions about the park I go to.",a:"Please act out this situation. You want to go to a park with a friend this weekend. Call your friend and ask three or four questions to make plans.",b:"There is a problem. It suddenly started raining on the day you planned to go to the park. Call your friend, explain the situation, and suggest two or three other things you could do.",c:"That's the end of the situation. Have you ever had your plans ruined by bad weather? Tell me what happened."},
  cafe:{ask:"I like going to cafes too. Ask me three or four questions about my favorite cafe.",a:"I'd like you to act out a situation. A new cafe opened near your home. Call the cafe and ask three or four questions about it.",b:"There's a problem. You ordered a drink at the cafe, but you were given the wrong one. Explain the situation to the staff and suggest two or three ways to solve the problem.",c:"That's the end of the situation. Have you ever received the wrong order at a restaurant or cafe? Tell me what happened and how it was solved."},
  shopping:{ask:"I like shopping too. Ask me three or four questions about where I like to shop.",a:"Please act out this situation. You want to buy a gift for a friend at a department store. Ask the clerk three or four questions about the item you want.",b:"There's a problem. When you got home, you found that the item you bought was damaged. Call the store, explain the situation, and suggest two or three ways to solve it.",c:"That's the end of the situation. Have you ever bought something that was broken or not what you expected? Tell me what happened."},
  music:{ask:"I also like listening to music. Ask me three or four questions about the music I like.",a:"Please act out this situation. You want to buy a new pair of headphones. Go to an electronics store and ask the clerk three or four questions.",b:"There is a problem. The headphones you bought stopped working after one day. Call the store, explain the problem, and suggest two or three solutions.",c:"That's the end of the situation. Have you ever had a problem with an electronic device you bought? Tell me what happened."},
  cooking:{ask:"I like cooking too. Ask me three or four questions about the food I cook.",a:"Please act out this situation. You want to take a cooking class. Call the cooking school and ask three or four questions about the class.",b:"There is a problem. You signed up for the cooking class, but you can't attend because of a schedule conflict. Call the school, explain the situation, and suggest two or three alternatives.",c:"That's the end of the situation. Have you ever had a schedule conflict that made you change your plans? Tell me what happened."},
  gym:{ask:"I also go to the gym. Ask me three or four questions about my workout routine.",a:"Please act out this situation. You want to join a new gym. Call the gym and ask three or four questions about membership.",b:"There is a problem. You signed up for the gym, but you got injured and can't work out for a month. Call the gym, explain the situation, and suggest two or three solutions.",c:"That's the end of the situation. Have you ever had to stop doing something you enjoyed because of an unexpected problem? Tell me what happened."},
  cycling:{ask:"I also like riding a bike. Ask me three or four questions about my biking habits.",a:"Please act out this situation. You want to rent a bike. Call the rental shop and ask three or four questions.",b:"There's a problem. The bike you rented got a flat tire. Call the rental shop, explain the situation, and suggest two or three ways to solve it.",c:"That's the end of the situation. Have you ever had a problem with something you rented or borrowed? Tell me what happened."},
  domestic:{ask:"I like traveling in my country too. Ask me three or four questions about my favorite travel destination.",a:"Please act out this situation. You are planning a trip with a friend. Call your friend and ask three or four questions to plan the trip.",b:"There is a problem. The hotel you booked has no record of your reservation. Explain the situation to the hotel staff and suggest two or three solutions.",c:"That's the end of the situation. Have you ever had a problem with a reservation while traveling? Tell me what happened."},
  overseas:{ask:"I like traveling abroad too. Ask me three or four questions about my last trip.",a:"Please act out this situation. You want to book a trip abroad. Call a travel agency and ask three or four questions about the trip.",b:"There is a problem. Your flight was canceled at the airport. Explain the situation to the airline staff and suggest two or three alternatives.",c:"That's the end of the situation. Have you ever had a problem at an airport or while traveling? Tell me what happened in detail."},
  home:{ask:"I live in an apartment. Ask me three or four questions about my home.",a:"Please act out this situation. You are looking for a new place to live. Call a real estate agent and ask three or four questions about an apartment.",b:"There is a problem. After moving in, you found that something in the apartment is broken. Call the landlord, explain the situation, and suggest two or three solutions.",c:"That's the end of the situation. Have you ever had a problem at home, like something breaking or a noisy neighbor? Tell me what happened."},
  restaurant:{ask:"I like to eat out too. Ask me three or four questions about my favorite restaurant.",a:"Please act out this situation. You want to make a reservation at a restaurant for a special occasion. Call the restaurant and ask three or four questions.",b:"There is a problem. When you arrive at the restaurant, they have no record of your reservation. Explain the situation and suggest two or three solutions.",c:"That's the end of the situation. Have you ever had a problem with a reservation? Tell me what happened."},
  bank:{ask:"I go to the bank sometimes. Ask me three or four questions about my bank.",a:"Please act out this situation. You want to open a new bank account. Call the bank and ask three or four questions.",b:"There is a problem. You lost your bank card. Call the bank, explain the situation, and ask for two or three ways to solve the problem.",c:"That's the end of the situation. Have you ever lost something important? Tell me what happened and how you dealt with it."},
  hotel:{ask:"I often stay at hotels when I travel. Ask me three or four questions about the hotels I stay at.",a:"Please act out this situation. You want to book a hotel room. Call the hotel and ask three or four questions about the room.",b:"There is a problem. The room you were given is very noisy and dirty. Explain the problem to the front desk and suggest two or three solutions.",c:"That's the end of the situation. Have you ever been disappointed by a place you stayed? Tell me what happened."},
  technology:{ask:"I use my smartphone a lot. Ask me three or four questions about how I use it.",a:"Please act out this situation. You want to buy a new phone. Go to the store and ask the clerk three or four questions.",b:"There is a problem. Your new phone keeps turning off by itself. Call the store, explain the situation, and suggest two or three solutions.",c:"That's the end of the situation. Have you ever had a problem with your phone or computer? Tell me what happened."}
};


/* =========================================================
   문제 은행 확장 — 매 응시마다 다른 질문이 나오도록
   · 위 TOPICS의 손으로 쓴 질문 + 아래 공통 틀(GEN)을 섞어서 유형마다 무작위로 하나를 골라요
   · 각 활동 주제는 act(동사구)·ing(동명사구)만 있으면 공통 틀로 질문이 만들어져요
   ========================================================= */
// 손으로 쓴 주제들의 이름 정리 + 공통 틀용 표현
Object.assign(TOPICS.concert, {kr:"콘서트 보기", act:"go to concerts", ing:"going to concerts"});
Object.assign(TOPICS.beach, {kr:"해변 가기", act:"go to the beach", ing:"going to the beach"});
Object.assign(TOPICS.tv, {kr:"TV 보기", act:"watch TV", ing:"watching TV"});
Object.assign(TOPICS.movies, {act:"go to the movies", ing:"going to the movies"});
Object.assign(TOPICS.park, {act:"go to the park", ing:"going to the park"});
Object.assign(TOPICS.cafe, {act:"go to cafes", ing:"going to cafes"});
Object.assign(TOPICS.shopping, {act:"go shopping", ing:"going shopping"});
Object.assign(TOPICS.music, {kr:"음악 감상하기", act:"listen to music", ing:"listening to music"});
Object.assign(TOPICS.cooking, {act:"cook", ing:"cooking"});
Object.assign(TOPICS.reading, {act:"read books", ing:"reading books"});
Object.assign(TOPICS.jogging, {act:"go jogging", ing:"jogging"});
Object.assign(TOPICS.walking, {act:"go for walks", ing:"walking"});
Object.assign(TOPICS.gym, {act:"work out at the gym", ing:"working out at the gym"});
Object.assign(TOPICS.yoga, {act:"do yoga", ing:"doing yoga"});
Object.assign(TOPICS.cycling, {act:"ride a bike", ing:"riding a bike"});
Object.assign(TOPICS.swimming, {act:"go swimming", ing:"swimming"});
Object.assign(TOPICS.domestic, {kr:"국내 여행", act:"travel around your country", ing:"traveling in your country"});
Object.assign(TOPICS.overseas, {kr:"해외 여행", act:"travel abroad", ing:"traveling abroad"});
Object.assign(TOPICS.staycation, {act:"spend your vacation at home", ing:"spending your vacation at home"});

// 설문 활동 — 공통 틀로 질문을 만드는 주제들
const ACT = {
  // 여가
  club:["클럽/나이트클럽 가기","go to clubs","going to clubs"],
  performance:["공연 보기","go to see performances like musicals or plays","going to see performances"],
  museum:["박물관 가기","go to museums","going to museums"],
  camping:["캠핑하기","go camping","going camping"],
  sportswatch:["스포츠 관람","watch sports games","watching sports games"],
  homeimprove:["주거 개선","work on improving your home","improving your home"],
  bar:["술집/바에 가기","go to bars","going to bars"],
  game:["게임하기","play games","playing games"],
  billiards:["당구 치기","play pool","playing pool"],
  chess:["체스하기","play chess","playing chess"],
  sns:["SNS에 글 올리기","post on social media","posting on social media"],
  texting:["친구들과 문자 대화하기","text with your friends","texting with your friends"],
  testprep:["시험 대비 과정 수강하기","take test-prep classes","taking test-prep classes"],
  news:["뉴스 보거나 듣기","follow the news","following the news"],
  reality:["리얼리티쇼 시청하기","watch reality shows","watching reality shows"],
  drive:["차로 드라이브하기","go for a drive","going for drives"],
  spa:["스파/마사지숍 가기","go to spas or massage shops","going to spas"],
  jobhunt:["구직 활동하기","look for a job","looking for a job"],
  volunteer:["자원봉사하기","do volunteer work","doing volunteer work"],
  // 취미
  readkids:["아이에게 책 읽어 주기","read books to children","reading to children"],
  instrument:["악기 연주하기","play a musical instrument","playing a musical instrument"],
  singing:["혼자 노래 부르거나 합창하기","sing","singing"],
  dancing:["춤추기","dance","dancing"],
  writing:["글쓰기","write","writing"],
  drawing:["그림 그리기","draw or paint","drawing and painting"],
  pets:["애완동물 기르기","take care of your pet","taking care of your pet"],
  stocks:["주식 투자하기","invest in stocks","investing in stocks"],
  newspaper:["신문 읽기","read the newspaper","reading the newspaper"],
  travelblog:["여행 관련 잡지나 블로그 읽기","read travel magazines or blogs","reading travel blogs"],
  photo:["사진 촬영하기","take photos","taking photos"],
  // 운동
  basketball:["농구","play basketball","playing basketball"],
  baseball:["야구/소프트볼","play baseball or softball","playing baseball"],
  soccer:["축구","play soccer","playing soccer"],
  football:["미식축구","play American football","playing American football"],
  rugby:["럭비","play rugby","playing rugby"],
  icehockey:["아이스하키","play ice hockey","playing ice hockey"],
  hockey:["하키","play hockey","playing hockey"],
  cricket:["크리켓","play cricket","playing cricket"],
  golf:["골프","play golf","playing golf"],
  volleyball:["배구","play volleyball","playing volleyball"],
  tennis:["테니스","play tennis","playing tennis"],
  badminton:["배드민턴","play badminton","playing badminton"],
  pingpong:["탁구","play table tennis","playing table tennis"],
  motorcycle:["오토바이","ride a motorcycle","riding a motorcycle"],
  scuba:["스쿠버다이빙/스노클","go scuba diving or snorkeling","scuba diving"],
  ski:["스키/스노보드","go skiing or snowboarding","skiing and snowboarding"],
  waterski:["수상스키","go water skiing","water skiing"],
  iceskate:["아이스스케이트","go ice skating","ice skating"],
  inline:["인라인스케이트","go inline skating","inline skating"],
  horse:["승마","go horseback riding","horseback riding"],
  martial:["격투기","practice martial arts","practicing martial arts"],
  hiking:["하이킹/트래킹","go hiking","hiking"],
  fishing:["낚시","go fishing","fishing"],
  boating:["보트 타기","go boating","boating"],
  gymnastics:["체조","do gymnastics","doing gymnastics"],
  // 휴가·출장
  biztrip_dom:["국내 출장","go on business trips in your country","going on domestic business trips"],
  biztrip_int:["해외 출장","go on business trips abroad","going on overseas business trips"]
};
for(const [id,[kr,act,ing]] of Object.entries(ACT)) if(!TOPICS[id]) TOPICS[id] = {kr, act, ing};

// 공통 틀 — {act}: 동사구, {ing}: 동명사구
const GEN = {
  d:["You indicated in the survey that you enjoy {ing}. Tell me about it in detail. Where do you usually {act}, and who do you usually go with?",
     "Why do you enjoy {ing}? What makes it special to you compared to other things you do in your free time?",
     "Describe the place where you usually {act}. What does it look like, and what can people do there? Give me as many details as possible."],
  r:["Tell me about your routine when you {act}. What do you usually do before, during, and after?",
     "How often do you {act}, and when do you usually do it? Walk me through a typical day when you {act}.",
     "What do you need to prepare when you {act}? Tell me about the things you bring or do to get ready."],
  p:["When did you first start {ing}? How did you get interested in it, and how has it changed for you since then?",
     "Tell me about a memorable experience you had while {ing}. What happened, who were you with, and why was it so memorable?",
     "Have you ever had an unexpected problem while {ing}? Tell me what happened and how you handled it.",
     "Tell me about a time when {ing} did not go as you had planned. What happened from beginning to end?"],
  c:["How has {ing} changed in your country over the years? Compare how people {act} today with how they did in the past.",
     "Compare {ing} now with {ing} when you were younger. What has changed, and what has stayed the same?"],
  i:["What are some concerns or issues people talk about when it comes to {ing}? What do you think should be done about them?",
     "Some people say that {ing} has become more expensive or more difficult these days. Do you agree? How does this affect people who enjoy it?"]
};
const GEN_RP = {
  ask:["I also enjoy {ing}. Ask me three or four questions about my experiences with {ing}.",
       "I would like to know more about {ing}. Ask me three or four questions about it."],
  a:["I'd like to give you a situation and ask you to act it out. You want to {act} with a friend this weekend. Call your friend and ask three or four questions to make plans.",
     "I'd like you to act out a situation. You want to join a club or a class for {ing}. Call and ask three or four questions to get the information you need."],
  b:["I'm sorry, but there is a problem I need you to resolve. On the day you planned to {act} with your friend, something urgent came up and you cannot make it. Call your friend, explain the situation, and suggest two or three alternatives.",
     "There is a problem. You signed up for a class to start {ing}, but the schedule suddenly changed and you cannot attend. Call the office, explain the situation, and offer two or three solutions."],
  c:["That's the end of the situation. Have you ever had to change or cancel your plans because of an unexpected problem? Tell me what happened in detail.",
     "That's the end of the situation. Tell me about a time when something went wrong while you were {ing}. What happened, and how did you solve it?"]
};

// 직장·학교 (설문 1·2번에서 해당할 때만)
Object.assign(TOPICS, {
  work:{kr:"직장·업무", d:["You indicated in the survey that you work for a company. Tell me about your office. What does it look like, and what is your workspace like?","Tell me about your job. What kind of work do you do, and what are your main responsibilities?"],
    r:["Tell me about a typical day at work from the moment you arrive until you leave.","What do you usually do during your lunch break or after work with your coworkers?"],
    p:["Tell me about a project or task at work that you remember well. What happened, and what was the result?","Have you ever had a difficult situation at work? Tell me what happened and how you dealt with it."],
    c:"How has the way people work changed in your country over the past few years?", i:"Many workers in your country say they are stressed. What causes this stress, and what can companies do about it?"},
  school:{kr:"학교·수업", d:["You indicated in the survey that you are taking a class. Tell me about the place where you study. What does it look like?","Tell me about the class you are taking. What do you learn, and who teaches it?"],
    r:"Tell me about your study routine. When do you study, and how do you prepare for your classes?",
    p:["Tell me about a memorable experience you had in a class. What happened?","Tell me about a teacher who influenced you. What was special about that person?"],
    c:"How has education in your country changed compared to when you were younger?", i:"Many students in your country feel a lot of pressure. Why is that, and what should be done about it?"}
});

// 돌발 주제 추가
Object.assign(TOPICS, {
  furniture:{kr:"가구",u:1,d:["Tell me about the furniture in your home. What is your favorite piece of furniture, and why?","Describe the furniture in your living room or bedroom in as much detail as possible."],r:"How do you take care of your furniture? Do you rearrange it or clean it regularly?",p:["Tell me about the last time you bought a piece of furniture. Where did you buy it, and why did you choose it?","Have you ever had a problem with a piece of furniture, such as something breaking? What happened?"],c:"Compare the furniture you had as a child with the furniture you have now.",i:"Some people buy cheap furniture and replace it often, while others buy expensive furniture to keep for a long time. What do you think about this?"},
  appliances:{kr:"가전제품",u:1,d:"Tell me about the home appliances you use every day. Which one is the most useful to you, and why?",r:"Tell me about how you use your home appliances on a typical day, from morning to night.",p:["Tell me about a time when one of your home appliances broke down. What happened, and how did you fix it?","Tell me about the most recent appliance you bought. Why did you buy it?"],c:"How have home appliances changed compared to when you were young?",i:"Smart home appliances are becoming popular. What are the advantages and disadvantages of these appliances?"},
  geography:{kr:"지형·지리",u:1,d:["Tell me about the geography of your country. Are there many mountains, rivers, or beaches?","Describe a famous natural place in your country. What does it look like?"],r:"What do people in your country like to do outdoors because of its geography? What do you usually do?",p:"Tell me about a memorable trip to a mountain, river, or beach in your country. What happened?",c:"How has the natural environment in your country changed over the years?",i:"Many natural areas are being developed for tourism or housing. What do you think about this?"},
  neighbors:{kr:"이웃",u:1,d:"Tell me about your neighbors. Who are they, and what are they like?",r:"How do you usually interact with your neighbors? Do you talk to them often?",p:["Tell me about a memorable experience you had with a neighbor.","Have you ever had a problem with a neighbor, such as noise? Tell me what happened and how it was solved."],c:"How have relationships between neighbors changed compared to the past?",i:"Noise between neighbors is a common problem in apartments. Why does this happen, and how can it be solved?"},
  fashion:{kr:"패션·옷",u:1,d:["Tell me about the clothes people in your country like to wear. What is in fashion these days?","Describe your personal style. What kinds of clothes do you usually wear?"],r:"How do you usually shop for clothes? Where do you go, and how often do you buy new clothes?",p:"Tell me about a memorable piece of clothing you bought or received. Why is it special?",c:"How have fashion trends changed in your country over the years?",i:"Fast fashion is criticized for harming the environment. What do you think about this issue?"},
  appointments:{kr:"약속",u:1,d:"What kinds of appointments do people usually make in your country? Tell me about the appointments you usually have.",r:"How do you usually make and keep track of your appointments?",p:["Tell me about a time when you were late for or missed an important appointment. What happened?","Tell me about an appointment that you remember well. What happened?"],c:"How has the way people make appointments changed compared to the past?",i:"Some people are often late for appointments. How do you feel about this, and how should people deal with it?"},
  internet:{kr:"인터넷",u:1,d:"What do you usually do on the internet? Tell me about the websites or apps you use most often.",r:"Tell me about how you use the internet on a typical day, from morning to night.",p:["Tell me about the first time you used the internet. What do you remember about it?","Have you ever had a problem while using the internet, such as a slow connection or a scam? What happened?"],c:"How has the internet changed people's lives compared to the past?",i:"Many people worry about privacy and fake news on the internet. What do you think about these problems?"},
  phone:{kr:"휴대폰",u:1,d:"Tell me about the phone you use. What do you like about it, and what do you mainly use it for?",r:"How do you use your phone during the day? Tell me about your typical phone habits.",p:["Tell me about a time when you lost or broke your phone. What happened?","Tell me about your first cell phone. What was it like?"],c:"Compare the phones people used in the past with the phones people use today.",i:"Some people say we spend too much time on our phones. Do you agree? What problems does this cause?"},
  library:{kr:"도서관",u:1,d:"Tell me about a library you have been to. Where is it, and what does it look like?",r:"What do people usually do at the library? What do you do when you go there?",p:"Tell me about a memorable experience you had at a library.",c:"How have libraries changed compared to the past?",i:"Fewer people visit libraries these days. Why do you think this is happening, and what should libraries do?"},
  food:{kr:"음식·식습관",u:1,d:["Tell me about the food people in your country usually eat. What is a typical meal like?","Tell me about your favorite food. What is it, and why do you like it?"],r:"Tell me about your eating habits. What do you usually eat for breakfast, lunch, and dinner?",p:"Tell me about a memorable meal you had. Where were you, and who were you with?",c:"How have eating habits in your country changed over the years?",i:"Many people eat out or order delivery food instead of cooking. What effects does this have on health and society?"},
  industry:{kr:"산업·회사",u:1,d:"Tell me about an industry that is important in your country. What kind of companies are there?",r:"What kinds of jobs do people in that industry usually do? Describe a typical workday.",p:"Tell me about something you learned about a company or industry that surprised you.",c:"How has that industry changed over the past few years?",i:"What challenges is that industry facing today, and how should companies respond?"}
});
Object.assign(RP, {
  furniture:{ask:"I just bought new furniture. Ask me three or four questions about it.",a:"Please act out this situation. You want to buy a new piece of furniture. Go to a furniture store and ask the clerk three or four questions.",b:"There is a problem. The furniture that was delivered is damaged. Call the store, explain the situation, and suggest two or three solutions.",c:"That's the end of the situation. Have you ever received a damaged or wrong item? Tell me what happened."},
  appliances:{ask:"I just bought a new appliance. Ask me three or four questions about it.",a:"Please act out this situation. You want to buy a new appliance for your home. Ask the salesperson three or four questions.",b:"There is a problem. The appliance you bought stopped working after a week. Call the store, explain the problem, and suggest two or three solutions.",c:"That's the end of the situation. Tell me about a time when something you bought broke down soon after you bought it."},
  neighbors:{ask:"I have a new neighbor. Ask me three or four questions about my neighbor.",a:"Please act out this situation. A new neighbor moved in next door. Go and introduce yourself, and ask three or four questions.",b:"There is a problem. Your neighbor is making a lot of noise late at night. Talk to your neighbor, explain the problem, and suggest two or three solutions.",c:"That's the end of the situation. Have you ever had a problem with a neighbor? Tell me what happened."},
  appointments:{ask:"I have an important appointment next week. Ask me three or four questions about it.",a:"Please act out this situation. You need to make an appointment at a clinic. Call and ask three or four questions.",b:"There is a problem. You cannot make it to your appointment because of an emergency. Call, explain the situation, and suggest two or three alternatives.",c:"That's the end of the situation. Tell me about a time when you had to cancel or change an appointment."},
  phone:{ask:"I just got a new phone. Ask me three or four questions about it.",a:"Please act out this situation. You want to change your phone plan. Call the phone company and ask three or four questions.",b:"There is a problem. You lost your phone on the way home. Call a friend, explain the situation, and ask for two or three kinds of help.",c:"That's the end of the situation. Have you ever lost something important? Tell me what happened."}
});

// 무작위 선택 도우미
const fill = (t, T) => t.replace(/\{act\}/g, T.act).replace(/\{ing\}/g, T.ing);
const arr = v => v==null ? [] : Array.isArray(v) ? v : [v];
function candidates(id, type){
  const T = TOPICS[id] || {};
  const own = arr(T[type]);
  const gen = (T.act && GEN[type]) ? GEN[type].map(t=>fill(t,T)) : [];
  return [...own, ...gen];
}
function rpCandidates(id, type){
  const T = TOPICS[id] || {};
  const own = RP[id] ? arr(RP[id][type]) : [];
  const gen = (T.act && GEN_RP[type]) ? GEN_RP[type].map(t=>fill(t,T)) : [];
  return [...own, ...gen];
}

const TYPE_KR = {intro:"자기소개",d:"묘사",r:"루틴·습관",p:"과거 경험",c:"비교·변화",i:"이슈·의견",ask:"질문하기",a:"롤플레이 · 질문",b:"롤플레이 · 문제 해결",rc:"롤플레이 · 관련 경험"};
const shuffle = a => { a=[...a]; for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };
const pick = a => a[Math.floor(Math.random()*a.length)];

/* ---------- 배정 링크 (선생님 → 학생) ----------
   {t:[주제 id], y:[유형], k:유형별 문항 수, o:"topic"|"mix", l:0(학생 선택)|1~6, v:"grade_only"|"full", h:질문 글자 보기 허용, r:다시 듣기(1=1회, 9=무제한), n:학생 이름, m:메모} */
const PTYPES = [
  ["d","묘사"],["r","루틴·습관"],["p","과거 경험"],["c","비교·변화"],["i","이슈·의견"],
  ["ask","질문하기 (저레벨 롤플레이)"],["a","롤플레이 · 질문"],["b","롤플레이 · 문제 해결"],["rc","롤플레이 · 관련 경험"]
];
const isRP = y => ["ask","a","b","rc"].includes(y);
const hasRP = id => !!(RP[id] || TOPICS[id]?.act);
function encodeAssign(o){
  const b = btoa(unescape(encodeURIComponent(JSON.stringify(o))));
  return b.replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
}
function decodeAssign(s){
  try{
    s = s.replace(/-/g,"+").replace(/_/g,"/"); while(s.length%4) s+="=";
    const o = JSON.parse(decodeURIComponent(escape(atob(s))));
    o.t = (o.t||[]).filter(id=>TOPICS[id]);
    o.y = (o.y||[]).filter(y=>PTYPES.some(p=>p[0]===y));
    return (o.t.length && o.y.length) ? o : null;
  }catch(e){ return null; }
}
// 배정 내용으로 문항 목록 만들기 (매번 무작위, 같은 질문 중복 없음)
function buildAssigned(A){
  const used = new Set(), out = [];
  const take = list => { const c = shuffle(list).filter(t=>!used.has(t)); if(!c.length) return null; used.add(c[0]); return c[0]; };
  for(const id of A.t){
    for(const y of A.y){
      if(isRP(y) && !hasRP(id)) continue;
      for(let k=0;k<(A.k||1);k++){
        const text = isRP(y) ? take(rpCandidates(id, y==="rc"?"c":y)) : take(candidates(id, y));
        if(text) out.push({type:y, text, topic:id, kr:TOPICS[id]?.kr||""});
      }
    }
  }
  return A.o==="mix" ? shuffle(out) : out;
}
// 미리보기용: 실제로 나올 수 있는 문항 수
function countAssigned(A){
  let n = 0;
  for(const id of A.t) for(const y of A.y){
    if(isRP(y) && !hasRP(id)) continue;
    const c = isRP(y) ? rpCandidates(id, y==="rc"?"c":y) : candidates(id, y);
    n += Math.min(A.k||1, c.length);
  }
  return n;
}
