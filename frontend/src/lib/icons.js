import {
  BookOpen,
  BrainCircuit,
  Cloud,
  Code2,
  Cpu,
  Database,
  Layers,
  Server,
  Wrench,
} from "lucide-react";

// Keys match SkillCategory.Icon choices in the Django model.
export const categoryIcons = {
  code: Code2,
  server: Server,
  layout: Layers,
  database: Database,
  brain: BrainCircuit,
  wrench: Wrench,
  book: BookOpen,
  cloud: Cloud,
  cpu: Cpu,
};

export const iconFor = (key) => categoryIcons[key] || Code2;
