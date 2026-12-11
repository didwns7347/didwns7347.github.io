import { formatMonths, periodMonths } from "../lib/career";
import { companies, projects } from "./projects";
import type {
  AwardItem,
  EducationItem,
  HistoryItem,
  Profile,
  StatItem,
  StrengthGroup,
} from "./types";
import profilePhoto from "../assets/profile.jpg";

export const profile: Profile = {
  name: "양준수",
  phone: "010-3021-7347",
  email: "didwns7347@naver.com",
  careerLabel: "iOS · React 프론트엔드 개발",
  education: "경기대학교 컴퓨터과학 학사",
  mainStack: ["Swift", "SwiftUI", "UIKit", "React", "Next.js", "TypeScript"],
  headline: "iOS와 React로 서비스를 만듭니다",
  summary:
    "Swift와 React를 모두 다루는 5년 차 개발자입니다. 네이티브 모듈과 웹 화면이 함께 돌아가는 하이브리드 앱부터 AI 웹 서비스까지, 플랫폼 경계에서 생기는 문제를 직접 풀어 왔습니다.",
  github: "https://github.com/didwns7347",
  notion: "https://www.notion.so/iOS-870df8bf1f0e4a4f9f3f87ac448eff75",
  // 개발 서버(npm run dev)에서는 프로필 사진을 숨김
  photo: import.meta.env.DEV ? undefined : profilePhoto,
};

export const stats: StatItem[] = [
  {
    value: formatMonths(companies.reduce((sum, company) => sum + periodMonths(company.period), 0)),
    label: "iOS · 웹 프론트엔드 경력" },
  { value: `${projects.length}개`, label: "참여한 프로젝트" },
];

export const strengths: StrengthGroup[] = [
  {
    id: "app",
    title: "iOS 앱",
    items: [
      { title: "하이브리드 앱", description: "WKWebView·Cordova 기반 네이티브 ↔ 웹 연동 (SSO, 파일 공유, BLE 출입)" },
      { title: "선언형 UI·아키텍처", description: "SwiftUI·Combine MVVM 전환, Objective-C → Swift 리팩토링" },
      { title: "Swift Concurrency", description: "중첩 콜백을 async/await로 개선, 시스템 인터럽트 대응" },
      { title: "위치 기반 서비스", description: "CoreLocation GPS·Beacon 기반 보안 구역 제어" },
      { title: "테스트", description: "XCTest·Mock·DI 기반 Unit Test 도입 (커버리지 0% → 33%)" },
    ],
  },
  {
    id: "web",
    title: "웹 프론트엔드",
    items: [
      { title: "생성형 AI 서비스", description: "SSE 스트리밍 채팅 UI, 멀티 LLM 연동" },
      { title: "복잡한 인터랙션 UI", description: "이미지·영상 편집 워크스페이스, Jotai·Zustand 상태 관리" },
      { title: "실시간·시각화", description: "WebRTC·WebSocket 스트리밍, AG Grid·ApexCharts 대시보드" },
      { title: "인증·관리자", description: "JWT 인증, 권한 관리, 로그 조회·내보내기" },
      { title: "테스트·배포", description: "Vitest·MSW, Docker·Nginx" },
    ],
  },
];

export const education: EducationItem[] = [
  {
    school: "경기대학교",
    major: "컴퓨터과학 학사",
    period: "2014.03 ~ 2020.02",
  },
  { school: "병점고등학교", major: "졸업", period: "2012.03 ~ 2014.02" },
];

export const awards: AwardItem[] = [
  { title: "PCCP Python Level 3", date: "2023.09" },
  { title: "정보처리기사", date: "2019.08" },
];

export const trainings: HistoryItem[] = [
  { title: "SwiftUI의 Property Wrapper", org: "인프런", period: "2025.08" },
  { title: "한 입 크기로 잘라먹는 Next.js(15+)", org: "인프런", period: "2025.03" },
  { title: "한입 크기로 잘라 먹는 리액트(React.js)", org: "인프런", period: "2024.09" },
  { title: "[iOS] Swift Modern Collection View & MVVM 패턴 가이드", org: "인프런", period: "2024.02" },
  { title: "JAVA 전문가 과정 수료", org: "비트교육센터", period: "2021.02 ~ 2021.08" },
];

export const activities: HistoryItem[] = [
  { title: "롯데그룹 AX전환 팀장 교육 보조강사", org: "롯데인재개발원", period: "2026.10 ~ 2026.11" },
  { title: "롯데그룹 AX전환 임원 교육 보조강사", org: "롯데인재개발원", period: "2026.08 ~ 2026.09" },
];

export const skills = {
  primary: ["Swift", "Objective-C", "SwiftUI", "UIKit", "React", "Next.js", "TypeScript"],
  secondary: [
    "Swift Concurrency",
    "Combine",
    "RxSwift",
    "MVVM",
    "XCTest",
    "Cordova",
    "WKWebView",
    "CoreLocation",
    "Firebase",
    "React Query",
    "Jotai",
    "Zustand",
    "AG Grid",
    "WebRTC",
    "WebSocket",
    "SSE",
    "Vitest",
    "MSW",
    "Docker",
  ],
};
