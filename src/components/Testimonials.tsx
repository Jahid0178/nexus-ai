import { motion } from "motion/react";
import { Star } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const testimonials = [
  {
    name: "Michael Chen",
    role: "CTO, TechFlow",
    avatar: "https://images.unsplash.com/photo-1737574821698-862e77f044c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzc21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MTUwOTA4MHww&ixlib=rb-4.1.0&q=80&w=1080",
    content: "NexusAI transformed our ML pipeline. We reduced inference time by 80% and cut costs in half. The developer experience is unmatched.",
    rating: 5,
  },
  {
    name: "Sarah Williams",
    role: "Lead Engineer, DataCorp",
    avatar: "https://images.unsplash.com/photo-1573496359961-3c82861ab8f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMGRldmVsb3BlcnxlbnwxfHx8fDE3NzE2MTM5MjB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    content: "The serverless architecture is a game changer. We deployed our first model in under 10 minutes. The auto-scaling just works.",
    rating: 5,
  },
  {
    name: "James Park",
    role: "AI Researcher, InnovateLabs",
    avatar: "https://images.unsplash.com/photo-1565350293547-7f5534d7d466?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBhc2lhbiUyMGVuZ2luZWVyfGVufDF8fHx8MTc3MTYxMzkyMHww&ixlib=rb-4.1.0&q=80&w=1080",
    content: "Best AI infrastructure platform we've used. The global edge network ensures our users get lightning-fast responses everywhere.",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="py-32 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-[var(--cyber-lavender)] rounded-full blur-[200px] opacity-10" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tighter mb-4">
            Loved by Developers
          </h2>
          <p className="text-white/40 text-sm max-w-2xl mx-auto">
            Join thousands of teams building the future with NexusAI
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glassmorphism rounded-2xl p-6 hover:bg-white/5 transition-all"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-[var(--electric-orange)] text-[var(--electric-orange)]"
                  />
                ))}
              </div>

              {/* Content */}
              <p className="text-white/80 text-sm leading-relaxed mb-6">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <ImageWithFallback
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-semibold text-sm">{testimonial.name}</div>
                  <div className="text-white/40 text-xs">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
