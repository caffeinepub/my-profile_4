import { Skeleton } from "@/components/ui/skeleton";
import { ExternalLink } from "lucide-react";
import { motion } from "motion/react";
import {
  SiDribbble,
  SiGithub,
  SiHashnode,
  SiLinkedin,
  SiX,
} from "react-icons/si";
import type { Contact } from "../backend.d";

const PLATFORM_MAP: Record<
  string,
  { icon: React.ComponentType<{ className?: string }>; label: string }
> = {
  github: { icon: SiGithub, label: "GitHub" },
  linkedin: { icon: SiLinkedin, label: "LinkedIn" },
  twitter: { icon: SiX, label: "Twitter / X" },
  x: { icon: SiX, label: "X" },
  dribbble: { icon: SiDribbble, label: "Dribbble" },
  hashnode: { icon: SiHashnode, label: "Hashnode" },
};

const FALLBACK_CONTACTS: Contact[] = [
  { platform: "github", url: "https://github.com" },
  { platform: "linkedin", url: "https://linkedin.com" },
  { platform: "twitter", url: "https://twitter.com" },
];

const SKELETON_KEYS = ["sk-contact-a", "sk-contact-b", "sk-contact-c"];

interface ContactProps {
  contacts?: Contact[];
  isLoading: boolean;
}

export default function ContactSection({ contacts, isLoading }: ContactProps) {
  const display =
    contacts && contacts.length > 0 ? contacts : FALLBACK_CONTACTS;

  return (
    <section id="contact" className="relative py-32 pb-40">
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 100%, oklch(0.78 0.16 75 / 0.06) 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-3">
            <span className="section-num">04</span>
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
                  Get In Touch
                </span>
                <span className="flex-1 h-px bg-border" />
              </div>

              <h2 className="font-display font-bold text-4xl lg:text-5xl text-foreground mb-6 leading-tight">
                Let&apos;s Connect
              </h2>

              <p className="text-muted-foreground text-xl leading-relaxed max-w-xl mb-12">
                Whether you have a project in mind, a question to ask, or just
                want to say hello — my inbox is always open.
              </p>

              {isLoading ? (
                <div
                  className="flex flex-wrap gap-4"
                  data-ocid="contact.loading_state"
                >
                  {SKELETON_KEYS.map((k) => (
                    <Skeleton key={k} className="h-16 w-52 rounded-xl" />
                  ))}
                </div>
              ) : (
                <div className="flex flex-wrap gap-4">
                  {display.map((contact, idx) => {
                    const key = contact.platform.toLowerCase();
                    const meta = PLATFORM_MAP[key];
                    const IconComp = meta?.icon;

                    return (
                      <motion.a
                        key={contact.platform}
                        href={contact.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-ocid={`contact.item.${idx + 1}`}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.08 }}
                        whileHover={{ scale: 1.03, y: -2 }}
                        className="flex items-center gap-3 px-5 py-4 bg-card border border-border rounded-xl hover:border-primary/40 hover:bg-card/80 transition-all group"
                      >
                        {IconComp ? (
                          <IconComp className="text-muted-foreground group-hover:text-primary transition-colors w-5 h-5" />
                        ) : (
                          <ExternalLink
                            size={20}
                            className="text-muted-foreground group-hover:text-primary transition-colors"
                          />
                        )}
                        <div>
                          <div className="text-sm font-semibold text-foreground">
                            {meta?.label ?? contact.platform}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            Follow me
                          </div>
                        </div>
                      </motion.a>
                    );
                  })}
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
