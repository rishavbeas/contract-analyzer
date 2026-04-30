"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Lock, Mail, Building, User, ShieldCheck, Loader2 } from "lucide-react";
import { submitLead } from "@/app/actions";

const LeadCapture = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{ success?: boolean; error?: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus(null);

    const formData = new FormData(e.currentTarget);
    const result = await submitLead(formData);

    if (result.success) {
      setStatus({ success: true });
      (e.target as HTMLFormElement).reset();
    } else {
      setStatus({ error: result.error });
    }
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full -z-10 opacity-30">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--accent)_0%,_transparent_70%)] blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass rounded-[2rem] p-8 md:p-16 border-white/10 flex flex-col lg:flex-row gap-16 items-center">
          <div className="flex-1">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">Ready to secure your contracts?</h2>
            <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
              Join 500+ legal teams who have automated their workflow. Request early access to our Beta or inquire about API integration.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                  <Lock className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <div className="font-semibold text-white">Bank-Level Security</div>
                  <div className="text-sm text-muted-foreground">AES-256 encryption for all documents</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <div className="font-semibold text-white">Privacy First</div>
                  <div className="text-sm text-muted-foreground">We never use your data to train public models</div>
                </div>
              </div>
            </div>

            <div className="mt-12 flex flex-wrap gap-6 opacity-60">
              <img src="https://upload.wikimedia.org/wikipedia/commons/b/bc/ISO_27001_logo.svg" alt="ISO" className="h-12 invert" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/e/e9/GDPR_Logo.svg" alt="GDPR" className="h-12 invert" />
            </div>
          </div>

          <div className="w-full lg:w-[450px]">
            <form className="space-y-4 bg-background/80 p-8 rounded-2xl border border-white/5 shadow-2xl relative overflow-hidden" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    name="name"
                    type="text"
                    required
                    placeholder="John Doe"
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:border-accent transition-colors text-white"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Company</label>
                <div className="relative">
                  <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    name="company"
                    type="text"
                    required
                    placeholder="Global Legal Ltd"
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:border-accent transition-colors text-white"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Work Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    name="email"
                    type="email"
                    required
                    placeholder="john@company.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:border-accent transition-colors text-white"
                  />
                </div>
              </div>

              <button
                disabled={isSubmitting}
                className="w-full bg-accent hover:bg-blue-600 disabled:bg-blue-900 disabled:opacity-70 text-white font-bold py-4 rounded-xl mt-6 transition-all glow flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Processing...
                  </>
                ) : "Request Beta Access"}
              </button>

              {status?.success && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-emerald-400 text-sm text-center font-medium mt-4 bg-emerald-400/10 py-2 rounded-lg"
                >
                  Success! We'll contact you soon.
                </motion.p>
              )}

              {status?.error && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-red-400 text-sm text-center font-medium mt-4 bg-red-400/10 py-2 rounded-lg"
                >
                  {status.error}
                </motion.p>
              )}

              <p className="text-[10px] text-center text-muted-foreground mt-4">
                By submitting, you agree to our Terms of Service and Privacy Policy.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeadCapture;
