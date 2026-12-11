// profile.json 하나가 사이트 전체의 원본 데이터입니다.
// 여기서는 화면에 내보내기 전에 renderRules(빈 값 숨김, 미공개 수치 숨김 등)를 적용합니다.
import raw from '../data/profile.json';

type Json = any;
const data: Json = raw;

const rules = data.site?.renderRules ?? {};

/** null·빈 문자열·빈 배열이면 true */
export const isEmpty = (v: unknown) =>
  v === null || v === undefined || v === '' || (Array.isArray(v) && v.length === 0);

/** "2025-04" → "2025.04" */
export const ym = (v?: string | null) => (v ? v.replace('-', '.').slice(0, 7) : '');

export const period = (start?: string | null, end?: string | null) => {
  if (!start && !end) return '';
  return `${ym(start)} – ${end ? ym(end) : ''}`.trim();
};

/** 회사 관련 정량 수치는 공개 승인 전까지 숨깁니다. */
export const canPublishDetails = (item: Json) =>
  !item?.publicationReviewRequired || item?.publicationApproved === true;

export const STATUS: Record<string, { label: string; live: boolean }> = {
  experimental: { label: '실험 중', live: true },
  in_progress: { label: '진행 중', live: true },
  professional_completed: { label: '실무 완료', live: false },
  completed: { label: '완료', live: false },
  planned: { label: '계획', live: false },
};

export const CATEGORY_KO: Record<string, string> = {
  'Control & Optimization': '제어 · 최적화',
  'Robotics Software': '로봇 소프트웨어',
  'Robot Manipulation': '로봇 매니퓰레이션',
  'Data Science & Engineering': '데이터 사이언스 · 엔지니어링',
  'Natural Language Processing': '자연어 처리 · AI',
};

export const SKILL_LEVEL: Record<string, { label: string; dots: number }> = {
  professional_experience: { label: '실무 경험', dots: 3 },
  practical_experience: { label: '실습 경험', dots: 2 },
  hands_on_learning: { label: '학습 중', dots: 1 },
  learning: { label: '학습 중', dots: 1 },
};

export const SKILL_CATEGORY_KO: Record<string, string> = {
  'Programming & Data': '프로그래밍 · 데이터',
  'Data & AI Applications': '데이터 · AI 애플리케이션',
  'API Development': 'API 개발',
  'Robotics Middleware': '로보틱스 미들웨어',
  'Control & Optimization': '제어 · 최적화',
  Simulation: '시뮬레이션',
  'Systems Programming': '시스템 프로그래밍',
};

export const profile = data.profile;
export const updatedAt = ym(data.updatedAt?.slice(0, 7)) + (data.updatedAt ? '.' + data.updatedAt.slice(8, 10) : '');

/** 공개 링크만 (null 제외) */
export const links = Object.fromEntries(
  Object.entries(profile.links ?? {}).filter(([, v]) => !(rules.hideUnpublishedLinks && isEmpty(v))),
) as Record<string, string>;

export const projects: Json[] = [...data.projects]
  .sort((a, b) => (a.order ?? 99) - (b.order ?? 99))
  .map((p) => ({
    ...p,
    metrics: canPublishDetails(p) ? p.metrics ?? [] : [],
    status: STATUS[p.status] ?? { label: p.status, live: false },
    categoryKo: CATEGORY_KO[p.category] ?? p.category,
    periodText: period(p.period?.start, p.period?.end),
  }));

export const experience: Json[] = data.experience.map((e: Json) => ({
  ...e,
  achievements: canPublishDetails(e) ? e.achievements ?? [] : [],
  periodText: period(e.startDate, e.endDate),
}));

export const training: Json[] = data.training ?? [];
export const teaching: Json = {
  ...data.teaching,
  engagements: (data.teaching?.engagements ?? []).filter(canPublishDetails),
};
export const education: Json[] = data.education ?? [];
/** 어학 점수: profile.json → languages: [{ name, score, issuedAt, issuer? }] (최신순) */
export const languages: Json[] = [...(data.languages ?? [])].sort((a, b) => String(b.issuedAt ?? '').localeCompare(String(a.issuedAt ?? '')));
export const certifications: Json[] = [...(data.certifications ?? [])].sort((a, b) =>
  b.issuedAt.localeCompare(a.issuedAt),
);
export const awards: Json[] = data.awards ?? [];
export const skills: Json[] = data.skills.map((s: Json) => ({
  ...s,
  categoryKo: SKILL_CATEGORY_KO[s.category] ?? s.category,
  level: SKILL_LEVEL[s.level] ?? { label: s.level, dots: 1 },
}));

/** status가 planned이거나 url이 없는 노트는 숨김 */
export const notes: Json[] = (data.technicalNotes ?? []).filter(
  (n: Json) => !(rules.hidePlannedNotes && (n.status === 'planned' || isEmpty(n.url))),
);

export const projectHref = (id: string) => `/projects/${id}/`;
