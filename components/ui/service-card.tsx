"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface ServiceCardProps {
  name: string
  href: string
  description: string
  icon?: LucideIcon
  index?: number
  className?: string
}

export function ServiceCard({ name, href, description, icon: Icon, index = 0, className }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: "easeOut" }}
      className={cn("group relative", className)}
    >
      <Link href={href} className="block">
        <motion.div 
          whileHover={{ y: -4, scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="h-full p-6 border-2 border-border rounded-xl hover:border-brand-teal/50 transition-all duration-150 bg-gradient-to-br from-background to-brand-teal-50/30 hover:from-brand-teal-50/40 hover:to-brand-teal-100/40 shadow-soft hover:shadow-strong hover:shadow-teal-glow/20 cursor-pointer"
        >
          {Icon && (
            <div className="mb-4">
              <div className="inline-flex p-3 rounded-xl bg-gradient-to-br from-brand-teal-100 to-brand-teal-200 text-brand-teal shadow-medium group-hover:from-brand-teal group-hover:to-brand-teal-dark group-hover:text-white transition-all duration-300 group-hover:shadow-teal-glow">
                <Icon className="h-6 w-6" />
              </div>
            </div>
          )}
          <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3 group-hover:text-brand-teal transition-colors">{name}</h3>
          <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6 leading-relaxed">{description}</p>
          <div className="flex items-center text-brand-teal font-medium group-hover:gap-2 transition-all duration-150">
            <span>Learn More</span>
            <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform duration-150" />
          </div>
        </motion.div>
      </Link>
    </motion.div>
  )
}

