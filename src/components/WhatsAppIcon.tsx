"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

const WhatsAppIcon = () => {
  return (
    <motion.a
      href="https://wa.me/917063821662" // Placeholder
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-2xl cursor-pointer hover:shadow-[#25D366]/40 transition-shadow group"
    >
      <MessageCircle className="w-8 h-8 fill-current" />
      <div className="absolute right-full mr-4 bg-white text-black px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-xl">
        Talk to Sales
      </div>
    </motion.a>
  );
};

export default WhatsAppIcon;
