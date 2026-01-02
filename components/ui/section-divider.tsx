"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface SectionDividerProps {
  variant?: "wave" | "diagonal" | "curve" | "zigzag" | "gradient-blend" | "gradient" | "color-block" | "spacer"
  color?: "navy" | "blue" | "teal" | "yellow" | "neutral" | "background"
  height?: "sm" | "md" | "lg" | "xl"
  className?: string
}

export function SectionDivider({
  variant = "wave",
  color = "neutral",
  height = "md",
  className,
}: SectionDividerProps) {
  const heightClasses = {
    sm: "h-12 md:h-16",
    md: "h-16 md:h-24",
    lg: "h-24 md:h-32",
    xl: "h-32 md:h-48",
  }

  // Use direct HSL values for SVG fills to ensure proper color application
  // CSS variables don't always work reliably in SVG fill attributes
  const getFillColor = (color: string) => {
    switch (color) {
      case "navy":
        return "hsl(220, 55%, 22%)" // --brand-navy
      case "blue":
        return "hsl(184, 71%, 47%)" // --brand-teal
      case "teal":
        return "hsl(184, 71%, 47%)" // --brand-teal
      case "yellow":
        return "hsl(63, 72%, 61%)" // --brand-yellow
      case "neutral":
        return "#ffffff"
      case "background":
        return "#ffffff"
      default:
        return "#ffffff"
    }
  }

  const fillColorValue = getFillColor(color)

  // Legacy variants for backward compatibility
  if (variant === "gradient" || variant === "color-block" || variant === "spacer") {
    const baseClasses = "w-full flex items-center justify-center overflow-hidden"
    let backgroundClass = ""

    switch (color) {
      case "navy":
        backgroundClass = "bg-brand-navy"
        break
      case "blue":
        backgroundClass = "bg-brand-teal"
        break
      case "teal":
        backgroundClass = "bg-brand-teal"
        break
      case "yellow":
        backgroundClass = "bg-brand-yellow"
        break
      case "neutral":
        backgroundClass = "bg-background"
        break
      case "background":
        backgroundClass = "bg-background"
        break
      default:
        backgroundClass = "bg-background"
        break
    }

    if (variant === "spacer") {
      return <div className={cn(heightClasses[height], className)} />
    }

    if (variant === "color-block") {
      return (
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className={cn(backgroundClass, heightClasses[height], className)}
        />
      )
    }

    // Gradient variant
    const gradientClasses: Record<string, string> = {
      navy: "from-brand-navy via-brand-navy/80 to-transparent",
      blue: "from-brand-teal via-brand-teal/80 to-transparent",
      teal: "from-brand-teal via-brand-teal/80 to-transparent",
      yellow: "from-brand-yellow via-brand-yellow/80 to-transparent",
      neutral: "from-background via-background/80 to-transparent",
      background: "from-background via-background/80 to-transparent",
    }

    return (
      <motion.div
        initial={{ opacity: 0, scaleY: 0 }}
        whileInView={{ opacity: 1, scaleY: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={cn(
          "w-full bg-gradient-to-b",
          gradientClasses[color] || gradientClasses.neutral,
          heightClasses[height],
          className
        )}
      />
    )
  }

  // New shape-based variants
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={cn("w-full overflow-hidden", heightClasses[height], className)}
      style={{ backgroundColor: fillColorValue }}
    >
      {variant === "wave" && (
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="w-full h-full"
          style={{ display: "block", width: "100%", height: "100%", backgroundColor: fillColorValue }}
        >
          <path
            d="M0,60 Q300,20 600,60 T1200,60 L1200,120 L0,120 Z"
            fill={fillColorValue}
            style={{ fill: fillColorValue }}
          />
        </svg>
      )}

      {variant === "diagonal" && (
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="w-full h-full"
          style={{ display: "block", width: "100%", height: "100%", backgroundColor: fillColorValue }}
        >
          <path
            d="M0,0 L1200,120 L1200,0 Z"
            fill={fillColorValue}
            style={{ fill: fillColorValue }}
          />
        </svg>
      )}

      {variant === "curve" && (
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="w-full h-full"
          style={{ display: "block", width: "100%", height: "100%", backgroundColor: fillColorValue }}
        >
          <path
            d="M0,120 Q600,0 1200,120 L1200,120 L1200,0 L0,0 Z"
            fill={fillColorValue}
            style={{ fill: fillColorValue }}
          />
        </svg>
      )}

      {variant === "zigzag" && (
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="w-full h-full"
          style={{ display: "block", width: "100%", height: "100%", backgroundColor: fillColorValue }}
        >
          <path
            d="M0,60 L300,0 L600,60 L900,0 L1200,60 L1200,120 L0,120 Z"
            fill={fillColorValue}
            style={{ fill: fillColorValue }}
          />
        </svg>
      )}

      {variant === "gradient-blend" && (
        <div className={cn("w-full h-full", {
          "bg-gradient-to-b from-transparent via-background/30 to-background": color === "neutral",
          "bg-gradient-to-b from-transparent via-brand-navy/20 to-background": color === "navy",
          "bg-gradient-to-b from-transparent via-brand-teal/20 to-background": color === "blue" || color === "teal",
          "bg-gradient-to-b from-transparent via-brand-yellow/20 to-background": color === "yellow",
        })} />
      )}
    </motion.div>
  )
}

