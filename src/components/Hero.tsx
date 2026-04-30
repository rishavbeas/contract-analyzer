"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Zap, FileText } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/20 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-semibold tracking-wider text-accent uppercase bg-accent/10 border border-accent/20 rounded-full">
            Next-Gen Legal Intelligence
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-gradient">
            Analyze Contracts in <br />
            <span className="text-accent">Seconds</span>, Not Hours
          </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 1 }}
            className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed"
          >
            Instantly detect risks, extract key clauses, and ensure compliance with our
            <span className="text-white font-medium"> AI-powered legal review tool</span>.
            Built for HR, Lawyers, and Agencies.
          </motion.p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#contact" className="w-full sm:w-auto">
              <button className="w-full bg-accent hover:bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all glow">
                Try for Free
              </button>
            </a>
            <a href="#contact" className="w-full sm:w-auto">
              <button className="w-full glass hover:bg-white/10 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all">
                Schedule Demo
              </button>
            </a>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-3 gap-8 items-center justify-center opacity-50 grayscale hover:grayscale-0 transition-all"
          >
            <div className="flex items-center justify-center gap-2">
              <ShieldCheck className="w-5 h-5" /> <span className="font-semibold">ISO 27001</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Zap className="w-5 h-5" /> <span className="font-semibold">GDPR Compliant</span>
            </div>
            <div className="hidden md:flex items-center justify-center gap-2">
              <FileText className="w-5 h-5" /> <span className="font-semibold">SOC2 Type II</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
