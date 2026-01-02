"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { SectionImage } from "@/components/ui/hero-image"
import { SectionDivider } from "@/components/ui/section-divider"
import { TrustIndicators } from "@/components/ui/trust-indicators"
import { ServiceCard } from "@/components/ui/service-card"
import { Package, Building2, TrendingUp, Users, Ship, Globe, Award, Calendar, Truck, Plane, Container, FileCheck, Anchor, Waves } from "lucide-react"

interface Service {
  name: string
  href: string
  description: string
}

interface BusinessUnitLandingProps {
  title: string
  subtitle: string
  description: string
  services: Service[]
  benefits?: {
    title: string
    items: string[]
  }
}

export function BusinessUnitLanding({
  title,
  subtitle,
  description,
  services,
  benefits,
}: BusinessUnitLandingProps) {
  // Determine image based on business unit
  const heroImage = title.includes("Logistics") 
    ? "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2400&auto=format&fit=crop"
    : "https://images.unsplash.com/photo-1605745341112-85968b19335b?q=80&w=2400&auto=format&fit=crop"
  
  const heroAlt = title.includes("Logistics")
    ? "Modern warehouse facility with advanced logistics operations - TW Logistics comprehensive solutions"
    : "Large cargo ship with containers at international port - TW Shipping maritime services"

  return (
    <div className="flex flex-col">
      {/* Hero Section with Image */}
      <section className="relative">
        <SectionImage 
          src={heroImage}
          alt={heroAlt}
        />
        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto max-w-4xl px-4 z-10">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight mb-3 sm:mb-4 text-white drop-shadow-2xl"
            >
              {title}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-base sm:text-lg md:text-xl text-white mb-6 sm:mb-8 drop-shadow-lg font-semibold px-2"
            >
              {subtitle}
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-sm sm:text-base md:text-lg leading-relaxed max-w-3xl text-white/95 drop-shadow-md px-2"
            >
              {description}
            </motion.p>
          </div>
        </div>
      </section>

      <SectionDivider variant="wave" color="background" height="md" />

      {/* Services Grid */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 bg-background relative">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-center mb-16"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 tracking-tight">
              Our Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore our comprehensive range of {title.includes("Logistics") ? "logistics" : "shipping"} solutions designed to meet your business needs
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {services.map((service, index) => {
              // Map service names to icons
              const iconMap: Record<string, typeof Package> = {
                "Freight Forwarding": Container,
                "Customs Clearance": FileCheck,
                "Warehousing": Building2,
                "Project Cargo": Package,
                "Break Bulk": Truck,
                "Dry Bulk": Package,
                "Haulage": Truck,
                "Shipping Agency": Ship,
                "Vessel Management": Anchor,
                "Marine Services": Waves,
              }
              const Icon = iconMap[service.name] || Package
              
              return (
                <ServiceCard
                  key={service.href}
                  name={service.name}
                  href={service.href}
                  description={service.description}
                  icon={Icon}
                  index={index}
                />
              )
            })}
          </div>
        </div>
      </section>

      <SectionDivider variant="zigzag" color="teal" height="sm" />

      {/* Benefits Section */}
      {benefits && (
        <section className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 bg-gradient-to-br from-brand-teal via-brand-teal-dark to-brand-teal text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-teal/90 to-brand-teal-dark/90" />
          <div className="container mx-auto max-w-5xl relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-center mb-8 sm:mb-12 md:mb-16"
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 tracking-tight">
                {benefits.title}
              </h2>
              <p className="text-lg text-white/90 max-w-2xl mx-auto">
                Discover what sets us apart in the {title.includes("Logistics") ? "logistics" : "shipping"} industry
              </p>
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {benefits.items.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
                  whileHover={{ x: 4, scale: 1.01 }}
                  className="flex items-start space-x-4 p-5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all duration-150 shadow-soft hover:shadow-medium"
                >
                  <div className="flex-shrink-0 mt-1">
                    <div className="h-3 w-3 rounded-full bg-brand-yellow shadow-yellow-glow mt-2" />
                  </div>
                  <p className="text-lg leading-relaxed text-white/95">{item}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      <SectionDivider variant="diagonal" color="background" height="md" />

      {/* Trust Indicators */}
      <TrustIndicators
        stats={
          title.includes("Logistics")
            ? [
                {
                  value: "10K+",
                  label: "Shipments Handled",
                  icon: <Package className="h-6 w-6" />,
                },
                {
                  value: "50+",
                  label: "Warehouse Locations",
                  icon: <Building2 className="h-6 w-6" />,
                },
                {
                  value: "99%",
                  label: "On-Time Delivery",
                  icon: <TrendingUp className="h-6 w-6" />,
                },
                {
                  value: "24/7",
                  label: "Support Available",
                  icon: <Users className="h-6 w-6" />,
                },
              ]
            : [
                {
                  value: "500+",
                  label: "Vessels Managed",
                  icon: <Ship className="h-6 w-6" />,
                },
                {
                  value: "30+",
                  label: "Port Locations",
                  icon: <Globe className="h-6 w-6" />,
                },
                {
                  value: "100%",
                  label: "Compliance Rate",
                  icon: <Award className="h-6 w-6" />,
                },
                {
                  value: "24/7",
                  label: "Port Operations",
                  icon: <Calendar className="h-6 w-6" />,
                },
              ]
        }
        className="bg-background"
      />

      <SectionDivider variant="diagonal" color="yellow" height="md" />

      {/* CTA Section */}
      <section className="py-12 sm:py-16 md:py-20 px-4 bg-brand-yellow text-black relative">
        <div className="container mx-auto max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h2 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-black/80 mb-8">
              Contact us today to discuss how we can help with your {title.toLowerCase()} needs.
            </p>
                    <Link href="/contact">
                      <Button size="lg" variant="navy">
                        Contact Us
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

