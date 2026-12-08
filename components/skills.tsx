"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { FlickerHeading } from "@/components/letter-flicker";
import OrbitImages from "@/components/ui/orbit-images";

const tools = [
  {
    name: "HTML",
    category: "Frontend Web",
    mark: "5",
    color: "#ef5128",
    icon: "shield",
  },
  {
    name: "CSS",
    category: "Frontend Web",
    mark: "CSS",
    color: "#7135ab",
    icon: "tile",
  },
  {
    name: "JavaScript",
    category: "Frontend Web",
    mark: "JS",
    color: "#b49a00",
    icon: "tile",
  },
  {
    name: "React",
    category: "Frontend Web",
    mark: "",
    color: "#00a6cf",
    icon: "react",
  },
  {
    name: "PHP",
    category: "Backend",
    mark: "php",
    color: "#777bb3",
    icon: "oval",
  },
  {
    name: "Supabase",
    category: "Backend",
    mark: "",
    color: "#30bc89",
    icon: "bolt",
  },
  {
    name: "MySQL",
    category: "Backend",
    mark: "MySQL",
    color: "#2476a2",
    icon: "text",
  },
  {
    name: "Dart",
    category: "Mobile Dev",
    mark: "D",
    color: "#007bc3",
    icon: "diamond",
  },
  {
    name: "Java",
    category: "Programming",
    mark: "",
    color: "#ed6a00",
    icon: "code",
  },
  {
    name: "Git",
    category: "Dev Tools",
    mark: "",
    color: "#ed493d",
    icon: "git",
  },
  {
    name: "GitHub",
    category: "Dev Tools",
    mark: "",
    color: "#f1edff",
    icon: "github",
  },
  {
    name: "VS Code",
    category: "Dev Tools",
    mark: "",
    color: "#007ec4",
    icon: "code",
  },
  {
    name: "Figma",
    category: "Dev Tools",
    mark: "",
    color: "#f35b41",
    icon: "figma",
  },
  {
    name: "OpenAI Codex",
    category: "AI Tools",
    mark: "",
    color: "#a78bfa",
    icon: "spark",
  },
  {
    name: "Cursor",
    category: "AI Tools",
    mark: "",
    color: "#d1baff",
    icon: "cube",
  },
  {
    name: "Claude",
    category: "AI Tools",
    mark: "",
    color: "#d57955",
    icon: "spark",
  },
  {
    name: "Laravel",
    category: "Backend",
    mark: "",
    color: "#f0513f",
    icon: "laravel",
  },
  {
    name: "GitHub Copilot",
    category: "AI Tools",
    mark: "",
    color: "#c0cdff",
    icon: "robot",
  },
];

