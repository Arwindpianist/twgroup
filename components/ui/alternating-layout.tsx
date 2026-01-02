"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface AlternatingLayoutProps {
  image: {
    src: string
    alt: string
    priority?: boolean
  }
  content: ReactNode
  reverse?: boolean
  imagePosition?: "left" | "right"
  className?: string
  imageClassName?: string
  contentClassName?: string
}

export function AlternatingLayout({
  image,
  content,
  reverse = false,
  imagePosition,
  className,
  imageClassName,
  contentClassName,
}: AlternatingLayoutProps) {
  const position = imagePosition || (reverse ? "right" : "left")
  const isImageLeft = position === "left"

  return (
    <section className={cn("py-12 sm:py-16 md:py-24 lg:py-32 px-4", className)}>
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: isImageLeft ? -40 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={cn(
              "relative h-[250px] sm:h-[350px] md:h-[450px] lg:h-[600px] overflow-hidden rounded-xl shadow-strong",
              !isImageLeft && "lg:order-2",
              imageClassName
            )}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority={image.priority}
              className="object-cover"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 50vw"
              quality={85}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/40" />
            <div className="absolute inset-0 ring-2 ring-brand-teal/20 rounded-xl" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: isImageLeft ? 40 : -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className={cn(
              "space-y-6",
              !isImageLeft && "lg:order-1",
              contentClassName
            )}
          >
            {content}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

