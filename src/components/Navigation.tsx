import { motion } from "motion/react";
import { Menu } from "lucide-react";

export function Navigation() {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-7xl"
    >
      <div className="glassmorphism rounded-2xl px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--cyber-lavender)] to-[var(--electric-orange)] flex items-center justify-center">
            <span className="text-white font-black text-sm">AI</span>
          </div>
          <span className="font-black text-xl tracking-tight">NexusAI</span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8 text-sm">
          <a href="#features" className="text-white/70 hover:text-white transition-colors">
            Features
          </a>
          <a href="#pricing" className="text-white/70 hover:text-white transition-colors">
            Pricing
          </a>
          <a href="#docs" className="text-white/70 hover:text-white transition-colors">
            Documentation
          </a>
          <a href="#company" className="text-white/70 hover:text-white transition-colors">
            Company
          </a>
        </div>

        <div className="flex items-center gap-4">
          <button className="hidden sm:block text-sm text-white/70 hover:text-white transition-colors">
            Sign In
          </button>
          <button className="bg-white text-black px-5 py-2 rounded-lg hover:bg-white/90 transition-colors font-semibold text-sm">
            Get Started
          </button>
          <button className="md:hidden text-white/70">
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
