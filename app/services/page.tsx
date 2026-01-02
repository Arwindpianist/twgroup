"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ServiceCard } from "@/components/ui/service-card"
import { ArrowRight, Container, FileCheck, Building2, Package, Truck, Ship, Anchor, Waves } from "lucide-react"

const allServices = {
  logistics: [
    { name: "Freight Forwarding", href: "/logistics/freight-forwarding", description: "Efficient LCL and FCL freight solutions for sea and air transport.", icon: Container },
    { name: "Customs Clearance", href: "/logistics/customs-clearance", description: "Hassle-free customs clearance through trusted partnerships.", icon: FileCheck },
    { name: "Warehousing", href: "/logistics/warehousing", description: "Flexible storage and efficient distribution services.", icon: Building2 },
    { name: "Project Cargo", href: "/logistics/project-cargo", description: "Tailored solutions for complex project cargo operations.", icon: Package },
    { name: "Break Bulk", href: "/logistics/break-bulk", description: "Efficient transport of oversized or irregular items like machinery and vehicles.", icon: Truck },
    { name: "Dry Bulk", href: "/logistics/dry-bulk", description: "Safe handling of unpackaged dry goods like grains and minerals.", icon: Package },
    { name: "Haulage", href: "/logistics/haulage", description: "Safe and timely transport over long and short distances.", icon: Truck },
  ],
  shipping: [
    { name: "Shipping Agency", href: "/shipping/shipping-agency", description: "Comprehensive shipping agency services for vessel operations and port coordination.", icon: Ship },
    { name: "Vessel Management", href: "/shipping/vessel-management", description: "Facilitating vessel operations and third-party coordination.", icon: Anchor },
    { name: "Marine Services", href: "/shipping/marine-services", description: "Comprehensive marine and port support services.", icon: Waves },
  ],
}

export default function ServicesPage() {
  return (
    <div className="flex flex-col">
      <section className="py-24 px-4 bg-brand-teal text-white">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4"
          >
            Our Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
                    className="text-xl text-white/90 max-w-2xl mx-auto"
          >
            Comprehensive Logistics & Shipping Services
          </motion.p>
        </div>
      </section>

      <section className="py-16 px-4 bg-background">
        <div className="container mx-auto max-w-6xl">
          {/* Logistics Services */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-center justify-between mb-12"
            >
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-2 tracking-tight">TW Logistics</h2>
                <p className="text-lg text-foreground/70">Comprehensive logistics solutions</p>
              </div>
              <Link href="/logistics">
                <Button variant="teal">
                  View All Logistics Services
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allServices.logistics.map((service, index) => (
                <ServiceCard
                  key={service.href}
                  name={service.name}
                  href={service.href}
                  description={service.description}
                  icon={service.icon}
                  index={index}
                />
              ))}
            </div>
          </motion.div>

          {/* Shipping Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-center justify-between mb-12"
            >
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-2 tracking-tight">TW Shipping</h2>
                <p className="text-lg text-foreground/70">Maritime & vessel services</p>
              </div>
                      <Link href="/shipping">
                        <Button variant="yellow">
                          View All Shipping Services
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </Link>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allServices.shipping.map((service, index) => (
                <ServiceCard
                  key={service.href}
                  name={service.name}
                  href={service.href}
                  description={service.description}
                  icon={service.icon}
                  index={index + allServices.logistics.length}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}


