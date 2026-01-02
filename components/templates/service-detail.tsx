"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, ArrowLeft } from "lucide-react"
import { HeroImage } from "@/components/ui/hero-image"
import { AlternatingLayout } from "@/components/ui/alternating-layout"
import { SectionDivider } from "@/components/ui/section-divider"
import { FeatureCard } from "@/components/ui/feature-card"
import { UseCaseCard } from "@/components/ui/use-case-card"
import { Breadcrumbs } from "@/components/ui/breadcrumbs"

interface RelatedService {
  name: string
  href: string
}

interface ServiceDetailProps {
  title: string
  description: string
  content: React.ReactNode
  features?: string[]
  useCases?: string[]
  relatedServices?: RelatedService[]
  backHref: string
  backLabel: string
  heroImage?: string
  heroAlt?: string
}

export function ServiceDetail({
  title,
  description,
  content,
  features,
  useCases,
  relatedServices,
  backHref,
  backLabel,
  heroImage,
  heroAlt,
}: ServiceDetailProps) {
  const defaultImage = heroImage || "https://images.unsplash.com/photo-1605745341112-85968b19335b?q=80&w=2400&auto=format&fit=crop"
  const defaultAlt = heroAlt || `${title} - Transworld Group services`

  return (
    <div className="flex flex-col">
      {/* Hero Section with Image */}
      <section className="relative">
        <HeroImage 
          src={defaultImage}
          alt={defaultAlt}
          priority={true}
        />
        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto max-w-4xl px-4 z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="mb-8">
                <Breadcrumbs
                  items={[
                    { label: backLabel.includes("Logistics") ? "Logistics" : "Shipping", href: backHref },
                    { label: title },
                  ]}
                  variant="light"
                  className="backdrop-blur-sm bg-black/20 px-4 py-2 rounded-lg inline-flex"
                />
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight mb-3 sm:mb-4 text-white drop-shadow-2xl">
                {title}
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-white max-w-3xl leading-relaxed drop-shadow-lg font-medium">
                {description}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Content with Alternating Layout */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 bg-background">
        <div className="container mx-auto max-w-7xl">
          <AlternatingLayout
            image={{
              src: defaultImage,
              alt: defaultAlt,
            }}
            imagePosition="right"
            className="bg-transparent py-0"
            content={
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="prose prose-sm sm:prose-base md:prose-lg prose-slate dark:prose-invert max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-h2:text-2xl sm:prose-h2:text-3xl prose-h2:mt-8 sm:prose-h2:mt-12 prose-h2:mb-6 sm:prose-h2:mb-8 prose-h3:text-lg sm:prose-h3:text-xl prose-h3:font-semibold prose-h3:mt-6 sm:prose-h3:mt-8 prose-h3:mb-3 sm:prose-h3:mb-4 prose-h3:text-foreground prose-p:leading-relaxed prose-p:text-foreground/90 prose-p:text-sm sm:prose-p:text-base prose-p:mb-4 sm:prose-p:mb-6"
              >
                {content}
              </motion.div>
            }
          />
        </div>
      </section>

      <SectionDivider variant="wave" color="background" height="lg" />

      {/* Features Section */}
      {features && features.length > 0 && (
        <section className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 bg-gradient-to-br from-brand-teal via-brand-teal-dark to-brand-teal text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-teal/90 to-brand-teal-dark/90" />
          <div className="container mx-auto max-w-6xl relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-center mb-8 sm:mb-12 md:mb-16"
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 tracking-tight">
                Key Features
              </h2>
              <p className="text-base sm:text-lg text-white/90 max-w-2xl mx-auto px-2">
                Comprehensive features designed to meet your specific requirements
              </p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
                  whileHover={{ y: -2, scale: 1.02 }}
                  className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 hover:bg-white/15 hover:border-white/30 shadow-soft hover:shadow-medium transition-all duration-150"
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 mt-1">
                      <div className="h-3 w-3 rounded-full bg-brand-yellow shadow-yellow-glow" />
                    </div>
                    <p className="text-sm sm:text-base md:text-lg leading-relaxed text-white/95">{feature}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      <SectionDivider variant="diagonal" color="background" height="md" />

      {/* Use Cases Section */}
      {useCases && useCases.length > 0 && (
        <section className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 bg-background relative">
          <div className="container mx-auto max-w-6xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-center mb-8 sm:mb-12 md:mb-16"
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 tracking-tight text-foreground">
                Use Cases
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-2">
                Real-world applications where our {title.toLowerCase()} services excel
              </p>
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {useCases.map((useCase, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
                  className="group relative"
                >
                  <motion.div
                    whileHover={{ x: 4, scale: 1.01 }}
                    className="border-l-4 border-brand-teal pl-6 py-5 pr-4 rounded-r-xl bg-gradient-to-r from-background to-brand-teal-50/20 hover:from-brand-teal-50/30 hover:to-brand-teal-100/30 transition-all duration-300 shadow-soft hover:shadow-medium hover:shadow-teal-glow/10"
                  >
                    <div className="flex items-start justify-between">
                      <p className="text-sm sm:text-base md:text-lg leading-relaxed text-foreground/90 pr-2 sm:pr-4">{useCase}</p>
                      <ArrowRight className="h-5 w-5 text-brand-teal opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all flex-shrink-0" />
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      <SectionDivider variant="zigzag" color="teal" height="sm" />

      {/* Related Services */}
      {relatedServices && relatedServices.length > 0 && (
        <section className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 bg-gradient-to-br from-brand-teal via-brand-teal-dark to-brand-teal text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-teal/90 to-brand-teal-dark/90" />
          <div className="container mx-auto max-w-6xl relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-center mb-8 sm:mb-12 md:mb-16"
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 tracking-tight">
                Related Services
              </h2>
              <p className="text-base sm:text-lg text-white/90 max-w-2xl mx-auto px-2">
                Explore complementary services that work seamlessly together
              </p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedServices.map((service, index) => (
                <motion.div
                  key={service.href}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
                >
                  <motion.div
                    whileHover={{ y: -4, scale: 1.02 }}
                  >
                    <Link href={service.href} className="block group h-full">
                      <div className="h-full p-6 rounded-xl border-2 border-white/20 hover:border-white/40 hover:bg-white/10 transition-all duration-300 bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm shadow-soft hover:shadow-strong hover:shadow-teal-glow/20">
                        <div className="flex items-center justify-between">
                          <span className="text-lg font-semibold text-white group-hover:text-white transition-colors">{service.name}</span>
                          <ArrowRight className="h-5 w-5 text-white/70 group-hover:text-white group-hover:translate-x-2 transition-all flex-shrink-0" />
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      <SectionDivider variant="curve" color="yellow" height="lg" />

      {/* CTA Section */}
      <section className="py-12 sm:py-16 md:py-20 px-4 bg-brand-yellow text-black relative">
        <div className="container mx-auto max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 tracking-tight">
              Interested in {title}?
            </h2>
            <p className="text-base sm:text-lg text-black/90 mb-6 sm:mb-10 leading-relaxed">
              Get in touch with us to discuss your requirements.
            </p>
            <Link href="/contact">
              <Button size="lg" variant="teal" className="bg-brand-teal text-white hover:bg-brand-teal/90">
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

