// 프로젝트 상세 페이지의 "깊은 내용"(문제 정의, 그림, 실험 기록)은 MDX로 씁니다.
// 파일 이름은 profile.json의 project id와 같아야 합니다. 예: multi-robot-mpc.mdx
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projects' }),
  schema: z.object({
    /** true면 아래쪽 수치 카드와 '한 일 / 확인한 것' 칸을 숨김 (본문 위쪽에 이미 있을 때) */
    compact: z.boolean().default(false),
    /** 남은 과제 아래에 표시할 다음 계획. 비워 두면 숨김 */
    next: z.array(z.string()).default([]),
    /** 실험 기록: 파일에는 오래된 순으로 쓰면, 화면에는 최신이 위로 표시됩니다 */
    log: z
      .array(
        z.object({
          date: z.string().optional(),
          title: z.string(),
          body: z.string().optional(),
        }),
      )
      .default([]),
  }),
});

export const collections = { projects };
