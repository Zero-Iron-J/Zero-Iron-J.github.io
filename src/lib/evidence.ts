// 공개용 증빙 데이터. 비공개 마스터 아카이브(career-archive)는 레포에 넣지 않고,
// 공개해도 되는 기록과 링크만 src/data/evidence.json에 골라 담습니다.
import raw from '../data/evidence.json';

type Json = any;
const data: Json = raw;

export type Source = {
  id: string; publisher: string; title: string; url: string;
  level: 'direct' | 'context'; levelLabel: string; date: string | null; checkedAt: string; scope: string;
};

export const sources: Record<string, Source> = Object.fromEntries(
  Object.entries(data.sources).map(([id, s]: [string, any]) => [id, { id, ...s, levelLabel: data.levels[s.level] }]),
);

export const getSources = (ids: string[] = []) => ids.map((id) => sources[id]).filter(Boolean);

export const records: Json[] = data.records.map((r: Json) => ({ ...r, sourceList: getSources(r.sources) }));
export const talks = records.filter((r) => r.group === 'talk');
export const courses = records.filter((r) => r.group === 'course');
export const record = (id: string) => records.find((r) => r.id === id);

export const bioListed = { ...data.bioListed, sourceList: getSources(data.bioListed.sources) };
export const courseTotals = data.courseTotals;
export const levels = data.levels as Record<string, string>;
export const levelHelp = data.levelHelp as Record<string, string>;
export const checkedAt = (data.checkedAt as string).replaceAll('-', '.');
export const directCount = Object.values(sources).filter((s) => s.level === 'direct').length;
