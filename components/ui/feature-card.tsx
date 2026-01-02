"use client"

import { motion } from "framer-motion"
import { CheckCircle2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface FeatureCardProps {
  feature: string
  index: number
  className?: string
}

export function FeatureCard({ feature, index, className }: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn("flex items-start space-x-4 p-5 rounded-xl bg-gradient-to-br from-background to-brand-teal-50/30 hover:from-brand-teal-50/40 hover:to-brand-teal-100/40 transition-all duration-150 shadow-soft hover:shadow-medium hover:shadow-teal-glow/10 cursor-pointer", className)}
    >
      <div className="flex-shrink-0 mt-1">
        <div className="p-1.5 rounded-lg bg-gradient-to-br from-brand-teal-100 to-brand-teal-200 shadow-soft">
          <CheckCircle2 className="h-5 w-5 text-brand-teal" />
        </div>
      </div>
      <p className="text-lg leading-relaxed text-foreground/90">{feature}</p>
    </motion.div>
  )
}

