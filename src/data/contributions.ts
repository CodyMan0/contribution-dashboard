export interface Contribution {
  id: string;
  month: string;
  category: "work" | "people" | "growth";
  title: string;
  description: string;
  metrics?: {
    before?: string;
    after?: string;
    improvement?: string;
  };
  tags: string[];
  intensity: 1 | 2 | 3 | 4;
  company?: "futurism" | "opendoctor";
}

export interface Milestone {
  date: string;
  title: string;
  description: string;
  type: "struggle" | "breakthrough" | "achievement";
}

export interface SkillRationale {
  text: string;
  company: "futurism" | "opendoctor" | "personal";
}

export interface SkillData {
  axis: string;
  value: number;
  rationale: SkillRationale[];
}

// 카테고리 라벨
export const categoryLabels: Record<string, string> = {
  work: "업무 성과",
  people: "사람 영향",
  growth: "개인 성장",
};

// 월 목록 (2024.07 ~ 2026.03)
export const months = [
  "2024-07", "2024-08", "2024-09", "2024-10", "2024-11", "2024-12",
  "2025-01", "2025-02", "2025-03", "2025-04", "2025-05", "2025-06",
  "2025-07", "2025-08", "2025-09", "2025-10", "2025-11", "2025-12",
  "2026-01", "2026-02", "2026-03",
];

