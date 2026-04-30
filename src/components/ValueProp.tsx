"use client";

import { motion } from "framer-motion";
import { Check, X, ArrowRight } from "lucide-react";

const ValueProp = () => {
  return (
    <section id="value" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Evolution of Legal Review</h2>
          <p className="text-muted-foreground">Why the world's leading firms are switching to AI-powered analysis.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Traditional Review */}
          <motion.div
            whileHover={{ y: -5 }}
            className="p-8 rounded-3xl border border-white/5 bg-background/50 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <X className="w-24 h-24 text-red-500" />
            </div>
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              Traditional Review
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-muted-foreground">
                <X className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <span>4-6 hours average review time per contract</span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <X className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <span>High risk of human oversight on complex clauses</span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <X className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <span>Expensive billable hours for routine checks</span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <X className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <span>Inconsistent formatting across different reviewers</span>
              </li>
            </ul>
          </motion.div>

          {/* AI Review */}
          <motion.div
            whileHover={{ y: -5 }}
            className="p-8 rounded-3xl border border-accent/30 bg-accent/5 relative overflow-hidden group glow"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Check className="w-24 h-24 text-accent" />
            </div>
            <h3 className="text-xl font-bold mb-6 text-accent flex items-center gap-2">
              LegalAI Review
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span className="font-medium text-white">Under 60 seconds for 50+ page documents</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span className="font-medium text-white">99.8% accuracy in hidden risk detection</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span className="font-medium text-white">Automated clause extraction and comparison</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span className="font-medium text-white">Flat-fee predictable pricing</span>
              </li>
            </ul>
          </motion.div>
        </div>

        <div className="mt-16 p-8 glass rounded-2xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-accent">85%</div>
              <div className="text-xs text-muted-foreground uppercase tracking-widest mt-1">Cost Reduction</div>
            </div>
            <div className="h-12 w-[1px] bg-white/10" />
            <div className="text-center">
              <div className="text-4xl font-bold text-accent">10x</div>
              <div className="text-xs text-muted-foreground uppercase tracking-widest mt-1">Faster Turnaround</div>
            </div>
          </div>
          <p className="text-sm text-muted-foreground max-w-md italic">
            "LegalAI has completely transformed our due diligence process. What used to take days now happens before lunch."
          </p>
        </div>
      </div>
    </section>
  );
};

export default ValueProp;
