"use client"

import { motion } from "framer-motion"
import { Award, Users, Globe, Calendar, Building2, Ship, Package, TrendingUp } from "lucide-react"
import { cn } from "@/lib/utils"

interface Stat {
  value: string
  label: string
  icon?: React.ReactNode
}

interface Partner {
  name: string
  description?: string
}

interface Certification {
  name: string
  description?: string
}

interface TrustIndicatorsProps {
  stats?: Stat[]
  partners?: Partner[]
  certifications?: Certification[]
  experience?: {
    years: string
    description: string
  }
  className?: string
}

export function TrustIndicators({
  stats,
  partners,
  certifications,
  experience,
  className,
}: TrustIndicatorsProps) {
  return (
    <section className={cn("py-20 px-4 bg-background", className)}>
      <div className="container mx-auto max-w-7xl">
        {/* Stats Grid */}
        {stats && stats.length > 0 && (
          <div className="mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 lg:gap-12"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center"
                >
                  {stat.icon && (
                    <motion.div 
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="flex justify-center mb-4"
                    >
                      <div className="p-3 rounded-xl bg-gradient-to-br from-brand-teal-100 to-brand-teal-200 text-brand-teal shadow-medium">
                        {stat.icon}
                      </div>
                    </motion.div>
                  )}
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-br from-brand-navy to-brand-navy-dark bg-clip-text text-transparent mb-2">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm md:text-base text-foreground/70">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        )}

        {/* Experience Highlight */}
        {experience && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="mb-20 text-center max-w-3xl mx-auto"
          >
            <motion.div 
              whileHover={{ scale: 1.1 }}
              className="flex items-center justify-center mb-4"
            >
              <div className="p-4 rounded-xl bg-gradient-to-br from-brand-teal-100 to-brand-teal-200 text-brand-teal shadow-strong shadow-teal-glow/20">
                <Calendar className="h-8 w-8" />
              </div>
            </motion.div>
            <div className="text-4xl md:text-5xl font-bold bg-gradient-to-br from-brand-teal to-brand-teal-dark bg-clip-text text-transparent mb-4">
              {experience.years}
            </div>
            <p className="text-lg text-foreground/80 leading-relaxed">
              {experience.description}
            </p>
          </motion.div>
        )}

        {/* Certifications Grid */}
        {certifications && certifications.length > 0 && (
          <div className="mb-20">
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="text-2xl md:text-3xl font-bold text-center mb-12 tracking-tight"
            >
              Certifications & Accreditations
            </motion.h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  whileHover={{ y: -2, scale: 1.02 }}
                  className="flex items-start space-x-4 pb-8 border-b border-foreground/10 p-4 rounded-xl bg-gradient-to-br from-background to-brand-teal-50/20 hover:shadow-soft transition-all duration-300"
                >
                  <div className="flex-shrink-0 p-3 rounded-xl bg-gradient-to-br from-brand-teal-100 to-brand-teal-200 text-brand-teal shadow-soft">
                    <Award className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">{cert.name}</h4>
                    {cert.description && (
                      <p className="text-sm text-foreground/70">{cert.description}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Partners Grid */}
        {partners && partners.length > 0 && (
          <div>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="text-2xl md:text-3xl font-bold text-center mb-12 tracking-tight"
            >
              Trusted Partners
            </motion.h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 md:gap-12">
              {partners.map((partner, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  whileHover={{ y: -4, scale: 1.05 }}
                  className="flex flex-col items-center justify-center text-center"
                >
                  <div className="p-4 rounded-xl bg-gradient-to-br from-background to-brand-teal-50/30 border border-foreground/10 w-full aspect-square flex items-center justify-center mb-3 shadow-soft hover:shadow-medium hover:shadow-teal-glow/10 transition-all duration-300">
                    <Building2 className="h-8 w-8 text-brand-teal/60" />
                  </div>
                  <h4 className="font-medium text-sm text-foreground/80">{partner.name}</h4>
                  {partner.description && (
                    <p className="text-xs text-foreground/60 mt-1">{partner.description}</p>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