// 기여 데이터 (회고 17편 + 커리어 노트 기반)
export const contributions: Contribution[] = [
  // === 퓨쳐리즘랩스 (2024.07 ~ 2025.07) ===
  // 2024-07
  { id: "w-2407-1", month: "2024-07", category: "work", title: "테더가이 플랫폼 출시", description: "해외 거래소 중개 플랫폼 기획~출시, 3인 팀에서 프론트 전담", tags: ["React", "출시"], intensity: 4, company: "futurism" },
  { id: "p-2407-1", month: "2024-07", category: "people", title: "첫 팀 협업", description: "3인 팀에서 기획자·백엔드와 첫 협업 경험", tags: ["팀워크"], intensity: 2, company: "futurism" },
  { id: "g-2407-1", month: "2024-07", category: "growth", title: "첫 입사 적응기", description: "1년 9개월 광야기를 지나 첫 직장에서 실무 시작", tags: ["커리어"], intensity: 3, company: "futurism" },

  // 2024-08
  { id: "w-2408-1", month: "2024-08", category: "work", title: "비전 시스템 기획 시작", description: "사내 솔루션 엑셀→웹 전환 프로젝트 기획", tags: ["기획", "솔루션"], intensity: 2, company: "futurism" },
  { id: "g-2408-1", month: "2024-08", category: "growth", title: "실무 코드 학습", description: "실제 프로덕션 코드 구조와 패턴 학습", tags: ["학습"], intensity: 2, company: "futurism" },

  // 2024-09
  { id: "w-2409-1", month: "2024-09", category: "work", title: "비전 시스템 MVP", description: "IR/리스크관리 등 다방면 활용 가능한 사내 솔루션 MVP 완성", tags: ["MVP", "솔루션"], intensity: 3, company: "futurism" },
  { id: "g-2409-1", month: "2024-09", category: "growth", title: "재독립 성공", description: "2년만에 재독립, 어린이대공원 근처 자취 시작", tags: ["생활"], intensity: 3, company: "futurism" },

  // 2024-10
  { id: "w-2410-1", month: "2024-10", category: "work", title: "비전 시스템 고도화", description: "사용자 피드백 기반 기능 추가 및 안정화", tags: ["개선"], intensity: 2, company: "futurism" },
  { id: "p-2410-1", month: "2024-10", category: "people", title: "기술 블로그 시작", description: "멘토 조언으로 깊이 있는 기술 블로그 작성 시작", tags: ["블로그", "멘토"], intensity: 2, company: "futurism" },

  // 2024-11
  { id: "w-2411-1", month: "2024-11", category: "work", title: "크로스 브라우징 이슈 해결", description: "Iterator.map 사파리 미지원 문제 트러블슈팅", tags: ["트러블슈팅"], intensity: 2, company: "futurism" },
  { id: "g-2411-1", month: "2024-11", category: "growth", title: "DND 동아리 프로젝트", description: "IT 연합 동아리에서 사이드 프로젝트 경험", tags: ["사이드"], intensity: 2, company: "futurism" },

  // 2024-12
  { id: "w-2412-1", month: "2024-12", category: "work", title: "연말 안정화", description: "비전 시스템 운영 안정화 및 버그 수정", tags: ["운영"], intensity: 1, company: "futurism" },
  { id: "g-2412-1", month: "2024-12", category: "growth", title: "항해 플러스 준비", description: "프론트엔드 심화 과정 지원 및 합격", tags: ["학습"], intensity: 2, company: "futurism" },

  // 2025-01
  { id: "w-2501-1", month: "2025-01", category: "work", title: "LCP 50% 단축", description: "항해 플러스에서 배운 성능 최적화를 실무에 적용", metrics: { before: "기존 LCP", after: "50% 단축", improvement: "50%↓" }, tags: ["성능", "Lighthouse"], intensity: 4, company: "futurism" },
  { id: "p-2501-1", month: "2025-01", category: "people", title: "항해 플러스 동료 학습", description: "10주간 동료 개발자들과 코드 리뷰 및 협업 학습", tags: ["학습", "커뮤니티"], intensity: 3, company: "futurism" },
  { id: "g-2501-1", month: "2025-01", category: "growth", title: "FSD 아키텍처 도입", description: "Feature-Sliced Design 아키텍처 학습 및 실무 적용", tags: ["아키텍처", "FSD"], intensity: 3, company: "futurism" },

  // 2025-02
  { id: "w-2502-1", month: "2025-02", category: "work", title: "Axios 리프레시 토큰 최적화", description: "RefreshManager 클래스로 중복 호출 N회→1회 해결", metrics: { before: "N회 중복호출", after: "1회", improvement: "N→1" }, tags: ["최적화", "인증"], intensity: 3, company: "futurism" },
  { id: "g-2502-1", month: "2025-02", category: "growth", title: "시간 관리 위기 극복", description: "항해+풀타임 병행 한계 → 타임 트래커 도입으로 극복", tags: ["자기관리"], intensity: 2, company: "futurism" },

  // 2025-03
  { id: "w-2503-1", month: "2025-03", category: "work", title: "테스트 코드 첫 도입", description: "Vitest로 권한별 UI 통합테스트, 수익률 계산 단위테스트 도입", tags: ["테스트", "Vitest"], intensity: 3, company: "futurism" },
  { id: "p-2503-1", month: "2025-03", category: "people", title: "항해 플러스 수료", description: "10주 집중 과정 수료, 동료들과 지식 나눔", tags: ["수료", "커뮤니티"], intensity: 3, company: "futurism" },
  { id: "g-2503-1", month: "2025-03", category: "growth", title: "클린코드 2회독", description: "명석님 클린코더스 강의 2회독 완료", tags: ["학습", "OOP"], intensity: 2, company: "futurism" },

  // 2025-04
  { id: "w-2504-1", month: "2025-04", category: "work", title: "그래프 성능 최적화", description: "비전 시스템 페이지 로드 1~2초→0.6초로 단축", metrics: { before: "1~2초", after: "0.6초", improvement: "60%↓" }, tags: ["성능"], intensity: 3, company: "futurism" },
  { id: "g-2504-1", month: "2025-04", category: "growth", title: "OOP 깊이 학습", description: "객체지향의 오해와 진실 독서, 실무 적용", tags: ["OOP", "독서"], intensity: 2, company: "futurism" },

  // 2025-05
  { id: "w-2505-1", month: "2025-05", category: "work", title: "RBAC 권한 시스템 구축", description: "AWS IAM 참고, PrivilegeGate 컴포넌트 + prebuild 스크립트로 권한 동기화", tags: ["보안", "RBAC"], intensity: 4, company: "futurism" },
  { id: "w-2505-2", month: "2025-05", category: "work", title: "백엔드 CI/CD 파이프라인", description: "GitHub Actions + AWS Elastic Beanstalk dev/prod 배포 자동화", tags: ["DevOps", "CI/CD"], intensity: 3, company: "futurism" },
  { id: "g-2505-1", month: "2025-05", category: "growth", title: "백엔드 영역 확장", description: "FastAPI, repository 패턴으로 백엔드 API 직접 수정", tags: ["백엔드", "Python"], intensity: 3, company: "futurism" },

  // 2025-06
  { id: "w-2506-1", month: "2025-06", category: "work", title: "월간 리포트 자동화", description: "리포트 생성시간 480분→2분, 고객 응대 30건→12건으로 혁신", metrics: { before: "480분", after: "2분", improvement: "99.6%↓" }, tags: ["자동화", "임팩트"], intensity: 4, company: "futurism" },
  { id: "p-2506-1", month: "2025-06", category: "people", title: "동료 야근 경감", description: "리포트 자동화로 동료들의 반복 업무와 고객 응대 부담 해소", tags: ["동료", "자동화"], intensity: 4, company: "futurism" },
  { id: "g-2506-1", month: "2025-06", category: "growth", title: "이직 결심과 4곳 합격", description: "'기술보다 고객 문제 해결'이라는 방향성 확인, 4곳 동시 합격", tags: ["커리어", "전환"], intensity: 4, company: "futurism" },

  // === 오픈닥터 (2025.07 ~ 현재) ===
  // 2025-07
  { id: "w-2507-1", month: "2025-07", category: "work", title: "오픈닥터 온보딩", description: "메디컬 부동산 플랫폼, Flutter-web + Next.js 기술 파악", tags: ["온보딩"], intensity: 2, company: "opendoctor" },
  { id: "g-2507-1", month: "2025-07", category: "growth", title: "새로운 도전 시작", description: "더 큰 기여를 위해 오픈닥터 선택, 2주 집중 온보딩", tags: ["커리어"], intensity: 3, company: "opendoctor" },

  // 2025-08
  { id: "w-2508-1", month: "2025-08", category: "work", title: "Flutter→Next.js 마이그레이션 설계", description: "PostMessage 기반 iframe 아키텍처 설계 및 구현 시작", tags: ["마이그레이션", "아키텍처"], intensity: 3, company: "opendoctor" },
  { id: "p-2508-1", month: "2025-08", category: "people", title: "Git 워크플로우 세션 공유", description: "3주간 팀원들에게 Git 원리/전략 교육 세션 진행", tags: ["교육", "Git"], intensity: 3, company: "opendoctor" },

  // 2025-09
  { id: "w-2509-1", month: "2025-09", category: "work", title: "개발 스펙 회의 도입", description: "이슈 트리 분석 기반 일정 예측 개선, 개발 스펙 회의 제안", tags: ["프로세스"], intensity: 2, company: "opendoctor" },
  { id: "p-2509-1", month: "2025-09", category: "people", title: "QA 프로세스 혁신", description: "Amplify Preview 자동화, 작은 단위 공유 문화 정착", tags: ["QA", "프로세스"], intensity: 3, company: "opendoctor" },

  // 2025-10
  { id: "w-2510-1", month: "2025-10", category: "work", title: "OPN 디자인 시스템 시작", description: "Storybook 기반 디자인 시스템 구축, 주간 QA 미팅 프로세스 설계", tags: ["디자인시스템", "Storybook"], intensity: 3, company: "opendoctor" },
  { id: "p-2510-1", month: "2025-10", category: "people", title: "CSS 피드백 세션", description: "Continue/Stop/Start 팀 회고, 31개 불편사항 수집 및 개선 제안", tags: ["피드백", "팀문화"], intensity: 3, company: "opendoctor" },

  // 2025-11
  { id: "w-2511-1", month: "2025-11", category: "work", title: "SEO 노출 2.8배, 클릭 7.5배 달성", description: "Next.js 마이그레이션으로 SEO 임팩트 증명", metrics: { before: "노출 1,300 / 클릭 10", after: "노출 2,000 / 클릭 25", improvement: "2.8x / 7.5x" }, tags: ["SEO", "마이그레이션"], intensity: 4, company: "opendoctor" },
  { id: "g-2511-1", month: "2025-11", category: "growth", title: "Amplify vs Vercel 기술 비교", description: "근거 있는 기술 제안 능력 성장", tags: ["기술분석"], intensity: 2, company: "opendoctor" },

  // 2025-12
  { id: "w-2512-1", month: "2025-12", category: "work", title: "CRM 마이그레이션 진행", description: "구솔루션→신솔루션 전환, 2개월간 32개 기능 배포 시작", tags: ["CRM", "마이그레이션"], intensity: 3, company: "opendoctor" },
  { id: "p-2512-1", month: "2025-12", category: "people", title: "사용성 회의 제안", description: "내부 솔루션 사용성 이슈 31개 수집, 개선 회의 주도", tags: ["UX", "주도"], intensity: 3, company: "opendoctor" },

  // 2026-01
  { id: "w-2601-1", month: "2026-01", category: "work", title: "CRM 마이그레이션 완료", description: "32개 기능 배포 완료, 구솔루션 완전 교체", metrics: { before: "구솔루션", after: "32개 기능 신솔루션", improvement: "100% 전환" }, tags: ["CRM", "완료"], intensity: 4, company: "opendoctor" },
  { id: "w-2601-2", month: "2026-01", category: "work", title: "외주 750만원 작업 직접 구현", description: "랜딩/백엔드/솔루션/어드민 프로토타입 직접 구현", metrics: { before: "외주 750만원", after: "직접 구현", improvement: "비용 절감" }, tags: ["프로토타입", "오너십"], intensity: 4, company: "opendoctor" },
  { id: "p-2601-1", month: "2026-01", category: "people", title: "내부 AI 스터디 그룹", description: "사내 AI 학습 이니셔티브 참여 및 지식 공유", tags: ["AI", "스터디"], intensity: 2, company: "opendoctor" },
  { id: "g-2601-1", month: "2026-01", category: "growth", title: "Claude Code 도입", description: "AI 도구 도입으로 예상 10일→5일 작업 단축", metrics: { before: "10일", after: "5일", improvement: "50%↓" }, tags: ["AI", "생산성"], intensity: 3, company: "opendoctor" },

  // 2026-02
  { id: "w-2602-1", month: "2026-02", category: "work", title: "마이그레이션 비즈니스 임팩트 증명", description: "Lighthouse, 번들 사이즈, SEO 지표로 성과 정량화", tags: ["성과", "데이터"], intensity: 3, company: "opendoctor" },
  { id: "g-2602-1", month: "2026-02", category: "growth", title: "보안 학습 시작", description: "OWASP Top 10, XSS/CSRF/OAuth 보안 코딩 학습", tags: ["보안", "학습"], intensity: 2, company: "opendoctor" },

  // 2026-03
  { id: "w-2603-1", month: "2026-03", category: "work", title: "디자인 시스템 고도화", description: "Storybook 컴포넌트 확장, 스프린트당 2+ 컴포넌트", tags: ["디자인시스템"], intensity: 2, company: "opendoctor" },
  { id: "g-2603-1", month: "2026-03", category: "growth", title: "기여 대시보드 구상", description: "개인 브랜딩과 셀프 리뷰를 위한 기여 시각화 프로젝트 기획", tags: ["브랜딩"], intensity: 2, company: "opendoctor" },
  { id: "p-2603-1", month: "2026-03", category: "people", title: "팀 기술 세미나 준비", description: "분기별 기술 공유 문화 구축을 위한 세미나 기획", tags: ["세미나", "문화"], intensity: 2, company: "opendoctor" },
];

