import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "motion/react";
import type { Skill } from "../backend.d";

const LEVEL_CONFIG: Record<
  string,
  { label: string; color: string; dots: number }
> = {
  beginner: {
    label: "Beginner",
    color: "oklch(0.55 0.15 200)",
    dots: 1,
  },
  intermediate: {
    label: "Intermediate",
    color: "oklch(0.78 0.16 75)",
    dots: 2,
  },
  expert: {
    label: "Expert",
    color: "oklch(0.78 0.16 75)",
    dots: 3,
  },
};

const FALLBACK_SKILLS: Skill[] = [
  { name: "TypeScript", level: "expert" },
  { name: "React", level: "expert" },
  { name: "Node.js", level: "expert" },
  { name: "Rust", level: "intermediate" },
  { name: "PostgreSQL", level: "intermediate" },
  { name: "Docker", level: "intermediate" },
  { name: "GraphQL", level: "intermediate" },
  { name: "AWS", level: "intermediate" },
  { name: "Python", level: "beginner" },
  { name: "Kubernetes", level: "beginner" },
  { name: "Go", level: "beginner" },
  { name: "WebAssembly", level: "beginner" },
];

const SKILL_SKELETON_KEYS = [
  "sk-a",
  "sk-b",
  "sk-c",
  "sk-d",
  "sk-e",
  "sk-f",
  "sk-g",
  "sk-h",
  "sk-i",
  "sk-j",
];

interface SkillsProps {
  skills?: Skill[];
  isLoading: boolean;
}

export default function Skills({ skills, isLoading }: SkillsProps) {
  const display = skills && skills.length > 0 ? skills : FALLBACK_SKILLS;

  const grouped = {
    expert: display.filter((s) => s.level.toLowerCase() === "expert"),
    intermediate: display.filter(
      (s) => s.level.toLowerCase() === "intermediate",
    ),
    beginner: display.filter((s) => s.level.toLowerCase() === "beginner"),
  };

  return (
    <section id="skills" className="relative py-32">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-3">
            <span className="section-num">02</span>
          </div>

          <div className="lg:col-span-9">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="text-xs font-medium text-primary tracking-widest uppercase">
                  Expertise
                </span>
                <span className="flex-1 h-px bg-border" />
              </div>

              <h2 className="font-display font-bold text-4xl lg:text-5xl text-foreground mb-10 leading-tight">
                Skills
              </h2>

              {isLoading ? (
                <div data-ocid="skills.loading_state">
                  <div className="flex flex-wrap gap-3">
                    {SKILL_SKELETON_KEYS.map((k) => (
                      <Skeleton key={k} className="h-9 w-24 rounded-full" />
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-10">
                  {(["expert", "intermediate", "beginner"] as const).map(
                    (level) => {
                      const cfg = LEVEL_CONFIG[level];
                      const items = grouped[level];
                      if (!items.length) return null;

                      const filledDots = Array.from(
                        { length: cfg.dots },
                        (_, i) => `dot-filled-${i}`,
                      );
                      const emptyDots = Array.from(
                        { length: 3 - cfg.dots },
                        (_, i) => `dot-empty-${i}`,
                      );

                      return (
                        <div key={level}>
                          <div className="flex items-center gap-3 mb-4">
                            <div className="flex gap-1">
                              {filledDots.map((k) => (
                                <span
                                  key={k}
                                  className="w-2 h-2 rounded-full"
                                  style={{ background: cfg.color }}
                                />
                              ))}
                              {emptyDots.map((k) => (
                                <span
                                  key={k}
                                  className="w-2 h-2 rounded-full bg-muted"
                                />
                              ))}
                            </div>
                            <span className="text-xs text-muted-foreground uppercase tracking-widest font-medium">
                              {cfg.label}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-3">
                            {items.map((skill, idx) => (
                              <motion.div
                                key={skill.name}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.04 }}
                              >
                                <Badge
                                  variant="secondary"
                                  className="px-4 py-2 text-sm font-medium border border-border hover:border-primary/50 transition-colors cursor-default"
                                >
                                  {skill.name}
                                </Badge>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      );
                    },
                  )}
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
