import { personalInfo, projects, experiences } from "../data/portfolio";

export const SITE_URL = "https://mandarvyas.vercel.app";

export const DEFAULT_TITLE = "Mandar Vyas | React Native & Mobile Engineer";

export const DEFAULT_DESCRIPTION =
  "Senior React Native engineer (Dream11, Superhealth). Mobile apps at scale, motion UI labs, TypeScript, Reanimated, Expo.";

/** SEO-friendly slug → project id */
export const PROJECT_SLUG_TO_ID: Record<string, string> = {
  linkdoctor: "deep-link-doctor",
  motionspot: "animate-spotlight-showcase",
  statelab: "transition-trail-explorer",
};

export function resolveProjectId(slugOrId: string): string | undefined {
  if (PROJECT_SLUG_TO_ID[slugOrId]) return PROJECT_SLUG_TO_ID[slugOrId];
  return projects.find((p) => p.id === slugOrId)?.id;
}

export function projectPath(id: string): string {
  const slug = Object.entries(PROJECT_SLUG_TO_ID).find(([, v]) => v === id)?.[0];
  return slug ? `/projects/${slug}` : `/work/${id}`;
}

export { personalInfo, projects, experiences };