// 타임라인 마일스톤
export const milestones: Milestone[] = [
  { date: "2022-03", title: "프로그래밍의 길 발견", description: "영문학과 재학 중 기도를 통해 개발자라는 진로 확정", type: "breakthrough" },
  { date: "2022-06", title: "부트캠프 수료", description: "3개월 집중 코스 수료, 개발 기초 다짐", type: "achievement" },
  { date: "2022-09", title: "서류 200곳 지원 시작", description: "1년 9개월간의 취업 광야기 시작", type: "struggle" },
  { date: "2023-06", title: "게임 스타트업 수습 탈락", description: "3개월 수습 후 탈락, 좌절 속에서도 포기하지 않음", type: "struggle" },
  { date: "2024-01", title: "멘토를 만나다", description: "블로그에 '멘토를 구합니다' → 라인 8년차 개발자가 멘토로", type: "breakthrough" },
  { date: "2024-06", title: "퓨쳐리즘랩스 입사", description: "링크드인 통해 4곳 면접 → 첫 입사, 프론트엔드 1인 개발자", type: "achievement" },
  { date: "2025-01", title: "LCP 50% 단축", description: "항해 플러스에서 배운 성능 최적화를 실무에 바로 적용", type: "achievement" },
  { date: "2025-05", title: "RBAC + CI/CD 구축", description: "보안 시스템과 배포 파이프라인을 혼자 설계하고 구축", type: "achievement" },
  { date: "2025-06", title: "리포트 자동화 혁신", description: "480분→2분, 동료의 야근을 줄이고 싶었던 마음에서 시작", type: "achievement" },
  { date: "2025-07", title: "오픈닥터로 이직", description: "더 큰 기여를 위해 새로운 도전, 4곳 합격 중 선택", type: "breakthrough" },
  { date: "2025-11", title: "SEO 7.5배 클릭 증가", description: "Flutter→Next.js 마이그레이션의 비즈니스 임팩트 증명", type: "achievement" },
  { date: "2026-01", title: "CRM 32개 기능 완성", description: "2개월간 구솔루션 완전 교체, 750만원 외주 대체", type: "achievement" },
];

