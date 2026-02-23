import { motion } from "motion/react";
import { Zap, Brain, Globe, Layers } from "lucide-react";

const features = [
  {
    id: "feature-1",
    icon: Zap,
    title: "Serverless Compute",
    description: "Scale from zero to millions without managing infrastructure. Pay only for what you use.",
    gradient: "from-[var(--cyber-lavender)] to-purple-600",
  },
  {
    id: "feature-2",
    icon: Brain,
    title: "Model Training",
    description: "Train state-of-the-art models with distributed computing and automatic optimization.",
    gradient: "from-[var(--electric-orange)] to-red-600",
  },
  {
    id: "feature-3",
    icon: Layers,
    title: "Scalable API",
    description: "Deploy production-ready APIs with built-in versioning, monitoring, and rollback capabilities.",
    gradient: "from-blue-500 to-cyan-600",
  },
  {
    id: "feature-4",
    icon: Globe,
    title: "Global Edge",
    description: "Deploy to 200+ edge locations worldwide for ultra-low latency AI inference.",
    gradient: "from-green-500 to-emerald-600",
  },
];

export function BentoGrid() {
  return (
    <section className="py-32 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 w-[600px] h-[600px] bg-[var(--electric-orange)] rounded-full blur-[180px] opacity-10" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tighter mb-4">
            Everything You Need
          </h2>
          <p className="text-white/40 text-sm max-w-2xl mx-auto">
            Production-grade AI infrastructure with enterprise security and compliance
          </p>
        </motion.div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`glassmorphism rounded-3xl p-8 hover:bg-white/5 transition-all duration-300 group cursor-pointer ${
                index === 0 ? "md:col-span-2" : ""
              }`}
            >
              <div
                className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
              >
                <feature.icon className="w-7 h-7 text-white" />
              </div>

              <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">
                {feature.description}
              </p>

              {index === 0 && (
                <div className="mt-8 grid grid-cols-3 gap-4">
                  <div className="glassmorphism rounded-xl p-4">
                    <div className="text-3xl font-black mb-1">99.9%</div>
                    <div className="text-white/40 text-xs">Uptime SLA</div>
                  </div>
                  <div className="glassmorphism rounded-xl p-4">
                    <div className="text-3xl font-black mb-1">&lt;50ms</div>
                    <div className="text-white/40 text-xs">Cold Start</div>
                  </div>
                  <div className="glassmorphism rounded-xl p-4">
                    <div className="text-3xl font-black mb-1">∞</div>
                    <div className="text-white/40 text-xs">Auto Scale</div>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
