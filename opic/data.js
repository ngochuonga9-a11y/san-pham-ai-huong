/* Original study content — no live exam questions. EN, VI, KO. */
const LANGS={en:{name:'English',native:'English',locale:'en-US',flag:'🇺🇸'},vi:{name:'Tiếng Việt',native:'Tiếng Việt',locale:'vi-VN',flag:'🇻🇳'},ko:{name:'한국어',native:'Tiếng Hàn',locale:'ko-KR',flag:'🇰🇷'}};
const LEVELS=['NL','NM','NH','IL','IM1','IM2','IM3','IH','AL','AM','AH','S'];
const LEVEL_INFO={NL:'Từ đơn và lời chào',NM:'Cụm từ quen thuộc',NH:'Câu ngắn và đơn giản',IL:'Trao đổi ngắn về đời sống',IM1:'Nối các câu đơn giản',IM2:'Mô tả và hỏi đáp có chi tiết',IM3:'Mở rộng ý, nói liền mạch',IH:'Kể chuyện và xử lý tình huống',AL:'Kể và mô tả ở nhiều mốc thời gian',AM:'Duy trì đoạn nói dài',AH:'Xử lý tình huống phức tạp',S:'Lập luận và giả định'};
const T=(id,vi,en,ko,cat,viEx,enEx,koEx,words)=>({id,cat,name:{vi,en,ko},example:{vi:viEx,en:enEx,ko:koEx},words});
const TOPICS=[
T('intro','Bản thân','yourself','자기 자신','Đời sống','Tôi thích học ngoại ngữ và dành thời gian cùng gia đình.','I enjoy learning languages and spending time with my family.','저는 외국어를 배우고 가족과 시간을 보내는 것을 좋아해요.',['personality|tính cách|성격','strength|điểm mạnh|장점','goal|mục tiêu|목표']),
T('family','Gia đình','family life','가족 생활','Đời sống','Gia đình tôi thường ăn tối cùng nhau.','My family usually has dinner together.','저희 가족은 보통 함께 저녁을 먹어요.',['relative|người thân|친척','together|cùng nhau|함께','support|hỗ trợ|지원하다']),
T('home','Nhà ở','your home','집','Đời sống','Tôi sống trong một căn hộ sáng sủa và yên tĩnh.','I live in a bright, quiet apartment.','저는 밝고 조용한 아파트에 살아요.',['apartment|căn hộ|아파트','neighborhood|khu phố|동네','comfortable|thoải mái|편안하다']),
T('work','Công việc','your work','직장 생활','Nghề nghiệp','Tôi thường phối hợp với đồng nghiệp để hoàn thành công việc đúng hạn.','I often work with colleagues to finish tasks on time.','저는 업무를 제시간에 마치려고 동료들과 협력해요.',['responsibility|trách nhiệm|책임','deadline|hạn chót|마감일','colleague|đồng nghiệp|동료']),
T('school','Trường học','school life','학교 생활','Đời sống','Tôi từng thích những tiết học có hoạt động nhóm.','I used to enjoy classes with group activities.','저는 예전에 모둠 활동이 있는 수업을 좋아했어요.',['classroom|lớp học|교실','assignment|bài tập|과제','classmate|bạn học|반 친구']),
T('hobby','Sở thích','your hobbies','취미 생활','Giải trí','Cuối tuần tôi thường đọc sách hoặc đi dạo.','On weekends, I often read or take a walk.','주말에는 주로 책을 읽거나 산책해요.',['hobby|sở thích|취미','relax|thư giãn|쉬다','free time|thời gian rảnh|여가 시간']),
T('music','Âm nhạc','music','음악','Giải trí','Tôi thích nghe nhạc nhẹ khi làm việc nhà.','I like listening to soft music while doing chores.','저는 집안일을 할 때 잔잔한 음악을 듣는 것을 좋아해요.',['playlist|danh sách phát|재생 목록','concert|buổi hòa nhạc|공연','melody|giai điệu|멜로디']),
T('film','Phim ảnh','movies','영화','Giải trí','Tôi hay xem phim hài với gia đình sau bữa tối.','I often watch comedies with my family after dinner.','저는 저녁을 먹고 가족과 코미디 영화를 자주 봐요.',['plot|cốt truyện|줄거리','character|nhân vật|등장인물','theater|rạp phim|영화관']),
T('shop','Mua sắm','shopping','쇼핑','Đời sống','Tôi thường so sánh giá trước khi mua đồ.','I usually compare prices before buying something.','저는 물건을 사기 전에 보통 가격을 비교해요.',['receipt|hóa đơn|영수증','refund|hoàn tiền|환불','discount|giảm giá|할인']),
T('travel','Du lịch','travel','여행','Giải trí','Tôi thích tìm hiểu địa phương và thử các món ăn mới.','I like exploring local areas and trying new foods.','저는 현지 곳곳을 둘러보고 새로운 음식을 먹어 보는 것을 좋아해요.',['itinerary|lịch trình|여행 일정','reservation|đặt chỗ|예약','destination|điểm đến|목적지']),
T('restaurant','Nhà hàng','eating out','외식','Đời sống','Tôi chọn quán ăn sạch sẽ và có món phù hợp cho trẻ.','I choose clean restaurants with food suitable for children.','저는 깨끗하고 아이들이 먹기 좋은 메뉴가 있는 식당을 골라요.',['menu|thực đơn|메뉴','order|gọi món|주문하다','bill|hóa đơn|계산서']),
T('cooking','Nấu ăn','cooking','요리','Đời sống','Tôi thường chuẩn bị bữa tối đơn giản tại nhà.','I often prepare a simple dinner at home.','저는 집에서 간단한 저녁 식사를 자주 준비해요.',['ingredient|nguyên liệu|재료','recipe|công thức|조리법','seasoning|gia vị|양념']),
T('transport','Giao thông','transportation','교통','Đời sống','Tôi kiểm tra tuyến đường trước khi đi làm.','I check my route before leaving for work.','저는 출근하기 전에 이동 경로를 확인해요.',['traffic|giao thông|교통','commute|đi làm|출퇴근하다','route|tuyến đường|경로']),
T('weather','Thời tiết','the weather','날씨','Bất ngờ','Tôi thường xem dự báo trước khi ra ngoài.','I usually check the forecast before going out.','저는 외출하기 전에 일기 예보를 확인해요.',['forecast|dự báo|예보','humid|ẩm|습하다','temperature|nhiệt độ|기온']),
T('tech','Công nghệ','technology','기술','Bất ngờ','Tôi dùng ứng dụng để sắp xếp lịch và học tập.','I use apps to organize my schedule and study.','저는 앱으로 일정을 관리하고 공부해요.',['device|thiết bị|기기','update|cập nhật|업데이트','privacy|quyền riêng tư|개인정보']),
T('bank','Ngân hàng','banking','은행 업무','Bất ngờ','Tôi thường chuyển khoản và kiểm tra giao dịch bằng điện thoại.','I often use my phone to transfer money and check transactions.','저는 휴대전화로 송금하고 거래 내역을 자주 확인해요.',['account|tài khoản|계좌','transfer|chuyển khoản|송금','transaction|giao dịch|거래']),
T('hospital','Bệnh viện','visiting a clinic','병원 방문','Bất ngờ','Khi cần khám, tôi đặt lịch và chuẩn bị giấy tờ trước.','When I need a checkup, I book an appointment and prepare my documents.','진료가 필요할 때 예약하고 서류를 미리 준비해요.',['appointment|lịch hẹn|예약','symptom|triệu chứng|증상','reception|quầy tiếp đón|접수처']),
T('health','Sức khỏe','healthy daily habits','건강한 생활 습관','Đời sống','Tôi cố gắng ngủ đủ và đi bộ thường xuyên.','I try to get enough sleep and walk regularly.','저는 충분히 자고 규칙적으로 걷려고 해요.',['routine|thói quen|일과','rest|nghỉ ngơi|휴식','exercise|tập thể dục|운동']),
T('environment','Môi trường','the environment','환경','Bất ngờ','Tôi mang túi tái sử dụng khi đi mua sắm.','I bring a reusable bag when I go shopping.','저는 장을 볼 때 다회용 가방을 가져가요.',['recycle|tái chế|재활용하다','waste|rác thải|쓰레기','reusable|tái sử dụng|재사용 가능한']),
T('social','Mạng xã hội','social media','소셜 미디어','Bất ngờ','Tôi dùng mạng xã hội để liên lạc với bạn bè.','I use social media to stay in touch with friends.','저는 친구들과 연락하기 위해 소셜 미디어를 이용해요.',['post|bài đăng|게시물','comment|bình luận|댓글','notification|thông báo|알림']),
T('interview','Phỏng vấn','job interviews','면접','Nghề nghiệp','Trước khi phỏng vấn tôi chuẩn bị ví dụ về kinh nghiệm làm việc.','Before an interview, I prepare examples from my work experience.','저는 면접 전에 업무 경험의 구체적인 사례를 준비해요.',['qualification|năng lực|자격','experience|kinh nghiệm|경험','achievement|thành tích|성과']),
T('hr','Nhân sự','human resources','인사 업무','Nghề nghiệp','Tôi muốn xây dựng quy trình đào tạo rõ ràng cho nhân viên.','I want to develop clear training processes for employees.','저는 직원들을 위한 명확한 교육 절차를 만들고 싶어요.',['training|đào tạo|교육','recruitment|tuyển dụng|채용','employee|nhân viên|직원']),
T('manager','Quản lý','team management','팀 관리','Nghề nghiệp','Tôi thường đặt mục tiêu rõ ràng và lắng nghe ý kiến của nhóm.','I set clear goals and listen to my team members.','저는 명확한 목표를 세우고 팀원들의 의견을 들어요.',['delegate|giao việc|업무를 위임하다','feedback|phản hồi|피드백','priority|ưu tiên|우선순위']),
T('factory','Sản xuất','manufacturing','제조 현장','Nghề nghiệp','Tôi cho rằng chất lượng và an toàn là hai ưu tiên của sản xuất.','I believe quality and safety are two priorities in production.','저는 생산 현장에서 품질과 안전이 가장 중요한 요소라고 생각해요.',['quality|chất lượng|품질','process|quy trình|공정','safety|an toàn|안전']),
T('kcompany','Doanh nghiệp Hàn Quốc','working in a Korean company','한국 기업에서의 근무','Nghề nghiệp','Tôi muốn hiểu rõ quy trình và giao tiếp hiệu quả trong môi trường đa văn hóa.','I want to understand procedures and communicate effectively in a multicultural workplace.','저는 다문화 직장에서 절차를 이해하고 효과적으로 소통하고 싶어요.',['culture|văn hóa|문화','communication|giao tiếp|소통','procedure|quy trình|절차']),
T('samsung','Ứng tuyển Samsung','applying to Samsung','삼성 지원','Nghề nghiệp','Tôi muốn trình bày rõ những đóng góp và bài học từ công việc trước đây.','I want to explain my contributions and what I learned in my previous job.','저는 이전 직장에서 기여한 점과 배운 점을 명확히 설명하고 싶어요.',['contribution|đóng góp|기여','skill|kỹ năng|역량','motivation|động lực|동기']),
T('sports','Thể thao','sports','스포츠','Giải trí','Tôi thích đi bộ và thỉnh thoảng chơi cầu lông.','I enjoy walking and sometimes play badminton.','저는 걷기를 좋아하고 가끔 배드민턴을 쳐요.',['practice|luyện tập|연습','match|trận đấu|경기','equipment|dụng cụ|장비']),
T('park','Công viên','visiting parks','공원 방문','Giải trí','Tôi thường đến công viên để thư giãn và đi dạo.','I often go to the park to relax and take a walk.','저는 쉬거나 산책하려고 공원에 자주 가요.',['path|lối đi|산책로','bench|ghế dài|벤치','outdoors|ngoài trời|야외']),
T('hotel','Khách sạn','staying at hotels','호텔 숙박','Bất ngờ','Tôi luôn kiểm tra giờ nhận phòng trước chuyến đi.','I always check the check-in time before a trip.','저는 여행 전에 체크인 시간을 항상 확인해요.',['check-in|nhận phòng|체크인','room|phòng|객실','booking|đặt phòng|예약']),
T('phone','Điện thoại','using a phone','휴대전화 사용','Bất ngờ','Tôi dùng điện thoại để học ngoại ngữ và gọi cho người thân.','I use my phone to study languages and call relatives.','저는 휴대전화로 외국어를 공부하고 가족에게 전화해요.',['battery|pin|배터리','call|cuộc gọi|통화','screen|màn hình|화면']),
T('meeting','Cuộc họp','work meetings','업무 회의','Nghề nghiệp','Trước cuộc họp tôi thường chuẩn bị nội dung và câu hỏi.','I usually prepare key points and questions before meetings.','저는 회의 전에 주요 내용과 질문을 준비해요.',['agenda|chương trình họp|안건','decision|quyết định|결정','summary|tóm tắt|요약']),
T('learning','Học ngoại ngữ','language learning','외국어 학습','Đời sống','Tôi luyện nói mỗi ngày bằng cách kể những chuyện thật.','I practice speaking daily by telling real stories.','저는 실제 경험을 이야기하면서 매일 말하기를 연습해요.',['pronunciation|phát âm|발음','fluency|lưu loát|유창성','vocabulary|từ vựng|어휘'])
];
const P=(type,level,vi,en,ko,hint)=>({type,level,template:{vi,en,ko},hint});
const PATTERNS=[
P('Giới thiệu','NL','Hãy nói vài từ hoặc câu ngắn về chủ đề {t}.','Say a few words or short sentences about {t}.','{t}에 대해 짧게 이야기해 주세요.','Thông tin cơ bản; 1–3 ý thật.'),
P('Miêu tả','NM','Khi nghĩ về {t}, bạn nghĩ đến những người, đồ vật hoặc địa điểm nào?','When you think about {t}, which people, objects or places come to mind?','{t}을/를 생각하면 어떤 사람, 물건, 장소가 떠오르나요?','Gọi tên và mô tả đơn giản.'),
P('Miêu tả','NH','Bạn thích điều gì nhất liên quan đến {t}? Hãy giải thích bằng câu đơn giản.','What do you like most about {t}? Explain in simple sentences.','{t}과/와 관련해서 가장 좋아하는 것은 무엇인가요? 간단히 설명해 주세요.','Sở thích + lý do.'),
P('Thói quen','IL','Trong một ngày bình thường, {t} xuất hiện trong cuộc sống của bạn như thế nào?','How does {t} fit into a typical day for you?','평소 하루 일과에서 {t}은/는 어떤 부분을 차지하나요?','Thời điểm, địa điểm, hoạt động.'),
P('Miêu tả','IM1','Hãy mô tả một nơi hoặc người mà bạn liên hệ với {t}. Điều gì làm họ đặc biệt?','Describe a place or person you associate with {t}. What makes it or them special?','{t}과/와 관련된 장소나 사람을 묘사해 주세요. 어떤 점이 특별한가요?','Mô tả cụ thể và giải thích.'),
P('Thói quen','IM1','Khi cần chuẩn bị một việc liên quan đến {t}, bạn thường làm gì trước và sau?','When preparing for something related to {t}, what do you normally do first and next?','{t}과/와 관련된 일을 준비할 때 먼저 무엇을 하고 다음에는 무엇을 하나요?','Trình tự bước đầu, tiếp theo, cuối.'),
P('Trải nghiệm','IM2','Hãy kể về lần gần đây nhất bạn có một trải nghiệm đáng nhớ liên quan đến {t}.','Tell me about your most recent memorable experience involving {t}.','최근 {t}과/와 관련해 기억에 남는 경험을 이야기해 주세요.','Ai, khi nào, việc gì, phản ứng.'),
P('Trải nghiệm','IM2','Hãy kể về lần đầu bạn thử một hoạt động hoặc học điều mới liên quan đến {t}. Bạn cảm thấy thế nào?','Tell me about a first experience or something new you learned involving {t}. How did you feel?','{t}과/와 관련해 처음 해 본 일이나 새로 배운 것이 있나요? 어떤 기분이었나요?','Bối cảnh, diễn biến, cảm xúc.'),
P('So sánh','IM3','Thói quen hoặc suy nghĩ của bạn về {t} thay đổi thế nào từ trước đến nay?','How have your habits or thoughts about {t} changed over time?','예전과 지금을 비교하면 {t}에 대한 습관이나 생각이 어떻게 달라졌나요?','Trước đây – hiện tại – vì sao.'),
P('Nhập vai','IM3','Một người bạn muốn tìm hiểu về {t}. Hãy hỏi ba câu để biết nhu cầu của họ và đưa ra một lời khuyên.','A friend wants to learn about {t}. Ask three questions about their needs and offer one suggestion.','친구가 {t}에 대해 알고 싶어 합니다. 친구의 필요를 파악할 질문 세 가지를 하고 조언도 해 주세요.','Hỏi thật, đề xuất phù hợp.'),
P('Nhập vai','IH','Bạn đã sắp xếp một hoạt động liên quan đến {t} nhưng kế hoạch bất ngờ thay đổi. Hãy giải thích và đề xuất hai phương án.','You arranged an activity related to {t}, but the plan suddenly changed. Explain the problem and offer two alternatives.','{t}과/와 관련된 활동을 계획했는데 갑자기 일정이 바뀌었습니다. 상황을 설명하고 대안 두 가지를 제시해 주세요.','Vấn đề, lựa chọn A/B, xác nhận.'),
P('Trải nghiệm','IH','Hãy kể về một hiểu lầm hoặc khó khăn thực tế liên quan đến {t}. Bạn giải quyết thế nào?','Describe a real misunderstanding or difficulty involving {t}. How did you resolve it?','{t}과/와 관련한 실제 오해나 어려움을 이야기해 주세요. 어떻게 해결했나요?','Tình huống – hành động – kết quả.'),
P('Kể và dự định','AL','Hãy mô tả tình hình hiện tại của {t}, kể một sự kiện trong quá khứ và trình bày một kế hoạch tương lai.','Describe the current situation regarding {t}, narrate a past event, and explain a future plan.','{t}의 현재 상황을 설명하고 과거의 일화와 앞으로의 계획을 이야기해 주세요.','Duy trì mô tả qua ba mốc thời gian.'),
P('Bất ngờ','AM','Hãy phân tích hai cách tiếp cận khác nhau đối với {t}. Đưa ra ví dụ thực tế và giải thích ưu nhược điểm.','Analyze two approaches to {t}. Give a real example and explain the advantages and disadvantages.','{t}에 대한 두 가지 접근 방식을 분석하고 실제 사례와 장단점을 설명해 주세요.','So sánh bằng lập luận và bằng chứng.'),
P('Bất ngờ','AH','Nếu những điều kiện hiện tại liên quan đến {t} thay đổi đáng kể, bạn sẽ điều chỉnh thế nào? Hãy xem xét các hệ quả.','If conditions surrounding {t} changed significantly, how would you adapt? Consider the consequences.','{t}을/를 둘러싼 여건이 크게 달라진다면 어떻게 대응할 건가요? 그 영향도 고려해 주세요.','Giả định – lựa chọn – hệ quả.'),
P('Nghị luận','S','Có người cho rằng xã hội nên thay đổi cách nhìn về {t}. Hãy trình bày và bảo vệ quan điểm của bạn, đồng thời xem xét ý kiến đối lập.','Some argue that society should rethink its approach to {t}. Present and defend your opinion while considering an opposing view.','사회가 {t}에 대한 관점을 바꿔야 한다는 의견이 있습니다. 반대 의견을 고려하면서 자신의 입장을 제시하고 뒷받침해 주세요.','Luận điểm – phản biện – kết luận.'),
P('Nhập vai','AL','Bạn cần thuyết phục một người thay đổi một quyết định liên quan đến {t}, nhưng họ không đồng ý. Hãy lắng nghe, giải thích và tìm điểm chung.','You need to persuade someone to change a decision about {t}, but they disagree. Acknowledge their concerns, explain, and seek common ground.','{t}과/와 관련된 결정을 바꾸도록 설득해야 하지만 상대방이 동의하지 않습니다. 우려를 인정하고 설명한 뒤 합의점을 찾아보세요.','Thấu hiểu, giải thích, thương lượng.'),
P('Kể và dự định','IH','Bạn dự định cải thiện một điều liên quan đến {t} trong tháng tới. Hãy giải thích điều gì thúc đẩy bạn và cách thực hiện.','What is one thing you plan to improve about {t} next month? Explain your motivation and how you will do it.','다음 달에 {t}과/와 관련해 무엇을 개선하고 싶나요? 동기와 실행 방법을 설명해 주세요.','Mục tiêu, lý do, bước thực hiện.')
];
const BANK=TOPICS.flatMap(t=>PATTERNS.map((p,i)=>({id:t.id+'-'+i,topic:t.id,type:p.type,level:p.level,hint:p.hint,q:Object.fromEntries(Object.keys(LANGS).map(l=>[l,p.template[l].replace('{t}',l==='ko'?'「'+t.name[l]+'」':t.name[l])]))})));
/* Topic cue sentences are not complete test answers. */
const FRAMES={
'Giới thiệu':{vi:['Tôi là…','Tôi thích…','Mục tiêu của tôi là…'],en:['I am…','I enjoy…','My goal is…'],ko:['저는 …이에요.','저는 …을/를 좋아해요.','제 목표는 …이에요.']},
'Miêu tả':{vi:['Điều đầu tiên tôi nghĩ đến là…','Nó có…','Điều tôi thích nhất là…'],en:['The first thing that comes to mind is…','It has…','What I like most is…'],ko:['가장 먼저 떠오르는 것은 …이에요.','…이/가 있어요.','가장 좋은 점은 …이에요.']},
'Thói quen':{vi:['Thông thường tôi…','Sau đó…','Cuối cùng…'],en:['I usually…','After that…','Finally…'],ko:['보통 저는 …해요.','그다음에…','마지막으로…']},
'Trải nghiệm':{vi:['Có một lần…','Lúc đó…','Vì vậy tôi đã…','Sau sự việc đó tôi học được…'],en:['One time…','At that moment…','So I decided to…','I learned that…'],ko:['한번은…','그때…','그래서 …하기로 했어요.','그 일을 통해 …을/를 배웠어요.']},
'So sánh':{vi:['Trước đây…','Bây giờ…','Sự khác biệt là…','Lý do là…'],en:['In the past…','These days…','The main difference is…','This is because…'],ko:['예전에는…','요즘에는…','가장 큰 차이는 …이에요.','그 이유는 …이에요.']},
'Nhập vai':{vi:['Xin chào, tôi muốn hỏi…','Vấn đề là…','Chúng ta có thể… không?','Anh/chị thấy phương án nào phù hợp?'],en:['Hello, I would like to ask…','The problem is…','Could we…?','Which option would work for you?'],ko:['안녕하세요, …을/를 여쭤보고 싶어요.','문제는 …이에요.','…해도 될까요?','어떤 방법이 좋으세요?']},
'Kể và dự định':{vi:['Hiện tại…','Trước đây tôi đã…','Sắp tới tôi sẽ…'],en:['Currently…','In the past, I…','In the future, I plan to…'],ko:['현재는…','과거에는 …했어요.','앞으로는 …할 계획이에요.']},
'Bất ngờ':{vi:['Theo tôi…','Ví dụ…','Mặt khác…','Nếu… thì…'],en:['In my view…','For example…','On the other hand…','If… then…'],ko:['제 생각에는…','예를 들어…','반면에…','만약 …다면…']},
'Nghị luận':{vi:['Quan điểm của tôi là…','Bằng chứng là…','Tuy nhiên, người khác có thể…','Vì vậy…'],en:['My position is…','One example is…','However, others may argue…','Therefore…'],ko:['제 입장은 …이에요.','한 가지 사례는…','하지만 다른 의견도 있어요.','따라서…']}
};
for (const q of BANK){const t=TOPICS.find(t=>t.id===q.topic); const last=t.name.ko.trim().slice(-1).charCodeAt(0);const hasBatchim=last>=0xac00&&last<=0xd7a3&&(last-0xac00)%28!==0;q.q.ko=q.q.ko.replaceAll('을/를',hasBatchim?'을':'를').replaceAll('이/가',hasBatchim?'이':'가').replaceAll('은/는',hasBatchim?'은':'는').replaceAll('과/와',hasBatchim?'과':'와').replaceAll('「','').replaceAll('」','');}
/* Context-specific prompts replace generic topic patterns. */
const SPECIAL={
intro:['Hãy giới thiệu bản thân: nơi ở, công việc hoặc việc học, và một sở thích.','Introduce yourself: where you live, what you do or study, and one hobby.','사는 곳, 현재 하는 일이나 공부, 취미 한 가지를 포함해서 자기소개를 해 주세요.'],
family:['Hãy kể về một dịp gần đây cả gia đình quây quần. Các thành viên đã làm gì và bạn nhớ nhất điều gì?','Tell me about a recent family gathering. What did everyone do, and what do you remember most?','최근 가족이 함께 모였던 날에 대해 이야기해 주세요. 가족들과 무엇을 했고 가장 기억에 남는 것은 무엇인가요?'],
home:['Có khi nào một đồ vật trong nhà bị hỏng không? Hãy kể chuyện đó, cách bạn xử lý và kết quả.','Tell me about a time something broke in your home. What happened, how did you deal with it, and what was the outcome?','집에 있는 물건이 고장 난 적이 있나요? 무슨 일이 있었고 어떻게 해결했는지, 결과는 어땠는지 이야기해 주세요.'],
work:['Hãy kể về một nhiệm vụ khó ở nơi làm việc. Bạn phối hợp với ai, làm gì và kết quả ra sao?','Tell me about a difficult task at work. Who did you work with, what did you do, and how did it turn out?','직장에서 어려운 업무를 맡았던 경험을 이야기해 주세요. 누구와 협력했고 어떻게 진행했으며 결과는 어땠나요?'],
school:['Hãy kể về một buổi học hoặc dự án ở trường mà bạn nhớ nhất. Điều gì khiến nó đáng nhớ?','Tell me about a memorable class or school project. What made it memorable?','학교에서 가장 기억에 남는 수업이나 프로젝트에 대해 이야기해 주세요. 왜 기억에 남나요?'],
hobby:['Hãy kể về lần bạn bắt đầu một sở thích mới. Điều gì khiến bạn thử và bạn đã tiến bộ thế nào?','Tell me about when you started a new hobby. What made you try it, and how did you improve?','새로운 취미를 시작했던 때를 이야기해 주세요. 어떤 계기로 시작했고 어떻게 실력이 늘었나요?'],
music:['Hãy kể về một buổi biểu diễn hoặc lần nghe nhạc đáng nhớ. Bạn đã nghe ở đâu và cảm thấy thế nào?','Tell me about a memorable performance or listening experience. Where were you, and how did you feel?','기억에 남는 공연이나 음악을 들었던 경험을 이야기해 주세요. 어디에서 들었고 어떤 기분이었나요?'],
film:['Hãy kể về một bộ phim khiến bạn suy nghĩ nhiều. Bạn xem phim với ai và ấn tượng với điều gì?','Tell me about a movie that made you think. Who did you watch it with, and what impressed you?','많은 생각을 하게 만든 영화에 대해 이야기해 주세요. 누구와 봤고 어떤 부분이 인상적이었나요?'],
shop:['Hãy kể về một lần món đồ mua được không đúng mong đợi. Bạn đã làm gì?','Tell me about a time a purchase did not meet your expectations. What did you do?','구입한 물건이 기대와 달랐던 경험을 이야기해 주세요. 어떻게 대처했나요?'],
travel:['Hãy kể về một chuyến đi có sự cố hoặc thay đổi lịch trình. Cuối cùng chuyến đi thế nào?','Tell me about a trip when something went wrong or the itinerary changed. How did the trip end?','여행 중 문제가 생기거나 일정이 바뀌었던 경험을 이야기해 주세요. 여행은 결국 어떻게 되었나요?'],
restaurant:['Kể về một lần đi ăn ngoài đáng nhớ. Bạn gọi món gì và dịch vụ ra sao?','Describe a memorable meal out. What did you order, and how was the service?','기억에 남는 외식 경험을 이야기해 주세요. 무엇을 주문했고 서비스는 어땠나요?'],
cooking:['Hãy kể về lần bạn nấu một món lần đầu. Có khó khăn gì và món ăn cuối cùng ra sao?','Tell me about the first time you cooked a particular dish. What was difficult, and how did it turn out?','어떤 음식을 처음 만들어 본 경험을 이야기해 주세요. 어려웠던 점과 결과는 어땠나요?'],
transport:['Kể về một lần bạn bị muộn do giao thông. Bạn đã thông báo và xử lý như thế nào?','Tell me about a time traffic made you late. How did you inform others and handle it?','교통 문제로 늦었던 경험을 이야기해 주세요. 다른 사람에게 어떻게 알리고 대처했나요?'],
weather:['Kể về một ngày thời tiết bất ngờ làm thay đổi kế hoạch của bạn. Bạn đã làm gì thay thế?','Tell me about a day when unexpected weather changed your plans. What did you do instead?','갑작스러운 날씨 때문에 계획을 바꿨던 날을 이야기해 주세요. 대신 무엇을 했나요?'],
tech:['Kể về lần bạn học cách sử dụng một phần mềm mới. Bạn gặp khó khăn gì và ai hoặc điều gì đã giúp bạn?','Tell me about a time you learned new software. What was difficult and who or what helped you?','새로운 프로그램 사용법을 배운 경험을 이야기해 주세요. 무엇이 어려웠고 어떤 도움을 받았나요?'],
bank:['Kể về một lần bạn cần hỗ trợ xử lý giao dịch ngân hàng. Bạn đã liên hệ bằng cách nào và kết quả ra sao?','Tell me about a time you needed help with a banking transaction. How did you contact the bank, and what happened?','은행 거래 관련 도움을 받았던 경험을 이야기해 주세요. 어떻게 연락했고 결과는 어땠나요?'],
hospital:['Kể về quá trình đặt và đến một lịch hẹn khám mà bạn từng trải qua, không cần tiết lộ bệnh riêng tư.','Describe a time you booked and attended a clinic appointment; no private health details are necessary.','병원 진료를 예약하고 방문했던 과정을 이야기해 주세요. 개인적인 건강 정보는 말하지 않아도 됩니다.'],
health:['Kể về một thói quen lành mạnh mà bạn từng cố gắng xây dựng. Điều gì giúp bạn duy trì?','Tell me about a healthy habit you tried to build. What helped you keep it up?','건강한 습관을 들이려고 했던 경험을 이야기해 주세요. 무엇이 꾸준히 실천하는 데 도움이 되었나요?'],
environment:['Kể về một lần bạn giảm rác thải hoặc tham gia hoạt động bảo vệ môi trường. Bạn đã học được gì?','Tell me about a time you reduced waste or joined an environmental activity. What did you learn?','쓰레기를 줄이거나 환경 보호 활동에 참여했던 경험을 이야기해 주세요. 무엇을 배웠나요?'],
social:['Kể về một lần mạng xã hội giúp bạn tìm thông tin hoặc giữ liên lạc. Điều gì hữu ích và điều gì chưa tốt?','Tell me about a time social media helped you find information or stay in touch. What was useful and what was not?','소셜 미디어로 정보를 찾거나 연락을 유지했던 경험을 이야기해 주세요. 어떤 점이 유용했고 아쉬웠나요?'],
interview:['Kể về một cuộc phỏng vấn khiến bạn học được điều gì đó. Bạn chuẩn bị thế nào và lần sau sẽ làm khác điều gì?','Tell me about an interview you learned from. How did you prepare, and what would you do differently next time?','배운 점이 있었던 면접 경험을 이야기해 주세요. 어떻게 준비했고 다음에는 무엇을 다르게 하고 싶나요?'],
hr:['Kể về một chương trình đào tạo hoặc tuyển dụng bạn từng tham gia. Bạn đảm nhiệm phần nào và đo kết quả ra sao?','Tell me about a training or recruitment program you took part in. What was your role and how did you measure the result?','참여했던 교육 또는 채용 프로그램을 이야기해 주세요. 어떤 역할을 담당했고 결과를 어떻게 확인했나요?'],
manager:['Kể về lần nhóm của bạn bất đồng về cách thực hiện công việc. Bạn đã giúp nhóm đi đến quyết định như thế nào?','Tell me about a time your team disagreed about how to do a task. How did you help the team reach a decision?','팀원들이 업무 방식에 대해 의견이 달랐던 경험을 이야기해 주세요. 어떻게 결론을 내리도록 도왔나요?'],
factory:['Kể về một lần quy trình sản xuất cần cải tiến. Vấn đề là gì, bạn hoặc nhóm làm gì và kết quả thế nào?','Tell me about a time a manufacturing process needed improvement. What was the issue, what did you or the team do, and what was the result?','제조 공정에 개선이 필요했던 경험을 이야기해 주세요. 어떤 문제가 있었고 본인이나 팀이 어떻게 해결했으며 결과는 어땠나요?'],
kcompany:['Kể về lần bạn cần giao tiếp với một đồng nghiệp có nền văn hóa khác. Bạn làm gì để tránh hiểu lầm?','Tell me about a time you communicated with a colleague from a different cultural background. How did you avoid misunderstandings?','다른 문화적 배경을 가진 동료와 소통했던 경험을 이야기해 주세요. 오해를 줄이기 위해 어떻게 했나요?'],
samsung:['Hãy kể về một thành tích hoặc bài học trong công việc có thể giúp bạn ở vị trí đang ứng tuyển.','Tell me about a professional achievement or lesson that would help you in the role you are applying for.','지원하는 직무에 도움이 될 업무 성과나 경험에서 배운 점을 이야기해 주세요.'],
sports:['Kể về lần bạn tham gia một hoạt động thể thao. Bạn chuẩn bị gì, hoạt động diễn ra thế nào?','Tell me about a time you participated in a sporting activity. How did you prepare, and how did it go?','스포츠 활동에 참여했던 경험을 이야기해 주세요. 어떻게 준비했고 활동은 어땠나요?'],
park:['Kể về một chuyến đi công viên đáng nhớ. Bạn đi cùng ai và đã làm gì?','Tell me about a memorable visit to a park. Who did you go with and what did you do?','기억에 남는 공원 방문 경험을 이야기해 주세요. 누구와 갔고 무엇을 했나요?'],
hotel:['Kể về lần lưu trú tại khách sạn không như mong đợi. Bạn đã trao đổi với lễ tân như thế nào?','Tell me about a hotel stay that did not go as expected. How did you communicate with reception?','호텔 숙박이 기대와 달랐던 경험을 이야기해 주세요. 프런트 직원과 어떻게 소통했나요?'],
phone:['Kể về lần điện thoại không hoạt động đúng lúc bạn cần. Bạn xử lý ra sao?','Tell me about a time your phone failed when you needed it. How did you handle the situation?','휴대전화가 필요할 때 제대로 작동하지 않았던 경험을 이야기해 주세요. 어떻게 대처했나요?'],
meeting:['Kể về một cuộc họp có quyết định quan trọng. Bạn đã chuẩn bị và đóng góp như thế nào?','Tell me about a meeting where an important decision was made. How did you prepare and contribute?','중요한 결정을 내렸던 회의에 대해 이야기해 주세요. 어떻게 준비하고 기여했나요?'],
learning:['Kể về lần bạn dùng ngoại ngữ trong tình huống thực tế. Bạn gặp khó khăn gì và giải quyết như thế nào?','Tell me about a time you used a foreign language in a real situation. What was difficult, and how did you manage?','실제 상황에서 외국어를 사용했던 경험을 이야기해 주세요. 무엇이 어려웠고 어떻게 해결했나요?']
};
for(const [id,arr] of Object.entries(SPECIAL)){let q=BANK.find(x=>x.id===id+'-'+(id==='intro'?0:6));q.q={vi:arr[0],en:arr[1],ko:arr[2]};if(id==='intro')q.hint='Giới thiệu thông tin thật, nghề nghiệp và sở thích; nói ngắn hoặc mở rộng theo trình độ.'}
const MODEL={
'work-6':[
['Tôi từng có một nhiệm vụ khó ở công ty. Tôi hỏi đồng nghiệp và hoàn thành công việc.','I once had a difficult task at work. I asked a colleague for help and finished the task.','회사에서 어려운 일을 맡은 적이 있어요. 동료에게 도움을 요청하고 일을 마쳤어요.'],
['Tháng trước tôi phải chuẩn bị buổi đào tạo cho nhân viên mới. Tôi chưa có đủ tài liệu, nên hỏi đồng nghiệp và lập danh sách nội dung cần chuẩn bị. Buổi đào tạo diễn ra đúng kế hoạch.','Last month, I had to prepare a training session for new employees. I did not have enough materials, so I asked my colleagues and made a checklist. The session went ahead as planned.','지난달에 신입 사원 교육을 준비해야 했어요. 자료가 부족해서 동료들에게 도움을 요청하고 준비 목록을 만들었어요. 교육은 계획대로 진행되었어요.'],
['Một lần tôi phụ trách đào tạo nhân viên mới, nhưng tài liệu chưa đầy đủ và lịch đào tạo thay đổi. Trước tiên tôi xác nhận mục tiêu với quản lý, sau đó phân công người cập nhật tài liệu và điều chỉnh lịch. Chúng tôi giải quyết được vấn đề trước ngày đào tạo. Hiện nay tôi luôn kiểm tra tiến độ sớm; lần sau tôi sẽ có phương án dự phòng.','I once organized new employee training, but the materials were incomplete and the schedule changed. I first confirmed the goals with my manager, then coordinated updates and adjusted the schedule. We resolved the issue before the session. Now I check progress early, and next time I will prepare a backup plan.','신입 사원 교육을 담당했을 때 자료가 부족하고 일정도 변경된 적이 있어요. 먼저 관리자와 교육 목표를 확인한 다음 자료 업데이트를 협의하고 일정을 조정했어요. 교육 전에 문제를 해결할 수 있었어요. 지금은 진행 상황을 미리 확인하고, 앞으로는 대안도 준비할 계획이에요.']
],
'intro-0':[
['Tôi sống ở Hà Nội. Tôi làm công việc văn phòng. Tôi thích học ngoại ngữ.','I live in Hanoi. I work in an office. I like studying languages.','저는 하노이에 살아요. 사무직으로 일해요. 외국어 공부를 좋아해요.'],
['Tôi sống ở Hà Nội và làm công việc văn phòng. Tôi quan tâm đến đào tạo nhân viên vì thích giúp mọi người tiến bộ. Khi rảnh tôi luyện tiếng Hàn và dành thời gian cho gia đình.','I live in Hanoi and work in an office. I am interested in employee training because I enjoy helping people improve. In my free time, I study Korean and spend time with my family.','저는 하노이에 살고 사무직으로 일해요. 사람들이 성장하도록 돕는 것을 좋아해서 직원 교육에 관심이 있어요. 여가 시간에는 한국어를 공부하고 가족과 시간을 보내요.'],
['Tôi đã làm việc trong lĩnh vực đào tạo nhân sự và có nhiều cơ hội hỗ trợ đồng nghiệp. Điều khiến tôi thích công việc là được nhìn thấy sự tiến bộ của người khác. Ngoài giờ làm, tôi luyện ngoại ngữ. Trước đây tôi ngại nói, nhưng hiện nay tôi luyện kể về những trải nghiệm thực tế. Mục tiêu của tôi là giao tiếp tự nhiên hơn trong môi trường quốc tế.','I have worked in employee training and had many opportunities to support colleagues. What I enjoy most is seeing others make progress. Outside work, I practice languages. I used to be nervous about speaking, but now I tell stories from my real life. My goal is to communicate more naturally in an international workplace.','저는 인사 교육 분야에서 일하며 동료들을 도울 기회가 많았어요. 다른 사람들이 성장하는 모습을 보는 것이 가장 보람 있어요. 퇴근 후에는 외국어를 연습해요. 예전에는 말하기가 긴장됐지만, 요즘은 실제 경험을 이야기하며 연습해요. 제 목표는 국제적인 직장에서 더 자연스럽게 소통하는 것이에요.']
]
};
/* Curated vocabulary expansion: three-language expressions for actual speaking tasks.
 Each row is EN | VI | KO. Original entries remain unchanged for saved-word compatibility. */