// 스킬 레이더 데이터 (1~5점 기준)
// 1: 학습 중 | 2: 실무 적용, 가이드 필요 | 3: 독립 설계/구현 | 4: 팀 영향 (교육, 프로세스) | 5: 조직 임팩트
export const skillRadar: SkillData[] = [
  { axis: "Frontend", value: 3, rationale: [
    { text: "React/Next.js 마이그레이션 주도", company: "opendoctor" },
    { text: "LCP 50% 단축", company: "futurism" },
    { text: "Storybook 기반 디자인 시스템 구축", company: "opendoctor" },
  ]},
  { axis: "Backend", value: 2, rationale: [
    { text: "FastAPI 수정 경험", company: "futurism" },
    { text: "Repository 패턴 적용", company: "futurism" },
  ]},
  { axis: "DevOps", value: 1, rationale: [
    { text: "GitHub Actions CI/CD 구축", company: "futurism" },
    { text: "AWS Elastic Beanstalk 배포 경험", company: "futurism" },
  ]},
  { axis: "소통/문서화", value: 3, rationale: [
    { text: "Git 교육 세션 3주 진행", company: "opendoctor" },
    { text: "QA 프로세스 혁신", company: "opendoctor" },
    { text: "사용성 회의 주도", company: "opendoctor" },
  ]},
  { axis: "프로덕트 사고", value: 2, rationale: [
    { text: "리포트 자동화 480분→2분", company: "futurism" },
    { text: "SEO 클릭 7.5배 증가 증명", company: "opendoctor" },
  ]},
  { axis: "보안", value: 1, rationale: [
    { text: "RBAC 권한 시스템 구축", company: "futurism" },
    { text: "OWASP Top 10 학습 중", company: "personal" },
  ]},
];