function ToolIcon({ tool }: { tool: (typeof tools)[number] }) {
  const base = {
    width: 30,
    height: 30,
    viewBox: "0 0 32 32",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };
  let drawing;
  switch (tool.icon) {
    case "laravel":
      return <Image src="/assets/images/laravel.svg" alt="" width={30} height={30} />;
    case "shield":
      drawing = (
        <>
          <path
            d="M5 3h22l-2 23-9 3-9-3L5 3Z"
            fill="currentColor"
            stroke="none"
          />
          <path
            d="M22 9H11l1 6h9l-1 6-4 1-4-1-.3-3"
            stroke="white"
            strokeWidth="2.5"
          />
        </>
      );
      break;
    case "react":
      drawing = (
        <>
          <ellipse cx="16" cy="16" rx="14" ry="5.5" />
          <ellipse
            cx="16"
            cy="16"
            rx="14"
            ry="5.5"
            transform="rotate(60 16 16)"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="14"
            ry="5.5"
            transform="rotate(120 16 16)"
          />
          <circle cx="16" cy="16" r="2.5" fill="currentColor" stroke="none" />
        </>
      );
      break;
    case "bolt":
      drawing = (
        <path
          d="M18 2 3 19h12l-1 11 15-18H17l1-10Z"
          fill="currentColor"
          stroke="none"
        />
      );
      break;
    case "code":
      drawing = (
        <>
          <path d="m10 7-8 9 8 9m12-18 8 9-8 9m-3-21-6 24" strokeWidth="3" />
        </>
      );
      break;
    case "git":
      drawing = (
        <>
          <rect
            x="5"
            y="5"
            width="22"
            height="22"
            rx="2"
            transform="rotate(45 16 16)"
            fill="currentColor"
            stroke="none"
          />
          <path d="M12 8v14m0-12 9 8" stroke="white" />
          <circle cx="12" cy="10" r="2" fill="white" stroke="none" />
          <circle cx="12" cy="23" r="2" fill="white" stroke="none" />
          <circle cx="21" cy="18" r="2" fill="white" stroke="none" />
        </>
      );
      break;
    case "github":
      drawing = (
        <>
          <path
            d="M16 2a14 14 0 0 0-4 27v-5c-4 1-5-2-5-2-1-2-2-2-2-2-1-1 1-1 1-1 2 0 3 3 5 2 0-1 0-2 1-2-4-1-7-2-7-7 0-2 1-3 2-4 0-1-1-3 0-4 0 0 2 0 5 2a17 17 0 0 1 8 0c3-2 5-2 5-2 1 1 0 3 0 4 1 1 2 2 2 4 0 5-3 6-7 7 1 1 1 2 1 3v7A14 14 0 0 0 16 2Z"
            fill="currentColor"
            stroke="none"
          />
        </>
      );
      break;
    case "figma":
      drawing = (
        <>
          <path d="M16 16H11a5 5 0 1 1 5-5V6a5 5 0 1 0-5 5h10a5 5 0 1 1-5 5v10a5 5 0 1 1-5-5h5" />
        </>
      );
      break;
    case "spark":
      drawing = (
        <>
          <path d="M16 2v28M2 16h28M6 6l20 20M6 26 26 6M10 3l12 26M3 10l26 12M3 22 29 10M10 29 22 3" />
        </>
      );
      break;
    case "cube":
      drawing = (
        <>
          <path
            d="m16 2 13 7v15l-13 7-13-7V9l13-7Z"
            fill="currentColor"
            stroke="none"
          />
          <path d="m4 9 12 7 12-7M16 16v14" stroke="white" />
        </>
      );
      break;
    case "robot":
      drawing = (
        <>
          <rect x="5" y="9" width="22" height="18" rx="6" />
          <rect x="8" y="7" width="7" height="9" rx="3" />
          <rect x="17" y="7" width="7" height="9" rx="3" />
          <path d="M16 3v4M2 16v7m28-7v7M12 22h8" />
        </>
      );
      break;
    default:
      return (
        <span
          className={`tool-mark tool-mark-${tool.icon}`}
          data-mark={tool.mark}
          style={{ "--tool-mark-color": tool.color } as CSSProperties}
          aria-hidden="true"
        >
          {tool.mark}
        </span>
      );
  }
  return (
    <svg {...base} style={{ color: tool.color }}>
      {drawing}
    </svg>
  );
}

const orbitTools = tools.map((tool) => ({
  alt: tool.name,
  content: (
    <span className="tool-orbit-item">
      <span className="tool-orbit-icon"><ToolIcon tool={tool} /></span>
      <span className="tool-orbit-name" aria-hidden="true">{tool.name}</span>
    </span>
  ),
}));

export default function Skills() {
  return (
    <section
      id="skills"
      className="section container tool-section"
      aria-labelledby="skills-heading"
    >
      <header className="tool-heading">
        <p>SKILLS</p>
        <FlickerHeading id="skills-heading" text="Technical Skills" accentWord="Skills" />
      </header>
      <OrbitImages
        className="tool-orbit"
        images={orbitTools}
        shape="ellipse"
        radiusX={480}
        radiusY={220}
        rotation={-8}
        duration={44}
        itemSize={86}
        itemRadius={18}
        depth={0.25}
        scaleWithDepth={false}
        hoverScale={1}
        showPath
        pathColor="#9f8dff75"
        pathWidth={1.5}
        shadow={0}
        centerContent={<strong className="tool-orbit-label">Tech <span className="name-gradient">Stack</span></strong>}
      />
    </section>
  );
}
