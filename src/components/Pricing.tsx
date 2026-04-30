"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

const tiers = [
  {
    name: "Starter",
    price: "$49",
    description: "Ideal for individual practitioners and small agencies.",
    features: [
      "Up to 10 contracts / month",
      "Standard risk detection",
      "PDF export only",
      "Email support",
    ],
    cta: "Start Free Trial",
    highlight: false,
  },
  {
    name: "Professional",
    price: "$199",
    description: "Best for growing legal teams and HR departments.",
    features: [
      "Up to 50 contracts / month",
      "Advanced clause extraction",
      "PDF, Word & CSV export",
      "Priority support",
      "Custom risk playbooks",
    ],
    cta: "Most Popular",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Full-scale intelligence for global law firms.",
    features: [
      "Unlimited contracts",
      "Dedicated AI training",
      "API access & integration",
      "24/7 dedicated manager",
      "SSO & advanced security",
    ],
    cta: "Contact Sales",
    highlight: false,
  },
];

const Pricing = () => {
  return (
    <section id="pricing" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">Transparent Pricing</h2>
          <p className="text-lg text-muted-foreground">Select the plan that fits your firm's volume and security needs.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {tiers.map((tier, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className={`p-8 rounded-3xl border ${
                tier.highlight ? "border-accent bg-accent/5 glow" : "border-white/10 bg-white/5"
              } flex flex-col h-full`}
            >
              <h3 className="text-xl font-bold mb-2">{tier.name}</h3>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-4xl font-bold text-white">{tier.price}</span>
                {tier.price !== "Custom" && <span className="text-muted-foreground text-sm">/mo</span>}
              </div>
              <p className="text-sm text-muted-foreground mb-8 leading-relaxed">
                {tier.description}
              </p>

              <ul className="space-y-4 mb-10 flex-1">
                {tier.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-3 text-sm">
                    <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-4 rounded-xl font-bold transition-all ${
                  tier.highlight ? "bg-accent text-white hover:bg-blue-600 shadow-lg shadow-accent/20" : "glass text-white hover:bg-white/10"
                }`}
              >
                {tier.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
