# 양준수

> **연락처** 010-3021-7347 | **이메일** didwns7347@naver.com  
> **분야** iOS · React 프론트엔드 개발

---

## 📌 요약

| 구분      | 내용                                                        |
| --------- | ----------------------------------------------------------- |
| 학력      | 경기대학교 컴퓨터과학 학사                                  |
| 주요 스택 | Swift, SwiftUI, UIKit , React, Next.js, TypeScript          |
| 경력      | 롯데이노베이트 (23.10 ~ 재직중)<br>마크애니 (21.02 ~ 23.10) |

---

## 📋 경력

### 롯데이노베이트

**2023.10 ~ 재직 중**

#### 롯데 그룹 인사 정보 시스템 AI 챗봇 개발

**2026.09 ~ 2026.10**  
_React, Vite, TypeScript, Tailwind CSS, TanStack Query, React Router, React Hook Form, Zod, SSE, MSW, Docker, Nginx_

- **업무 개요**  
  롯데 그룹 인사 정보 시스템에 AI 질의 서비스를 새로 도입하는 웹 애플리케이션 개발. 내부 폐쇄망 전용 환경에서 채팅으로 인사 데이터를 요약·조회하는 화면과, 가입 승인·접속 로그 점검 같은 보안 요건을 반영한 관리자 기능을 구현.

- **담당 업무 및 성과**
  - 채팅 UX: 새/지난 대화 목록(날짜별 그룹), 대화명 변경·삭제, 답변 복사·재생성, 질의 이력, @ 멘션 자동완성·다중 선택, 답변 속 인물명 기반 프로필 다이얼로그, 대화별 파일 업로드·삭제
  - SSE 스트리밍: 서버 이벤트를 순서 누적해 답변·사고 과정·도구 실행·조회 조건 카드를 실시간 표시하고, 프레임 단위 렌더링으로 성능 최적화. 종료 신호 기반 완료 판정, 비정상 종료 시 오류 안내·답변 보존, 화면 이동·새 요청 시 이전 요청 자동 취소
  - 인증·계정: 로그인, 회원가입 신청(관리자 승인제), 토큰 기반 세션, 사용자명·비밀번호 변경
  - 관리자 기능: 가입 승인/반려·권한 변경·계정 비활성화·비밀번호 초기화(필터·페이지네이션), 질의·접속 로그 조회·상세(질의 전문·도구 실행 결과) 및 CSV·PDF 내보내기
  - 개발·배포: MSW API 목업으로 백엔드 병행 개발, Vitest 스트림 파싱 테스트, Docker·Nginx(HTTPS) 개발/운영 이미지 패키징

---

#### 롯데 그룹 AI 플랫폼 컴플라이언스 점검 챗봇 개발

**2026.07 ~ 2026.07**  
_React, Next.js, TypeScript, Tailwind CSS, Jotai, Context API, SSE_

- **업무 개요**  
  롯데 그룹 AI 플랫폼 내 컴플라이언스(준법) 점검용 프리미엄 챗봇 웹 애플리케이션 개발. 공통 채팅 UI를 확장해 시스템 프롬프트·입력 가이드 적용, 관리자 설정, 웹 검색 기반 답변·출처 조회 등 점검 전용 플로우를 구현.

- **담당 업무 및 성과**
  - 프리미엄 챗봇 화면 구성: 공통 채팅 템플릿을 확장해 컴플라이언스 전용 헤더, 입력 영역, 플로팅 액션 등 UI 커스터마이징
  - 멀티 모델 스트리밍 응답: GPT·Gemini·Claude 모델별 SSE 기반 답변 생성 및 시스템 프롬프트 주입 처리
  - 멘션 기반 입력 가이드: 가이드 선택 시 입력창 자동 채움, 전송 후 재적용, ON/OFF에 따른 프롬프트 적용 동기화
  - 시스템 프롬프트 연동: 가이드 활성화 시 서버 프롬프트를 질의에 결합하고, 비활성화 시 사용자 입력만 전송
  - 관리자 설정 기능: 시스템 프롬프트·입력 가이드 편집, 시스템 관리자/관리자 권한 등록·저장, 미저장 이탈 방지
  - 웹 검색·출처 조회: 검색 상시 허용, 답변 출처 문서·링크 상세 패널 제공

