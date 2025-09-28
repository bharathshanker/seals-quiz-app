"use client";

import { motion } from "framer-motion";
import { Button, ButtonProps } from "./button";
import { cn } from "@/lib/utils";

interface GradientButtonProps extends ButtonProps {
  gradient?: string;
}

export function GradientButton({
  className,
  gradient = "from-orange-500 via-red-500 to-purple-600",
  children,
  ...props
}: GradientButtonProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      <Button
        className={cn(
          `bg-gradient-to-r ${gradient} text-white shadow-lg hover:shadow-xl transition-all duration-300 border-0 relative overflow-hidden`,
          className
        )}
        {...props}
      >
        <motion.div
          className="absolute inset-0 bg-white/20"
          initial={{ x: "-100%" }}
          whileHover={{ x: "100%" }}
          transition={{ duration: 0.6 }}
        />
        <span className="relative z-10">{children}</span>
      </Button>
    </motion.div>
  );
}
