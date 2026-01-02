"use client"

import { motion } from "framer-motion"
import { Star, Quote } from "lucide-react"
import { cn } from "@/lib/utils"

interface TestimonialCardProps {
  name: string
  company: string
  role: string
  content: string
  rating: number
  index?: number
  className?: string
}

export function TestimonialCard({ 
  name, 
  company, 
  role, 
  content, 
  rating, 
  index = 0,
  className 
}: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
      whileHover={{ y: -4, scale: 1.02 }}
      className={cn("relative p-6 sm:p-8 rounded-xl bg-gradient-to-br from-background to-brand-teal-50/30 border-2 border-border hover:border-brand-teal/50 shadow-soft hover:shadow-strong hover:shadow-teal-glow/10 transition-all duration-150", className)}
    >
      <div className="absolute top-4 right-4 text-brand-teal/20">
        <Quote className="h-12 w-12" />
      </div>
      
      <div className="flex items-center gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={cn(
              "h-4 w-4",
              i < rating ? "fill-brand-yellow text-brand-yellow" : "fill-gray-200 text-gray-200"
            )}
          />
        ))}
      </div>
      
      <p className="text-base sm:text-lg leading-relaxed text-foreground/90 mb-6 relative z-10">
        "{content}"
      </p>
      
      <div className="border-t border-border pt-4">
        <div className="font-semibold text-foreground">{name}</div>
        <div className="text-sm text-foreground/70">{role}</div>
        <div className="text-sm font-medium text-brand-teal mt-1">{company}</div>
      </div>
    </motion.div>
  )
}