---

#### 롯데 그룹 AI 플랫폼 영상/이미지 편집 서비스 개발

**2025.04 ~ 2026.06**  
_React, Next.js, TypeScript, Tailwind CSS, Radix UI, SSE_

- **업무 개요**  
  롯데 그룹 AI 플랫폼 내 이미지·영상 생성 및 편집 기능을 제공하는 Vision Studio 웹 애플리케이션 개발. 이미지 생성, 영상 생성, 이미지 편집·확장, 영상 병합·연장·변환, 갤러리 관리 등 AI 기반 멀티미디어 제작 기능 구현.

- **담당 업무 및 성과**
  - AI 이미지 생성: 프리스타일, 아이콘, 비주얼보드 등 생성 유형별 UI 및 모델 옵션 처리 구현
  - AI 영상 생성: 자유 생성, 스타일 참조, 자동 생성 탭 구조와 Masonry 기반 결과 목록 UI 개발
  - SSE 기반 영상 생성 상태 구독: 생성 진행, 성공, 실패, 차단 상태 처리 및 재시도 로직 구현
  - 이미지 편집·확장 기능: 브러시 마스킹, SAM 자동 선택, 방향별 이미지 확장 UI 및 API 연동
  - 영상 편집 워크스페이스: 영상 병합, 연장, 구성·스타일·배경 변환 기능과 편집 모드별 사이드바 구현
  - 영상 타임라인 UI: 클립 썸네일, 줌 컨트롤, 반응형 레이아웃, 병합 미리보기 기능 개발
  - 통합 갤러리: 이미지·영상·임시저장 항목 관리, 생성물 상세 조회 및 편집 화면 라우팅 구현
  - 유해 콘텐츠 필터링: 영상 업로드/생성 과정의 비동기 필터링 상태 폴링 및 차단 플로우 처리
  - Context API, Jotai, URL Query Sync를 활용해 생성·편집 상태를 화면 전환 후에도 유지하도록 개선

#### 롯데 그룹 경영정보 BI 시스템 개발 및 운영

**2025.04 ~ 2026.03**  
_React, Next.js, TypeScript, React Query, AG Grid, Tailwind CSS, Radix UI, ApexCharts, Zod, xlsx_

- **업무 개요**  
  롯데 그룹 지주사 경영정보를 통합 관리·분석하는 BI 웹 애플리케이션 개발. 주간/월간/속보 리포트, LBCS, 투자 관리 시스템, 경영 캘린더 등 다수 모듈 개발.

- **담당 업무 및 성과**
  - AG Grid 기반 데이터 그리드: 컬럼 분리, 억원 단위 포맷팅, 버전 이력·수정·삭제 액션, 줌 기능 구현
  - ApexCharts dynamic import로 LBCS 매출·영업이익·경상이익 차트 시각화
  - AG Grid Excel Export 자체 개발로 Enterprise 라이선스 비용 절감
  - Next Auth JWT 인증, hasMenuPermission로 경로별 권한 검증 및 403 리다이렉트

---

#### 공항철도 CCTV 혼잡도 분석 서비스 개발

**2025.10 ~ 2025.12**  
_React, React Query, Next.js, TypeScript, WebRTC, WebSocket, Zustand, ApexCharts_

- **업무 개요**  
  공항철도 전 구간 CCTV 실시간 모니터링과 AI 기반 혼잡도 분석 대시보드. WebRTC 저지연 스트리밍, WebSocket 실시간 혼잡도/알람, 시계열 분석·엑셀 리포트 제공.

