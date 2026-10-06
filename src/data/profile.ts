import type { AwardItem, EducationItem, Profile } from "./types";
import profilePhoto from "../assets/profile.jpg";

export const profile: Profile = {
  name: "양준수",
  phone: "010-3021-7347",
  email: "didwns7347@naver.com",
  careerLabel: "iOS · React 프론트엔드 개발",
  education: "경기대학교 컴퓨터과학 학사",
  mainStack: ["Swift", "SwiftUI", "UIKit", "React", "Next.js", "TypeScript"],
  headline: "웹과 네이티브를 넘나들며 제품을 만듭니다",
  summary:
    "인사 AI 챗봇, AI 플랫폼, 경영 BI, 지능형 CCTV, 보안(iOS MDM·문서 DRM) 등 다양한 도메인에서 React·Next.js 웹 서비스와 하이브리드·네이티브 앱 개발을 수행했습니다.",
  github: "https://github.com/didwns7347",
  notion: "https://www.notion.so/iOS-870df8bf1f0e4a4f9f3f87ac448eff75",
  photo: profilePhoto,
};

export const education: EducationItem[] = [
  {
    school: "경기대학교",
    major: "컴퓨터과학 학사",
    period: "2014.03 ~ 2020.02",
  },
  {
    school: "비트교육센터",
    major: "Java 전문가 과정 수료",
    period: "2021.02 ~ 2021.08",
  },
  { school: "병점고등학교", major: "-", period: "2011.03 ~ 2014.02" },
];

export const awards: AwardItem[] = [
  { title: "PCCP Python Level 3", date: "2023.09" },
  { title: "정보처리기사", date: "2019.08" },
  { title: "비트 교육센터 자바 전문가 과정 수료", date: "2021.08" },
];

export const skills = {
  primary: [
    "Swift",
    "Objective-C",
    "SwiftUI",
    "UIKit",
    "React",
    "Next.js",
    "TypeScript",
  ],
  secondary: [
    "MVVM",
    "Cordova",
    "Combine",
    "RxSwift",
    "Firebase",
    "React Query",
    "AG Grid",
    "WebRTC",
    "WebSocket",
  ],
};
