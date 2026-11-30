import type { StackCategory } from "@/types/portfolio";

export const STACK_CATEGORIES: StackCategory[] = [
  {
    id: "frontend",
    label: "FRONTEND",
    items: [
      { name: "TypeScript", icon: "typescript" },
      { name: "JavaScript", icon: "javascript" },
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextjs" },
      { name: "Tailwind CSS", icon: "tailwind" },
      { name: "Framer Motion", icon: "framer" },
      { name: "HTML5", icon: "html5" },
      { name: "CSS3", icon: "css3" },
    ],
  },
  {
    id: "mobile-iot",
    label: "MOBILE & IOT",
    items: [
      { name: "Flutter", icon: "flutter" },
      { name: "Dart", icon: "dart" },
      { name: "React Native", icon: "reactnative" },
      { name: "Expo", icon: "expo" },
      { name: "ESP32", icon: "esp32" },
      { name: "Arduino IDE", icon: "arduino" },
    ],
  },
  {
    id: "backend-db",
    label: "BACKEND & DATABASE",
    items: [
      { name: "Node.js", icon: "nodejs" },
      { name: "Express.js", icon: "express" },
      { name: "Python", icon: "python" },
      { name: "PHP", icon: "php" },
      { name: "Java", icon: "java" },
      { name: "C#", icon: "csharp" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "MySQL", icon: "mysql" },
      { name: "Supabase", icon: "supabase" },
      { name: "Firebase", icon: "firebase" },
      { name: "MongoDB", icon: "mongodb" },
    ],
  },
  {
    id: "ai-tools",
    label: "AI & TOOLS",
    items: [
      { name: "Gemini AI", icon: "gemini" },
      { name: "PaddleOCR", icon: "paddleocr" },
      { name: "Unity", icon: "unity" },
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "VS Code", icon: "vscode" },
    ],
  },
];
