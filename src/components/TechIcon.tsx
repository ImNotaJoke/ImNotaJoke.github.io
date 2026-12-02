export type SkillIconId =
  | "java"
  | "javascript"
  | "typescript"
  | "react"
  | "nodejs"
  | "html"
  | "css"
  | "sql"
  | "docker"
  | "linux"
  | "bash"
  | "n8n"
  | "git"
  | "github"
  | "soft_communication"
  | "soft_patience"
  | "soft_listening"
  | "soft_teamwork"
  | "soft_autonomy"
  | "soft_curiosity";

interface TechIconProps {
  id: SkillIconId;
  size?: number;
}

export default function TechIcon({ id, size = 24 }: TechIconProps) {
  switch (id) {
    case "html":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#E34F26" d="M3 2l1.64 18.02L12 22l7.36-1.98L21 2H3z" />
          <path fill="#EF652A" d="M12 3.5v16.9l5.95-1.6L19.3 3.5H12z" />
          <path
            fill="#FFFFFF"
            d="M17.3 7.5H6.7l.2 2.2h8l-.6 6.5L12 16.8l-2.3-.6-.16-1.8H7.3l.3 3.4L12 19l4.4-1.2.9-10.3z"
          />
        </svg>
      );

    case "css":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#1572B6" d="M3 2l1.64 18.02L12 22l7.36-1.98L21 2H3z" />
          <path fill="#33A9DC" d="M12 3.5v16.9l5.95-1.6L19.3 3.5H12z" />
          <path
            fill="#FFFFFF"
            d="M17.3 6.5H6.7l.2 2.2h8.1l-.2 2.2H7.2l.2 2.1h7.2l-.25 2.7L12 16.3l-2.35-.6-.15-1.7H7.3l.3 3.4L12 18.6l4.4-1.2.9-10.9z"
          />
        </svg>
      );

    case "javascript":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="2.5" fill="#F7DF1E" />
          <path
            fill="#141413"
            d="M12.9 17.6c.45.73 1.04 1.27 2.08 1.27.87 0 1.43-.43 1.43-1.04 0-.72-.57-.98-1.53-1.4l-.53-.23c-1.52-.65-2.53-1.46-2.53-3.18 0-1.58 1.21-2.79 3.1-2.79 1.35 0 2.32.47 3.01 1.7l-1.65 1.06c-.36-.65-.75-.9-1.36-.9-.62 0-1.01.39-1.01.9 0 .63.39.89 1.3 1.28l.53.23c1.79.77 2.8 1.55 2.8 3.31 0 1.9-1.49 2.94-3.5 2.94-1.96 0-3.22-.93-3.84-2.16l1.7-1zm-6.4.18c.33.58.63 1.07 1.35 1.07.69 0 1.12-.27 1.12-1.32v-7.13h2.09v7.16c0 2.17-1.27 3.16-3.13 3.16-1.68 0-2.65-.87-3.15-1.91l1.72-1.03z"
          />
        </svg>
      );

    case "typescript":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="2.5" fill="#3178C6" />
          <path
            fill="#FFFFFF"
            d="M11.6 12.1H9.1v7.4H7.1v-7.4H4.6v-1.7h7v1.7zm2.3 5.3c.55.36 1.33.63 2.15.63.9 0 1.44-.38 1.44-.95 0-.55-.42-.82-1.5-1.22-1.54-.55-2.46-1.28-2.46-2.6 0-1.52 1.26-2.64 3.24-2.64.98 0 1.77.22 2.31.5l-.44 1.57c-.4-.22-1.06-.46-1.85-.46-.83 0-1.3.39-1.3.87 0 .54.47.78 1.62 1.21 1.62.6 2.35 1.36 2.35 2.66 0 1.54-1.18 2.72-3.45 2.72-1.06 0-2.05-.29-2.55-.6l.44-1.69z"
          />
        </svg>
      );

    case "react":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="2.05" fill="#087EA4" />
          <g fill="none" stroke="#087EA4" strokeWidth="1.35">
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
            <ellipse
              cx="12"
              cy="12"
              rx="9.5"
              ry="3.8"
              transform="rotate(60 12 12)"
            />
            <ellipse
              cx="12"
              cy="12"
              rx="9.5"
              ry="3.8"
              transform="rotate(120 12 12)"
            />
          </g>
        </svg>
      );

    case "nodejs":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#339933"
            d="M12 2L3.5 6.9v10.2L12 22l8.5-4.9V6.9L12 2zm3.2 14.3c-1.5 0-2.6-.7-3.1-1.9l1.4-.8c.3.7.8 1.1 1.7 1.1.9 0 1.4-.4 1.4-1.1v-5h1.7v5c0 1.7-1.2 2.7-3.1 2.7zm-6.1-.1l-2.6-4.3v4.2H5v-7.5h1.6l2.6 4.3V8.6h1.5v7.6H9.1z"
          />
        </svg>
      );

    case "java":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#E76F00"
            d="M13.2 2.5c1.1 1.7-1.6 3.1-2.2 4.8-.5 1.3.5 2.6 1.5 3.6-1.8-.6-3.3-2.1-2.8-3.9.5-1.8 3.2-2.7 3.5-4.5zm2.5 3.3c.7 1.4-.8 2.5-1.4 3.7-.4.9.1 1.8.8 2.5-1.3-.4-2.3-1.4-1.9-2.8.4-1.2 2.2-2 2.5-3.4z"
          />
          <path
            fill="#5382A1"
            d="M7.2 13.2c2.8.7 6.8.7 9.5-.1.9-.3 1.9.1 1.9 1 0 .8-.9 1.4-1.9 1.6-3 .7-6.9.6-9.6-.1-.8-.2-1.1-.8-.9-1.4.2-.6.5-1.1 1-1zm10.6 1.8c.9-.4 1.9-.1 2.1.7.2.9-.7 1.8-2.1 2.2-.3.1-.5-.2-.3-.5.6-.6 1-1.4.3-2.4zM6.4 16.8c3 .7 7.4.7 10.3-.1.6-.2 1.1.3.8.8-.6 1-3.3 1.5-6.1 1.5-2.6 0-5.1-.4-5.7-1.3-.3-.4.1-.9.7-.9zM5 20.1c3.8.9 10.2.8 14-.1.5-.1.8.4.4.8-1.4 1.1-5.1 1.4-7.9 1.4-3.2 0-6.2-.4-7.1-1.3-.3-.3.1-.9.6-.8z"
          />
        </svg>
      );

    case "sql":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <ellipse cx="12" cy="5.5" rx="7.5" ry="3" fill="#336791" />
          <path
            fill="#336791"
            opacity="0.82"
            d="M4.5 7.8v3.7c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V7.8c-1.5 1.35-4.3 2.2-7.5 2.2s-6-.85-7.5-2.2z"
          />
          <path
            fill="#336791"
            d="M4.5 13.8v4.2c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-4.2c-1.5 1.35-4.3 2.2-7.5 2.2s-6-.85-7.5-2.2z"
          />
        </svg>
      );

    case "docker":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#2496ED"
            d="M13 5h2.2v2.1H13V5zm-2.7 0h2.2v2.1h-2.2V5zm-2.7 2.6h2.2v2.1H7.6V7.6zm2.7 0h2.2v2.1h-2.2V7.6zm2.7 0h2.2v2.1H13V7.6zm-8.1 2.6h2.2v2.1H4.9v-2.1zm2.7 0h2.2v2.1H7.6v-2.1zm2.7 0h2.2v2.1h-2.2v-2.1zm2.7 0h2.2v2.1H13v-2.1zm2.7 0h2.2v2.1h-2.2v-2.1zm5.8 1.5c-.5-.3-1.6-.4-2.4-.2-.1-.8-.6-1.5-1.3-2l-.4-.3-.3.4c-.4.6-.5 1.6-.1 2.3-.4.2-1.1.4-2 .4H2.3l-.1.6c-.2 2 .2 4 1.3 5.5 1.2 1.5 3 2.2 5.4 2.2 5.1 0 8.9-2.4 10.6-6.7.7 0 2.2 0 3-1.4l.2-.4-.4-.4z"
          />
        </svg>
      );

    case "linux":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#1E2329"
            d="M12 2.5c-2.6 0-4.2 2-4.2 4.8 0 1.3.3 2.4.3 3.2 0 1.1-2.3 3.2-2.3 6 0 2.3 1.6 4 3.7 4 .9 0 1.7-.3 2.5-.3s1.6.3 2.5.3c2.1 0 3.7-1.7 3.7-4 0-2.8-2.3-4.9-2.3-6 0-.8.3-1.9.3-3.2 0-2.8-1.6-4.8-4.2-4.8z"
          />
          <ellipse cx="12" cy="15.2" rx="3.3" ry="4.1" fill="#FAF9F6" />
          <circle cx="10.7" cy="6.8" r="0.85" fill="#FAF9F6" />
          <circle cx="13.3" cy="6.8" r="0.85" fill="#FAF9F6" />
          <path fill="#EAB308" d="M12 8.2l-2 1.3 2 1.1 2-1.1-2-1.3z" />
          <ellipse cx="8.6" cy="20.4" rx="2.1" ry="1.1" fill="#EAB308" />
          <ellipse cx="15.4" cy="20.4" rx="2.1" ry="1.1" fill="#EAB308" />
        </svg>
      );

    case "bash":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2.5" y="3.5" width="19" height="17" rx="2.5" fill="#293138" />
          <path
            d="M6.8 9.2L10.2 12l-3.4 2.8"
            fill="none"
            stroke="#4EAA25"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 15.2h5"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    case "n8n":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <g
            fill="none"
            stroke="#EA4B71"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6.5 12h4.2m2.6-3.2L10.7 12l2.6 3.2" />
            <circle cx="4.5" cy="12" r="2.1" fill="#EA4B71" />
            <circle cx="11.5" cy="12" r="2.1" fill="#EA4B71" />
            <circle cx="18.5" cy="7.5" r="2.1" fill="#EA4B71" />
            <circle cx="18.5" cy="16.5" r="2.1" fill="#EA4B71" />
            <path d="M13.3 10.8l3.3-2.3M13.3 13.2l3.3 2.3" />
          </g>
        </svg>
      );

    case "git":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#F05032"
            d="M21.6 11.1L12.9 2.4c-.5-.5-1.3-.5-1.8 0L9.2 4.3l2.3 2.3c.5-.2 1.2-.1 1.6.4.4.4.6 1.1.4 1.6l2.2 2.2c.5-.2 1.2-.1 1.6.4.6.6.6 1.6 0 2.2-.6.6-1.6.6-2.2 0-.5-.5-.6-1.2-.3-1.7l-2.1-2.1v5.4c.2.1.3.2.5.3.6.6.6 1.6 0 2.2-.6.6-1.6.6-2.2 0-.6-.6-.6-1.6 0-2.2.2-.2.4-.3.6-.4V9.4c-.2-.1-.4-.2-.6-.4-.5-.5-.6-1.2-.3-1.7L8.4 5.1 2.4 11.1c-.5.5-.5 1.3 0 1.8l8.7 8.7c.5.5 1.3.5 1.8 0l8.7-8.7c.5-.5.5-1.3 0-1.8z"
          />
        </svg>
      );

    case "github":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.48 2 2 6.58 2 12.26c0 4.54 2.87 8.38 6.84 9.74.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.38 9.38 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.81 0 .27.18.59.69.49A10.27 10.27 0 0 0 22 12.26C22 6.58 17.52 2 12 2z"
          />
        </svg>
      );

    case "soft_communication":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          <path d="M8 9h8M8 13h5" />
        </svg>
      );

    case "soft_patience":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="4" />
          <path d="M12 3v2M12 19v2M3 12h2M19 12h2" />
        </svg>
      );

    case "soft_listening":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 12a8 8 0 0 1 16 0" />
          <rect x="3" y="12" width="4" height="7" rx="1.5" />
          <rect x="17" y="12" width="4" height="7" rx="1.5" />
        </svg>
      );

    case "soft_teamwork":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="9" cy="8" r="3" />
          <circle cx="16.5" cy="9.5" r="2.5" />
          <path d="M3.5 19a5.5 5.5 0 0 1 11 0M14.5 19a4.5 4.5 0 0 1 6.5-3.8" />
        </svg>
      );

    case "soft_autonomy":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5" />
        </svg>
      );

    case "soft_curiosity":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="6.5" />
          <path d="M20 20l-4.2-4.2M11 8v6M8 11h6" />
        </svg>
      );
  }
}
