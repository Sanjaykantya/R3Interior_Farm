import { MessageCircle, Phone } from "lucide-react";
import { motion } from "framer-motion";

export function FloatingActions() {
  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col space-y-4">
      <motion.a
        href="tel:+919876543210"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1 }}
        className="w-14 h-14 bg-white text-black rounded-full shadow-lg flex items-center justify-center hover:bg-gray-100 transition-colors"
        title="Call Us"
      >
        <Phone className="w-6 h-6" />
      </motion.a>
      
      <motion.a
        href="https://wa.me/919876543210"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.1 }}
        className="w-14 h-14 bg-[#25D366] text-white rounded-full shadow-lg flex items-center justify-center hover:bg-[#20bd5a] transition-colors"
        title="WhatsApp"
      >
        <MessageCircle className="w-7 h-7" />
      </motion.a>
    </div>
  );
}
