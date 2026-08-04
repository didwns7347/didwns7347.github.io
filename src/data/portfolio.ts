export const profile = {
  name: 'Yang',
  role: 'Frontend Developer',
  headline: '만드는 일로 문제를 푸는 개발자',
  summary:
    '웹과 제품 사이에서 사용자 경험을 설계하고, 빠르게 검증 가능한 인터페이스를 만듭니다.',
  email: 'hello@example.com',
  github: 'https://github.com/didwns7347',
  location: 'Seoul, Korea',
}

export type Project = {
  title: string
  year: string
  description: string
  tags: string[]
  href?: string
}

export const projects: Project[] = [
  {
    title: 'Escape Room Platform',
    year: '2025',
    description:
      '예약·팀 매칭·리뷰를 한 흐름으로 묶은 탈출카페 웹 서비스. 모바일 우선 UI와 실시간 좌석 상태를 설계했습니다.',
    tags: ['React', 'TypeScript', 'Node'],
  },
  {
    title: 'Paykit Checkout',
    year: '2025',
    description:
      '결제 플로우를 모듈화한 체크아웃 SDK 연동. 실패 복구 UX와 접근성 중심의 폼 인터랙션을 담당했습니다.',
    tags: ['React', 'SDK', 'UX'],
  },
  {
    title: 'Construction Chatbot',
    year: '2024',
    description:
      '건설 도메인 지식을 다루는 AI 챗 UI. 긴 답변 가독성과 근거 문서 탐색을 위한 레이아웃을 구현했습니다.',
    tags: ['React', 'AI', 'Design System'],
  },
]

export const about = {
  lead: '제품의 첫인상을 코드로 완성합니다.',
  body: '복잡한 요구를 단순한 화면으로 정리하고, 성능과 접근성을 함께 챙기는 프론트엔드 작업을 좋아합니다. 프로토타입부터 배포까지 한 사이클을 스스로 굴리는 편입니다.',
  skills: ['React', 'TypeScript', 'Vite', 'CSS', 'Node.js', 'GitHub Actions'],
}