- **담당 업무 및 성과**
  - WebRTC: RTCPeerConnection Offer/Answer, ICE/TURN(TCP) 설정, 언마운트 시 리소스 정리·재시도 로직
  - WebSocket으로 혼잡도·알람 수신, Zustand store·persist로 사용자 설정 유지
  - 지도형 대시보드: 카메라 마커, 혼잡도 색상, 호버 시 WebRTC 미니 플레이어
  - 실시간 알람: Framer Motion AnimatePresence, 상태별 on/off 설정

---

#### 롯데그룹 AI플랫폼 모바일 회의록 기능 개발

**2025.08 ~ 2025.09**  
_Swift, Objective-C, Cordova, React, Async/Await, Use Case 패턴, DI, WKWebView_

- **업무 개요**  
  기존 AI플랫폼에 모바일 회의록 기능 추가. iOS 녹음 모듈 구현 및 React API 개발.

- **담당 업무 및 성과**
  - iOS 네이티브 녹음: `AVAudioRecorder` + Use Case 패턴, Clean Architecture 적용
  - Swift Concurrency: async/await로 권한·녹음·인터럽트 처리, 콜백 지옥 제거
  - Base64 인코딩 후 Cordova/React 웹뷰 전달, `UIActivityViewController` 연동
  - 웹·모바일 동일 API 규격 Custom Hook 설계로 코드 변경 최소화
  - NotificationCenter, `AVAudioRecorderDelegate`로 인터럽트·에러 처리

---

#### AI 플랫폼 내 문서 점검 서비스 개발

**2025.02 ~ 2025.05**  
_React, Next.js, TypeScript, Tailwind CSS_

- **업무 개요**  
  사용자 정의 체크리스트 기반으로 문서(텍스트, PDF, Word) 업로드 시 LLM이 위배 항목 분석·식별 후 시각화하는 문서 점검 서비스.

- **담당 업무 및 성과**
  - Figma MCP 도입으로 UI 개발 시간 단축
  - 엑셀 체크리스트 파싱 구현
  - 점검 문구 하이라이트·스크롤 연동 시각화

---

#### 롯데그룹 AI플랫폼 대외용 서비스 개발

**2024.12 ~ 2025.02**  
_Next.js, React_

- **업무 개요**  
  그룹사 전용 AI 플랫폼을 외부 서비스로 확장. 기능 분리, 로그인, 2FA 인증, 회원가입 개발.

- **담당**  
  로그인·2FA·회원가입 프론트엔드 개발

---

#### 롯데그룹 AI플랫폼 모바일 앱 개발

**2024.07 ~ 2024.11**  
_Cordova, Swift Concurrency, Unit Test_

- **업무 개요**  
  Cordova 기반 프레임워크 개선 및 AI 플랫폼 모바일 앱 개발. WebView 기반 웹앱, 캡처 방지·위변조 감지·UIActivityViewController 연동.

- **담당 업무 및 성과**
  - Unit Test 도입: Mock 활용, 테스트 커버리지 0% → 33%
  - Swift Concurrency: 4단계 중첩 콜백을 async/await 리팩토링, Splash Progress 표시
  - WKWebView 다운로드 이미지/MP3를 네이티브 공유 기능 연동
  - SLO 인증: URL Scheme 기반 그룹사 앱 연동, 자동 인증

---

#### iOS PushNotification SDK 고도화

**2024.03 ~ 2024.05**  
_Swift, Objective-C, Firebase_

- **업무 개요**  
  사내 푸시 알림 솔루션 iOS SDK 개선 및 SwiftUI 테스트앱 개발.

- **담당 업무 및 성과**
  - Notification Service Extension으로 앱 종료/백그라운드에서도 수신 여부 서버 전달
  - 문서화 주석·Quick Help, 에러 타입 정의로 SDK 사용성 개선

---

#### 클라우드 기반 모바일 기기 원격 테스트

**2023.12 ~ 2024.02**  
_Objective-C, Go, Node.js, Docker_

- **업무 개요**  
  STF 오픈소스 개선·커스터마이징 R&D. WDA(WebDriverAgent) 개선 담당.

