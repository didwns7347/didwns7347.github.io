export type ProjectLink = {
  label: string;
  href: string;
};

export type ProjectType = "web front" | "ios native" | "hybrid";

export const PROJECT_TYPE_LABELS: Record<ProjectType, string> = {
  "web front": "웹 프론트",
  "ios native": "iOS 네이티브",
  hybrid: "하이브리드 앱",
};

export type Project = {
  id: string;
  title: string;
  period: string;
  companyId: string;
  companyName: string;
  type: ProjectType;
  /** 목적 */
  purpose: string;
  /** 역할 */
  roles: string[];
  /** 사용기술 */
  stack: string[];
  /** 성과 */
  achievements: string[];
  cover?: string;
  gallery?: string[];
  featured?: boolean;
  links?: ProjectLink[];
};

export type Company = {
  id: string;
  name: string;
  team: string;
  period: string;
  note?: string;
  description: string;
};

export type Profile = {
  name: string;
  phone: string;
  email: string;
  careerLabel: string;
  education: string;
  mainStack: string[];
  headline: string;
  summary: string;
  github: string;
  notion?: string;
  photo?: string;
};

export type EducationItem = {
  school: string;
  major: string;
  period: string;
};

export type AwardItem = {
  title: string;
  date: string;
};

/** 교육 이수 · 기타 활동 */
export type HistoryItem = {
  title: string;
  org: string;
  period: string;
};

export type StatItem = {
  value: string;
  label: string;
};

export type StrengthGroup = {
  id: string;
  title: string;
  items: { title: string; description: string }[];
};
