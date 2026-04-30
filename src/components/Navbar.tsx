"use client";

import { motion } from "framer-motion";
import { Scale, ChevronRight } from "lucide-react";
import Link from "next/link";

const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 w-full z-50 glass border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center gap-2">
            <Scale className="w-8 h-8 text-accent" />
            <span className="text-xl font-bold tracking-tight text-white">
              Legal<span className="text-accent">AI</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <Link href="#features" className="hover:text-white transition-colors">Features</Link>
            <Link href="#pricing" className="hover:text-white transition-colors">Pricing</Link>
            <Link href="#contact" className="hover:text-white transition-colors">Contact</Link>
          </div>

          <div>
            <Link href="#contact">
              <button className="bg-accent hover:bg-blue-600 text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-all glow flex items-center gap-2">
                Get Started <ChevronRight className="w-4 h-4" />
              </button>
            </Link>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
