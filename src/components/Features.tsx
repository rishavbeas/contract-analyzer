"use client";

import { motion } from "framer-motion";
import { AlertCircle, FileSearch, Download, MousePointer2 } from "lucide-react";

const features = [
  {
    title: "Hidden Risk Detection",
    description: "Our AI scans for unfavorable liability caps, auto-renewals, and non-compete traps that human eyes often miss.",
    icon: AlertCircle,
    color: "text-red-400",
    bg: "bg-red-400/10",
  },
  {
    title: "Smart Clause Extraction",
    description: "Instantly pull indemnification, termination, and payment terms into a structured summary for quick review.",
    icon: FileSearch,
    color: "text-blue-400",
    bg: "bg-blue-400/10",
  },
  {
    title: "One-Click Export",
    description: "Generate professional risk reports in PDF, Word, or CSV format to share with stakeholders immediately.",
    icon: Download,
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
  },
  {
    title: "Custom AI Training",
    description: "Train the model on your firm's specific playbooks to flag deviations from your standard preferred language.",
    icon: MousePointer2,
    color: "text-purple-400",
    bg: "bg-purple-400/10",
  }
];

const Features = () => {
  return (
    <section id="features" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gradient">Enterprise-Grade <br /> Contract Intelligence</h2>
            <p className="text-lg text-muted-foreground">Powerful features designed to make legal document review your competitive advantage.</p>
          </div>
          <button className="text-accent font-semibold flex items-center gap-2 hover:gap-3 transition-all">
            View all features <Download className="w-4 h-4 rotate-[-90deg]" />
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="p-6 rounded-2xl glass hover:border-accent/50 transition-colors group"
            >
              <div className={`w-12 h-12 rounded-lg ${feature.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <feature.icon className={`w-6 h-6 ${feature.color}`} />
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
