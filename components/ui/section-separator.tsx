"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface SectionSeparatorProps {
  variant?: "wave" | "diagonal" | "curve" | "zigzag" | "gradient-blend"
  color?: "navy" | "blue" | "teal" | "neutral"
  height?: "sm" | "md" | "lg"
  className?: string
}

export function SectionSeparator({
  variant = "wave",
  color = "neutral",
  height = "md",
  className,
}: SectionSeparatorProps) {
  const heightClasses = {
    sm: "h-12 md:h-16",
    md: "h-16 md:h-24",
    lg: "h-24 md:h-32",
  }

  const colorClasses = {
    navy: "fill-brand-navy",
    blue: "fill-brand-teal",
    teal: "fill-brand-teal",
    neutral: "fill-white",
  }

  const fillColor = colorClasses[color]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={cn("w-full overflow-hidden", heightClasses[height], className)}
    >
      {variant === "wave" && (
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="w-full h-full"
        >
          <path
            d="M0,60 Q300,20 600,60 T1200,60 L1200,120 L0,120 Z"
            className={fillColor}
          />
        </svg>
      )}

      {variant === "diagonal" && (
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="w-full h-full"
        >
          <path
            d="M0,0 L1200,120 L1200,0 Z"
            className={fillColor}
          />
        </svg>
      )}

      {variant === "curve" && (
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="w-full h-full"
        >
          <path
            d="M0,120 Q600,0 1200,120 L1200,0 L0,0 Z"
            className={fillColor}
          />
        </svg>
      )}

      {variant === "zigzag" && (
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="w-full h-full"
        >
          <path
            d="M0,60 L300,0 L600,60 L900,0 L1200,60 L1200,120 L0,120 Z"
            className={fillColor}
          />
        </svg>
      )}

      {variant === "gradient-blend" && (
        <div className={cn("w-full h-full", {
          "bg-gradient-to-b from-transparent via-background to-background": color === "neutral",
          "bg-gradient-to-b from-transparent via-brand-navy/20 to-background": color === "navy",
          "bg-gradient-to-b from-transparent via-brand-teal/20 to-background": color === "blue" || color === "teal",
        })} />
      )}
    </motion.div>
  )
}

