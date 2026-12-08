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
    tools: "HTML/CSS/JS, Supabase, Expo, Leaflet, Gemini, Google Places",
    summary: "취향으로 찾는 나만의 위스키 바.",
    about: [
      "위스키 바는 많은데, 내 취향에 맞는 곳을 고르기는 어렵습니다. speakeasy는 지역, 분위기, 가격대, 공간, 위스키 취향을 한 화면에 한 질문씩, 다섯 단계로 차분히 고르면 전국 69곳의 바 가운데 잘 맞는 순서대로 추천해 주는 앱입니다.",
      "추천된 바는 실제 매장 분위기 사진과 함께 보여주고, 지도에서는 주변 바를 아래쪽 카드로 넘겨 보며 찾을 수 있습니다. 위스키를 처음 접하는 사람을 위해 4대 위스키 입문 가이드, 용어 사전, 안주 페어링을 담았고, 병 라벨을 찍으면 AI가 어떤 위스키인지 알려줍니다. 마신 위스키는 테이스팅 노트로 남길 수 있습니다.",
    ],
    features: [
      "한 질문씩 5단계 취향 테스트 (취향 일치율 표시)",
      "전국 위스키 바 69곳 데이터 · 실제 매장 사진",
      "지도 위 핀 + 아래쪽에서 넘겨 보는 바 카드",
      "AI 라벨 스캔 · AI 위스키 소믈리에",
      "입문 가이드 · 용어 사전 · 안주 페어링",
      "찜한 바 · 테이스팅 노트 · 리뷰",
      "웹 + Expo 모바일 앱",
    ],
    image: "images/cover.jpg",
    gallery: [
      { src: "images/app/01-curation.jpg", caption: "시작 화면 1 · 취향 큐레이션 소개" },
      { src: "images/app/02-guide-ai.jpg", caption: "시작 화면 2 · 초보자 가이드와 AI 라벨 스캔" },
      { src: "images/app/03-map-log.jpg", caption: "시작 화면 3 · 바 지도와 테이스팅 기록" },
      { src: "images/app/04-quiz-region.jpg", caption: "취향 테스트 1/5 · 지역 고르기" },
      { src: "images/app/05-quiz-mood.jpg", caption: "취향 테스트 2/5 · 분위기 (선택마다 설명이 바뀜)" },
      { src: "images/app/06-quiz-taste.jpg", caption: "취향 테스트 5/5 · 위스키 취향, 맞는 바 개수 표시" },
      { src: "images/app/07-results.jpg", caption: "추천 결과 · 매장 사진과 취향 일치율" },
      { src: "images/app/08-detail.jpg", caption: "바 상세 · 가격, 영업시간, 취향 프로필" },
      { src: "images/app/09-map.jpg", caption: "지도 · 핀과 아래쪽 바 카드로 주변 바 찾기" },
      { src: "images/app/10-archive.jpg", caption: "위스키 아카이브 · 용어 사전, 안주 페어링, 4대 종류" },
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
