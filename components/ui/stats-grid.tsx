"use client"

import { motion } from "framer-motion"
import { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface Stat {
  value: string
  label: string
  icon?: LucideIcon
  description?: string
}

interface StatsGridProps {
  stats: Stat[]
  className?: string
  columns?: 2 | 3 | 4
}

export function StatsGrid({ stats, className, columns = 4 }: StatsGridProps) {
  const gridCols = {
    2: "md:grid-cols-2",
    3: "md:grid-cols-3",
    4: "md:grid-cols-4",
  }

  return (
    <div className={cn("grid grid-cols-2 gap-8 md:gap-12", gridCols[columns], className)}>
      {stats.map((stat, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className="text-center group"
        >
          {stat.icon && (
            <div className="flex justify-center mb-4">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="p-3 rounded-full bg-brand-teal/10 text-brand-teal group-hover:bg-brand-teal group-hover:text-white transition-colors duration-300"
              >
                <stat.icon className="h-6 w-6" />
              </motion.div>
            </div>
          )}
          <div className="text-3xl md:text-4xl font-bold text-brand-teal mb-2 group-hover:text-brand-yellow transition-colors">
            {stat.value}
          </div>
          <div className="text-sm md:text-base text-foreground/70 font-medium">
            {stat.label}
          </div>
          {stat.description && (
            <div className="text-xs text-foreground/50 mt-2">
              {stat.description}
            </div>
          )}
        </motion.div>
      ))}
    </div>
  )
}

