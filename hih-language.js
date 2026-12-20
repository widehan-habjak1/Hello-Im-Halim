(() => {
    "use strict";

    // 1. 번역 사전: [영어, 한국어] 순서입니다. 새 문구도 여기에 추가합니다.
    // HTML에 원래 한국어로 적힌 문구도 양쪽 언어로 찾을 수 있습니다.
    const messages = [
        ["Home", "홈"],
        ["About Me", "나의 소개"],
        ["Career Learning", "진로 학습"],
        ["Skills & Activities", "역량과 활동"],
        ["Projects", "프로젝트"],
        ["All Projects", "전체 프로젝트"],
        ["TAPIE interview acceptance.", "TAPIE 면접 합격."],
        ["Could not save the request in this browser.", "이 브라우저에 요청을 저장하지 못했습니다."],
        ["My Journey", "나의 여정"],
        ["Bio Site", "소개 사이트"],
        ["About", "소개"],
        ["Portfolio", "포트폴리오"],
        ["Request", "제작 요청"],
        ["Email", "이메일"],
        ["Career digital portfolio", "진로 디지털 포트폴리오"],
        ["My Career digital portfolio", "할림이의 진로 디지털 포트폴리오"],
        ["Seoul, Korea", "대한민국 서울"],
        ["HIH Home", "HIH 홈"],
        ["Main navigation", "메인 메뉴"],
        ["Quick navigation", "바로가기"],
        ["HIH logo", "HIH 로고"],
        ["Halim's H monogram", "할림의 H 로고"],
        ["Open menu", "메뉴 열기"],
        ["Close menu", "메뉴 닫기"],
        ["Language", "언어"],
        ["Close", "닫기"],
        ["UI/UX Programmer · History Enthusiast", "UI/UX 개발자 · 역사 덕후"],
        ["A Korean-born Indonesian Muslim student building a career portfolio through programming, science, languages, and creative projects.", "한국에서 태어난 인도네시아 무슬림 학생으로 프로그래밍과 과학, 언어, 창작 프로젝트를 통해 진로 포트폴리오를 쌓아가고 있다."],
        ["View Profile", "프로필 보기"],
        ["See Work", "프로젝트 보기"],
        ["Scroll down", "아래로"],
        ["Latest", "최근 소식"],
        ["Recent Activity", "최근 활동"],
        ["Project", "프로젝트"],
        ["Learning", "학습"],
        ["Certificate", "자격증"],
        ["Career learning archive update", "진로 프린트 자료실 업데이트"],
        ["Profile", "프로필"],
        ["About Halim", "할림은 처음이지?"],
        ["I study in Korea while keeping my Indonesian identity close. My goal is to grow into a creator who can connect technology, learning, and real people.", "인도네시아인으로서의 정체성을 간직하며 한국에서 초-중-고등학교에 다니고 있다,. 배움과 지식, 사람을 연결하는 창작자로 성장하고 싶다."],
        ["Languages", "사용 언어"],
        ["Portfolio Works", "포트폴리오 작품"],
        ["Career Growth", "진로 성장"],
        ["Strength", "강점"],
        ["Personal Traits", "나의 강점"],
        ["Programming Languages", "프로그래밍 언어"],
        ["Python, HTML, CSS, JavaScript, and web development basics.", "Python, HTML, CSS, JavaScript와 웹 개발의 기초를 공부합니다."],
        ["Scientific Thinking", "과학적 사고"],
        ["Strong curiosity around physics concepts, algorithms, and systems.", "물리 개념과 알고리즘, 시스템의 원리에 깊은 호기심을 갖고 있습니다."],
        ["Language Skills", "언어 능력"],
        ["Fluent in Indonesian, English, and Korean.", "인도네시아어, 영어, 한국어를 유창하게 사용합니다."],
        ["Timeline", "타임라인"],
        ["Career exploration started", "진로 탐색 시작"],
        ["Web development interest became stronger", "웹 개발에 대한 관심이 깊어짐"],
        ["React learning began", "React 학습 시작"],
        ["First project experience", "첫 프로젝트 경험"],
        ["AI and computer science exploration", "AI와 컴퓨터공학 탐구"],
        ["Introducing who I am, what I care about, and where I want to grow next.", "어떤 사람인지, 무엇에 관심이 있는지, 앞으로 어떻게 성장하고 싶은지 소개합니다."],
        ["Software and AI learner", "소프트웨어와 AI를 배우는 학생"],
        ["Introduce Me", "자기소개"],
        ["I am a Korean-born Indonesian Muslim student who keeps learning through coding, science, design, and real projects. I study in Korea and also stay connected to Indonesian education and culture.", "한국에서 태어난 인도네시아인 무슬림 학생이다. 코딩, 과학, 디자인과 실제 프로젝트를 통해 꾸준히 배우고 있다. 한국에서 공부하면서 인도네시아의 교육과 문화도 함께 이어가고 있다."],
        ["Traits", "나의 성향"],
        ["Curious, multilingual, persistent, and comfortable learning new tools. I like turning rough ideas into something people can actually use.", "호기심이 많고 여러 언어를 사용하며, 끈기 있게 새로운 도구를 배웁니다. 막연한 아이디어를 사람들이 실제로 사용할 수 있는 결과물로 만드는 일을 좋아한다."],
        ["Vision", "나의 목표"],
        ["My goal is to enter a top university and build skills in computer science, AI, and meaningful technology for people.", "우수한 대학에 진학해 컴퓨터공학과 AI 역량을 키우고, 사람들에게 도움이 되는 기술을 만드는 것이 목표입니다."],
        ["Interests", "관심 분야"],
        ["#History", "#역사"],
        ["#Full-Stacks Wannabe", "#풀스택 지향"],
        ["#Computer Science", "#컴퓨터공학"],
        ["#Algorithms", "#알고리즘"],
        ["#Systems", "#시스템"],
        ["Proficient in Python and web development fundamentals.", "파이썬과 웹 프론트를 익히고 프로젝트에 활용한다."],
        ["Strong understanding of physics concepts and problem-solving patterns.", "물리 (과학) 개념과 문제 해결 방식을 이해하고 적용합니다."],
        ["History Enthusiast", "역사에 대한 관심"],
        ["Interested in history knowledge, especially Korean history.", "역사, 특히 한국사에 관심이 많습니다."],
        ["Career Class Archive", "진로 학습 자료실"],
        ["A collection of career-class worksheets and exploration notes.", "진로 시간 학습지와 탐색 기록을 모아두는 페이지입니다."],
        ["Learning Archive", "진로 시간 학습지"],
        ["Academic Interests", "관심사와 특기"],
        ["Hobbies and skills", "취미 및 특기"],
        ["Career Exploration", "진로 탐색"],
        ["Add career worksheet", "진로 학습지 추가"],
        ["Add Print", "자료 등록"],
        ["Add worksheet", "학습지 추가"],
        ["Title", "제목"],
        ["Description", "설명"],
        ["Category", "분류"],
        ["Semester", "학기"],
        ["Date", "날짜"],
        ["File", "파일"],
        ["e.g. Career worksheet 05", "예: 진로 학습지 05"],
        ["e.g. Careers I am interested in", "예: 나의 관심 직업 정리"],
        ["2026 Semester 1", "2026 1학기"],
        ["2026 Semester 2", "2026 2학기"],
        ["2025 Semester 2", "2025 2학기"],
        ["Add to Archive", "자료실에 추가"],
        ["Semester archive", "학기별 자료"],
        ["No worksheets yet. Add your class handouts or worksheets using the form above.", "아직 추가된 학습지가 없습니다. 위 폼에서 수업 프린트나 학습지를 추가해보세요."],
        ["No worksheets in {semester} / {category}.", "{semester} / {category}에 추가된 학습지가 없습니다."],
        ["Open Item", "자료 열기"],
        ["Career worksheet", "진로 학습지"],
        ["Career learning archive item", "진로 학습 자료"],
        ["No date", "날짜 없음"],
        ["Worksheet Preview", "학습지 미리보기"],
        ["Open File", "파일 열기"],
        ["Download File", "파일 다운로드"],
        ["Attached file: {fileName}", "첨부 파일: {fileName}"],
        ["This worksheet is saved as a note without a file.", "파일 없이 기록만 저장된 학습지입니다."],
        ["The file name is saved, but the file data is missing. Please attach the same file again.", "파일 이름은 저장되어 있지만 파일 데이터가 없습니다. 같은 파일을 다시 첨부해서 추가해주세요."],
        ["Missing file cards were removed", "파일이 없는 자료 카드를 정리했습니다."],
        ["Could not open this file", "파일을 열 수 없습니다."],
        ["Could not save this file in the browser", "브라우저에 파일을 저장하지 못했습니다."],
        ["Browser storage is full. Try a smaller file.", "브라우저 저장 공간이 부족합니다. 더 작은 파일로 시도해주세요."],
        ["Worksheet added to Career Archive", "진로 자료실에 학습지를 추가했습니다."],
        ["{label} selected", "{label} 선택됨"],
        ["{semester} opened", "{semester} 자료를 열었습니다."],
        ["School activities, club experiences, technical skills, and certificates.", "학교 활동과 동아리 경험, 기술 역량과 자격증을 정리합니다."],
        ["Activity Tabs", "활동 분류"],
        ["School Activities", "학교 활동"],
        ["Club Activities", "동아리 활동"],
        ["Skills", "기술 역량"],
        ["Certificates", "자격증"],
        ["Outstanding achievement", "우수한 성적"],
        ["Level 2", "2급"],
        ["More Growth", "앞으로의 성장"],
        ["New activities and certificates will be added here.", "새로운 활동과 자격증을 이곳에 기록할 예정입니다."],
        ["Achievement", "성과"],
        ["Awards", "수상 내역"],
        ["School", "학교"],
        ["선린인터넷고등학교 다문화 골든벨 2등 / TAPIE interview acceptance.", "선린인터넷고등학교 다문화 골든벨 2등 / TAPIE 면접 합격."],
        ["온 가족 북웨이브 100일 챌린지 수상 / 서울로봇고등학교 영재교육원 수료 and top award.", "온 가족 북웨이브 100일 챌린지 수상 / 서울로봇고등학교 영재교육원 수료 및 최우수상."],
        ["Project Lab", "프로젝트 기록"],
        ["Research, school projects, and personal web projects collected in one place.", "탐구 활동, 학교 프로젝트, 개인 웹 프로젝트를 한곳에 모았습니다."],
        ["Researches", "탐구 활동"],
        ["School Projects", "학교 프로젝트"],
        ["My Projects", "개인 프로젝트"],
        ["Accessible kiosk interface project designed for a school project experience.", "학교 프로젝트로 제작한 접근성을 고려한 키오스크 인터페이스입니다."],
        ["Travel web page project for Korean tourism packages and itinerary pages.", "한국 관광 상품과 여행 일정을 소개하는 여행 웹페이지 프로젝트입니다."],
        ["Tourism", "관광"],
        ["Chemistry educational site created through AI-assisted exploration.", "AI의 도움을 받아 탐구하며 제작한 화학 교육 사이트입니다."],
        ["Education", "교육"],
        ["Chemistry", "화학"],
        ["First Vibe-Coded Web", "첫 바이브 코딩 웹사이트"],
        ["AI Assisted", "AI 활용"],
        ["First python project, as my research paper in middle school.", "중학교 탐구 보고서를 위해 만든 첫 Python 프로젝트입니다."],
        ["Web-Simulator", "웹 시뮬레이터"],
        ["Project detail", "프로젝트 상세 내용"],
        ["Project Detail", "프로젝트 상세"],
        ["{description} Tags: {tags}.", "{description} 사용 기술: {tags}."],
        ["View Growth", "나의 여정 보기"],
        ["A space to reflect on monthly growth and record what I have learned.", "월별 성장 과정을 돌아보고, 배운 점을 기록하는 공간입니다."],
        ["Started taking an interest in web development", "웹 개발에 관심을 가지기 시작"],
        ["AI / computer science exploration", "AI / 컴퓨터공학 탐구"],
        ["Building a career portfolio", "진로 포트폴리오 구축"],
        ["Selected Moment", "선택한 순간"],
        ["Activities", "당시 활동"],
        ["Lessons learned", "배운 점"],
        ["I learned about UI structure, user flows, and collaboration through the Seoul Donghaeng Plaza kiosk project.", "서울동행플라자 키오스크 프로젝트를 진행하며 UI 구조, 사용자 흐름, 협업 방식에 대해 배웠습니다."],
        ["Turning an idea into code taught me that a clear structure for real users matters as much as appearance.", "아이디어를 코드로 옮길 때는 화면의 예쁨뿐 아니라 실제 사용자가 쉽게 이해할 수 있는 구조가 중요하다는 점을 알게 되었습니다."],
        ["Mobile", "모바일"],
        ["Responsive Preview", "반응형 미리보기"],
        ["Mobile layout preview", "모바일 레이아웃 미리보기"],
        ["{date} journey selected", "{date} 성장 기록을 선택했습니다."],
        ["2026.03 Career exploration started", "2026.03 진로 탐색 시작"],
        ["2026.04 Interest in web development", "2026.04 웹 개발 관심 시작"],
        ["2026.05 React learning began", "2026.05 React 학습 시작"],
        ["2026.06 First project experience", "2026.06 첫 프로젝트 경험"],
        ["2026.07 AI / computer science exploration", "2026.07 AI / 컴퓨터공학 탐구"],
        ["2026.08 Building a career portfolio", "2026.08 진로 포트폴리오 구축"],
        ["Career worksheets helped me start organizing my interests and goals.", "진로 학습지를 통해 관심 분야와 목표를 정리하기 시작했습니다."],
        ["Writing down vague interests makes it easier to choose the next step.", "막연한 관심사를 글로 정리하면 다음 행동을 더 쉽게 정할 수 있다는 점을 배웠습니다."],
        ["I focused more on building interfaces with HTML, CSS, and JavaScript.", "HTML, CSS, JavaScript를 사용해 화면을 구성하는 방법에 더 집중했습니다."],
        ["Design and coding work together to create one user experience.", "디자인과 코딩은 따로가 아니라 같은 사용자 경험을 만드는 과정이라는 점을 알게 되었습니다."],
        ["I studied how to break interfaces into components and manage state.", "컴포넌트 단위로 화면을 나누고 상태를 관리하는 방식을 공부했습니다."],
        ["Breaking a large interface into smaller parts makes it easier to build.", "큰 화면도 작은 단위로 나누면 더 차분하게 만들 수 있다는 점을 배웠습니다."],
        ["I explored UI structure and user flows while building the Seoul Donghaeng Plaza kiosk project.", "서울동행플라자 키오스크 프로젝트를 진행하며 UI 구조와 사용자 흐름을 고민했습니다."],
        ["A project needs a structure that real people can use easily, as well as a good-looking interface.", "프로젝트는 예쁜 화면뿐 아니라 실제 사람이 쉽게 사용할 수 있는 구조가 중요합니다."],
        ["I expanded my exploration to AI, algorithms, and computer architecture.", "AI, 알고리즘, 컴퓨터 구조 등 관심 주제를 넓혀 탐구했습니다."],
        ["Using tools well also requires understanding their principles and structure.", "도구를 잘 쓰려면 원리와 구조를 함께 이해해야 한다는 점을 느꼈습니다."],
        ["I organized my records on the web while developing HIH into a career digital portfolio.", "HIH를 진로 디지털 포트폴리오로 발전시키며 내 기록을 웹으로 정리했습니다."],
        ["Designing my own growth record makes my direction clearer.", "나의 성장 과정을 직접 디자인하면 내가 어디로 가고 있는지 더 선명해집니다."],
        ["Make Your Page", "나만의 페이지 만들기"],
        ["A simple request form for people who want a small personal bio site.", "개인 소개 사이트를 원하는 분들을 위한 간단한 제작 요청 양식입니다."],
        ["Bio-site Builder", "소개 사이트 제작"],
        ["Share your name, title, preferred layout, and the features you want to show. This page keeps the request simple and clean.", "이름과 사이트 제목, 원하는 레이아웃과 기능을 알려주세요. 간단한 양식으로 제작을 요청할 수 있습니다."],
        ["REQUEST FORM", "제작 요청서"],
        ["Make your Bio-site", "소개 사이트 제작 요청"],
        ["1. Enter your name", "1. 이름을 입력해주세요"],
        ["Name", "이름"],
        ["2. Enter the bio-site title you want", "2. 원하는 사이트 제목을 입력해주세요"],
        ["3. Which layout do you prefer?", "3. 어떤 레이아웃을 선호하나요?"],
        ["Minimalist", "미니멀"],
        ["Futuristic", "미래적인 스타일"],
        ["Pitch Deck", "발표 자료 스타일"],
        ["Creative", "창의적인 스타일"],
        ["Business-style", "비즈니스 스타일"],
        ["4. Write the features you want to show", "4. 넣고 싶은 기능을 적어주세요"],
        ["Links, profile, gallery, skills, contact, achievements...", "링크, 프로필, 갤러리, 기술 역량, 연락처, 성과 등"],
        ["Submit Request", "제작 요청 저장"],
        ["Please fill in every field first", "모든 항목을 먼저 입력해주세요."],
        ["Bio-site request saved in this browser", "이 브라우저에 제작 요청을 저장했습니다."],
        ["HIH | About Me", "HIH | 나의 소개"],
        ["HIH | Career Learning", "HIH | 진로 학습"],
        ["HIH | Skills & Activities", "HIH | 역량과 활동"],
        ["HIH | Projects", "HIH | 프로젝트"],
        ["HIH | My Journey", "HIH | 나의 여정"],
        ["HIH | Bio Site Request", "HIH | 소개 사이트 제작 요청"],

        // ---- HIH 3.4 (Figma "HIH UI") ----
        // 공통: 내비게이션 / 푸터
        ["Career", "진로"],
        ["Growth", "성장"],
        ["Get In Touch", "연락하기"],
        ["Ready to build something great?", "함께 멋진 것을 만들어 볼까요?"],
        ["Email Me", "이메일 보내기"],
        ["Footer navigation", "하단 메뉴"],
        ["HIH 3.4 — Designed & developed by Halim", "HIH 3.4 — 할림이 직접 디자인하고 개발했습니다"],
        ["Portrait of Halim", "할림의 사진"],
        // 홈
        ["Career digital portfolio · 2026", "진로 디지털 포트폴리오 · 2026"],
        ["Hi, I'm Halim.", "안녕하세요, 할림입니다."],
        ["UI/UX Programmer & History Enthusiast", "UI/UX 개발자이자 역사 덕후"],
        ["A Korean-born Indonesian Muslim student building his life through programming, science, languages, and some cool projects.", "한국에서 태어난 인도네시아 무슬림 학생으로, 프로그래밍과 과학, 언어, 그리고 멋진 프로젝트로 나의 삶을 만들어가고 있다."],
        ["UI/UX Programmer", "UI/UX 개발자"],
        ["Indonesia × Korea", "인도네시아 × 한국"],
        ["Languages I speak", "사용하는 언어"],
        ["A city boy who grew up between two worlds — carrying Indonesian roots while being shaped by life in Korea.", "두 세계 사이에서 자란 도시 소년 — 인도네시아의 뿌리를 간직한 채 한국에서의 삶으로 성장했다."],
        ["The best of people are those who are most beneficial to people.", "가장 좋은 사람은 사람들에게 가장 이로운 사람이다."],
        ["Exploring knowledge, technology & creativity — to build things with good impact.", "지식과 기술, 창의성을 탐구하며 좋은 영향을 주는 것을 만든다."],
        ["Personal traits that drive how I build.", "내가 무언가를 만드는 방식을 이끄는 강점."],
        ["Web dev", "웹 개발"],
        ["Physics", "물리"],
        ["Algorithms", "알고리즘"],
        ["Systems", "시스템"],
        ["Indonesian", "인도네시아어"],
        ["English", "영어"],
        ["Korean", "한국어"],
        ["Tools I Use", "내가 쓰는 도구"],
        ["My Stacks — languages & tools I keep building with", "나의 스택 — 꾸준히 쓰고 있는 언어와 도구"],
        ["Programming language", "프로그래밍 언어"],
        ["Web structure", "웹 구조"],
        ["Visual systems", "시각 디자인"],
        ["Interactive web", "인터랙티브 웹"],
        ["Logic and data", "로직과 데이터"],
        ["Frontend components", "프론트엔드 컴포넌트"],
        ["My Recents", "나의 최근 활동"],
        ["My first Python project, made for my middle school’s science fair.", "중학교 때 교내 과학전람회를 위해 만든 첫 파이썬 프로젝트."],
        ["11th National High School AISW Competition", "제11회 전국 고등학교 AISW 경진대회"],
        ["I explore ideas and use technology to turn possibilities into real help for people.", "생각을 탐구하고, 기술로 가능성을 구현해 더 나은 도움을 제공한다."],
        ["A Korean-born Indonesian student. Growing up between different cultures taught me to see things from many perspectives, and I’m growing into someone who understands the world through science, web development, and history, and creates new possibilities with technology and design.", "한국 출신 인도네시아 학생으로, 서로 다른 문화 속에서 성장하며 다양한 관점을 배웠고 이제 과학, 웹개발과 역사에서 세상을 이해하고 기술과 디자인으로 새로운 가능성을 만들어 가고 있는 사람으로 성장하고 있다."],
        ["Execution & follow-through", "실행력과 완수 능력"],
        ["I turn goals into finished work.", "목표를 결과물로 완성한다."],
        ["Analytical thinking", "분석적 사고"],
        ["I find how facts and principles connect.", "정보와 원리의 관계를 파악한다."],
        ["Problem solving", "문제 해결 능력"],
        ["I find the cause and work out a solution.", "원인을 찾고 해결책을 구상한다."],
        ["Self-directed learning", "자기주도적 탐구"],
        ["I learn on my own and keep growing my skills.", "스스로 배우고 역량을 발전시킨다."],
        ["Interdisciplinary thinking", "융합적 사고"],
        ["I connect knowledge from different fields.", "다양한 분야의 지식을 연결한다."],
        ["What I build with", "만들 때 쓰는 언어"],
        ["Each language next to the projects I actually used it in.", "언어마다 실제로 사용한 프로젝트를 함께 적었습니다."],
        ["Programming fundamentals", "프로그래밍 기초"],
        ["Last 6 Months", "최근 6개월"],
        ["Rumaisa School Website", "루마이사 학교 웹사이트"],
        ["My Journey — one step at a time", "나의 여정 — 한 걸음씩"],
        ["See full journey", "전체 여정 보기"],
        ["First project — Seoul Donghaeng Plaza kiosk", "첫 프로젝트 — 서울동행플라자 키오스크"],
        // 나의 소개
        ["Curious, multilingual, persistent — and comfortable learning new tools.", "호기심 많고, 여러 언어를 쓰고, 끈기 있고 — 새로운 도구를 배우는 데 익숙하다."],
        ["Since", "시작"],
        ["Traits, vision and interests", "성향, 목표, 관심 분야"],
        ["#AI", "#AI"],
        ["#UI/UX", "#UI/UX"],
        ["#Dakwah", "#다와"],
        // 진로 학습
        ["Academic Interests · Career Exploration", "관심사와 특기 · 진로 탐색"],
        ["Career-class worksheet archive — add handouts, sort by semester, and export anytime.", "진로 시간 학습지 자료실 — 프린트를 추가하고, 학기별로 정리하고, 언제든 내보낼 수 있습니다."],
        ["Print", "인쇄"],
        ["Add a class handout or worksheet to your archive.", "수업 프린트나 학습지를 자료실에 추가하세요."],
        ["e.g. Finding my interests", "예: 나의 관심사 찾기"],
        ["What did you learn from this worksheet?", "이 학습지에서 무엇을 배웠나요?"],
        ["Drop a file or browse", "파일을 끌어 놓거나 선택하세요"],
        ["Archive", "자료실"],
        ["Import Archive", "자료 가져오기"],
        ["Export Archive", "자료 내보내기"],
        ["All", "전체"],
        ["No worksheets yet.", "아직 학습지가 없습니다."],
        ["Nothing here yet.", "여기에는 아직 자료가 없습니다."],
        ["Add your class handouts or worksheets using the form on the left.", "왼쪽 폼에서 수업 프린트나 학습지를 추가해보세요."],
        ["Archive exported", "자료실을 내보냈습니다."],
        ["There is nothing to export yet.", "아직 내보낼 자료가 없습니다."],
        ["{count} items imported", "자료 {count}개를 가져왔습니다."],
        ["Could not import this file", "이 파일을 가져올 수 없습니다."],
        // 역량과 활동
        ["School, club, skills and certificates — everything I’ve been building outside the classroom.", "학교, 동아리, 기술 역량과 자격증 — 교실 밖에서 쌓아온 모든 것."],
        ["Korean History Proficiency Test", "한국사능력검정시험"],
        ["Chuncheon Data Hackathon", "춘천시 데이터활용 해커톤"],
        ["Encouragement Award", "장려상"],
        ["National High School Club AISW Competition", "전국고등학교 동아리 AISW 경진대회"],
        ["Award", "수상"],
        ["Sunrin Software Sharing Festival", "선린 소프트웨어 나눔 축제"],
        ["TAPIE club showcase", "TAPIE 동아리 전시"],
        ["Awards & Recognition", "수상과 인정"],
        ["Milestones from hackathons, scholarships, and science fairs.", "해커톤, 장학금, 과학 전람회에서의 발자취."],
        ["View certificates", "자격증 보기"],
        ["KMF Scholarship", "KMF 장학금"],
        ["Scholarship recipient", "장학생 선발"],
        ["SNU of Education Bilingual Festival", "서울교육대학교 이중언어 축제"],
        ["Yeongwon Middle School Science Fair", "영원중학교 교내 과학전람회"],
        ["Silver Award", "은상"],
        // 프로젝트
        ["My Portfolio", "나의 포트폴리오"],
        ["Projects That Delivered Real Impact", "실제로 변화를 만든 프로젝트"],
        ["Seoul Donghaeng Plaza Kiosk", "서울동행플라자 키오스크"],
        ["Narae Travel", "나래투어"],
        ["Chemistry educational site created through AI-assisted exploration — my first vibe-coded web.", "AI의 도움을 받아 탐구하며 만든 화학 교육 사이트 — 나의 첫 바이브 코딩 웹사이트."],
        ["HTML · CSS · Tourism", "HTML · CSS · 관광"],
        ["Education · Chemistry · AI Assisted", "교육 · 화학 · AI 활용"],
        ["Python · Web-Simulator", "Python · 웹 시뮬레이터"],
        ["Explore Project", "프로젝트 살펴보기"],
        ["View on GitHub", "GitHub에서 보기"],
        ["Halimawwah", "할림아우와"],
        ["A portfolio site I built in my web programming class, with pages for my experiences, stacks, books, and communities.", "웹프로그래밍 수업 시간에 만든 포트폴리오 사이트. 경험, 스택, 책, 커뮤니티 페이지로 구성했습니다."],
        ["Hello, I'm Halim (HIH)", "안녕하세요, 할림입니다 (HIH)"],
        ["My bilingual portfolio website — the site you're on right now, rebuilt from my own Figma design.", "지금 보고 있는 한국어·영어 포트폴리오 사이트. 직접 만든 Figma 디자인으로 새로 만들었습니다."],
        ["Halim Autonomous Intelligence: a multi-agent AI where a core agent hands each request to research, school, developer, business, and personal agents.", "Halim Autonomous Intelligence: 코어 에이전트가 요청을 리서치·스쿨·개발자·비즈니스·퍼스널 에이전트에게 나눠 맡기는 멀티 에이전트 AI."],
        ["Peta Kampung Al Falah", "캄풍 알팔라 지도"],
        ["An interactive 3D neighborhood map of Kampung Al-Falah, the community around Masjid Al-Falah in Seoul.", "서울 알팔라 마스지드 주변 공동체인 캄풍 알팔라의 인터랙티브 3D 동네 지도."],
        ["Samkim Keepr", "삼킴지킴이"],
        ["A meal-monitoring app for people with swallowing difficulties that checks voice changes right on the device.", "삼킴장애가 있는 사람을 위한 식사 모니터링 앱. 기기 안에서 바로 음성 변화를 확인합니다."],
        ["Rumaisa School Website", "루마이사 스쿨 웹사이트"],
        ["Website for Rumaisa School, a Qur'an learning space for Indonesian Muslim children in Korea.", "한국에 사는 인도네시아 무슬림 어린이를 위한 꾸란 학습 공간, 루마이사 스쿨의 웹사이트."],
        ["CISS Our Mosque Prayer Time", "마스지드 예배시간표"],
        ["A live prayer-time screen for Masjid Al-Falah Seoul with a countdown to the next prayer and donation info.", "서울 알팔라 마스지드의 실시간 기도 시간 화면. 다음 기도까지의 카운트다운과 기부 안내를 보여줍니다."],
        // 나의 여정
        ["Python", "파이썬"],
        ["Entered Sunrin Internet High School", "선린인터넷고등학교 입학"],
        ["A new start", "새로운 시작"],
        ["Joined TAPIE", "TAPIE 합류"],
        ["Club", "동아리"],
        ["Started my first social web service", "첫 사회적 웹서비스 개발 시작"],
        ["Rumaisa School Website", "루마이사 스쿨 웹사이트"],
        ["I came back to Python, which I had tried briefly in 5th grade, and from then on I started exploring many more kinds of programming.", "초등학교 5학년 때 잠깐 했던 파이썬 프로그래밍으로 다시 돌아왔고, 이때부터 프로그래밍을 더 다양하게 찾아보기 시작했습니다."],
        ["Coming back to something I had stopped showed me how much I actually enjoy building things.", "한 번 멈췄던 것을 다시 시작하면서, 무언가를 만드는 일을 내가 정말 좋아한다는 것을 알게 되었습니다."],
        ["I started learning web development with HTML, CSS, and JavaScript. It sped up even more after I joined TAPIE.", "HTML, CSS, JavaScript로 웹 개발을 배우기 시작했습니다. 이후 TAPIE에 들어오고 나서 더 가속화되었습니다."],
        ["I entered Sunrin Internet High School and began studying software in earnest.", "선린인터넷고등학교에 입학해 본격적으로 소프트웨어를 공부하기 시작했습니다."],
        ["Being around friends who love building things pushed me to set bigger goals.", "만드는 것을 좋아하는 친구들과 함께하면서 더 큰 목표를 세우게 되었습니다."],
        ["I joined TAPIE, a club at my school, and my web development started moving much faster.", "교내 동아리 TAPIE에 들어갔고, 이때부터 웹 개발이 훨씬 빠르게 성장하기 시작했습니다."],
        ["Learning alongside teammates helps me grow much faster than studying alone.", "팀원들과 함께 배우면 혼자 공부할 때보다 훨씬 빠르게 성장할 수 있다는 것을 알게 되었습니다."],
        ["I started building the website for Rumaisa School, a Qur'an learning space for Indonesian Muslim children in Korea.", "한국에 사는 인도네시아 무슬림 어린이들을 위한 꾸란 학습 공간, 루마이사 스쿨의 웹사이트를 만들기 시작했습니다."],
        ["Building for a real community means listening first to what the people using it actually need.", "실제 공동체를 위해 만들 때는 먼저 사용하는 사람들이 무엇을 필요로 하는지 들어야 한다는 것을 배웠습니다."],
        ["From returning to programming to building an AI agent — month by month.", "프로그래밍으로 돌아온 순간부터 AI 에이전트를 만들기까지 — 한 달씩."],
        ["Back to programming", "프로그래밍 복귀"],
        ["Started learning web development", "웹 개발을 배우기 시작"],
        ["Started learning React", "React 배우기 시작"],
        ["Frontend", "프론트엔드"],
        ["First hackathon", "첫 해커톤 대회"],
        ["2026 Chuncheon Data Hackathon", "2026 춘천시 데이터활용 해커톤"],
        ["CPU–GPU research", "CPU-GPU 연구"],
        ["Research", "연구"],
        ["Building an AI agent", "AI 에이전트 구축"],
        ["AI-written summary", "AI가 작성한 요약"],
        ["I took part in the 2026 Chuncheon Data Hackathon and received the Encouragement Award.", "2026 춘천시 데이터활용 해커톤에 참가해 장려상을 받았습니다."],
        ["Working with real data under a time limit taught me to plan, split the work, and finish.", "제한된 시간 안에 실제 데이터로 작업하며 계획하고, 역할을 나누고, 끝까지 완성하는 법을 배웠습니다."],
        ["I researched how CPUs and GPUs are built and why they handle work differently.", "CPU와 GPU가 어떻게 만들어졌고, 왜 작업을 다르게 처리하는지 연구했습니다."],
        ["Understanding the hardware helps explain why some programs run faster than others.", "하드웨어를 이해하면 어떤 프로그램이 왜 더 빠른지 설명할 수 있다는 것을 알게 되었습니다."],
        ["I designed and tested a small AI agent that can understand a goal, use tools, and continue a task.", "목표를 이해하고, 도구를 사용하고, 작업을 이어갈 수 있는 작은 AI 에이전트를 설계하고 시험했습니다."],
        ["Building with AI requires more than prompts: the goal, context, and verification process all need to be designed.", "AI로 무언가를 만들려면 프롬프트만으로는 부족합니다. 목표와 맥락, 검증 과정까지 모두 설계해야 합니다."],
        ["From returning to programming to building my own multi-agent AI — month by month.", "프로그래밍으로 돌아온 순간부터 나만의 멀티 에이전트 AI를 만들기까지 — 한 달씩."],
        ["I designed and tested a small AI agent that can understand a goal, use tools, and continue a task. I also launched the Rumaisa School website and redesigned this portfolio, HIH.", "목표를 이해하고, 도구를 사용하고, 작업을 이어갈 수 있는 작은 AI 에이전트를 설계하고 시험했습니다. 또한 루마이사 스쿨 웹사이트를 공개하고, 이 포트폴리오 HIH를 새로 디자인했습니다."],
        ["AI · Rumaisa School · HIH", "AI · 루마이사 스쿨 · HIH"],
        ["Building for my community", "우리 공동체를 위한 개발"],
        ["Peta Kampung Al Falah · CISS", "캄풍 알팔라 지도 · 마스지드 예배시간표"],
        ["I built Peta Kampung Al Falah, a 3D map of the neighborhood around Masjid Al-Falah Seoul, and CISS Our Mosque Prayer Time, a live prayer-time screen for the mosque.", "서울 알팔라 마스지드 주변 동네를 3D로 보여주는 캄풍 알팔라 지도와, 마스지드의 실시간 예배 시간 화면인 마스지드 예배시간표를 만들었습니다."],
        ["Building for people I know made me think about what they actually need every day.", "내가 아는 사람들을 위해 만들다 보니, 그들이 매일 실제로 필요로 하는 것이 무엇인지 생각하게 되었습니다."],
        ["AISW Encouragement Award", "AISW 경진대회 장려상"],
        ["I received the Encouragement Award at the National High School Club AISW Competition and built Samkim Keepr, an app that checks voice changes during meals for people with swallowing difficulties.", "전국고등학교 동아리 AISW 경진대회에서 장려상을 받고, 삼킴 장애가 있는 분들을 위해 식사 중 목소리 변화를 확인하는 앱 삼킴지킴이를 만들었습니다."],
        ["Technology feels most meaningful when it solves a real problem for someone.", "기술은 누군가의 실제 문제를 해결할 때 가장 의미가 있다는 것을 느꼈습니다."],
        ["Building HAI", "HAI 개발"],
        ["I started HAI (Halim Autonomous Intelligence), a multi-agent AI where a core agent hands each request to research, school, developer, business, and personal agents.", "멀티 에이전트 AI인 HAI(Halim Autonomous Intelligence)를 만들기 시작했습니다. 핵심 에이전트가 각 요청을 연구, 학교, 개발, 비즈니스, 개인 에이전트에게 나누어 맡깁니다."],
        ["Splitting one big AI into specialized agents makes each part easier to design, test, and improve.", "하나의 큰 AI를 전문 에이전트로 나누면 각 부분을 설계하고, 시험하고, 개선하기가 더 쉬워집니다."],
        // 소개 사이트 제작
        ["Request form", "제작 요청서"],
        ["Enter your name", "이름을 입력해주세요"],
        ["Enter the bio-site title you want", "원하는 사이트 제목을 입력해주세요"],
        ["Pick a layout you prefer", "원하는 레이아웃을 골라주세요"],
        ["Write the features you want to show", "넣고 싶은 기능을 적어주세요"],
        ["e.g. Muhammad Halim", "예: 무함마드 할림"],
        ["e.g. Halim — Builder & Student", "예: 할림 — 만드는 학생"],
        ["e.g. About me, project gallery, contact links, dark mode…", "예: 자기소개, 프로젝트 갤러리, 연락처 링크, 다크 모드…"],
        ["This is a demo, not a working service. Your request is only saved in this browser and isn’t sent anywhere.", "실제로 작동하는 서비스가 아닌 데모 페이지예요. 요청은 이 브라우저에만 저장되고 어디에도 전송되지 않습니다."]
    ];

    // 번호가 붙은 페이지 제목도 같은 사전을 사용합니다.
    ["About Me", "Career Learning", "Skills & Activities", "Projects", "My Journey", "Bio Site"]
        .forEach((title, index) => {
            const korean = messages.find(([english]) => english === title)[1];
            messages.push([`0${index + 2}. ${title}`, `0${index + 2}. ${korean}`]);
        });

    const dictionary = new Map();
    messages.forEach(([en, ko]) => {
        dictionary.set(en, { en, ko });
        dictionary.set(ko, { en, ko });
    });

    // 2. 언어 선택만 저장합니다. 학습지 DB나 사용자가 쓴 내용은 수정하지 않습니다.
    const storageKey = "hihLanguage";
    const supported = ["ko", "en"];
    const defaultLanguage = (navigator.languages || [navigator.language])
        .find((language) => /^(ko|en)(-|$)/i.test(language))?.slice(0, 2).toLowerCase() || "en";
    let language = defaultLanguage;
    try {
        const saved = localStorage.getItem(storageKey);
        if (supported.includes(saved)) language = saved;
    } catch {
        // 저장이 차단된 브라우저에서도 현재 페이지의 언어 전환은 가능합니다.
    }
    const requestedLanguage = new URL(location.href).searchParams.get("lang");
    if (supported.includes(requestedLanguage)) language = requestedLanguage;

    // t("{label} selected", { label: "React" })처럼 변수도 넣을 수 있습니다.
    const t = (source, values = {}) => {
        const template = dictionary.get(source)?.[language] || source;
        return template.replace(/\{(\w+)\}/g, (match, key) =>
            Object.hasOwn(values, key) ? String(values[key]) : match);
    };

    // 3. 처음 HTML에 들어 있던 문구만 등록합니다. innerHTML을 다시 만들지 않으므로
    // 링크, 이벤트, 입력 중인 폼 값은 유지됩니다. 동적 UI는 별도로 t()를 호출합니다.
    const bindings = [];
    const walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
        const node = walker.currentNode;
        if (node.parentElement.closest("script, style, textarea, [translate='no']")) continue;
        const source = node.data.trim();
        if (!dictionary.has(source)) continue;
        const leading = node.data.match(/^\s*/)[0];
        const trailing = node.data.match(/\s*$/)[0];
        bindings.push(() => {
            if (node.isConnected) node.data = leading + t(source) + trailing;
        });
    }
    document.querySelectorAll("[placeholder], [aria-label], [alt], [title]").forEach((element) => {
        ["placeholder", "aria-label", "alt", "title"].forEach((attribute) => {
            const source = element.getAttribute(attribute);
            if (dictionary.has(source)) bindings.push(() => element.setAttribute(attribute, t(source)));
        });
    });

    // HTML 파일을 직접 열 때도 페이지 사이에 언어를 전달하도록 URL에 lang을 붙입니다.
    const pageLinks = [...document.querySelectorAll("a[href]")].filter((link) => {
        if (link.getAttribute("href").startsWith("#")) return false;
        const url = new URL(link.href, location.href);
        return url.origin === location.origin && url.pathname.endsWith(".html");
    });

    // 4. 두 버튼 중 현재 언어를 aria-pressed로 표시합니다. 키보드로도 선택 가능합니다.
    const switcher = document.createElement("div");
    switcher.className = "language-switcher";
    switcher.setAttribute("role", "group");
    [["ko", "한국어"], ["en", "EN"]].forEach(([locale, label]) => {
        const button = document.createElement("button");
        button.type = "button";
        button.lang = locale;
        button.textContent = label;
        button.dataset.language = locale;
        button.setAttribute("aria-label", locale === "ko" ? "한국어" : "English");
        button.addEventListener("click", () => setLanguage(locale));
        switcher.append(button);
    });
    // 상단 내비게이션의 오른쪽(Get In Touch 버튼 앞)에 넣습니다. 없으면 body 끝에 붙입니다.
    const navActions = document.querySelector(".nav-actions");
    if (navActions) navActions.prepend(switcher);
    else document.body.append(switcher);

    const applyLanguage = () => {
        document.documentElement.lang = language;
        bindings.forEach((update) => update());
        pageLinks.forEach((link) => {
            const url = new URL(link.href, location.href);
            url.searchParams.set("lang", language);
            link.href = url.href;
        });
        switcher.setAttribute("aria-label", t("Language"));
        switcher.querySelectorAll("button").forEach((button) => {
            button.setAttribute("aria-pressed", String(button.dataset.language === language));
        });
    };

    const setLanguage = (locale, persist = true) => {
        if (!supported.includes(locale)) return;
        language = locale;
        try {
            const url = new URL(location.href);
            url.searchParams.set("lang", locale);
            history.replaceState(null, "", url.href);
        } catch { /* 브라우저가 파일 URL 변경을 제한해도 전환은 계속합니다. */ }
        if (persist) {
            try { localStorage.setItem(storageKey, locale); } catch { /* 세션 내 전환 유지 */ }
        }
        applyLanguage();
        // 다른 JS에 언어 변경을 알려 카드와 팝업도 새 언어로 표시합니다.
        document.dispatchEvent(new CustomEvent("hih:languagechange", { detail: { language } }));
    };

    window.HIHLanguage = { t, setLanguage, get language() { return language; } };
    applyLanguage();
    window.addEventListener("storage", (event) => {
        if (event.key === storageKey || event.key === null) {
            setLanguage(supported.includes(event.newValue) ? event.newValue : defaultLanguage, false);
        }
    });
})();
