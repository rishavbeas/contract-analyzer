"use client";

import { motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "How accurate is the AI in detecting hidden risks?",
    answer: "Our models are trained on over 10 million legal documents and validated by senior attorneys. While LegalAI has a 99.8% detection rate for standard risks, we always recommend a final review for high-stakes litigation.",
  },
  {
    question: "Is my contract data used to train your models?",
    answer: "Absolutely not. We provide enterprise-grade data isolation. Your documents are processed in a private sandbox and are never used to train our public AI models.",
  },
  {
    question: "Which file formats do you support?",
    answer: "We support PDF, DOCX, and RTF formats. Our OCR technology also handles scanned image-based PDFs with high fidelity.",
  },
  {
    question: "Can I integrate LegalAI into our existing CLM?",
    answer: "Yes, our Enterprise plan includes full REST API access, allowing seamless integration with platforms like Ironclad, Icertis, or your custom internal dashboards.",
  },
];

const FAQ = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section className="py-24 bg-muted/20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4 text-white">Frequently Asked Questions</h2>
          <p className="text-muted-foreground">Everything you need to know about security, accuracy, and integration.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="glass rounded-2xl overflow-hidden">
              <button
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-full p-6 text-left flex justify-between items-center hover:bg-white/5 transition-colors"
              >
                <span className="font-semibold text-white">{faq.question}</span>
                {openIdx === idx ? <Minus className="w-5 h-5 text-accent" /> : <Plus className="w-5 h-5 text-muted-foreground" />}
              </button>
              {openIdx === idx && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  className="px-6 pb-6 text-muted-foreground text-sm leading-relaxed"
                >
                  {faq.answer}
                </motion.div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
