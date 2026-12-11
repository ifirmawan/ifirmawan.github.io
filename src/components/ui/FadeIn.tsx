"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

const FadeIn: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = "" }) => {
  const reduce = useReducedMotion();

  return (
    <motion.div
      data-fadein=""
      className={className}
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
};

export default FadeIn;
