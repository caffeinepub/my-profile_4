import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "motion/react";
import type { Person } from "../backend.d";

interface AboutProps {
  person?: Person;
  isLoading: boolean;
}

export default function About({ person, isLoading }: AboutProps) {
  return (
    <section id="about" className="relative py-32 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Section number */}
          <div className="lg:col-span-3 relative">
            <span className="section-num select-none">01</span>
          </div>

          {/* Content */}
          <div className="lg:col-span-9">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="text-xs font-medium text-primary tracking-widest uppercase">
                  Who I Am
                </span>
                <span className="flex-1 h-px bg-border" />
              </div>

              <h2 className="font-display font-bold text-4xl lg:text-5xl text-foreground mb-8 leading-tight">
                About Me
              </h2>

              {isLoading ? (
                <div className="space-y-3" data-ocid="about.loading_state">
                  <Skeleton className="h-5 w-full" />
                  <Skeleton className="h-5 w-full" />
                  <Skeleton className="h-5 w-3/4" />
                </div>
              ) : (
                <p className="text-muted-foreground text-xl leading-relaxed">
                  {person?.bio ??
                    "I'm a full-stack developer with 5 years of experience building scalable web applications. I'm passionate about clean architecture, intuitive interfaces, and the art of turning complex problems into elegant solutions. When I'm not coding, you'll find me exploring new technologies, contributing to open source, or hiking in the mountains."}
                </p>
              )}

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 mt-12">
                {[
                  { num: "5+", label: "Years Experience" },
                  { num: "40+", label: "Projects Shipped" },
                  { num: "12+", label: "Happy Clients" },
                ].map((stat) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="border border-border rounded-lg p-5 bg-card"
                  >
                    <div className="font-display font-bold text-3xl text-gradient mb-1">
                      {stat.num}
                    </div>
                    <div className="text-xs text-muted-foreground tracking-wide">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
