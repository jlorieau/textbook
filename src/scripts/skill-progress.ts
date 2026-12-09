// src/scripts/skill-progress.ts
// Browser-side skill progress, read from the chapter checkmarks in localStorage.

import { SKILLS, skillStatus, type Skill, type SkillStatus } from '../data/skills';

export function watched(slug: string): boolean {
  return localStorage.getItem(`qp_watched_${slug}`) === 'true';
}

export function statusOf(skill: Skill): SkillStatus {
  return skillStatus(skill, watched);
}

export function allStatuses(): Map<string, SkillStatus> {
  return new Map(SKILLS.map((s) => [s.id, statusOf(s)]));
}

/** Paint every element carrying data-skill-id with its current status. */
export function paintSkillStates(root: ParentNode = document): Map<string, SkillStatus> {
  const statuses = allStatuses();
  root.querySelectorAll<HTMLElement>('[data-skill-id]').forEach((el) => {
    const status = statuses.get(el.dataset.skillId!);
    if (status) el.dataset.status = status;
  });
  return statuses;
}

/** Call `fn` now and whenever a chapter is marked or unmarked. */
export function onProgress(fn: (detail?: { slug?: string; isCompleted?: boolean }) => void): void {
  fn();
  window.addEventListener('qp:progress-update', (e) => fn((e as CustomEvent).detail));
  // Another tab changed progress.
  window.addEventListener('storage', (e) => {
    if (e.key?.startsWith('qp_watched_')) fn();
  });
}
