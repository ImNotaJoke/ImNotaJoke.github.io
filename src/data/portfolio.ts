import type { SkillIconId } from "../components/TechIcon";

export type BilingualList = {
  fr: string[];
  en: string[];
};

export interface HardSkill {
  id: string;
  name: string;
  icon: SkillIconId;
  shortKey: string;
  descKey: string;
}

export interface SoftSkill {
  id: string;
  icon: SkillIconId;
  titleKey: string;
  shortKey: string;
  descKey: string;
}

export interface AiPillar {
  id: string;
  index: string;
  titleKey: string;
  descKey: string;
  tags: BilingualList;
}

export interface ProjectCase {
  id: string;
  index: string;
  year: string;
  categoryKey: string;
  titleKey: string;
  summaryKey: string;
  contextKey: string;
  roleKey: string;
  outcomeKey: string;
  reflectionKey: string;
  stack: BilingualList;
  externalUrl?: string;
}

export interface TimelineEntry {
  id: string;
  periodKey: string;
  typeKey: string;
  titleKey: string;
  orgKey: string;
  summaryKey: string;
  detailsKey?: string;
  tags?: BilingualList;
}

export const PROFILE = {
  fullName: "Sulivan Cerdan",
  email: "sulicerce@gmail.com",
  githubUsername: "ImNotaJoke",
  githubUrl: "https://github.com/ImNotaJoke",
  linkedinUrl: "https://www.linkedin.com/in/sulivan-cerdan-588b6238a/",
  cvPath: "/res/RechercheDeStageInformatique.pdf",
  photoPath: "/img/photo.jpg",
  formspreeEndpoint: "https://formspree.io/f/mrbonqdp",
  domain: "sulivanportefolio.live",
  lensUrl: "https://lens.suliverse.fr",
} as const;

export const HARD_SKILLS: HardSkill[] = [
  {
    id: "java",
    name: "Java",
    icon: "java",
    shortKey: "hs_java_short",
    descKey: "hs_java_desc",
  },
  {
    id: "javascript",
    name: "JavaScript",
    icon: "javascript",
    shortKey: "hs_js_short",
    descKey: "hs_js_desc",
  },
  {
    id: "typescript",
    name: "TypeScript",
    icon: "typescript",
    shortKey: "hs_ts_short",
    descKey: "hs_ts_desc",
  },
  {
    id: "react",
    name: "React",
    icon: "react",
    shortKey: "hs_react_short",
    descKey: "hs_react_desc",
  },
  {
    id: "nodejs",
    name: "Node.js",
    icon: "nodejs",
    shortKey: "hs_node_short",
    descKey: "hs_node_desc",
  },
  {
    id: "html",
    name: "HTML5",
    icon: "html",
    shortKey: "hs_html_short",
    descKey: "hs_html_desc",
  },
  {
    id: "css",
    name: "CSS3",
    icon: "css",
    shortKey: "hs_css_short",
    descKey: "hs_css_desc",
  },
  {
    id: "sql",
    name: "SQL",
    icon: "sql",
    shortKey: "hs_sql_short",
    descKey: "hs_sql_desc",
  },
  {
    id: "docker",
    name: "Docker",
    icon: "docker",
    shortKey: "hs_docker_short",
    descKey: "hs_docker_desc",
  },
  {
    id: "linux",
    name: "Linux",
    icon: "linux",
    shortKey: "hs_linux_short",
    descKey: "hs_linux_desc",
  },
  {
    id: "bash",
    name: "Bash",
    icon: "bash",
    shortKey: "hs_bash_short",
    descKey: "hs_bash_desc",
  },
  {
    id: "n8n",
    name: "n8n",
    icon: "n8n",
    shortKey: "hs_n8n_short",
    descKey: "hs_n8n_desc",
  },
  {
    id: "git",
    name: "Git",
    icon: "git",
    shortKey: "hs_git_short",
    descKey: "hs_git_desc",
  },
  {
    id: "github",
    name: "GitHub / GitLab",
    icon: "github",
    shortKey: "hs_github_short",
    descKey: "hs_github_desc",
  },
];

export const SOFT_SKILLS: SoftSkill[] = [
  {
    id: "communication",
    icon: "soft_communication",
    titleKey: "ss_1_title",
    shortKey: "ss_1_short",
    descKey: "ss_1_desc",
  },
  {
    id: "patience",
    icon: "soft_patience",
    titleKey: "ss_2_title",
    shortKey: "ss_2_short",
    descKey: "ss_2_desc",
  },
  {
    id: "listening",
    icon: "soft_listening",
    titleKey: "ss_3_title",
    shortKey: "ss_3_short",
    descKey: "ss_3_desc",
  },
  {
    id: "teamwork",
    icon: "soft_teamwork",
    titleKey: "ss_4_title",
    shortKey: "ss_4_short",
    descKey: "ss_4_desc",
  },
  {
    id: "autonomy",
    icon: "soft_autonomy",
    titleKey: "ss_5_title",
    shortKey: "ss_5_short",
    descKey: "ss_5_desc",
  },
  {
    id: "curiosity",
    icon: "soft_curiosity",
    titleKey: "ss_6_title",
    shortKey: "ss_6_short",
    descKey: "ss_6_desc",
  },
];

