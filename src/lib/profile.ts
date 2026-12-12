// profile.json 하나가 사이트 전체의 원본 데이터입니다.
// 여기서는 화면에 내보내기 전에 빈 링크를 걸러 냅니다.
import raw from '../data/profile.json';

type Json = any;
const data: Json = raw;

/** null·빈 문자열·빈 배열이면 true */
export const isEmpty = (v: unknown) =>
  v === null || v === undefined || v === '' || (Array.isArray(v) && v.length === 0);

/** "2025-04" → "2025.04" */
export const ym = (v?: string | null) => (v ? v.replace('-', '.').slice(0, 7) : '');

export const period = (start?: string | null, end?: string | null) => {
  if (!start && !end) return '';
  return `${ym(start)} – ${end ? ym(end) : ''}`.trim();
};

export const CATEGORY_KO: Record<string, string> = {
  'Control & Optimization': '제어 · 최적화',
  'Robotics Software': '로봇 소프트웨어',
  'Robot Manipulation': '로봇 매니퓰레이션',
  'Data Science & Engineering': '데이터 사이언스 · 엔지니어링',
  'Natural Language Processing': '자연어 처리 · AI',
};

export const profile = data.profile;

/** 공개 링크만 (null 제외) */
export const links = Object.fromEntries(
  Object.entries(profile.links ?? {}).filter(([, v]) => !isEmpty(v)),
) as Record<string, string>;

export const projects: Json[] = [...data.projects]
  .sort((a, b) => (a.order ?? 99) - (b.order ?? 99))
  .map((p) => ({
    ...p,
    categoryKo: CATEGORY_KO[p.category] ?? p.category,
    periodText: period(p.period?.start, p.period?.end),
  }));

export const experience: Json[] = data.experience.map((e: Json) => ({
  ...e,
  achievements: e.achievements ?? [],
  periodText: period(e.startDate, e.endDate),
}));

export const training: Json[] = data.training ?? [];
export const education: Json[] = data.education ?? [];
/** 어학 점수: profile.json → languages: [{ name, score, issuedAt, issuer? }] (최신순) */
export const languages: Json[] = [...(data.languages ?? [])].sort((a, b) => String(b.issuedAt ?? '').localeCompare(String(a.issuedAt ?? '')));
export const certifications: Json[] = [...(data.certifications ?? [])].sort((a, b) =>
  b.issuedAt.localeCompare(a.issuedAt),
);
export const projectHref = (id: string) => `/projects/${id}/`;