// 핵심 기여 카드
export const featuredContributions = [
  {
    title: "리포트 자동화",
    before: "480분",
    after: "2분",
    improvement: "99.6%↓",
    description: "동료의 야근을 줄이고 싶었던 마음에서 시작된 자동화",
    category: "work" as const,
    company: "futurism" as const,
  },
  {
    title: "SEO 임팩트",
    before: "클릭 10회",
    after: "클릭 75회",
    improvement: "7.5x↑",
    description: "Flutter→Next.js 마이그레이션으로 비즈니스 가치 증명",
    category: "work" as const,
    company: "opendoctor" as const,
  },
  {
    title: "Git 교육 세션",
    before: "팀 Git 이해도 낮음",
    after: "3주 교육 완료",
    improvement: "팀 역량↑",
    description: "동료들의 Git 워크플로우 이해를 위해 자발적으로 세션 진행",
    category: "people" as const,
    company: "opendoctor" as const,
  },
  {
    title: "CRM 완전 교체",
    before: "구솔루션",
    after: "32개 기능 신규",
    improvement: "100% 전환",
    description: "2개월간 집중 개발로 레거시 완전 교체 + 외주 750만원 절감",
    category: "work" as const,
    company: "opendoctor" as const,
  },
];

// 히트맵용: 월별 카테고리별 intensity 계산
export function getHeatmapData() {
  const categories = ["work", "people", "growth"] as const;
  return months.map((month) => {
    const row: Record<string, number> = { month: 0 };
    categories.forEach((cat) => {
      const items = contributions.filter(
        (c) => c.month === month && c.category === cat
      );
      const maxIntensity = items.length > 0
        ? Math.max(...items.map((i) => i.intensity))
        : 0;
      row[cat] = maxIntensity;
    });
    return { month, ...row };
  });
}

// 월별 기여 목록
export function getContributionsByMonth(month: string) {
  return contributions.filter((c) => c.month === month);
}
