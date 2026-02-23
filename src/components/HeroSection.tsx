import { motion } from "motion/react";
import { ArrowRight, Play } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32 pb-20">
      {/* Glow Gradient Background - Cyber Lavender */}
      <div className="absolute top-1/4 left-1/4 w-[800px] h-[800px] bg-[var(--cyber-lavender)] rounded-full blur-[150px] opacity-20" />
      
      {/* Glow Gradient Background - Electric Orange */}
      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-[var(--electric-orange)] rounded-full blur-[150px] opacity-20" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 glassmorphism rounded-full px-4 py-2 mb-8"
          >
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs text-white/80">Now in Public Beta</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter mb-6 leading-[0.9]"
          >
            AI Infrastructure
            <br />
            <span className="bg-gradient-to-r from-[var(--cyber-lavender)] to-[var(--electric-orange)] bg-clip-text text-transparent">
              for Developers
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-white/50 text-sm sm:text-base max-w-2xl mx-auto mb-12"
          >
            Deploy models at scale with serverless compute. Build, train, and scale your AI applications 
            with enterprise-grade infrastructure that just works.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <button className="group bg-white text-black px-8 py-4 rounded-xl hover:bg-white/90 transition-all font-bold text-base flex items-center gap-2 shadow-2xl">
              Get Started Free
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="group glassmorphism px-8 py-4 rounded-xl hover:bg-white/10 transition-all font-semibold text-base flex items-center gap-2">
              <Play className="w-5 h-5" />
              Book a Demo
            </button>
          </motion.div>

          {/* AI Portal Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="relative"
          >
            <div className="glassmorphism rounded-3xl p-8 max-w-4xl mx-auto relative">
              {/* Central Orb */}
              <div className="relative w-48 h-48 mx-auto">
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[var(--cyber-lavender)] to-[var(--electric-orange)] blur-2xl opacity-60 animate-pulse" />
                <div className="absolute inset-4 rounded-full bg-gradient-to-r from-[var(--cyber-lavender)] to-[var(--electric-orange)] flex items-center justify-center">
                  <div className="text-white font-black text-4xl">AI</div>
                </div>
              </div>

              {/* Orbiting Dots */}
              <div className="absolute inset-0 flex items-center justify-center">
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <motion.div
                    key={i}
                    className="absolute w-3 h-3 rounded-full bg-white/30"
                    animate={{
                      rotate: 360,
                      x: Math.cos((i * Math.PI) / 3) * 150,
                      y: Math.sin((i * Math.PI) / 3) * 150,
                    }}
                    transition={{
                      duration: 10,
                      repeat: Infinity,
                      ease: "linear",
                      delay: i * 0.2,
                    }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
