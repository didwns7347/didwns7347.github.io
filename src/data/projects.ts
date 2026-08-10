import type { Company, Project } from "./types";

export const companies: Company[] = [
  {
    id: "lotte-innovate",
    name: "롯데이노베이트",
    period: "2023.10 ~ 재직 중",
  },
  {
    id: "markany",
    name: "(주)마크애니",
    period: "2021.08 ~ 2023.10",
    note: "2년 3개월",
  },
];

export const projects: Project[] = [
  {
    id: "compliance-chatbot",
    title: "롯데 그룹 AI 플랫폼 컴플라이언스 점검 챗봇",
    period: "2026.07 ~ 2026.07",
    companyId: "lotte-innovate",
    companyName: "롯데이노베이트",
    type: "web front",
    stack: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Jotai",
      "Context API",
      "SSE",
    ],
    summary:
      "롯데 그룹 AI 플랫폼 내 컴플라이언스(준법) 점검용 프리미엄 챗봇 웹 애플리케이션 개발. 공통 채팅 UI를 확장해 시스템 프롬프트·입력 가이드 적용, 관리자 설정, 웹 검색 기반 답변·출처 조회 등 점검 전용 플로우를 구현.",
    highlights: [
      "프리미엄 챗봇 화면 구성: 공통 채팅 템플릿을 확장해 컴플라이언스 전용 헤더, 입력 영역, 플로팅 액션 등 UI 커스터마이징",
      "멀티 모델 스트리밍 응답: GPT·Gemini·Claude 모델별 SSE 기반 답변 생성 및 시스템 프롬프트 주입 처리",
      "멘션 기반 입력 가이드: 가이드 선택 시 입력창 자동 채움, 전송 후 재적용, ON/OFF에 따른 프롬프트 적용 동기화",
      "시스템 프롬프트 연동: 가이드 활성화 시 서버 프롬프트를 질의에 결합하고, 비활성화 시 사용자 입력만 전송",
      "관리자 설정 기능: 시스템 프롬프트·입력 가이드 편집, 시스템 관리자/관리자 권한 등록·저장, 미저장 이탈 방지",
      "웹 검색·출처 조회: 검색 상시 허용, 답변 출처 문서·링크 상세 패널 제공",
    ],
    gallery: ["/images/aimember/compliance/compliance01.png"],
    featured: true,
  },
  {
    id: "vision-studio",
    title: "롯데 그룹 AI 플랫폼 영상/이미지 편집 서비스",
    period: "2025.04 ~ 2026.06",
    companyId: "lotte-innovate",
    companyName: "롯데이노베이트",
    type: "web front",
    stack: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Radix UI",
      "SSE",
    ],
    summary:
      "롯데 그룹 AI 플랫폼 내 이미지·영상 생성 및 편집 기능을 제공하는 Vision Studio 웹 애플리케이션 개발. 이미지 생성, 영상 생성, 이미지 편집·확장, 영상 병합·연장·변환, 갤러리 관리 등 AI 기반 멀티미디어 제작 기능 구현.",
    highlights: [
      "AI 이미지 생성: 프리스타일, 아이콘, 비주얼보드 등 생성 유형별 UI 및 모델 옵션 처리 구현",
      "AI 영상 생성: 자유 생성, 스타일 참조, 자동 생성 탭 구조와 Masonry 기반 결과 목록 UI 개발",
      "SSE 기반 영상 생성 상태 구독: 생성 진행, 성공, 실패, 차단 상태 처리 및 재시도 로직 구현",
      "이미지 편집·확장 기능: 브러시 마스킹, SAM 자동 선택, 방향별 이미지 확장 UI 및 API 연동",
      "영상 편집 워크스페이스: 영상 병합, 연장, 구성·스타일·배경 변환 기능과 편집 모드별 사이드바 구현",
      "영상 타임라인 UI: 클립 썸네일, 줌 컨트롤, 반응형 레이아웃, 병합 미리보기 기능 개발",
      "통합 갤러리: 이미지·영상·임시저장 항목 관리, 생성물 상세 조회 및 편집 화면 라우팅 구현",
      "유해 콘텐츠 필터링: 영상 업로드/생성 과정의 비동기 필터링 상태 폴링 및 차단 플로우 처리",
      "Context API, Jotai, URL Query Sync를 활용해 생성·편집 상태를 화면 전환 후에도 유지하도록 개선",
    ],
    gallery: [
      "/images/aimember/vision/videomaker01.png",
      "/images/aimember/vision/videomaker02.png",
      "/images/aimember/vision/videomaker03.png",
    ],
    featured: true,
  },
  {
    id: "bi-system",
    title: "롯데 그룹 경영정보 BI 시스템",
    period: "2025.04 ~ 2026.03",
    companyId: "lotte-innovate",
    companyName: "롯데이노베이트",
    type: "web front",
    stack: [
      "React",
      "Next.js",
      "TypeScript",
      "React Query",
      "AG Grid",
      "Tailwind CSS",
      "Radix UI",
      "ApexCharts",
      "Zod",
      "xlsx",
    ],
    summary:
      "롯데 그룹 지주사 경영정보를 통합 관리·분석하는 BI 웹 애플리케이션 개발. 주간/월간/속보 리포트, LBCS, 투자 관리 시스템, 경영 캘린더 등 다수 모듈 개발.",
    highlights: [
      "AG Grid 기반 데이터 그리드: 컬럼 분리, 억원 단위 포맷팅, 버전 이력·수정·삭제 액션, 줌 기능 구현",
      "ApexCharts dynamic import로 LBCS 매출·영업이익·경상이익 차트 시각화",
      "AG Grid Excel Export 자체 개발로 Enterprise 라이선스 비용 절감",
      "Next Auth JWT 인증, hasMenuPermission로 경로별 권한 검증 및 403 리다이렉트",
    ],
    cover: "/images/bi/dashboard1.png",
    gallery: ["/images/bi/dashboard1.png", "/images/bi/dashboard2.png"],
    featured: true,
  },
  {
    id: "airport-cctv",
    title: "공항철도 CCTV 혼잡도 분석 서비스",
    period: "2025.10 ~ 2025.12",
    companyId: "lotte-innovate",
    companyName: "롯데이노베이트",
    type: "web front",
    stack: [
      "React",
      "React Query",
      "Next.js",
      "TypeScript",
      "WebRTC",
      "WebSocket",
      "Zustand",
      "ApexCharts",
    ],
    summary:
      "공항철도 전 구간 CCTV 실시간 모니터링과 AI 기반 혼잡도 분석 대시보드. WebRTC 저지연 스트리밍, WebSocket 실시간 혼잡도/알람, 시계열 분석·엑셀 리포트 제공.",
    highlights: [
      "WebRTC: RTCPeerConnection Offer/Answer, ICE/TURN(TCP) 설정, 언마운트 시 리소스 정리·재시도 로직",
      "WebSocket으로 혼잡도·알람 수신, Zustand store·persist로 사용자 설정 유지",
      "지도형 대시보드: 카메라 위치, 혼잡도 색상, 호버 시 WebRTC 미니 플레이어",
      "실시간 알람: Framer Motion AnimatePresence, 상태별 on/off 설정",
    ],
    gallery: [
      "/images/cctv/cctv01.png",
      "/images/cctv/cctv02.png",
      "/images/cctv/cctv03.png",
    ],
    featured: true,
  },
  {
    id: "mobile-minutes",
    title: "롯데그룹 AI플랫폼 모바일 회의록",
    period: "2025.08 ~ 2025.09",
    companyId: "lotte-innovate",
    companyName: "롯데이노베이트",
    type: "hybrid",
    stack: [
      "Swift",
      "Objective-C",
      "Cordova",
      "React",
      "Async/Await",
      "Use Case",
      "DI",
      "WKWebView",
    ],
    summary:
      "기존 AI플랫폼에 모바일 회의록 기능 추가. iOS 녹음 모듈 구현 및 React API 개발.",
    highlights: [
      "iOS 네이티브 녹음: AVAudioRecorder + Use Case 패턴, Clean Architecture 적용",
      "Swift Concurrency: async/await로 권한·녹음·인터럽트 처리, 콜백 지옥 제거",
      "Base64 인코딩 후 Cordova/React 웹뷰 전달, UIActivityViewController 연동",
      "웹·모바일 동일 API 규격 Custom Hook 설계로 코드 변경 최소화",
      "NotificationCenter, AVAudioRecorderDelegate로 인터럽트·에러 처리",
    ],
  },
  {
    id: "doc-inspection",
    title: "AI 플랫폼 내 문서 점검 서비스",
    period: "2025.02 ~ 2025.05",
    companyId: "lotte-innovate",
    companyName: "롯데이노베이트",
    type: "web front",
    stack: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    summary:
      "사용자 정의 체크리스트 기반으로 문서(텍스트, PDF, Word) 업로드 시 LLM이 위배 항목 분석·식별 후 시각화하는 문서 점검 서비스.",
    highlights: [
      "Figma MCP 도입으로 UI 개발 시간 단축",
      "엑셀 체크리스트 파싱 구현",
      "점검 문구 하이라이트·스크롤 연동 시각화",
    ],
  },
  {
    id: "ai-external",
    title: "롯데그룹 AI플랫폼 대외용 서비스",
    period: "2024.12 ~ 2025.02",
    companyId: "lotte-innovate",
    companyName: "롯데이노베이트",
    type: "web front",
    stack: ["Next.js", "React"],
    summary:
      "그룹사 전용 AI 플랫폼을 외부 서비스로 확장. 기능 분리, 로그인, 2FA 인증, 회원가입 개발.",
    highlights: ["로그인·2FA·회원가입 프론트엔드 개발"],
  },
  {
    id: "ai-mobile-app",
    title: "롯데그룹 AI플랫폼 모바일 앱",
    period: "2024.07 ~ 2024.11",
    companyId: "lotte-innovate",
    companyName: "롯데이노베이트",
    type: "hybrid",
    stack: ["Cordova", "Swift Concurrency", "Unit Test"],
    summary:
      "Cordova 기반 프레임워크 개선 및 AI 플랫폼 모바일 앱 개발. WebView 기반 웹앱, 캡처 방지·위변조 감지·UIActivityViewController 연동.",
    highlights: [
      "Unit Test 도입: Mock 활용, 테스트 커버리지 0% → 33%",
      "Swift Concurrency: 4단계 중첩 콜백을 async/await 리팩토링, Splash Progress 표시",
      "WKWebView 다운로드 이미지/MP3를 네이티브 공유 기능 연동",
      "SLO 인증: URL Scheme 기반 그룹사 앱 연동, 자동 인증",
    ],
  },
  {
    id: "push-sdk",
    title: "iOS PushNotification SDK 고도화",
    period: "2024.03 ~ 2024.05",
    companyId: "lotte-innovate",
    companyName: "롯데이노베이트",
    type: "ios native",
    stack: ["Swift", "Objective-C", "Firebase"],
    summary: "사내 푸시 알림 솔루션 iOS SDK 개선 및 SwiftUI 테스트앱 개발.",
    highlights: [
      "Notification Service Extension으로 앱 종료/백그라운드에서도 수신 여부 서버 전달",
      "문서화 주석·Quick Help, 에러 타입 정의로 SDK 사용성 개선",
    ],
  },
  {
    id: "remote-test",
    title: "클라우드 기반 모바일 기기 원격 테스트",
    period: "2023.12 ~ 2024.02",
    companyId: "lotte-innovate",
    companyName: "롯데이노베이트",
    type: "ios native",
    stack: ["Objective-C", "Go", "Node.js", "Docker"],
    summary:
      "STF 오픈소스 개선·커스터마이징 R&D. WDA(WebDriverAgent) 개선 담당.",
    highlights: [
      "iOS 버전 업데이트로 화면 캡처 미지원 → WDA API로 대응",
      "터치 이벤트 딜레이 2초 → 0.2초 수준으로 개선",
    ],
  },
  {
    id: "allida",
    title: "올리다(롯데 그룹사 모바일 사원증)",
    period: "2023.10 ~ 2026.02",
    companyId: "lotte-innovate",
    companyName: "롯데이노베이트",
    type: "hybrid",
    stack: ["Objective-C", "Cordova"],
    summary: "롯데 그룹사 모바일 사원증 앱 운영, 개발 및 유지보수.",
    highlights: ["롯데 그룹사 모바일 사원증 앱 운영·개발·유지보수"],
  },
  {
    id: "mdm-swiftui",
    title: "모바일 MDM 서비스 앱 – SwiftUI 전환",
    period: "2023.03 ~ 2023.09",
    companyId: "markany",
    companyName: "(주)마크애니",
    type: "ios native",
    stack: ["SwiftUI", "Combine", "MVVM", "TDD"],
    summary:
      "카메라 제어 전용 신규 앱 개발. SwiftUI, Combine, ViewModel 의존성 추상화 후 Unit Test 작성.",
    highlights: [
      "SwiftUI·Combine으로 UI 및 데이터 처리 개선",
      "ViewModel Unit Test, Mock 활용, 테스트 커버리지·코드 품질 향상",
      "UIKit/MVC → SwiftUI/MVVM 전환, 비즈니스 로직 분리",
    ],
    featured: true,
  },
  {
    id: "drm-refactor",
    title: "Objective-C 프로젝트 Swift 리팩토링 (문서 DRM)",
    period: "2022.03 ~ 2022.10",
    companyId: "markany",
    companyName: "(주)마크애니",
    type: "ios native",
    stack: ["Swift", "MVP", "RxSwift", "MVVM"],
    summary:
      "Objective-C 기반 문서 DRM 앱 운영·단독 Swift 리팩토링. MVC → MVP → RxSwift MVVM.",
    highlights: [
      "ViewController 6,000라인 이상 → 약 800라인 축소",
      "20개 타겟 분기 코드를 익스텐션으로 분리",
      "패턴 적용 경험을 통한 개발 역량 향상",
    ],
  },
  {
    id: "defense-mdm",
    title: "국방 모바일 보안 유지/보수",
    period: "2022.01 ~ 2023.10",
    companyId: "markany",
    companyName: "(주)마크애니",
    type: "ios native",
    stack: ["iOS", "MDM"],
    summary:
      "비콘, GPS 기반 iOS MDM 프로파일 카메라 제어 앱 유지보수, 앱스토어 정기 업데이트.",
    highlights: [
      "비콘·GPS 기반 iOS MDM 카메라 제어 앱 유지보수 및 앱스토어 정기 업데이트",
    ],
  },
  {
    id: "ios-mdm",
    title: "iOS MDM 솔루션 앱 운영/유지보수",
    period: "2022.01 ~ 2022.08",
    companyId: "markany",
    companyName: "(주)마크애니",
    type: "ios native",
    stack: ["iOS", "MDM"],
    summary: "애플 모바일 기기 제어 솔루션 적용 앱 유지보수.",
    highlights: ["애플 모바일 기기 제어 솔루션 적용 앱 유지보수"],
  },
  {
    id: "drm-central",
    title: "DRM App 문서 중앙화 솔루션 연동",
    period: "2021.10 ~ 2021.12",
    companyId: "markany",
    companyName: "(주)마크애니",
    type: "ios native",
    stack: ["Objective-C", "Swift"],
    summary:
      "DRM 앱과 문서 중앙화 서버 연동. 암호화 문서 다운로드·편집·업로드 (입사 후 첫 iOS 프로젝트, 2명 협업).",
    highlights: [
      "UITableView로 서버 디렉토리 UI, Stack으로 뒤로 가기",
      "REST API: 디렉토리 열람, 암호화 문서 다운로드·복호화·수정·업로드",
      "HTTP multipart/form-data 다중 파일 업로드",
    ],
  },
];

export function getFeaturedProjects() {
  return projects.filter((p) => p.featured);
}

export function getProjectsByCompany(companyId: string) {
  return projects.filter((p) => p.companyId === companyId);
}

export function getProjectById(id: string) {
  return projects.find((p) => p.id === id);
}
