import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ExternalLink } from "lucide-react";
import { motion } from "motion/react";
import type { Project } from "../backend.d";

const PROJECT_THUMBS = [
  "/assets/generated/project-thumb-1.dim_600x400.jpg",
  "/assets/generated/project-thumb-2.dim_600x400.jpg",
  "/assets/generated/project-thumb-3.dim_600x400.jpg",
];

const FALLBACK_PROJECTS: Project[] = [
  {
    title: "NeuralGraph Analytics",
    description:
      "Real-time graph analytics platform processing 10M+ events/day with interactive visualizations and AI-powered anomaly detection.",
    techStack: ["TypeScript", "React", "Rust", "WebAssembly", "PostgreSQL"],
    url: "#",
  },
  {
    title: "Meridian UI",
    description:
      "Open-source design system with 60+ accessible components, used by 1,200+ projects. Built with Radix primitives and Tailwind CSS.",
    techStack: ["React", "Tailwind CSS", "Radix UI", "Storybook"],
    url: "#",
  },
  {
    title: "Nomad Companion",
    description:
      "Cross-platform mobile app helping digital nomads discover co-working spaces, track visa durations, and connect with local communities.",
    techStack: ["React Native", "Node.js", "GraphQL", "MongoDB"],
    url: "#",
  },
];

const SKELETON_KEYS = ["sk-proj-a", "sk-proj-b", "sk-proj-c"];

interface ProjectsProps {
  projects?: Project[];
  isLoading: boolean;
}

export default function Projects({ projects, isLoading }: ProjectsProps) {
  const display =
    projects && projects.length > 0 ? projects : FALLBACK_PROJECTS;

  return (
    <section id="projects" className="relative py-32">
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 80% 40% at 50% 50%, oklch(0.78 0.16 75 / 0.04) 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-3">
            <span className="section-num">03</span>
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
                  Work
                </span>
                <span className="flex-1 h-px bg-border" />
              </div>

              <h2 className="font-display font-bold text-4xl lg:text-5xl text-foreground mb-10 leading-tight">
                Selected Projects
              </h2>

              {isLoading ? (
                <div
                  className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
                  data-ocid="projects.loading_state"
                >
                  {SKELETON_KEYS.map((k) => (
                    <div key={k} className="space-y-3">
                      <Skeleton className="h-44 w-full rounded-lg" />
                      <Skeleton className="h-5 w-3/4" />
                      <Skeleton className="h-16 w-full" />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {display.map((project, idx) => (
                    <motion.a
                      key={project.title}
                      href={project.url || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-ocid={`projects.item.${idx + 1}`}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.5,
                        delay: idx * 0.1,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      whileHover={{ y: -4 }}
                      className="group block bg-card border border-border rounded-xl overflow-hidden hover:border-primary/40 transition-colors"
                    >
                      <div className="relative h-44 overflow-hidden">
                        <img
                          src={PROJECT_THUMBS[idx % PROJECT_THUMBS.length]}
                          alt={project.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/10 to-transparent" />
                        <div className="absolute top-3 right-3 p-2 bg-card/80 backdrop-blur-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                          <ExternalLink size={14} className="text-primary" />
                        </div>
                      </div>

                      <div className="p-5 space-y-3">
                        <h3 className="font-display font-bold text-lg text-foreground leading-tight group-hover:text-gradient transition-all">
                          {project.title}
                        </h3>
                        <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
                          {project.description}
                        </p>
                        {project.techStack && project.techStack.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {project.techStack.slice(0, 4).map((tech) => (
                              <Badge
                                key={tech}
                                variant="outline"
                                className="text-xs px-2 py-0.5 border-border/60 text-muted-foreground"
                              >
                                {tech}
                              </Badge>
                            ))}
                            {project.techStack.length > 4 && (
                              <Badge
                                variant="outline"
                                className="text-xs px-2 py-0.5 border-border/60 text-muted-foreground"
                              >
                                +{project.techStack.length - 4}
                              </Badge>
                            )}
                          </div>
                        )}
                      </div>
                    </motion.a>
                  ))}
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
