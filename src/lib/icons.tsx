import type { IconType } from "react-icons";
import {
  SiAnthropic,
  SiClaude,
  SiCplusplus,
  SiDocker,
  SiDotnet,
  SiExpo,
  SiExpress,
  SiFastapi,
  SiFlutter,
  SiGit,
  SiGithubactions,
  SiGo,
  SiGodotengine,
  SiJavascript,
  SiJest,
  SiLaravel,
  SiMongodb,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiOllama,
  SiOpenjdk,
  SiPhp,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiPrometheus,
  SiPython,
  SiQdrant,
  SiReact,
  SiRedis,
  SiSocketdotio,
  SiTailwindcss,
  SiTanstack,
  SiTurborepo,
  SiTypescript,
  SiVercel,
  SiVite,
} from "react-icons/si";
import { FaDiscord, FaFacebookF, FaGithub } from "react-icons/fa6";
import {
  LuBookOpen,
  LuBrainCircuit,
  LuCodeXml,
  LuDatabase,
  LuGamepad2,
  LuGraduationCap,
  LuLayoutDashboard,
  LuLock,
  LuMail,
  LuMap,
  LuRocket,
  LuServerCog,
  LuShieldCheck,
  LuSmartphone,
  LuSquareTerminal,
  LuWallet,
} from "react-icons/lu";

/**
 * Danh sách công nghệ (một nguồn duy nhất cho cả trang): tên hiển thị + màu thương hiệu.
 * Thẻ kỹ năng, công nghệ của dự án, dải logo, CV, terminal và trợ lý AI đều lấy tên từ đây,
 * nên muốn đổi cách viết tên một công nghệ thì chỉ cần sửa ở đây.
 * Thứ tự ở đây cũng là thứ tự trên dải logo chạy ngang.
 */
const tech = {
  // Ngôn ngữ
  typescript: { Icon: SiTypescript, label: "TypeScript", color: "#3178C6" },
  javascript: { Icon: SiJavascript, label: "JavaScript", color: "#F7DF1E" },
  python: { Icon: SiPython, label: "Python", color: "#3776AB" },
  php: { Icon: SiPhp, label: "PHP", color: "#777BB4" },
  java: { Icon: SiOpenjdk, label: "Java", color: "currentColor" },
  cplusplus: { Icon: SiCplusplus, label: "C++", color: "#00599C" },
  dotnet: { Icon: SiDotnet, label: ".NET", color: "#512BD4" },
  go: { Icon: SiGo, label: "Go", color: "#00ADD8" },
  gdscript: { Icon: LuCodeXml, label: "GDScript", color: "#478CBF" },
  // Frontend
  react: { Icon: SiReact, label: "React", color: "#61DAFB" },
  nextjs: { Icon: SiNextdotjs, label: "Next.js", color: "currentColor" },
  tailwind: { Icon: SiTailwindcss, label: "Tailwind CSS", color: "#06B6D4" },
  vite: { Icon: SiVite, label: "Vite", color: "#9466FF" },
  tanstack: { Icon: SiTanstack, label: "TanStack Query", color: "#FF4154" },
  // Backend
  nodejs: { Icon: SiNodedotjs, label: "Node.js", color: "#5FA04E" },
  express: { Icon: SiExpress, label: "Express", color: "currentColor" },
  nestjs: { Icon: SiNestjs, label: "NestJS", color: "#E0234E" },
  socketio: { Icon: SiSocketdotio, label: "Socket.IO", color: "currentColor" },
  fastapi: { Icon: SiFastapi, label: "FastAPI", color: "#009688" },
  laravel: { Icon: SiLaravel, label: "Laravel", color: "#FF2D20" },
  // Dữ liệu
  postgresql: { Icon: SiPostgresql, label: "PostgreSQL", color: "#4169E1" },
  mysql: { Icon: SiMysql, label: "MySQL", color: "#4479A1" },
  mongodb: { Icon: SiMongodb, label: "MongoDB", color: "#47A248" },
  redis: { Icon: SiRedis, label: "Redis", color: "#FF4438" },
  prisma: { Icon: SiPrisma, label: "Prisma", color: "currentColor" },
  qdrant: { Icon: SiQdrant, label: "Qdrant", color: "#DC244C" },
  // Di động
  expo: { Icon: SiExpo, label: "Expo", color: "currentColor" },
  flutter: { Icon: SiFlutter, label: "Flutter", color: "#02569B" },
  // DevOps, kiểm thử, công cụ
  docker: { Icon: SiDocker, label: "Docker", color: "#2496ED" },
  githubactions: { Icon: SiGithubactions, label: "GitHub Actions", color: "#2088FF" },
  prometheus: { Icon: SiPrometheus, label: "Prometheus", color: "#E6522C" },
  vercel: { Icon: SiVercel, label: "Vercel", color: "currentColor" },
  turborepo: { Icon: SiTurborepo, label: "Turborepo", color: "#FF1E56" },
  jest: { Icon: SiJest, label: "Jest", color: "#C21325" },
  git: { Icon: SiGit, label: "Git", color: "#F05032" },
  postman: { Icon: SiPostman, label: "Postman", color: "#FF6C37" },
  // AI
  claude: { Icon: SiClaude, label: "Claude", color: "#D97757" },
  claudecode: { Icon: LuSquareTerminal, label: "Claude Code", color: "currentColor" },
  anthropic: { Icon: SiAnthropic, label: "Claude API", color: "currentColor" },
  ollama: { Icon: SiOllama, label: "Ollama", color: "currentColor" },
  // Game
  godot: { Icon: SiGodotengine, label: "Godot", color: "#478CBF" },
} satisfies Record<string, { Icon: IconType; label: string; color: string }>;

