/* =========================================================
   ✏️ 여기만 수정하면 사이트 내용이 바뀝니다
   - PROFILE: 상단 이름 / 링크
   - PROJECTS: 목록 (위에 있을수록 먼저 보임)
   ========================================================= */

const PROFILE = {
  name: "speakeasy",
  intro: "",                                      // 상단 소개 문구 (비워두면 안 보임)
  contacts: [
    { label: "앱 열기", url: "https://speakeasy-project.netlify.app/" },
    { label: "GitHub", url: "https://github.com/ssumtteog/speakeasy" },
  ],
};

const PROJECTS = [
  {
    id: "app",
    title: "speakeasy",
    subtitle: "위스키 바 추천 앱",
    category: "앱·웹",
    year: "2026",
    tools: "HTML/CSS/JS, Supabase, Expo, Leaflet, Gemini",
    summary: "취향으로 찾는 나만의 위스키 바.",
    about: [
      "위스키 바는 많은데, 내 취향에 맞는 곳을 고르기는 어렵습니다. speakeasy는 분위기, 가격대, 공간, 위스키 스타일 네 가지를 슬라이더로 고르면 전국 69곳의 바 가운데 잘 맞는 순서대로 추천해 주는 앱입니다.",
      "위스키를 처음 접하는 사람을 위해 4대 위스키 입문 가이드, 용어 사전, 안주 페어링을 담았고, 병 라벨을 찍으면 AI가 어떤 위스키인지 알려줍니다. 마음에 든 바는 지도에 저장하고, 마신 위스키는 테이스팅 노트로 남길 수 있습니다.",
    ],
    features: [
      "취향 4가지로 바 추천 (취향 일치율 표시)",
      "전국 위스키 바 69곳 데이터",
      "AI 라벨 스캔 · AI 위스키 소믈리에",
      "입문 가이드 · 용어 사전 · 안주 페어링",
      "저장한 바 지도 · 테이스팅 노트 · 리뷰",
      "웹 + Expo 모바일 앱",
    ],
    image: "images/cover.jpg",
    gallery: [
      { src: "images/app/01-curation.jpg", caption: "시작 화면 1 · 취향 큐레이션 소개" },
      { src: "images/app/02-guide-ai.jpg", caption: "시작 화면 2 · 초보자 가이드와 AI 라벨 스캔" },
      { src: "images/app/03-map-log.jpg", caption: "시작 화면 3 · 바 지도와 테이스팅 기록" },
      { src: "images/app/04-home.jpg", caption: "홈 · 지역과 취향 4가지를 고르는 화면" },
      { src: "images/app/05-results.jpg", caption: "추천 결과 · 취향 일치율 순으로 정렬" },
      { src: "images/app/06-detail.jpg", caption: "바 상세 · 가격, 영업시간, 취향 프로필, 대표 위스키" },
      { src: "images/app/07-archive.jpg", caption: "위스키 아카이브 · 용어 사전, 안주 페어링, 4대 종류" },
    ],
    link: "https://speakeasy-project.netlify.app/",
    linkLabel: "앱 열기",
    github: "https://github.com/ssumtteog/speakeasy",
  },
  {
    id: "presentation",
    title: "speakeasy 회고",
    subtitle: "웹앱 수업 발표",
    category: "발표",
    year: "2026",
    summary: "술을 쉽게 알아가고 원하는 바를 찾는다.",
    about: [
      "speakeasy를 만들고 실제 사용자에게 공개한 뒤의 과정을 정리한 발표입니다. 설문 결과와 사용자 응답을 근거로, 무엇을 바꾸고 무엇을 그대로 두었는지를 다섯 가지 질문에 따라 돌아봅니다.",
      "아래 슬라이드를 누르면 크게 볼 수 있고, 화살표로 넘기며 발표할 수 있습니다.",
    ],
    features: [
      "어디에서 시작했고 무엇을 만들려고 했는가?",
      "실제 사람에게 보여줬을 때 무엇이 일어났는가?",
      "내가 예상했던 것과 실제는 무엇이 달랐는가?",
      "그 근거를 보고 나는 무엇을 판단했는가?",
      "최종 작업은 어떻게 되었는가?",
    ],
    image: "images/slides/02.jpg",
    galleryShape: "slides",                       // 16:9 발표 슬라이드
    galleryTitle: "발표 슬라이드",
    gallery: [
      { src: "images/slides/01.jpg", caption: "1 · 제목과 핵심 문장" },
      { src: "images/slides/02.jpg", caption: "2 · 설문 결과: 원하는 바를 찾았나요? / 얼마나 쉬웠나요?" },
      { src: "images/slides/03.jpg", caption: "3 · 사용자 응답: 가장 불편했던 점 / 가장 좋았던 점" },
      { src: "images/slides/04.jpg", caption: "4 · 어디에서 시작했고 무엇을 만들려고 했는가?" },
      { src: "images/slides/05.jpg", caption: "5 · 실제 사람에게 보여줬을 때 무엇이 일어났는가?" },
      { src: "images/slides/06.jpg", caption: "6 · 내가 예상했던 것과 실제는 무엇이 달랐는가?" },
      { src: "images/slides/07.jpg", caption: "7 · 그 근거를 보고 나는 무엇을 판단했는가?" },
      { src: "images/slides/08.jpg", caption: "8 · 최종 작업은 어떻게 되었는가?" },
    ],
    link: "slides/",
    linkLabel: "발표 슬라이드로 보기",
    extraLinks: [{ label: "앱 열기", url: "https://speakeasy-project.netlify.app/" }],
    github: "",
  },
];
