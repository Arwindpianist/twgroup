"use client"

import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface UseCaseCardProps {
  useCase: string
  index: number
  className?: string
}

export function UseCaseCard({ useCase, index, className }: UseCaseCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      whileHover={{ x: 4, scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      className={cn("group relative cursor-pointer", className)}
    >
      <div className="border-l-4 border-brand-teal pl-6 py-5 pr-4 rounded-r-xl bg-gradient-to-r from-background to-brand-teal-50/20 hover:from-brand-teal-50/30 hover:to-brand-teal-100/30 transition-all duration-150 shadow-soft hover:shadow-medium hover:shadow-teal-glow/10">
        <div className="flex items-start justify-between">
          <p className="text-lg leading-relaxed text-foreground/90 pr-4">{useCase}</p>
          <ArrowRight className="h-5 w-5 text-brand-teal opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all flex-shrink-0" />
        </div>
      </div>
    </motion.div>
  )
}