export type TechName = keyof typeof tech;

/** Tên một công nghệ để hiện ra chữ, vd. "githubactions" -> "GitHub Actions". */
export function techLabel(name: TechName) {
  return tech[name].label;
}

/** Tên icon dùng trong src/data/profile.ts, kèm tên hiển thị và màu thương hiệu. */
export const icons = {
  ...tech,

  // Mạng xã hội
  github: { Icon: FaGithub, label: "GitHub", color: "currentColor" },
  facebook: { Icon: FaFacebookF, label: "Facebook", color: "currentColor" },
  discord: { Icon: FaDiscord, label: "Discord", color: "currentColor" },
  email: { Icon: LuMail, label: "Email", color: "currentColor" },

  // Biểu tượng chung (dịch vụ, ảnh bìa dự án)
  code: { Icon: LuCodeXml, label: "Code", color: "currentColor" },
  layout: { Icon: LuLayoutDashboard, label: "Layout", color: "currentColor" },
  server: { Icon: LuServerCog, label: "Server", color: "currentColor" },
  database: { Icon: LuDatabase, label: "Database", color: "currentColor" },
  shield: { Icon: LuShieldCheck, label: "Security", color: "currentColor" },
  brain: { Icon: LuBrainCircuit, label: "AI", color: "currentColor" },
  rocket: { Icon: LuRocket, label: "Deploy", color: "currentColor" },
  smartphone: { Icon: LuSmartphone, label: "Mobile", color: "currentColor" },
  graduation: { Icon: LuGraduationCap, label: "Education", color: "currentColor" },
  map: { Icon: LuMap, label: "Map", color: "currentColor" },
  gamepad: { Icon: LuGamepad2, label: "Game", color: "currentColor" },
  wallet: { Icon: LuWallet, label: "Finance", color: "currentColor" },
  book: { Icon: LuBookOpen, label: "Learning", color: "currentColor" },
  lock: { Icon: LuLock, label: "Auth", color: "currentColor" },
} satisfies Record<string, { Icon: IconType; label: string; color: string }>;

export type IconName = keyof typeof icons;

