import type { TranslationKey } from "./fr";

export const en: Record<TranslationKey, string> = {
  // Document titles
  title_home: "Sulivan Cerdan — Software Development & Systems",
  title_about: "Background — Sulivan Cerdan",
  title_projects: "Projects & Case Studies — Sulivan Cerdan",
  title_contact: "Contact — Sulivan Cerdan",
  title_legal: "Legal Notice — Sulivan Cerdan",
  title_privacy: "Privacy Policy — Sulivan Cerdan",

  // Header & Navigation
  brand_role: "CS Undergraduate · Lille",
  nav_home: "Home",
  nav_about: "About",
  nav_projects: "Projects",
  nav_contact: "Contact",
  nav_cv_short: "Resume (PDF)",
  nav_cv_download: "Download Resume (PDF)",
  nav_menu_open: "Open navigation menu",
  nav_menu_close: "Close navigation menu",
  theme_switch_to_dark: "Switch to dark theme",
  theme_switch_to_light: "Switch to light theme",
  lang_switch_label: "Switch website language",

  // Home — Hero
  hero_status: "Available from mid-March 2027 · 12 to 16-week internship",
  hero_title: "Software development, systems, and automation.",
  hero_lead:
    "I am Sulivan Cerdan, a Computer Science undergraduate (BUT Informatique) based in the Lille metropolitan area. I build maintainable web applications, containerized internal tools, and reliable automation workflows — focusing on readable code and understated interfaces.",
  hero_cta_projects: "View selected work",
  hero_cta_contact: "Get in touch",
  hero_meta_location_label: "Location",
  hero_meta_location_value: "Tourcoing / Lille area & Remote",
  hero_meta_focus_label: "Core stack",
  hero_meta_focus_value: "TypeScript, React, Node.js, Java, Docker, SQL",
  hero_meta_experience_label: "Recent experience",
  hero_meta_experience_value: "IT Software Intern — Militzer & Munch France (2026)",

  // Home — Section 01: Core Stack & Skills
  home_skills_index: "01 / Core Stack",
  home_skills_title: "Technologies & tools",
  home_skills_lead:
    "Technical stack practiced across university coursework, IT internship work, and personal projects.",
  home_skills_all_link: "Explore detailed hard skills & soft skills",

  // Home — Section 02: Selected Work
  home_projects_index: "02 / Selected Work",
  home_projects_title: "Featured projects",
  home_projects_lead:
    "Four distinct contexts: a live personal production site, corporate IT operations, an overnight national hackathon, and academic web engineering.",
  home_projects_all_link: "Read full case studies and repository index",

  // Home & About — Applied AI Section
  ai_section_index: "03 / Engineering & AI",
  ai_section_title: "Pragmatic AI integration",
  ai_section_lead:
    "Approaching AI as a concrete software engineering capability: tooling, workflow orchestration, and controlled API integration.",
  ai_intro_statement:
    "I actively train on integrating and applying AI tools pragmatically across software engineering workflows: assisted development, process automation, and structured API integration.",
  ai_intro_principle:
    "Guiding rule: AI speeds up diagnostics, prototyping, and repetitive data tasks, while software architecture, line-by-line code review, security, and final validation remain strictly under human ownership.",
  ai_pillar_1_title: "Assisted development workflows",
  ai_pillar_1_desc:
    "Structuring repository context, root-cause debugging, critical code review, and drafting documentation or test cases without outsourcing architectural decisions.",
  ai_pillar_2_title: "Workflow automation & orchestration",
  ai_pillar_2_desc:
    "Building automated pipelines with n8n and Node.js connecting webhooks, REST APIs, SQL databases, and automated processing steps for internal tooling.",
  ai_pillar_3_title: "Technical API integration",
  ai_pillar_3_desc:
    "Structured model API calls: scoping system instructions, enforcing strict JSON output schemas, handling network failures, and controlling latency and cost.",
  ai_pillar_4_title: "Engineering rigor, security & GDPR",
  ai_pillar_4_desc:
    "Systematic verification of generated code and strict exclusion of credentials, secrets, or personal data from external prompts in accordance with GDPR rules.",

  // Home — Section 04: GitHub Repositories
  home_repos_index: "04 / Source Code",
  home_repos_title: "Recent GitHub activity",
  home_repos_lead:
    "Latest public repositories updated on GitHub, fetched dynamically with local browser caching.",
  home_repos_profile_link: "View full GitHub profile",

  // Projects & Case Studies
  projects_eyebrow: "Work & Case Studies",
  projects_h1: "Software projects and public repositories.",
  projects_subtitle:
    "Factual overview of my live personal deployments, corporate IT internship work, hackathon participation, and university coursework, followed by my live GitHub index.",
  projects_cases_index: "01 / Case Studies",
  projects_cases_title: "Detailed projects",
  projects_cases_lead:
    "Context, personal scope, delivered outcomes, and technical takeaways for each project.",
  projects_repos_index: "02 / Public Index",
  projects_repos_title: "GitHub repositories",
  projects_repos_lead:
    "Coursework assignments, technical prototypes, and personal repositories tracking my progression across semesters.",

  project_context_label: "Context & scope",
  project_role_label: "Responsibilities",
  project_result_label: "Deliverables & outcomes",
  project_reflection_label: "Technical takeaways",
  project_external_link: "Visit live deployment",

  project_4_category: "Personal Project · Live Site",
  project_4_title: "lens.suliverse.fr — Personal Photography Portfolio",
  project_4_summary:
    "Design and deployment of a custom, tracker-free photography portfolio dynamically powered by the Google Drive API (street, night, wildlife, and macro photography).",
  project_4_context:
    "Self-directed personal project built to publish my photographic series on a dedicated subdomain (lens.suliverse.fr), leveraging Google Drive as a remote headless media backend through its official API.",
  project_4_role:
    "Google Drive API integration to fetch and synchronize photo collections automatically without redeploying code, Vite front-end architecture, desktop Masonry grid and mobile carousel, dynamic theme filters, and a native <dialog> lightbox displaying EXIF metadata.",
  project_4_result:
    "Dynamic gallery managed directly from a Google Drive folder, fast in production, fully keyboard-accessible (skip links, focus management, modal navigation), and free of tracking scripts.",
  project_4_reflection:
    "Hands-on integration of a third-party REST service (Google Drive API: request handling, media stream formatting, progressive image loading, and graceful fallbacks) paired with a clean editorial UI.",

  project_3_category: "Corporate Internship · IT",
  project_3_title: "Internal Tooling & Automation — Militzer & Munch",
  project_3_summary:
    "2.5-month contribution to developing, containerizing, and automating internal business applications within the IT team.",
  project_3_context:
    "Second-year Computer Science internship at Militzer & Munch France (Halluin), working on internal software used in daily operations.",
  project_3_role:
    "Developed and maintained JavaScript / Node.js services, packaged applications with Docker, built n8n automation workflows, and wrote SQL queries.",
  project_3_result:
    "Production-ready deliverables integrated into the existing infrastructure under strict reliability, GitLab versioning, and readability standards.",
  project_3_reflection:
    "Working in production reinforced essential habits: writing code teammates can maintain easily, documenting automated workflows, and testing edge cases thoroughly.",

  project_2_category: "National Hackathon · Team",
  project_2_title: "Nuit de l'Informatique — Hide the Snake",
  project_2_summary:
    "Overnight design and deployment of an interactive web application focused on open-source software and digital sustainability.",
  project_2_context:
    "National student competition requiring teams to ship a working web application from sunset to sunrise around specific technical challenges.",
  project_2_role:
    "Front-end structure, UI integration, and implementation of a hidden interactive game mechanic in vanilla JavaScript.",
  project_2_result:
    "Live web application shipped on schedule with a clear user flow and full compliance with challenge requirements.",
  project_2_reflection:
    "Shipping under tight time constraints teaches fast prioritization: keeping the architecture simple, splitting tasks cleanly in Git, and stabilizing core features first.",

  project_1_category: "University Project · SAÉ",
  project_1_title: "Corporate Carpooling Portal — SAÉ RdB",
  project_1_summary:
    "Static corporate carpooling portal built with an emphasis on semantic markup, clear navigation, and responsive layouts.",
  project_1_context:
    "Team-based university project addressing internal commuting needs for a target company.",
  project_1_role:
    "Semantic HTML5 structure, responsive CSS3 layouts, and visual consistency across pages.",
  project_1_result:
    "Deployed static website meeting functional specifications across desktop and mobile viewports.",
  project_1_reflection:
    "Foundational team project for organizing a shared Git repository, establishing CSS conventions, and writing accessible HTML.",

  // GitHub Repo List states
  repos_loading: "Fetching repositories from GitHub…",
  repos_error: "Unable to load GitHub repositories right now.",
  repos_empty: "No public repositories found.",
  repos_no_desc: "No repository description provided.",
  repos_unknown_lang: "Markup / Config",
  repos_updated_prefix: "Updated",

  // About Page
  about_eyebrow: "Profile & Background",
  about_h1: "Engineering approach, technical stack, and timeline.",
  about_subtitle:
    "As a Computer Science undergraduate, I am building a practical profile combining application development, Linux system administration, relational databases, and workflow automation.",

  about_bio_index: "01 / Overview",
  about_bio_title: "Approach",
  about_bio_lead: "Prioritizing readable, maintainable code aligned with concrete operational needs.",
  about_p1:
    "Currently pursuing a Bachelor of Technology in Computer Science (BUT Informatique) in the Lille / Tourcoing area, I focus on web and software development alongside Linux administration and containerization.",
  about_p2:
    "My internship at Militzer & Munch France gave me hands-on exposure to real IT operations: working with existing codebases, automating recurring workflows with Node.js and n8n, containerizing services with Docker, and maintaining SQL databases.",
  about_p3:
    "Alongside my degree, I actively study pragmatic AI integration for software development and automation — always ensuring I understand and verify the underlying code. Outside computing, I practice photography and follow PC hardware architecture and editorial design.",
  about_portrait_caption: "Sulivan Cerdan",

  about_skills_index: "02 / Hard Skills",
  about_skills_title: "Technical skills",
  about_skills_lead:
    "Languages, operating systems, databases, and tooling practiced during my CS degree, IT internship, and personal projects.",

  hs_java_short: "Object-oriented programming",
  hs_java_desc:
    "Object-oriented design (classes, inheritance, interfaces), JavaFX, data structures, and software design patterns.",
  hs_js_short: "Web & async programming",
  hs_js_desc:
    "ES6+ JavaScript, asynchronous workflows, DOM manipulation, and REST API integration.",
  hs_ts_short: "Static typing",
  hs_ts_desc:
    "Strict data contracts, typed interfaces, and maintainable modular front-end codebases.",
  hs_react_short: "Component architecture",
  hs_react_desc:
    "Reusable component design, custom hooks, SPA routing, and multi-language state management.",
  hs_node_short: "Back-end & internal tooling",
  hs_node_desc:
    "Building internal services, automation scripts, and server-side data processing in production.",
  hs_html_short: "Semantic web structure",
  hs_html_desc:
    "Clean, accessible, standards-compliant HTML5 markup for web applications and forms.",
  hs_css_short: "Responsive layout & styling",
  hs_css_desc:
    "Responsive CSS Grid and Flexbox layouts, design tokens, and clean typographic systems.",
  hs_sql_short: "Relational databases",
  hs_sql_desc:
    "Relational schema modeling, complex joins, transaction handling, and query optimization.",
  hs_docker_short: "Containerization",
  hs_docker_desc:
    "Building reproducible container images, isolating application services, and streamlining deployments.",
  hs_linux_short: "System administration",
  hs_linux_desc:
    "Linux environment administration, permissions, processes, system services, and server maintenance.",
  hs_bash_short: "Shell scripting",
  hs_bash_desc:
    "Automating system tasks, deployment scripts, and everyday command-line Unix workflows.",
  hs_n8n_short: "Workflow orchestration",
  hs_n8n_desc:
    "Designing cross-service automation pipelines connecting webhooks, SQL databases, and REST APIs.",
  hs_git_short: "Version control",
  hs_git_desc:
    "Distributed source control, clean branching strategies, merges, and conflict resolution.",
  hs_github_short: "Collaborative platforms",
  hs_github_desc:
    "Team collaboration across GitHub and GitLab: code reviews, issue tracking, documentation, and CI/CD.",

  about_soft_index: "03 / Soft Skills",
  about_soft_title: "Interpersonal skills",
  about_soft_lead:
    "Working habits and interpersonal strengths developed through team projects and corporate IT experience.",

  ss_1_title: "Clear communication",
  ss_1_short: "Explain clearly",
  ss_1_desc:
    "Explaining technical concepts and trade-offs clearly to both non-technical stakeholders and engineering teammates.",
  ss_2_title: "Patience & perseverance",
  ss_2_short: "Methodical debugging",
  ss_2_desc:
    "Staying methodical and composed when investigating complex bugs or navigating unfamiliar legacy code.",
  ss_3_title: "Active listening",
  ss_3_short: "Collaboration",
  ss_3_desc:
    "Carefully integrating user feedback, code review suggestions, and operational requirements.",
  ss_4_title: "Teamwork",
  ss_4_short: "Group delivery",
  ss_4_desc:
    "Coordinating effectively on shared repositories, splitting deliverables cleanly, and meeting team deadlines.",
  ss_5_title: "Autonomy",
  ss_5_short: "Initiative",
  ss_5_desc:
    "Unblocking technical problems independently through official documentation, structured testing, and research.",
  ss_6_title: "Technical curiosity",
  ss_6_short: "Continuous learning",
  ss_6_desc:
    "Steady, self-driven exploration of new tools, system architectures, and modern engineering workflows.",

  about_ai_index: "04 / Continuous Training",
  about_ai_title: "Applied AI in software engineering",
  about_ai_lead:
    "Treating AI as a controlled engineering tool rather than an unverified black box.",

  about_timeline_index: "05 / Timeline",
  about_timeline_title: "Experience & Education",
  about_timeline_lead:
    "Professional and academic milestones from my technical baccalaureate through my second year of Computer Science.",

  timeline_type_internship: "Professional Experience",
  timeline_type_education: "Higher Education",
  timeline_type_diploma: "Diploma",

  pro_exp_year: "April – June 2026",
  pro_exp_role: "Software Developer Intern — IT Team",
  pro_exp_company: "Militzer & Munch France · Halluin (2.5 months)",
  pro_exp_description:
    "Developed and maintained internal applications in JavaScript and Node.js, containerized services with Docker, automated business workflows using n8n, and managed SQL queries.",
  pro_exp_details:
    "Integrated into an operational IT team: ticket resolution, GitLab version control and code tracking, and technical documentation of automated pipelines.",

  timeline_but_org: "University Institute of Technology — BUT Informatique",
  timeline_year2_year: "2025 – 2026",
  timeline_year2_title: "BUT in Computer Science — Semesters 3 & 4",
  timeline_year2_courses:
    "Software architecture and design patterns in Java, data structures, modern web development (JavaScript, Node.js, Vite), Linux system administration, and advanced SQL databases.",
  timeline_year2_reflection:
    "Increased autonomy on larger team projects (S3/S4 capstones) involving architectural trade-offs, system constraints, and strict deadlines.",

  timeline_year1_year: "2023 – 2025",
  timeline_year1_title: "BUT in Computer Science — Semesters 1 & 2",
  timeline_year1_courses:
    "Algorithms and object-oriented programming (Java, JavaFX), web fundamentals (HTML5, CSS3), relational database modeling and SQL, discrete mathematics, Unix basics, and networking.",
  timeline_year1_reflection:
    "Built core engineering habits: problem decomposition, static typing discipline, and collaborative software delivery.",

  timeline_item2_year: "2023",
  timeline_item2_p: "Technological Baccalaureate (STI2D) — Information Systems & Mathematics",
  timeline_bac_org: "Secondary Education · France",
  timeline_bac_summary:
    "Information and Digital Systems specialization (SIN): foundations in programmed logic, networking, digital electronics, and team engineering projects.",

  // Contact Page
  contact_eyebrow: "Contact & Availability",
  contact_h1: "Discuss an internship opportunity or technical project.",
  contact_subtitle:
    "I am looking for a 12 to 16-week internship starting mid-March 2027. Reach out directly via email, LinkedIn, or the form below.",

  contact_direct_eyebrow: "Direct email",
  contact_copy_btn: "Copy address",
  contact_copied_btn: "Address copied",
  contact_mailto_link: "Open in email client",

  contact_spec_availability_label: "Availability",
  contact_spec_availability_val:
    "Starting mid-March 2027 — 12 to 16-week Computer Science internship.",
  contact_spec_location_label: "Location & mobility",
  contact_spec_location_val:
    "Tourcoing / Lille area (France) — on-site, hybrid, or remote.",
  contact_spec_scope_label: "Target areas",
  contact_spec_scope_val:
    "Web & software development (TS/JS, React, Node.js, Java), workflow automation (n8n, APIs, applied AI), Docker & SQL.",
  contact_spec_reply_label: "Typical response time",
  contact_spec_reply_val: "Within 24 to 48 business hours.",

  contact_channel_linkedin_meta: "Professional profile",
  contact_channel_github_meta: "Source code & repositories",
  contact_channel_cv_label: "Resume / CV (PDF)",
  contact_channel_cv_meta: "View or download",

  form_card_title: "Send a message",
  form_card_subtitle:
    "Required fields are used strictly to review your inquiry and reply to you.",
  form_name_label: "Full name",
  form_name_placeholder: "e.g. Jane Doe",
  form_email_label: "Email address",
  form_email_placeholder: "name@company.com",
  form_subject_label: "Subject",
  form_subject_optional: "Optional",
  form_subject_placeholder: "e.g. Internship opportunity — March 2027",
  form_message_label: "Message",
  form_message_placeholder:
    "Share context about the team, role, or technical topic…",
  form_submit_btn: "Send message",
  form_submitting_btn: "Sending…",
  form_privacy_prefix:
    "Submitted details are routed via Formspree solely to answer your inquiry. No data is sold or used for advertising. Read the",
  form_privacy_link: "privacy policy",

  form_err_name: "Please enter your name (at least 2 characters).",
  form_err_email: "Please enter a valid email address.",
  form_err_message: "Please write a message of at least 15 characters.",
  form_success_title: "Message sent.",
  form_success_body:
    "Thank you for reaching out. I will get back to you at the provided address shortly.",
  form_reset_btn: "Send another message",
  form_error_title: "Automatic delivery could not complete.",
  form_error_body:
    "Please email me directly at sulicerce@gmail.com or use the one-click copy button beside this form.",

  // Footer
  footer_desc:
    "Developer portfolio — Computer Science undergraduate. Web engineering, software development, Linux systems, and automation.",
  footer_col_nav: "Navigation",
  footer_col_links: "Links & Documents",
  footer_rights: "All rights reserved.",
  footer_legal_notice: "Legal Notice (LCEN)",
  footer_privacy_policy: "Privacy Policy (GDPR)",

  // Legal Notice (LCEN)
  legal_eyebrow: "French LCEN Compliance",
  legal_h1: "Legal Notice",
  legal_subtitle:
    "Mandatory disclosures pursuant to Articles 6-III and 19 of French Law No. 2004-575 of June 21, 2004 on Confidence in the Digital Economy (LCEN).",
  legal_s1_title: "1. Website Publisher",
  legal_s1_intro:
    "This website is a personal, non-commercial portfolio published in an individual capacity by:",
  legal_s1_name_dt: "Full name",
  legal_s1_status_dt: "Status",
  legal_s1_status_dd: "Computer Science student — Individual publisher (non-commercial site)",
  legal_s1_director_dt: "Publication Director",
  legal_s1_email_dt: "Email contact",
  legal_s1_address_dt: "Postal address",
  legal_s1_address_placeholder: "59200",
  legal_s1_phone_dt: "Telephone",
  legal_s1_phone_placeholder: "Not disclosed",

  legal_s2_title: "2. Hosting & Domain",
  legal_s2_intro: "The website accessible at sulivanportefolio.live is hosted by:",
  legal_s2_host_dt: "Hosting provider",
  legal_s2_host_placeholder: "Vercel Inc. | OVH SAS (France)",
  legal_s2_address_dt: "Registered office",
  legal_s2_address_placeholder:
    "340 S Lemon Ave #4133, Walnut, CA 91789, United States | 2 rue Kellermann, 59100 Roubaix, France",
  legal_s2_contact_dt: "Phone / Contact",
  legal_s2_contact_placeholder: "+1 (424) 203-1810 | +33 9 72 10 10 07",
  legal_s2_registrar_dt: "Domain registrar",
  legal_s2_registrar_placeholder: "OVH SAS (France) — https://www.ovh.com/",

  legal_s3_title: "3. Intellectual Property",
  legal_s3_p1:
    "All original text, layout architecture, profile photography, and custom source code on this portfolio are protected under French and international copyright and intellectual property laws.",
  legal_s3_p2:
    "Any unauthorized reproduction, modification, or redistribution of site materials without prior written consent is prohibited, except where explicitly permitted under open-source licenses attached to public GitHub repositories.",

  legal_s4_title: "4. Liability & External Links",
  legal_s4_p1:
    "While every effort is made to keep information accurate and up to date, the publisher cannot guarantee uninterrupted availability or complete absence of omissions.",
  legal_s4_p2:
    "This portfolio links to external third-party platforms (GitHub, LinkedIn, deployed student projects). The publisher has no control over external content or third-party practices and assumes no liability for them.",

  // Privacy Policy (RGPD / GDPR)
  privacy_eyebrow: "EU Data Protection · GDPR",
  privacy_h1: "Privacy Policy",
  privacy_subtitle:
    "Clear information on personal data handling in accordance with the European General Data Protection Regulation (GDPR — EU 2016/679) and the French Data Protection Act.",

  privacy_s1_title: "1. Data Controller",
  privacy_s1_p1:
    "The data controller for any information voluntarily submitted through this portfolio is Sulivan Cerdan, reachable by email at: sulicerce@gmail.com.",

  privacy_s2_title: "2. Collected Data & Strict Purpose",
  privacy_s2_p1:
    "Browsing this portfolio requires no registration and collects no personal data on the publisher's side. Personal data is processed solely when you voluntarily submit the contact form:",
  privacy_s2_li1: "Identity: full name entered in the contact form.",
  privacy_s2_li2: "Contact details: email address used to reply to your inquiry.",
  privacy_s2_li3: "Message content: optional subject line and body of your inquiry.",
  privacy_s2_p2:
    "Legal basis & purpose: processing relies on legitimate interest in answering professional inquiries (internships, recruitment, technical discussions) and pre-contractual steps taken at your request (GDPR Art. 6.1.b and 6.1.f). Your data is never used for profiling or marketing, and is never sold or shared with third parties.",

  privacy_s3_title: "3. Technical Sub-processors",
  privacy_s3_li1:
    "Formspree, Inc.: form routing service invoked only when you submit the contact form to deliver your message by email.",
  privacy_s3_li2:
    "GitHub Public API (api.github.com): queried directly by your browser to list public repositories owned by the publisher, without sending user-submitted data.",
  privacy_s3_li3:
    "Bunny Fonts (fonts.bunny.net): EU-based, GDPR-compliant web font delivery service operating with zero cookies and zero IP logging.",

  privacy_s4_title: "4. Zero Advertising Trackers & Local Storage",
  privacy_s4_p1:
    "This website deploys zero advertising cookies, zero social tracking pixels, and zero invasive analytics scripts. Consequently, no cookie tracking banner is required.",
  privacy_s4_p2:
    "Only three strictly functional client-side keys are stored in your browser's localStorage:",
  privacy_s4_li1: "lang: remembers your selected interface language (FR or EN).",
  privacy_s4_li2: "theme: remembers your selected display contrast (light or dark).",
  privacy_s4_li3:
    "sc_github_repos_v1: caches public GitHub repository metadata for 20 minutes to minimize redundant network requests.",

  privacy_s5_title: "5. Retention Period",
  privacy_s5_p1:
    "Messages sent through the contact form or direct email are retained only for the duration of our professional exchange, and are deleted upon request or no later than twenty-four (24) months after the last interaction.",

  privacy_s6_title: "6. Your Rights (Access, Rectification, Erasure)",
  privacy_s6_p1:
    "Under GDPR Articles 15 to 22, you hold the right to access, rectify, erase, restrict, or object to the processing of your personal data. To exercise any of these rights, email: sulicerce@gmail.com.",
  privacy_s6_p2:
    "If you consider that your data protection rights have not been respected after contacting me, you may lodge a complaint with the French Data Protection Authority (CNIL — www.cnil.fr) or your local EU supervisory authority.",
};
