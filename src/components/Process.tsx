"use client";

import { motion } from "framer-motion";
import { Upload, Cpu, ShieldCheck } from "lucide-react";

const steps = [
  {
    title: "Secure Upload",
    description: "Upload your PDF or Word contracts. Your data is encrypted at rest and in transit.",
    icon: Upload,
  },
  {
    title: "AI Analysis",
    description: "Our legal-trained LLM scans for 50+ risk types and extracts critical clauses.",
    icon: Cpu,
  },
  {
    title: "Risk Report",
    description: "Receive a structured report with actionable insights and mitigation steps.",
    icon: ShieldCheck,
  },
];

const Process = () => {
  return (
    <section className="py-24 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Streamlined Workflow</h2>
          <p className="text-muted-foreground">From raw document to structured risk report in three simple steps.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 relative">
          {/* Connector Line (hidden on mobile) */}
          <div className="hidden md:block absolute top-12 left-1/4 right-1/4 h-0.5 bg-gradient-to-right from-accent/0 via-accent/20 to-accent/0 -z-10" />

          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-24 h-24 rounded-3xl glass mx-auto flex items-center justify-center mb-6 glow border-accent/20">
                <step.icon className="w-10 h-10 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-[250px] mx-auto">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
