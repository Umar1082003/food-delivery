import React from "react";
import { motion } from "framer-motion";

function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      // animate={{ opacity: 1, y: 0 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      // exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 1.5 }}
    >
      {children}
    </motion.div>
  );
}

export default PageTransition;
