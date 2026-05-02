import { motion } from "framer-motion";
import { ReactNode } from "react";

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
  className?: string;
  viewport?: boolean;
}

export default function FadeIn({
  children,
  delay = 0,
  duration = 0.8,
  y = 20,
  className,
  viewport = true,
}: FadeInProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: viewport ? "-50px" : "0px" }}
      transition={{ duration, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="z-10 flex flex-col items-center justify-center text-center px-4 bg-[#1c2a2e]"
    >
      {children}
    </motion.div>
  );
}