- **담당 업무 및 성과**
  - iOS 버전 업데이트로 화면 캡처 미지원 → WDA API로 대응
  - 터치 이벤트 딜레이 2초 → 0.2초 수준으로 개선

---

#### 올리다(롯데 그룹사 모바일 사원증) 운영·개발·유지보수

**2023.10 ~ 2026.02**  
_Objective-C, Cordova_

- 롯데 그룹사 모바일 사원증 앱 운영, 개발 및 유지보수

---

### (주)마크애니

**2021.08 ~ 2023.10** (2년 3개월)

---

#### 모바일 MDM 서비스 앱 개발 – SwiftUI 전환

**2023.03 ~ 2023.09**  
_SwiftUI, Combine, MVVM, TDD_

- **업무 개요**  
  카메라 제어 전용 신규 앱 개발. SwiftUI, Combine, ViewModel 의존성 추상화 후 Unit Test 작성.

- **성과**
  - SwiftUI·Combine으로 UI 및 데이터 처리 개선
  - ViewModel Unit Test, Mock 활용, 테스트 커버리지·코드 품질 향상
  - UIKit/MVC → SwiftUI/MVVM 전환, 비즈니스 로직 분리

---

#### Objective-C 프로젝트 Swift 리팩토링 (문서 DRM 앱)

**2022.03 ~ 2022.10**

- **업무 개요**  
  Objective-C 기반 문서 DRM 앱 운영·단독 Swift 리팩토링. MVC → MVP → RxSwift MVVM.

- **담당 업무 및 성과**
  - ViewController 6,000라인 이상 → 약 800라인 축소
  - 20개 타겟 분기 코드를 익스텐션으로 분리
  - 패턴 적용 경험을 통한 개발 역량 향상

---

#### 국방 모바일 보안 유지/보수

**2022.01 ~ 2023.10**

- 비콘, GPS 기반 iOS MDM 프로파일 카메라 제어 앱 유지보수, 앱스토어 정기 업데이트

---

#### iOS MDM 솔루션 앱 운영/유지보수

**2022.01 ~ 2022.08**

- 애플 모바일 기기 제어 솔루션 적용 앱 유지보수

---

#### DRM App 문서 중앙화 솔루션 연동

**2021.10 ~ 2021.12**  
_Objective-C, Swift_

- **업무 개요**  
  DRM 앱과 문서 중앙화 서버 연동. 암호화 문서 다운로드·편집·업로드 (입사 후 첫 iOS 프로젝트, 2명 협업).

- **담당 업무 및 성과**
  - UITableView로 서버 디렉토리 UI, Stack으로 뒤로 가기
  - REST API: 디렉토리 열람, 암호화 문서 다운로드·복호화·수정·업로드
  - HTTP multipart/form-data 다중 파일 업로드

---

## 🎓 학력

| 학교         | 전공                  | 기간              |
| ------------ | --------------------- | ----------------- |
| 경기대학교   | 컴퓨터과학 학사       | 2014.03 ~ 2020.02 |
| 병점고등학교 | -                     | 2011.03 ~ 2014.02 |
| 비트교육센터 | Java 전문가 과정 수료 | 2021.02 ~ 2021.08 |

---

## 🛠 스킬

**주요**  
Swift, Objective-C, SwiftUI, UIKit, React, Next.js, TypeScript

**기타**  
MVVM, Cordova, Combine, RxSwift, Firebase, React Query, AG Grid, WebRTC, WebSocket

---

## 📜 수상/자격증

| 항목                                | 취득일  |
| ----------------------------------- | ------- |
| PCCP Python Level 3                 | 2023.09 |
| 정보처리기사                        | 2019.08 |
| 비트 교육센터 자바 전문가 과정 수료 | 2021.08 |

---

## 🔗 링크

- [Notion – iOS](https://www.notion.so/iOS-870df8bf1f0e4a4f9f3f87ac448eff75)
- [GitHub](https://github.com/didwns7347)
