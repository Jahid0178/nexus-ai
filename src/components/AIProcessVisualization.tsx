import { motion } from "motion/react";
import { Database, Cpu, Cloud, ArrowRight } from "lucide-react";

export function AIProcessVisualization() {
  return (
    <section className="py-32 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-0 w-[800px] h-[800px] bg-[var(--cyber-lavender)] rounded-full blur-[200px] opacity-15" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tighter mb-4">
            Data Flow Architecture
          </h2>
          <p className="text-white/40 text-sm max-w-2xl mx-auto">
            Understand how your data moves through our infrastructure
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto glassmorphism rounded-3xl p-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            {/* Node 1 */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center"
            >
              <div className="relative mb-4">
                <div className="absolute inset-0 bg-blue-500 rounded-2xl blur-xl opacity-50" />
                <div className="relative glassmorphism w-20 h-20 rounded-2xl flex items-center justify-center border-2 border-blue-500/50">
                  <Database className="w-10 h-10 text-blue-400" />
                </div>
              </div>
              <h4 className="font-bold mb-1">Data Ingestion</h4>
              <p className="text-white/40 text-xs">Multi-source input</p>
            </motion.div>

            {/* Arrow 1 */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="hidden md:block"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-[var(--cyber-lavender)] blur-md opacity-50" />
                <ArrowRight className="w-8 h-8 text-[var(--cyber-lavender)] relative" />
              </div>
            </motion.div>

            {/* Node 2 */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="flex flex-col items-center text-center"
            >
              <div className="relative mb-4">
                <div className="absolute inset-0 bg-purple-500 rounded-2xl blur-xl opacity-50" />
                <div className="relative glassmorphism w-20 h-20 rounded-2xl flex items-center justify-center border-2 border-purple-500/50">
                  <Cpu className="w-10 h-10 text-purple-400" />
                </div>
              </div>
              <h4 className="font-bold mb-1">AI Processing</h4>
              <p className="text-white/40 text-xs">Model inference</p>
            </motion.div>

            {/* Arrow 2 */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="hidden md:block"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-[var(--electric-orange)] blur-md opacity-50" />
                <ArrowRight className="w-8 h-8 text-[var(--electric-orange)] relative" />
              </div>
            </motion.div>

            {/* Node 3 */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="flex flex-col items-center text-center"
            >
              <div className="relative mb-4">
                <div className="absolute inset-0 bg-orange-500 rounded-2xl blur-xl opacity-50" />
                <div className="relative glassmorphism w-20 h-20 rounded-2xl flex items-center justify-center border-2 border-orange-500/50">
                  <Cloud className="w-10 h-10 text-orange-400" />
                </div>
              </div>
              <h4 className="font-bold mb-1">Global Delivery</h4>
              <p className="text-white/40 text-xs">Edge distribution</p>
            </motion.div>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-3 gap-4 mt-12 pt-12 border-t border-white/10">
            <div className="text-center">
              <div className="text-2xl font-black mb-1">
                <span className="bg-gradient-to-r from-[var(--cyber-lavender)] to-[var(--electric-orange)] bg-clip-text text-transparent">
                  10TB+
                </span>
              </div>
              <div className="text-white/40 text-xs">Daily Processing</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-black mb-1">
                <span className="bg-gradient-to-r from-[var(--cyber-lavender)] to-[var(--electric-orange)] bg-clip-text text-transparent">
                  &lt;100ms
                </span>
              </div>
              <div className="text-white/40 text-xs">Average Latency</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-black mb-1">
                <span className="bg-gradient-to-r from-[var(--cyber-lavender)] to-[var(--electric-orange)] bg-clip-text text-transparent">
                  200+
                </span>
              </div>
              <div className="text-white/40 text-xs">Edge Locations</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