const OPI_VOCAB = {
intro:`introduce myself|giới thiệu bản thân|자기소개를 하다
grow up|lớn lên|자라다
hometown|quê hương|고향
current residence|nơi ở hiện tại|현재 거주지
occupation|nghề nghiệp|직업
work experience|kinh nghiệm làm việc|직장 경험
educational background|trình độ học vấn|학력
in my free time|lúc rảnh rỗi|여가 시간에
be interested in|quan tâm đến|…에 관심이 있다
be good at|giỏi về|…을 잘하다
get along with others|hòa đồng với người khác|다른 사람들과 잘 지내다
challenge myself|thử thách bản thân|스스로에게 도전하다
improve my skills|nâng cao kỹ năng|실력을 향상시키다
learn new things|học điều mới|새로운 것을 배우다
a memorable experience|trải nghiệm đáng nhớ|기억에 남는 경험
future plans|kế hoạch tương lai|앞으로의 계획
make an effort|nỗ lực|노력하다`,
family:`family member|thành viên gia đình|가족 구성원
parents|bố mẹ|부모님
spouse|vợ hoặc chồng|배우자
siblings|anh chị em ruột|형제자매
raise children|nuôi dạy con|아이를 키우다
spend quality time|dành thời gian chất lượng|함께 의미 있는 시간을 보내다
share household chores|chia sẻ việc nhà|집안일을 분담하다
family gathering|buổi họp mặt gia đình|가족 모임
have dinner together|ăn tối cùng nhau|함께 저녁을 먹다
take care of|chăm sóc|돌보다
look after each other|chăm sóc lẫn nhau|서로를 돌보다
family tradition|truyền thống gia đình|가족 전통
celebrate a birthday|mừng sinh nhật|생일을 축하하다
keep in touch|giữ liên lạc|연락을 유지하다
get together on holidays|tụ họp vào dịp lễ|명절에 모이다
resolve a disagreement|giải quyết bất đồng|의견 차이를 해결하다
close-knit family|gia đình gắn bó|화목한 가족`,
home:`living room|phòng khách|거실
bedroom|phòng ngủ|침실
kitchen|nhà bếp|주방
bathroom|phòng tắm|욕실
balcony|ban công|발코니
furniture|đồ nội thất|가구
household appliance|thiết bị gia dụng|가전제품
floor|tầng|층
an elevator|thang máy|엘리베이터
move into a new place|chuyển đến nơi ở mới|새집으로 이사하다
do the housework|làm việc nhà|집안일을 하다
decorate my room|trang trí phòng|방을 꾸미다
tidy up|dọn dẹp|정리하다
have a good view|có tầm nhìn đẹp|전망이 좋다
be close to public transport|gần phương tiện công cộng|대중교통 이용이 편리하다
fix a broken appliance|sửa thiết bị bị hỏng|고장 난 가전제품을 수리하다
peaceful surroundings|môi trường xung quanh yên bình|조용한 주변 환경`,
work:`job duties|nhiệm vụ công việc|담당 업무
workplace|nơi làm việc|직장
work schedule|lịch làm việc|근무 일정
complete a task|hoàn thành nhiệm vụ|업무를 완료하다
work under pressure|làm việc dưới áp lực|압박 속에서 일하다
meet a deadline|đáp ứng thời hạn|기한을 지키다
cooperate with coworkers|phối hợp với đồng nghiệp|동료와 협력하다
solve a problem|giải quyết vấn đề|문제를 해결하다
report to a manager|báo cáo với quản lý|상사에게 보고하다
take responsibility|chịu trách nhiệm|책임을 지다
organize a meeting|tổ chức cuộc họp|회의를 준비하다
improve efficiency|nâng cao hiệu suất|업무 효율을 높이다
handle customer inquiries|xử lý thắc mắc của khách|고객 문의에 대응하다
develop professionally|phát triển chuyên môn|전문성을 키우다
work overtime|làm thêm giờ|야근하다
work-life balance|cân bằng công việc và cuộc sống|일과 삶의 균형
learn from mistakes|rút kinh nghiệm từ sai lầm|실수에서 배우다`,
school:`school subject|môn học|과목
teacher|giáo viên|선생님
student|học sinh|학생
timetable|thời khóa biểu|시간표
attend class|tham gia tiết học|수업에 참여하다
take notes|ghi chép|필기하다
do homework|làm bài tập về nhà|숙제를 하다
take an exam|thi|시험을 보다
prepare for a test|ôn thi|시험을 준비하다
school club|câu lạc bộ trường học|학교 동아리
group project|dự án nhóm|조별 과제
give a presentation|thuyết trình|발표하다
ask for help|nhờ giúp đỡ|도움을 요청하다
make friends|kết bạn|친구를 사귀다
get good grades|đạt điểm tốt|좋은 성적을 받다
school memories|kỷ niệm trường học|학창 시절의 추억
learning environment|môi trường học tập|학습 환경`,
hobby:`take up a hobby|bắt đầu một sở thích|취미를 시작하다
read books|đọc sách|책을 읽다
go for a walk|đi dạo|산책하다
take photographs|chụp ảnh|사진을 찍다
draw pictures|vẽ tranh|그림을 그리다
collect things|sưu tầm đồ vật|물건을 수집하다
play board games|chơi trò chơi bàn cờ|보드게임을 하다
gardening|làm vườn|정원 가꾸기
a leisure activity|hoạt động giải trí|여가 활동
enjoy the process|tận hưởng quá trình|과정을 즐기다
relieve stress|giảm căng thẳng|스트레스를 풀다
make time for a hobby|dành thời gian cho sở thích|취미를 위한 시간을 내다
practice regularly|luyện tập đều đặn|규칙적으로 연습하다
join a club|tham gia câu lạc bộ|동호회에 가입하다
share an interest|cùng chung sở thích|관심사를 공유하다
feel a sense of achievement|cảm thấy đạt được thành tựu|성취감을 느끼다
try something new|thử điều mới|새로운 것을 시도하다`,
music:`favorite singer|ca sĩ yêu thích|좋아하는 가수
music genre|thể loại âm nhạc|음악 장르
lyrics|lời bài hát|가사
rhythm|nhịp điệu|리듬
musical instrument|nhạc cụ|악기
listen to music|nghe nhạc|음악을 듣다
sing along|hát theo|따라 부르다
play the guitar|chơi đàn ghi-ta|기타를 치다
live performance|buổi biểu diễn trực tiếp|라이브 공연
buy a concert ticket|mua vé hòa nhạc|공연 표를 사다
put on headphones|đeo tai nghe|헤드폰을 쓰다
turn down the volume|giảm âm lượng|볼륨을 낮추다
discover new songs|khám phá bài hát mới|새로운 노래를 발견하다
cheer up|vui lên|기분이 좋아지다
express emotions|bộc lộ cảm xúc|감정을 표현하다
calming music|âm nhạc êm dịu|마음을 편안하게 해 주는 음악
musical taste|gu âm nhạc|음악 취향`,
film:`movie genre|thể loại phim|영화 장르
actor|diễn viên|배우
director|đạo diễn|감독
scene|cảnh phim|장면
ending|kết thúc phim|결말
subtitles|phụ đề|자막
action movie|phim hành động|액션 영화
comedy|phim hài|코미디 영화
documentary|phim tài liệu|다큐멘터리
watch a movie|xem phim|영화를 보다
book a movie ticket|đặt vé xem phim|영화 표를 예매하다
stream a film|xem phim trực tuyến|영화를 스트리밍으로 보다
recommend a movie|giới thiệu một bộ phim|영화를 추천하다
unexpected twist|tình tiết bất ngờ|뜻밖의 반전
be deeply moved|cảm động sâu sắc|깊은 감동을 받다
based on a true story|dựa trên chuyện có thật|실화를 바탕으로 하다
leave an impression|để lại ấn tượng|인상을 남기다`,
shop:`shopping mall|trung tâm mua sắm|쇼핑몰
online store|cửa hàng trực tuyến|온라인 쇼핑몰
customer service|dịch vụ khách hàng|고객 서비스
try on clothes|thử quần áo|옷을 입어 보다
compare prices|so sánh giá|가격을 비교하다
pay by card|thanh toán bằng thẻ|카드로 결제하다
cash payment|thanh toán tiền mặt|현금 결제
place an order|đặt hàng|주문하다
delivery fee|phí giao hàng|배송비
out of stock|hết hàng|품절
exchange an item|đổi hàng|상품을 교환하다
return policy|chính sách trả hàng|반품 정책
ask for a refund|yêu cầu hoàn tiền|환불을 요청하다
product quality|chất lượng sản phẩm|제품 품질
reasonable price|giá hợp lý|합리적인 가격
impulse buying|mua sắm bốc đồng|충동구매
stick to a budget|tuân thủ ngân sách|예산을 지키다`,
travel:`go on a trip|đi du lịch|여행을 가다
book a flight|đặt vé máy bay|항공권을 예약하다
pack my suitcase|xếp đồ vào vali|짐을 싸다
travel abroad|du lịch nước ngoài|해외여행을 하다
sightseeing|tham quan|관광
tourist attraction|điểm tham quan|관광 명소
local cuisine|ẩm thực địa phương|현지 음식
public transportation|phương tiện công cộng|대중교통
travel companion|bạn đồng hành|여행 동반자
ask for directions|hỏi đường|길을 묻다
get lost|bị lạc|길을 잃다
flight delay|chuyến bay bị trễ|항공편 지연
change my plans|thay đổi kế hoạch|계획을 변경하다
experience a new culture|trải nghiệm văn hóa mới|새로운 문화를 경험하다
take souvenir photos|chụp ảnh kỷ niệm|기념사진을 찍다
unforgettable trip|chuyến đi khó quên|잊을 수 없는 여행
travel on a budget|du lịch tiết kiệm|예산에 맞춰 여행하다`,
restaurant:`make a reservation|đặt bàn|예약하다
a table for two|bàn cho hai người|두 명 자리
wait for a table|chờ bàn|자리가 날 때까지 기다리다
starter|món khai vị|애피타이저
main course|món chính|메인 요리
side dish|món ăn kèm|반찬
dessert|món tráng miệng|디저트
recommend a dish|gợi ý món ăn|메뉴를 추천하다
spicy food|đồ ăn cay|매운 음식
food allergy|dị ứng thực phẩm|음식 알레르기
ask for the bill|yêu cầu tính tiền|계산서를 요청하다
split the bill|chia tiền hóa đơn|각자 계산하다
takeout|đồ ăn mang đi|포장 음식
portion size|khẩu phần|음식의 양
friendly service|phục vụ thân thiện|친절한 서비스
complain about an order|phàn nàn về món đã gọi|주문한 음식에 대해 불만을 말하다
a pleasant atmosphere|không gian dễ chịu|분위기가 좋다`,
cooking:`prepare ingredients|chuẩn bị nguyên liệu|재료를 준비하다
wash vegetables|rửa rau|채소를 씻다
chop vegetables|thái rau|채소를 썰다
peel fruit|gọt trái cây|과일 껍질을 벗기다
boil water|đun sôi nước|물을 끓이다
stir-fry|xào|볶다
steam vegetables|hấp rau|채소를 찌다
fry an egg|rán trứng|달걀을 부치다
add seasoning|nêm gia vị|간을 맞추다
follow a recipe|làm theo công thức|조리법을 따르다
taste the food|nếm thức ăn|맛을 보다
set the table|dọn bàn ăn|상을 차리다
wash the dishes|rửa bát|설거지를 하다
homemade meal|bữa ăn tự nấu|집밥
leftovers|đồ ăn thừa|남은 음식
cooking skills|kỹ năng nấu ăn|요리 실력
save time in the kitchen|tiết kiệm thời gian nấu ăn|요리 시간을 절약하다`,
transport:`bus stop|điểm dừng xe buýt|버스 정류장
subway station|ga tàu điện ngầm|지하철역
train ticket|vé tàu|기차표
ride a motorcycle|đi xe máy|오토바이를 타다
drive to work|lái xe đi làm|차로 출근하다
take a taxi|đi taxi|택시를 타다
traffic jam|tắc đường|교통 체증
rush hour|giờ cao điểm|출퇴근 시간
transfer to another line|chuyển sang tuyến khác|다른 노선으로 갈아타다
miss the bus|lỡ xe buýt|버스를 놓치다
be late for work|đi làm muộn|지각하다
road construction|thi công đường|도로 공사
parking lot|bãi đỗ xe|주차장
pedestrian crossing|vạch sang đường|횡단보도
wear a helmet|đội mũ bảo hiểm|헬멧을 쓰다
alternative route|tuyến đường thay thế|대체 경로
convenient transportation|giao thông thuận tiện|교통이 편리하다`,
weather:`sunny day|ngày nắng|화창한 날
cloudy sky|trời nhiều mây|흐린 하늘
heavy rain|mưa lớn|폭우
light rain|mưa nhẹ|가랑비
strong wind|gió mạnh|강풍
heat wave|đợt nắng nóng|폭염
cold spell|đợt rét|한파
weather forecast|dự báo thời tiết|일기 예보
drizzle|mưa phùn|이슬비
seasonal change|thay đổi mùa|계절의 변화
bring an umbrella|mang ô|우산을 챙기다
wear warm clothes|mặc ấm|따뜻하게 입다
get caught in the rain|bị mắc mưa|비를 맞다
cancel an outdoor activity|hủy hoạt động ngoài trời|야외 활동을 취소하다
stay indoors|ở trong nhà|실내에 머무르다
the weather clears up|trời quang trở lại|날씨가 개다
unpredictable weather|thời tiết khó đoán|예측하기 어려운 날씨`,
tech:`software|phần mềm|소프트웨어
hardware|phần cứng|하드웨어
internet connection|kết nối Internet|인터넷 연결
install an application|cài ứng dụng|앱을 설치하다
create an account|tạo tài khoản|계정을 만들다
log in|đăng nhập|로그인하다
reset a password|đặt lại mật khẩu|비밀번호를 재설정하다
back up data|sao lưu dữ liệu|데이터를 백업하다
share a file|chia sẻ tệp|파일을 공유하다
cloud storage|lưu trữ đám mây|클라우드 저장소
technical issue|sự cố kỹ thuật|기술적인 문제
troubleshoot a problem|khắc phục sự cố|문제를 해결하다
artificial intelligence|trí tuệ nhân tạo|인공지능
automate repetitive tasks|tự động hóa việc lặp lại|반복 업무를 자동화하다
protect personal information|bảo vệ thông tin cá nhân|개인정보를 보호하다
user-friendly interface|giao diện dễ sử dụng|사용하기 편리한 화면
digital literacy|năng lực số|디지털 활용 능력`,
bank:`bank branch|chi nhánh ngân hàng|은행 지점
bank teller|giao dịch viên|은행 창구 직원
open an account|mở tài khoản|계좌를 개설하다
deposit money|gửi tiền|돈을 입금하다
withdraw cash|rút tiền mặt|현금을 인출하다
ATM|máy rút tiền tự động|현금자동입출금기
mobile banking|ngân hàng di động|모바일 뱅킹
check my balance|kiểm tra số dư|잔액을 확인하다
bank statement|sao kê ngân hàng|거래 명세서
interest rate|lãi suất|금리
savings account|tài khoản tiết kiệm|저축 계좌
loan application|hồ sơ vay|대출 신청
service charge|phí dịch vụ|수수료
verify my identity|xác minh danh tính|본인 확인을 하다
incorrect transfer|chuyển khoản nhầm|잘못 송금하다
contact the bank|liên hệ ngân hàng|은행에 문의하다
manage my finances|quản lý tài chính cá nhân|개인 재정을 관리하다`,
hospital:`clinic|phòng khám|의원
doctor|bác sĩ|의사
nurse|điều dưỡng|간호사
make an appointment|đặt lịch khám|진료 예약을 하다
waiting room|phòng chờ|대기실
medical checkup|khám sức khỏe|건강 검진
health insurance|bảo hiểm y tế|건강보험
consult a doctor|trao đổi với bác sĩ|의사와 상담하다
explain symptoms|mô tả triệu chứng|증상을 설명하다
medical history|tiền sử bệnh|병력
prescription|đơn thuốc|처방전
pharmacy|nhà thuốc|약국
follow the doctor's advice|làm theo hướng dẫn bác sĩ|의사의 지시를 따르다
reschedule an appointment|đổi lịch hẹn|예약 일정을 변경하다
wait for the results|chờ kết quả|결과를 기다리다
ask a follow-up question|hỏi câu hỏi bổ sung|추가 질문을 하다
get medical help|tìm kiếm hỗ trợ y tế|의료 도움을 받다`,
health:`get enough sleep|ngủ đủ giấc|충분히 자다
balanced diet|chế độ ăn cân bằng|균형 잡힌 식단
stay hydrated|uống đủ nước|수분을 충분히 섭취하다
regular exercise|tập thể dục thường xuyên|규칙적인 운동
physical activity|hoạt động thể chất|신체 활동
mental well-being|sức khỏe tinh thần|정신적 안녕
take a break|nghỉ giải lao|휴식을 취하다
reduce stress|giảm căng thẳng|스트레스를 줄이다
go to bed early|đi ngủ sớm|일찍 잠자리에 들다
walk regularly|đi bộ thường xuyên|규칙적으로 걷다
stretch my muscles|giãn cơ|스트레칭을 하다
build a healthy habit|xây dựng thói quen lành mạnh|건강한 습관을 들이다
have a regular checkup|khám sức khỏe định kỳ|정기 검진을 받다
listen to my body|lắng nghe cơ thể|몸의 상태를 살피다
recover from illness|hồi phục sau khi ốm|병에서 회복하다
maintain good health|duy trì sức khỏe tốt|건강을 유지하다
make gradual changes|thay đổi từ từ|점진적으로 변화하다`,
environment:`air pollution|ô nhiễm không khí|대기 오염
water pollution|ô nhiễm nước|수질 오염
climate change|biến đổi khí hậu|기후 변화
global warming|nóng lên toàn cầu|지구 온난화
single-use plastic|nhựa dùng một lần|일회용 플라스틱
sort waste|phân loại rác|쓰레기를 분리배출하다
reduce waste|giảm rác thải|쓰레기를 줄이다
reuse containers|tái sử dụng hộp đựng|용기를 재사용하다
save electricity|tiết kiệm điện|전기를 절약하다
save water|tiết kiệm nước|물을 절약하다
plant trees|trồng cây|나무를 심다
clean up a park|dọn dẹp công viên|공원을 청소하다
protect wildlife|bảo vệ động vật hoang dã|야생동물을 보호하다
eco-friendly products|sản phẩm thân thiện môi trường|친환경 제품
public awareness|nhận thức cộng đồng|시민 의식
sustainable lifestyle|lối sống bền vững|지속 가능한 생활 방식
make a positive impact|tạo tác động tích cực|긍정적인 영향을 미치다`,
social:`social networking site|mạng xã hội|소셜 네트워크 서비스
create a profile|tạo hồ sơ|프로필을 만들다
upload a photo|đăng ảnh|사진을 올리다
share a video|chia sẻ video|동영상을 공유하다
follow an account|theo dõi tài khoản|계정을 팔로우하다
news feed|bảng tin|뉴스 피드
send a message|gửi tin nhắn|메시지를 보내다
online community|cộng đồng trực tuyến|온라인 커뮤니티
stay connected|giữ kết nối|연결을 유지하다
scroll through posts|lướt bài đăng|게시물을 훑어보다
spend too much time online|dành quá nhiều thời gian trực tuyến|온라인에서 너무 많은 시간을 보내다
misinformation|thông tin sai lệch|잘못된 정보
check the source|kiểm tra nguồn tin|출처를 확인하다
privacy settings|cài đặt riêng tư|개인정보 보호 설정
block an account|chặn tài khoản|계정을 차단하다
take a digital break|tạm nghỉ thiết bị số|디지털 기기 사용을 잠시 쉬다
communicate respectfully|giao tiếp tôn trọng|존중하는 태도로 소통하다`,
interview:`job vacancy|vị trí tuyển dụng|채용 공고
apply for a job|ứng tuyển|입사 지원을 하다
submit a resume|nộp hồ sơ xin việc|이력서를 제출하다
cover letter|thư xin việc|지원서
job description|mô tả công việc|직무 기술서
interviewer|người phỏng vấn|면접관
interview candidate|ứng viên phỏng vấn|면접 지원자
introduce myself professionally|giới thiệu bản thân chuyên nghiệp|업무 중심으로 자기소개를 하다
describe my strengths|mô tả điểm mạnh|장점을 설명하다
discuss a weakness|trình bày điểm yếu|단점에 대해 이야기하다
give a concrete example|đưa ra ví dụ cụ thể|구체적인 예를 들다
career goal|mục tiêu nghề nghiệp|경력 목표
reason for leaving|lý do nghỉ việc|퇴사 사유
salary expectations|mức lương kỳ vọng|희망 연봉
ask about the role|hỏi về vị trí|직무에 대해 질문하다
demonstrate competence|thể hiện năng lực|역량을 보여 주다
follow up after an interview|liên hệ sau phỏng vấn|면접 후 후속 연락을 하다`,
hr:`human resources department|phòng nhân sự|인사팀
job posting|tin tuyển dụng|채용 공고
screen candidates|sàng lọc ứng viên|지원자를 선별하다
conduct an interview|tiến hành phỏng vấn|면접을 진행하다
onboarding|hội nhập nhân viên mới|신입 직원 온보딩
orientation program|chương trình định hướng|신입 사원 오리엔테이션
training needs|nhu cầu đào tạo|교육 요구
training materials|tài liệu đào tạo|교육 자료
performance evaluation|đánh giá hiệu suất|성과 평가
employee engagement|gắn kết nhân viên|직원 몰입도
corporate culture|văn hóa doanh nghiệp|기업 문화
workplace policy|chính sách nội bộ|사내 규정
attendance management|quản lý chấm công|근태 관리
employee benefits|phúc lợi nhân viên|복리후생
resolve workplace conflicts|giải quyết xung đột nơi làm việc|직장 내 갈등을 해결하다
develop a training plan|xây dựng kế hoạch đào tạo|교육 계획을 수립하다
evaluate training effectiveness|đánh giá hiệu quả đào tạo|교육 효과를 평가하다`,
manager:`team member|thành viên nhóm|팀원
lead a team|dẫn dắt đội nhóm|팀을 이끌다
set clear goals|đặt mục tiêu rõ ràng|명확한 목표를 설정하다
assign tasks|phân công nhiệm vụ|업무를 배정하다
monitor progress|theo dõi tiến độ|진행 상황을 확인하다
make decisions|ra quyết định|의사결정을 하다
manage resources|quản lý nguồn lực|자원을 관리하다
give constructive feedback|góp ý mang tính xây dựng|건설적인 피드백을 주다
coach team members|huấn luyện thành viên nhóm|팀원을 지도하다
motivate employees|tạo động lực cho nhân viên|직원에게 동기를 부여하다
handle conflict|xử lý xung đột|갈등을 관리하다
communicate expectations|truyền đạt kỳ vọng|기대하는 바를 전달하다
take ownership|chủ động chịu trách nhiệm|주인의식을 갖다
measure performance|đo lường hiệu suất|성과를 측정하다
improve teamwork|cải thiện làm việc nhóm|팀워크를 향상시키다
adapt to change|thích ứng với thay đổi|변화에 적응하다
reach an agreement|đạt được sự thống nhất|합의에 도달하다`,
factory:`production line|dây chuyền sản xuất|생산 라인
manufacturing facility|cơ sở sản xuất|제조 시설
raw materials|nguyên vật liệu|원자재
finished products|thành phẩm|완제품
machine operator|người vận hành máy|설비 작업자
production schedule|lịch sản xuất|생산 일정
shift work|làm việc theo ca|교대 근무
quality control|kiểm soát chất lượng|품질 관리
inspect products|kiểm tra sản phẩm|제품을 검사하다
defective product|sản phẩm lỗi|불량품
work instructions|hướng dẫn công việc|작업 지침
follow safety rules|tuân thủ quy tắc an toàn|안전 수칙을 준수하다
equipment maintenance|bảo trì thiết bị|설비 유지 보수
reduce defects|giảm lỗi sản phẩm|불량률을 낮추다
identify the root cause|xác định nguyên nhân gốc|근본 원인을 파악하다
improve productivity|cải thiện năng suất|생산성을 높이다
continuous improvement|cải tiến liên tục|지속적인 개선`,
kcompany:`Korean workplace|nơi làm việc Hàn Quốc|한국 직장
multicultural team|đội nhóm đa văn hóa|다문화 팀
business etiquette|lễ nghi công sở|직장 예절
formal language|ngôn ngữ trang trọng|격식 있는 말
respect colleagues|tôn trọng đồng nghiệp|동료를 존중하다
understand cultural differences|hiểu khác biệt văn hóa|문화적 차이를 이해하다
clarify instructions|làm rõ chỉ thị|지시 사항을 명확히 확인하다
report progress|báo cáo tiến độ|진행 상황을 보고하다
meet work standards|đạt tiêu chuẩn công việc|업무 기준을 충족하다
coordinate across departments|phối hợp liên phòng ban|부서 간 협업하다
company rules|nội quy công ty|사규
professional attitude|thái độ chuyên nghiệp|직업적 태도
receive feedback|tiếp nhận phản hồi|피드백을 받다
avoid misunderstandings|tránh hiểu lầm|오해를 방지하다
build trust|xây dựng niềm tin|신뢰를 쌓다
adapt to a new environment|thích ứng môi trường mới|새로운 환경에 적응하다
effective collaboration|hợp tác hiệu quả|효과적인 협업`,
samsung:`job position|vị trí công việc|지원 직무
relevant experience|kinh nghiệm liên quan|관련 경험
professional background|nền tảng nghề nghiệp|직무 경력
employee training|đào tạo nhân viên|직원 교육
training program|chương trình đào tạo|교육 프로그램
measurable results|kết quả đo lường được|측정 가능한 성과
problem-solving skills|kỹ năng giải quyết vấn đề|문제 해결 능력
collaboration skills|kỹ năng phối hợp|협업 능력
communication skills|kỹ năng giao tiếp|소통 능력
handle a challenging task|xử lý nhiệm vụ khó|어려운 업무를 수행하다
manage multiple tasks|quản lý nhiều nhiệm vụ|여러 업무를 관리하다
learn from experience|học từ kinh nghiệm|경험에서 배우다
contribute to the team|đóng góp cho đội nhóm|팀에 기여하다
career development|phát triển sự nghiệp|경력 개발
return to the workforce|quay trở lại làm việc|직장에 복귀하다
long-term commitment|cam kết lâu dài|장기적인 헌신
explain why I applied|giải thích lý do ứng tuyển|지원 동기를 설명하다`,
sports:`badminton|cầu lông|배드민턴
football|bóng đá|축구
swimming|bơi lội|수영
jogging|chạy bộ|조깅
gym|phòng tập|헬스장
warm up|khởi động|준비 운동을 하다
cool down|thả lỏng sau tập|마무리 운동을 하다
train regularly|tập luyện đều|규칙적으로 훈련하다
join a sports team|tham gia đội thể thao|운동 팀에 가입하다
play in a tournament|thi đấu giải|대회에 참가하다
win a match|thắng trận|경기에서 이기다
lose a match|thua trận|경기에서 지다
improve my technique|cải thiện kỹ thuật|기술을 향상시키다
build stamina|phát triển sức bền|체력을 기르다
prevent injuries|phòng tránh chấn thương|부상을 예방하다
encourage teammates|động viên đồng đội|팀원을 격려하다
enjoy competition|tận hưởng thi đấu|경쟁을 즐기다`,
park:`green space|không gian xanh|녹지 공간
playground|sân chơi|놀이터
trees and flowers|cây và hoa|나무와 꽃
pond|ao hồ|연못
walking trail|đường dạo bộ|산책로
picnic area|khu dã ngoại|피크닉 장소
take a stroll|đi dạo thong thả|산책을 하다
have a picnic|đi dã ngoại|피크닉을 가다
watch the sunset|ngắm hoàng hôn|일몰을 감상하다
take my children to the park|đưa con đi công viên|아이들을 공원에 데려가다
enjoy fresh air|tận hưởng không khí trong lành|맑은 공기를 마시다
ride a bicycle|đạp xe|자전거를 타다
feed the ducks|cho vịt ăn|오리에게 먹이를 주다
crowded on weekends|đông đúc cuối tuần|주말에 붐비다
keep the park clean|giữ công viên sạch|공원을 깨끗하게 유지하다
relax in nature|thư giãn giữa thiên nhiên|자연 속에서 휴식을 취하다
public facilities|tiện ích công cộng|공공시설`,
hotel:`hotel reception|lễ tân khách sạn|호텔 프런트
single room|phòng đơn|싱글룸
double room|phòng đôi|더블룸
room rate|giá phòng|객실 요금
check-out time|giờ trả phòng|체크아웃 시간
confirm a reservation|xác nhận đặt phòng|예약을 확인하다
cancel a booking|hủy đặt phòng|예약을 취소하다
room service|dịch vụ phòng|룸서비스
breakfast included|bao gồm bữa sáng|조식 포함
hotel amenities|tiện nghi khách sạn|호텔 편의시설
clean towels|khăn sạch|깨끗한 수건
air conditioning|điều hòa không khí|에어컨
ask for another room|yêu cầu đổi phòng|다른 객실을 요청하다
report a problem|báo sự cố|문제를 알리다
lost property|đồ thất lạc|분실물
request a late checkout|yêu cầu trả phòng muộn|늦은 체크아웃을 요청하다
comfortable stay|kỳ lưu trú thoải mái|편안한 숙박`,
phone:`smartphone|điện thoại thông minh|스마트폰
phone charger|bộ sạc điện thoại|휴대전화 충전기
mobile data|dữ liệu di động|모바일 데이터
Wi-Fi connection|kết nối Wi-Fi|와이파이 연결
make a phone call|gọi điện thoại|전화를 걸다
answer a call|nghe điện thoại|전화를 받다
miss a call|bỏ lỡ cuộc gọi|전화를 놓치다
send a text message|gửi tin nhắn|문자 메시지를 보내다
video call|cuộc gọi video|영상 통화
charge my phone|sạc điện thoại|휴대전화를 충전하다
run out of battery|hết pin|배터리가 다 되다
cracked screen|màn hình bị nứt|깨진 화면
no signal|không có sóng|신호가 없다
restart the phone|khởi động lại điện thoại|휴대전화를 재시작하다
repair shop|cửa hàng sửa chữa|수리점
transfer contacts|chuyển danh bạ|연락처를 옮기다
limit screen time|hạn chế thời gian màn hình|화면 사용 시간을 줄이다`,
meeting:`meeting room|phòng họp|회의실
schedule a meeting|lên lịch họp|회의 일정을 잡다
cancel a meeting|hủy cuộc họp|회의를 취소하다
meeting invitation|lời mời họp|회의 초대
attendee|người tham dự|참석자
prepare documents|chuẩn bị tài liệu|자료를 준비하다
review the agenda|xem lại chương trình họp|안건을 검토하다
take meeting minutes|ghi biên bản họp|회의록을 작성하다
present my ideas|trình bày ý tưởng|의견을 발표하다
raise a concern|nêu mối quan ngại|우려를 제기하다
ask for clarification|yêu cầu làm rõ|설명을 요청하다
discuss alternatives|thảo luận phương án thay thế|대안을 논의하다
reach a conclusion|đi đến kết luận|결론을 내리다
action items|các đầu việc cần thực hiện|후속 조치 사항
set a deadline|đặt thời hạn|마감일을 정하다
follow up on tasks|theo dõi các đầu việc|후속 업무를 확인하다
virtual meeting|cuộc họp trực tuyến|화상 회의`,
learning:`native speaker|người bản xứ|원어민
foreign language|ngoại ngữ|외국어
grammar|ngữ pháp|문법
sentence structure|cấu trúc câu|문장 구조
listening comprehension|khả năng nghe hiểu|듣기 이해력
speaking practice|luyện nói|말하기 연습
reading comprehension|đọc hiểu|독해
writing skills|kỹ năng viết|쓰기 능력
memorize an expression|ghi nhớ một cách diễn đạt|표현을 외우다
learn in context|học trong ngữ cảnh|문맥 속에서 배우다
make a sentence|đặt câu|문장을 만들다
practice shadowing|luyện nói nhại|따라 말하기를 연습하다
record my voice|ghi âm giọng nói|목소리를 녹음하다
correct mistakes|sửa lỗi|실수를 고치다
speak spontaneously|nói ứng biến|즉흥적으로 말하다
review regularly|ôn tập đều đặn|규칙적으로 복습하다
gain confidence|tăng sự tự tin|자신감을 얻다`
};
for(const t of TOPICS){
 const added=OPI_VOCAB[t.id].trim().split('\n').filter(Boolean);
 t.words=[...new Set([...t.words,...added])];
}
