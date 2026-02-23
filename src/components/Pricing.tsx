import { motion } from "motion/react";
import { Check, Sparkles } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "$0",
    description: "Perfect for experimenting and small projects",
    features: [
      "100K tokens/month",
      "5 API requests/sec",
      "Community support",
      "Basic analytics",
      "1 team member",
    ],
    cta: "Start Free",
    popular: false,
    gradient: "from-gray-500 to-gray-600",
  },
  {
    name: "Pro",
    price: "$99",
    description: "For production apps and growing teams",
    features: [
      "10M tokens/month",
      "100 API requests/sec",
      "Priority support",
      "Advanced analytics",
      "10 team members",
      "Custom models",
      "99.9% SLA",
    ],
    cta: "Start Pro Trial",
    popular: true,
    gradient: "from-[var(--cyber-lavender)] to-[var(--electric-orange)]",
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For large-scale AI applications",
    features: [
      "Unlimited tokens",
      "Unlimited requests",
      "24/7 dedicated support",
      "Custom analytics",
      "Unlimited team members",
      "On-premise deployment",
      "99.99% SLA",
      "Custom contracts",
    ],
    cta: "Contact Sales",
    popular: false,
    gradient: "from-blue-500 to-cyan-500",
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-32 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 right-0 w-[800px] h-[800px] bg-[var(--electric-orange)] rounded-full blur-[200px] opacity-10" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tighter mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-white/40 text-sm max-w-2xl mx-auto">
            Start free, scale as you grow. No hidden fees.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`glassmorphism rounded-3xl p-8 hover:bg-white/5 transition-all relative ${
                plan.popular ? "border-2 border-white/20 md:-mt-4 md:mb-0" : ""
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className={`bg-gradient-to-r ${plan.gradient} px-4 py-1 rounded-full flex items-center gap-1 text-xs font-bold text-white`}>
                    <Sparkles className="w-3 h-3" />
                    Most Popular
                  </div>
                </div>
              )}

              {/* Plan Header */}
              <div className="mb-8">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-3">
                  <span className="text-5xl font-black">{plan.price}</span>
                  {plan.price !== "Custom" && (
                    <span className="text-white/40 text-sm">/month</span>
                  )}
                </div>
                <p className="text-white/50 text-sm">{plan.description}</p>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <div className={`w-5 h-5 rounded-full bg-gradient-to-br ${plan.gradient} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                      <Check className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-white/80">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <button
                className={`w-full py-4 rounded-xl font-bold transition-all ${
                  plan.popular
                    ? `bg-gradient-to-r ${plan.gradient} text-white hover:opacity-90`
                    : "glassmorphism hover:bg-white/10"
                }`}
              >
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-white/40 text-sm">
            All plans include SSL, DDoS protection, and automatic backups
          </p>
        </motion.div>
      </div>
    </section>
  );
}
