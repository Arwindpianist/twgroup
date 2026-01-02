"use client"

import { motion } from "framer-motion"
import { ReactNode } from "react"
import Image from "next/image"
import { HeroImage } from "@/components/ui/hero-image"
import { AlternatingLayout } from "@/components/ui/alternating-layout"
import { SectionDivider } from "@/components/ui/section-divider"
import { TrustIndicators } from "@/components/ui/trust-indicators"
import { Calendar, Building2, Users, Globe, Target, Heart, Lightbulb, Shield } from "lucide-react"

interface GroupPageProps {
  title: string
  subtitle?: string
  children: ReactNode
  heroImage?: string
  heroAlt?: string
}

export function GroupPage({ title, subtitle, children, heroImage, heroAlt }: GroupPageProps) {
  const defaultImage = heroImage || "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2400&auto=format&fit=crop"
  const defaultAlt = heroAlt || `${title} - Transworld Group of Companies`

  return (
    <div className="flex flex-col">
      {/* Hero Section with Image */}
      <section className="relative">
        <HeroImage 
          src={defaultImage}
          alt={defaultAlt}
          priority={true}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="container mx-auto max-w-4xl text-center px-4 z-10">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight mb-3 sm:mb-4 text-white drop-shadow-2xl"
            >
              {title}
            </motion.h1>
            {subtitle && (
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-base sm:text-lg md:text-xl text-white max-w-2xl mx-auto drop-shadow-lg font-semibold px-2"
              >
                {subtitle}
              </motion.p>
            )}
          </div>
        </div>
      </section>

      <SectionDivider variant="wave" color="background" height="md" />

      {/* Content Sections - Alternating Layout */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 bg-background relative">
        <div className="container mx-auto max-w-7xl">
          <AlternatingLayout
            image={{
              src: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2400&auto=format&fit=crop",
              alt: "Modern warehouse and logistics operations - About Transworld Group",
              priority: false,
            }}
            imagePosition="left"
            className="bg-transparent py-0"
            content={
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="prose prose-sm sm:prose-base md:prose-lg prose-slate dark:prose-invert max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-h2:text-2xl sm:prose-h2:text-3xl prose-h2:mt-8 sm:prose-h2:mt-12 prose-h2:mb-6 sm:prose-h2:mb-8 prose-h3:text-lg sm:prose-h3:text-xl prose-h3:mt-4 sm:prose-h3:mt-6 prose-h3:mb-3 sm:prose-h3:mb-4 prose-p:leading-relaxed prose-p:text-foreground/90 prose-p:text-sm sm:prose-p:text-base prose-ul:space-y-2 prose-li:marker:text-brand-teal prose-a:text-brand-teal prose-a:no-underline hover:prose-a:underline"
              >
                {children}
              </motion.div>
            }
          />
        </div>
      </section>

      <SectionDivider variant="wave" color="background" height="md" />

      {/* Additional Image Section */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 bg-background">
        <div className="container mx-auto max-w-7xl">
          <AlternatingLayout
            image={{
              src: "https://images.unsplash.com/photo-1605745341112-85968b19335b?q=80&w=2400&auto=format&fit=crop",
              alt: "Cargo ships and port operations - Transworld Group global shipping capabilities",
              priority: false,
            }}
            imagePosition="right"
            className="bg-transparent py-0"
            content={
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="space-y-6"
              >
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">Global Reach, Local Expertise</h2>
                <p className="text-base sm:text-lg leading-relaxed text-foreground/90">
                  With operations spanning 50+ countries and a network of trusted partners worldwide, we bring global capabilities with deep local market knowledge. Our team understands the unique requirements of each region while maintaining consistent service standards across all markets.
                </p>
                <p className="text-lg leading-relaxed text-foreground/90">
                  Whether you&apos;re shipping to major ports in Asia, Europe, or the Americas, our extensive network ensures your cargo receives the attention and care it deserves, backed by our commitment to excellence and customer satisfaction.
                </p>
              </motion.div>
            }
          />
        </div>
      </section>

      <SectionDivider variant="diagonal" color="teal" height="md" />

      {/* Values Section with Icons */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 bg-brand-teal text-white">
        <div className="container mx-auto max-w-6xl">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold text-center mb-12 tracking-tight"
          >
            Our Core Values
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {[
              { icon: Target, title: "Excellence", desc: "Striving for excellence in every aspect of our operations" },
              { icon: Shield, title: "Trust", desc: "Building lasting relationships through reliable and transparent services" },
              { icon: Lightbulb, title: "Innovation", desc: "Leveraging technology to provide cutting-edge solutions" },
              { icon: Heart, title: "Customer Focus", desc: "Prioritizing customer satisfaction in everything we do" },
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="flex justify-center mb-4">
                  <div className="p-4 rounded-full bg-white/10">
                    <value.icon className="h-8 w-8" />
                  </div>
                </div>
                            <h3 className="text-lg sm:text-xl font-semibold mb-2">{value.title}</h3>
                            <p className="text-sm sm:text-base text-white/90">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider variant="curve" color="yellow" height="md" />

      {/* Trust Indicators */}
      <TrustIndicators
        stats={[
          {
            value: "20+",
            label: "Years Experience",
            icon: <Calendar className="h-6 w-6" />,
          },
          {
            value: "2",
            label: "Business Units",
            icon: <Building2 className="h-6 w-6" />,
          },
          {
            value: "100+",
            label: "Team Members",
            icon: <Users className="h-6 w-6" />,
          },
          {
            value: "50+",
            label: "Countries",
            icon: <Globe className="h-6 w-6" />,
          },
        ]}
        certifications={[
          {
            name: "ISO Quality Management",
            description: "Certified quality management systems",
          },
          {
            name: "Customs Brokerage License",
            description: "Authorized customs clearance services",
          },
          {
            name: "IATA Air Cargo",
            description: "International air transport certification",
          },
          {
            name: "Maritime Compliance",
            description: "Full compliance with maritime regulations",
          },
        ]}
      />
    </div>
  )
}

