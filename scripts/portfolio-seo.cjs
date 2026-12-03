"use strict";

/**
 * SEO snapshot — keep in sync with src/data/portfolio.ts (featured work + personalInfo).
 */

const SITE_URL = "https://mandarvyas.vercel.app";

const person = {
  name: "Mandar Vyas",
  title: "Senior Mobile Engineer",
  jobTitle: "Senior Mobile Engineer",
  taglineTitle: "Mandar Vyas | React Native & Mobile Engineer",
  summary:
    "React Native engineer shipping mobile apps at Dream11 and Superhealth. Web labs for motion, gestures, and state-driven UI.",
  metaDescription:
    "Senior React Native engineer (Dream11, Superhealth). Mobile apps at scale, motion UI labs, TypeScript, Reanimated, Expo.",
  email: "mandar.vyas20@gmail.com",
  resumePath: "/resume/mandar-vyas-resume.pdf",
  linkedin: "https://www.linkedin.com/in/mandar-vyas/",
  github: "https://github.com/keeplay20",
  location: "Bangalore, India",
  worksFor: { name: "Superhealth", type: "Organization" },
};

/** Public slug → portfolio project id (src/data/portfolio.ts) */
const projectSlugs = {
  linkdoctor: "deep-link-doctor",
  motionspot: "animate-spotlight-showcase",
  statelab: "transition-trail-explorer",
};

const featuredProjects = [
  {
    id: "deep-link-doctor",
    slug: "linkdoctor",
    name: "Deep Link Doctor",
    tagline: "Why your links open the website, not the app",
    live: "https://deep-link-doctor.vercel.app",
  },
  {
    id: "animate-spotlight-showcase",
    slug: "motionspot",
    name: "Animate Spotlight Showcase",
    tagline: "Thirty-nine motions, one playground",
    live: "https://animate-spotlight-showcase.vercel.app/",
  },
  {
    id: "transition-trail-explorer",
    slug: "statelab",
    name: "Transition Trail Explorer",
    tagline: "Fetch lifecycle, made tangible",
    live: "https://transition-trail-explorer.vercel.app/",
  },
];

const experienceBullets = [
  "Superhealth — Senior Mobile Engineer: hospital super-app, Expo Router, SDUI.",
  "Dream11 — Senior Mobile Engineer: React Native at fantasy sports scale.",
];

const prerenderRoutes = [
  "/",
  "/404",
  "/work",
  "/simple",
  ...featuredProjects.map((p) => `/work/${p.id}`),
  ...featuredProjects.map((p) => `/projects/${p.slug}`),
];

module.exports = {
  SITE_URL,
  person,
  projectSlugs,
  featuredProjects,
  experienceBullets,
  prerenderRoutes,
};