export const AI_PILLARS: AiPillar[] = [
  {
    id: "dev-workflows",
    index: "01",
    titleKey: "ai_pillar_1_title",
    descKey: "ai_pillar_1_desc",
    tags: {
      fr: ["Revue critique", "Diagnostic", "Typage strict", "Documentation"],
      en: ["Critical review", "Debugging", "Strict typing", "Documentation"],
    },
  },
  {
    id: "automation-n8n",
    index: "02",
    titleKey: "ai_pillar_2_title",
    descKey: "ai_pillar_2_desc",
    tags: {
      fr: ["n8n", "Node.js", "Webhooks", "Flux SQL"],
      en: ["n8n", "Node.js", "Webhooks", "SQL pipelines"],
    },
  },
  {
    id: "api-integration",
    index: "03",
    titleKey: "ai_pillar_3_title",
    descKey: "ai_pillar_3_desc",
    tags: {
      fr: ["API REST", "Schémas JSON", "Gestion d'erreurs"],
      en: ["REST APIs", "JSON schemas", "Error handling"],
    },
  },
  {
    id: "engineering-hygiene",
    index: "04",
    titleKey: "ai_pillar_4_title",
    descKey: "ai_pillar_4_desc",
    tags: {
      fr: ["Validation humaine", "Confidentialité RGPD", "Maintenabilité"],
      en: ["Human validation", "GDPR privacy", "Maintainability"],
    },
  },
];

export const FEATURED_PROJECTS: ProjectCase[] = [
  {
    id: "lens-suliverse",
    index: "01",
    year: "2026",
    categoryKey: "project_4_category",
    titleKey: "project_4_title",
    summaryKey: "project_4_summary",
    contextKey: "project_4_context",
    roleKey: "project_4_role",
    outcomeKey: "project_4_result",
    reflectionKey: "project_4_reflection",
    stack: {
      fr: ["Google Drive API", "Vite", "JavaScript / TypeScript", "HTML5 (<dialog>)", "CSS3 Masonry"],
      en: ["Google Drive API", "Vite", "JavaScript / TypeScript", "HTML5 (<dialog>)", "CSS3 Masonry"],
    },
    externalUrl: "https://lens.suliverse.fr",
  },
  {
    id: "militzer-munch",
    index: "02",
    year: "2026",
    categoryKey: "project_3_category",
    titleKey: "project_3_title",
    summaryKey: "project_3_summary",
    contextKey: "project_3_context",
    roleKey: "project_3_role",
    outcomeKey: "project_3_result",
    reflectionKey: "project_3_reflection",
    stack: {
      fr: ["Node.js", "JavaScript", "Docker", "n8n", "SQL", "GitLab"],
      en: ["Node.js", "JavaScript", "Docker", "n8n", "SQL", "GitLab"],
    },
  },
  {
    id: "nuit-info",
    index: "03",
    year: "2025",
    categoryKey: "project_2_category",
    titleKey: "project_2_title",
    summaryKey: "project_2_summary",
    contextKey: "project_2_context",
    roleKey: "project_2_role",
    outcomeKey: "project_2_result",
    reflectionKey: "project_2_reflection",
    stack: {
      fr: ["JavaScript", "HTML5", "CSS3", "GitHub Pages"],
      en: ["JavaScript", "HTML5", "CSS3", "GitHub Pages"],
    },
    externalUrl: "https://ndi-2025-bonne-bouffe.github.io/ndi2025/",
  },
  {
    id: "sae-rdb",
    index: "04",
    year: "2024",
    categoryKey: "project_1_category",
    titleKey: "project_1_title",
    summaryKey: "project_1_summary",
    contextKey: "project_1_context",
    roleKey: "project_1_role",
    outcomeKey: "project_1_result",
    reflectionKey: "project_1_reflection",
    stack: {
      fr: ["HTML5 sémantique", "CSS3 Responsive", "Git"],
      en: ["Semantic HTML5", "Responsive CSS3", "Git"],
    },
    externalUrl: "https://x86ethan.github.io/SAE-RdB-Website/",
  },
];

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: "internship-mm",
    periodKey: "pro_exp_year",
    typeKey: "timeline_type_internship",
    titleKey: "pro_exp_role",
    orgKey: "pro_exp_company",
    summaryKey: "pro_exp_description",
    detailsKey: "pro_exp_details",
    tags: {
      fr: ["JavaScript", "Node.js", "Docker", "n8n", "SQL", "GitLab"],
      en: ["JavaScript", "Node.js", "Docker", "n8n", "SQL", "GitLab"],
    },
  },
  {
    id: "but-s3-s4",
    periodKey: "timeline_year2_year",
    typeKey: "timeline_type_education",
    titleKey: "timeline_year2_title",
    orgKey: "timeline_but_org",
    summaryKey: "timeline_year2_courses",
    detailsKey: "timeline_year2_reflection",
    tags: {
      fr: ["Java & Design Patterns", "Node.js / Vite", "SQL", "Linux"],
      en: ["Java & Design Patterns", "Node.js / Vite", "SQL", "Linux"],
    },
  },
  {
    id: "but-s1-s2",
    periodKey: "timeline_year1_year",
    typeKey: "timeline_type_education",
    titleKey: "timeline_year1_title",
    orgKey: "timeline_but_org",
    summaryKey: "timeline_year1_courses",
    detailsKey: "timeline_year1_reflection",
    tags: {
      fr: ["Algorithmique", "Java / JavaFX", "HTML / CSS", "Systèmes & Réseaux"],
      en: ["Algorithms", "Java / JavaFX", "HTML / CSS", "Systems & Networks"],
    },
  },
  {
    id: "bac-sti2d",
    periodKey: "timeline_item2_year",
    typeKey: "timeline_type_diploma",
    titleKey: "timeline_item2_p",
    orgKey: "timeline_bac_org",
    summaryKey: "timeline_bac_summary",
  },
];
