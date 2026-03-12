import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowDown, MapPin } from "lucide-react";
import type { Transition } from "motion/react";
import { motion } from "motion/react";
import type { Person } from "../backend.d";

interface HeroProps {
  person?: Person;
  isLoading: boolean;
}

const EASE: Transition = {
  duration: 0.7,
  ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
};

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { ...EASE, delay } as Transition,
});

export default function Hero({ person, isLoading }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
    >
      {/* Background geometric decoration */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-10"
          style={{
            background:
              "radial-gradient(circle, oklch(0.78 0.16 75) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-5"
          style={{
            background:
              "radial-gradient(circle, oklch(0.55 0.15 200) 0%, transparent 70%)",
          }}
        />
        <svg
          aria-hidden="true"
          className="absolute inset-0 w-full h-full opacity-[0.04]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="grid"
              width="60"
              height="60"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 60 0 L 0 0 0 60"
                fill="none"
                stroke="oklch(0.94 0.008 95)"
                strokeWidth="0.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative max-w-6xl mx-auto px-6 pt-28 pb-20">
        <div className="grid lg:grid-cols-5 gap-12 items-center">
          {/* Left: Text */}
          <div className="lg:col-span-3 space-y-6">
            {isLoading ? (
              <div className="space-y-4" data-ocid="hero.loading_state">
                <Skeleton className="h-6 w-32" />
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-6 w-48" />
                <Skeleton className="h-20 w-full" />
                <div className="flex gap-4">
                  <Skeleton className="h-12 w-36" />
                  <Skeleton className="h-12 w-36" />
                </div>
              </div>
            ) : (
              <>
                <motion.div
                  {...fadeUp(0.1)}
                  className="flex items-center gap-2"
                >
                  <span className="inline-block w-8 h-px bg-primary" />
                  <span className="text-sm font-medium text-primary tracking-widest uppercase">
                    {person?.title ?? "Full Stack Developer"}
                  </span>
                </motion.div>

                <motion.h1
                  {...fadeUp(0.2)}
                  className="font-display font-bold text-foreground leading-[1.05] tracking-tight"
                  style={{ fontSize: "clamp(2.8rem, 7vw, 5.5rem)" }}
                >
                  {person?.name ?? "Alex Mercer"}
                </motion.h1>

                {person?.location && (
                  <motion.div
                    {...fadeUp(0.3)}
                    className="flex items-center gap-2 text-muted-foreground"
                  >
                    <MapPin size={15} className="text-primary" />
                    <span className="text-sm">{person.location}</span>
                  </motion.div>
                )}

                <motion.p
                  {...fadeUp(0.4)}
                  className="text-muted-foreground text-lg leading-relaxed max-w-xl"
                >
                  {person?.bio ??
                    "I craft elegant digital experiences that blend thoughtful design with robust engineering."}
                </motion.p>

                <motion.div
                  {...fadeUp(0.5)}
                  className="flex flex-wrap gap-4 pt-2"
                >
                  <Button
                    size="lg"
                    asChild
                    className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold shadow-amber"
                    data-ocid="hero.primary_button"
                  >
                    <a href="#projects">View Projects</a>
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    asChild
                    className="border-border hover:border-primary/50 hover:bg-secondary/50 font-semibold"
                    data-ocid="hero.secondary_button"
                  >
                    <a href="#contact">Contact Me</a>
                  </Button>
                </motion.div>
              </>
            )}
          </div>

          {/* Right: Avatar */}
          <motion.div
            {...fadeUp(0.35)}
            className="lg:col-span-2 flex justify-center lg:justify-end"
          >
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-full opacity-30"
                style={{
                  background:
                    "conic-gradient(from 0deg, oklch(0.78 0.16 75), transparent 60%, oklch(0.78 0.16 75))",
                }}
              />
              <div className="absolute -inset-3 rounded-full border border-primary/20" />
              <div className="relative w-56 h-56 lg:w-72 lg:h-72 rounded-full overflow-hidden border-2 border-border shadow-amber-lg">
                <img
                  src={
                    person?.avatarUrl &&
                    person.avatarUrl !== "" &&
                    person.avatarUrl !== "string"
                      ? person.avatarUrl
                      : "/assets/generated/profile-avatar.dim_400x400.png"
                  }
                  alt={person?.name ?? "Profile"}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="absolute bottom-8 left-6 flex items-center gap-2 text-muted-foreground"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.6 }}
          >
            <ArrowDown size={16} />
          </motion.div>
          <span className="text-xs tracking-widest uppercase">Scroll</span>
        </motion.div>
      </div>
    </section>
  );
}
