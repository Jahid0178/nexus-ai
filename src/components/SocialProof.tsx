import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const companies = [
  "STRIPE",
  "OPENAI",
  "VERCEL",
  "ANTHROPIC",
  "DATABRICKS",
  "CLOUDFLARE",
  "MONGODB",
  "REDIS",
];

export function SocialProof() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollWidth, setScrollWidth] = useState(0);

  useEffect(() => {
    if (scrollRef.current) {
      setScrollWidth(scrollRef.current.scrollWidth / 2);
    }
  }, []);

  return (
    <section className="py-16 overflow-hidden relative">
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--cyber-lavender)]/5 to-transparent" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-white/40 text-xs tracking-widest uppercase mb-12"
        >
          Trusted by Engineering Teams at
        </motion.p>

        <div className="relative">
          <motion.div
            ref={scrollRef}
            className="flex gap-16 items-center"
            animate={{
              x: [-scrollWidth, 0],
            }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {[...companies, ...companies].map((company, index) => (
              <div
                key={index}
                className="flex-shrink-0 text-white/30 font-black text-2xl tracking-tighter grayscale hover:grayscale-0 hover:text-white/60 transition-all cursor-default"
              >
                {company}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
