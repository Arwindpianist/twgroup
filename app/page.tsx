"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { HeroImage, SectionImage } from "@/components/ui/hero-image"
import { AlternatingLayout } from "@/components/ui/alternating-layout"
import { SectionDivider } from "@/components/ui/section-divider"
import { TrustIndicators } from "@/components/ui/trust-indicators"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Badge } from "@/components/ui/badge"
import { Globe, Ship, Package, TrendingUp, Building2, Info, CheckCircle2, Shield, Clock, Users } from "lucide-react"
import { TestimonialCard } from "@/components/ui/testimonial-card"

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative">
        <HeroImage 
          src="https://images.unsplash.com/photo-1605745341112-85968b19335b?q=80&w=2400&auto=format&fit=crop" 
          alt="Large cargo ship with shipping containers at international port - Transworld Group global logistics and shipping operations"
          priority={true}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="container mx-auto max-w-5xl text-center px-4 z-10">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight mb-4 sm:mb-6 text-white drop-shadow-2xl"
            >
              Transworld Group of Companies
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-white mb-6 sm:mb-8 max-w-3xl mx-auto drop-shadow-lg font-semibold px-2"
            >
              Your Trusted Logistics & Shipping Partner
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg md:text-xl text-white/95 mb-6 sm:mb-8 max-w-2xl mx-auto drop-shadow-md px-2"
            >
              Committed to delivering trusted services that prioritize customer satisfaction, we are your one-stop solution for all shipping and logistics needs.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mb-8 sm:mb-12"
            >
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <CheckCircle2 className="h-5 w-5 text-white" />
                <span className="text-sm sm:text-base text-white font-medium">ISO Certified</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <Globe className="h-5 w-5 text-white" />
                <span className="text-sm sm:text-base text-white font-medium">50+ Countries</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <TrendingUp className="h-5 w-5 text-white" />
                <span className="text-sm sm:text-base text-white font-medium">99% On-Time</span>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link href="/logistics">
                <Button size="lg" variant="on-image" className="w-full sm:w-auto">
                  Logistics Services
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/shipping">
                <Button size="lg" variant="teal" className="w-full sm:w-auto">
                  Shipping Services
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section - Alternating Layout */}
      <AlternatingLayout
        image={{
          src: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2400&auto=format&fit=crop",
          alt: "Modern warehouse facility with advanced logistics operations - About Transworld Group",
        }}
        imagePosition="left"
        className="bg-background"
        content={
          <>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight"
            >
              About Us
            </motion.h2>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-lg sm:text-xl md:text-2xl text-foreground/70 font-medium"
            >
              Your Trusted Logistics & Shipping Experts
            </motion.h3>
                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      className="text-base sm:text-lg leading-relaxed text-foreground/80"
                    >
                      Founded with a commitment to excellence, we started as a customs brokerage and have grown into a full-service logistics provider, offering air, ocean, and ground freight services.
                    </motion.p>
                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.3 }}
                      className="text-base sm:text-lg leading-relaxed text-foreground/80"
                    >
                      Our extensive network, cutting-edge technology, and dedicated team ensure that we deliver seamless logistics experiences, from warehousing and distribution to specialized cargo handling.
                    </motion.p>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.4 }}
                      className="flex items-center gap-2 flex-wrap"
                    >
                      <Badge variant="outline" className="text-sm">20+ Years Experience</Badge>
                      <Badge variant="outline" className="text-sm">ISO Certified</Badge>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Badge variant="outline" className="text-sm cursor-help">
                              <Info className="h-3 w-3 mr-1" />
                              Global Network
                            </Badge>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Operating in 50+ countries worldwide</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
                      <Link href="/about-tw-group">
                        <Button variant="teal" size="lg">
                          Learn More About Us
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </Link>
            </motion.div>
          </>
        }
      />

      <SectionDivider variant="wave" color="background" height="lg" />

      {/* Services Overview */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 bg-background relative overflow-hidden">
        <div className="container mx-auto max-w-6xl">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-4xl font-bold text-center mb-6 tracking-tight"
          >
            What We Do
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="text-lg sm:text-xl md:text-2xl text-center text-muted-foreground mb-12 sm:mb-16 md:mb-20 font-medium"
          >
            Our Comprehensive Logistics & Shipping Services
          </motion.h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-10 mb-12 sm:mb-16 md:mb-20">
            {/* Logistics Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              whileHover={{ y: -4 }}
              className="border-b pb-10 hover:border-primary/50 transition-all duration-300 rounded-xl p-6 bg-gradient-to-br from-background to-brand-teal-50/20 hover:shadow-strong hover:shadow-teal-glow/10"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-gradient-to-br from-brand-teal-100 to-brand-teal-200 text-brand-teal shadow-medium">
                  <Package className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold tracking-tight">Comprehensive Logistics</h3>
              </div>
              <p className="text-foreground/80 mb-8 leading-relaxed text-base">
                Full-service logistics solutions including freight forwarding, warehousing, customs clearance, and distribution.
              </p>
              <ul className="space-y-3 mb-8 text-sm text-foreground/70">
                {[
                  "Global Sea & Air Freight Forwarding",
                  "Customs Clearance",
                  "Warehouse & Distribution",
                  "Project Cargo Management",
                  "Break Bulk & Dry Bulk Cargo",
                  "Haulage Services"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-brand-teal mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/logistics">
                <Button variant="navy" className="w-full">
                  Explore Logistics Services
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </motion.div>

            {/* Shipping Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
              whileHover={{ y: -4 }}
              className="border-b pb-10 hover:border-primary/50 transition-all duration-300 rounded-xl p-6 bg-gradient-to-br from-background to-brand-yellow-50/20 hover:shadow-strong hover:shadow-yellow-glow/10"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-gradient-to-br from-brand-yellow-100 to-brand-yellow-200 text-brand-yellow shadow-medium">
                  <Ship className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold tracking-tight">Global Expertise</h3>
              </div>
              <p className="text-foreground/80 mb-8 leading-relaxed text-base">
                Maritime and vessel management services including shipping agency, vessel management, and marine services.
              </p>
              <ul className="space-y-3 mb-8 text-sm text-foreground/70">
                {[
                  "Shipping Agency Services",
                  "Vessel Management",
                  "Marine Services",
                  "Port Support"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-brand-yellow mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
                      <Link href="/shipping">
                        <Button variant="yellow" className="w-full">
                          Explore Shipping Services
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 bg-gradient-to-br from-brand-teal via-brand-teal-dark to-brand-teal text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-teal/90 to-brand-teal-dark/90" />
        <div className="container mx-auto max-w-4xl relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-4xl font-bold text-center mb-6 tracking-tight"
          >
            Why Choose Us
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="text-2xl text-center text-white/95 mb-16 font-medium"
          >
            Trusted Shipping & Logistics Solutions
          </motion.h3>

          <div className="space-y-6 mb-16">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              className="text-lg leading-relaxed text-white/95"
            >
              SK Transworld Logistics provides efficient, secure, and customized shipping and logistics services with a strong focus on customer satisfaction. We offer seamless, end-to-end solutions supported by our global network and dedicated team.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
              className="text-lg leading-relaxed text-white/95"
            >
              Trust us to manage your shipping and logistics needs with professionalism and care.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <h4 className="text-xl font-semibold mb-4 tracking-tight text-white">Tailored Shipping & Logistics Services</h4>
              <p className="text-white/90 leading-relaxed">
                Customized solutions to meet your specific shipping and logistics requirements.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            >
              <h4 className="text-xl font-semibold mb-4 tracking-tight text-white">Global Network, Local Expertise</h4>
              <p className="text-white/90 leading-relaxed">
                Leveraging international partnerships for reliable and timely delivery across all shipping and logistics operations.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <SectionDivider variant="diagonal" color="teal" height="md" />

      {/* Key Benefits Section */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 bg-background relative overflow-hidden">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-center mb-12 sm:mb-16 md:mb-20"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 tracking-tight">
              Why Customers Choose Us
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
              Experience the difference of working with a trusted logistics and shipping partner
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {[
              {
                icon: Shield,
                title: "Reliable & Secure",
                description: "Your cargo is protected with comprehensive insurance and security measures",
                iconBg: "from-brand-teal-100 to-brand-teal-200",
                iconColor: "text-brand-teal"
              },
              {
                icon: Clock,
                title: "On-Time Delivery",
                description: "99% on-time delivery rate with real-time tracking and updates",
                iconBg: "from-brand-yellow-100 to-brand-yellow-200",
                iconColor: "text-brand-yellow"
              },
              {
                icon: CheckCircle2,
                title: "Quality Assured",
                description: "ISO certified processes ensuring consistent quality and compliance",
                iconBg: "from-brand-teal-100 to-brand-teal-200",
                iconColor: "text-brand-teal"
              },
              {
                icon: Users,
                title: "Expert Team",
                description: "Dedicated professionals with 20+ years of industry experience",
                iconBg: "from-brand-yellow-100 to-brand-yellow-200",
                iconColor: "text-brand-yellow"
              }
            ].map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="p-6 rounded-xl bg-gradient-to-br from-background to-brand-teal-50/20 hover:to-brand-teal-50/40 border-2 border-border hover:border-brand-teal/50 shadow-soft hover:shadow-medium hover:shadow-teal-glow/10 transition-all duration-150"
              >
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${benefit.iconBg} ${benefit.iconColor} shadow-medium mb-4`}>
                  <benefit.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold mb-3 tracking-tight">{benefit.title}</h3>
                <p className="text-sm sm:text-base text-foreground/80 leading-relaxed">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider variant="wave" color="background" height="md" />

      {/* Customer Testimonials */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 bg-gradient-to-br from-brand-teal-50/50 via-background to-brand-yellow-50/30 relative overflow-hidden">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 tracking-tight">
              What Our Customers Say
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
              Trusted by Malaysian businesses for reliable logistics and shipping solutions
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <TestimonialCard
              name="Ahmad bin Hassan"
              company="Selangor Manufacturing Sdn Bhd"
              role="Supply Chain Director"
              content="Transworld Group has transformed our logistics operations in Malaysia. Their deep understanding of local customs procedures and commitment to on-time delivery is exceptional. We've seen a 30% improvement in our supply chain efficiency since partnering with them."
              rating={5}
              index={0}
            />
            <TestimonialCard
              name="Lim Mei Ling"
              company="Penang Trading Corporation"
              role="Operations Manager"
              content="The team's expertise in Malaysian customs clearance and freight forwarding has saved us countless hours and reduced our shipping costs significantly. Their knowledge of Port Klang and local regulations is outstanding. Highly professional and reliable service."
              rating={5}
              index={1}
            />
            <TestimonialCard
              name="Tan Wei Ming"
              company="Johor Maritime Services Sdn Bhd"
              role="CEO"
              content="Outstanding vessel management services for our operations in Malaysian ports. Their 24/7 support and local port expertise at Port Klang, Penang, and Johor Port have been invaluable. We trust them with all our shipping operations across Southeast Asia."
              rating={5}
              index={2}
            />
          </div>
        </div>
      </section>

      <SectionDivider variant="diagonal" color="teal" height="md" />

      {/* Trust Indicators */}
      <TrustIndicators
        stats={[
          {
            value: "100+",
            label: "Global Partners",
            icon: <Globe className="h-6 w-6" />,
          },
          {
            value: "50+",
            label: "Countries Served",
            icon: <Ship className="h-6 w-6" />,
          },
          {
            value: "10K+",
            label: "Shipments Annually",
            icon: <Package className="h-6 w-6" />,
          },
          {
            value: "99%",
            label: "On-Time Delivery",
            icon: <TrendingUp className="h-6 w-6" />,
          },
        ]}
        experience={{
          years: "20+ Years",
          description: "Of excellence in logistics and shipping services, building trusted relationships with clients worldwide.",
        }}
        certifications={[
          {
            name: "ISO Certified",
            description: "Quality management systems certification",
          },
          {
            name: "Customs Licensed",
            description: "Authorized customs brokerage services",
          },
          {
            name: "IATA Certified",
            description: "International air transport association",
          },
        ]}
        partners={[
          { name: "Global Shipping Lines", description: "Maritime partners" },
          { name: "International Ports", description: "Port authorities" },
          { name: "Air Cargo Carriers", description: "Aviation partners" },
          { name: "Warehouse Networks", description: "Storage facilities" },
        ]}
      />

      <SectionDivider variant="curve" color="yellow" height="lg" />

      {/* CTA Section */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 bg-gradient-to-br from-brand-yellow via-brand-yellow-light to-brand-yellow text-black relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-yellow/90 to-brand-yellow-light/90" />
        <div className="container mx-auto max-w-2xl text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 tracking-tight">
                Ready to Transform Your Logistics?
              </h2>
              <p className="text-lg sm:text-xl text-black/90 mb-8 leading-relaxed max-w-2xl mx-auto">
                Join hundreds of satisfied customers who trust us with their shipping and logistics needs. Get a free consultation today!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link href="/contact">
                  <Button size="lg" variant="teal" className="bg-brand-teal text-white hover:bg-brand-teal/90 w-full sm:w-auto">
                    Get Free Quote
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/services">
                  <Button size="lg" variant="outline" className="border-2 border-black text-black hover:bg-black hover:text-white w-full sm:w-auto">
                    View All Services
                  </Button>
                </Link>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

