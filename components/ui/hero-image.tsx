"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface HeroImageProps {
  src: string
  alt: string
  priority?: boolean
  className?: string
  overlay?: boolean
}

export function HeroImage({ 
  src, 
  alt, 
  priority = false,
  className,
  overlay = true 
}: HeroImageProps) {
  return (
    <div className={cn("relative w-full h-screen md:h-[600px] lg:h-[700px] overflow-hidden", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        className="object-cover"
        sizes="100vw"
        quality={85}
      />
      {overlay && (
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
      )}
    </div>
  )
}

interface SectionImageProps {
  src: string
  alt: string
  className?: string
}

export function SectionImage({ src, alt, className }: SectionImageProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.05 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={cn("relative w-full h-screen md:h-[500px] lg:h-[600px] overflow-hidden", className)}
    >
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 1400px"
        quality={85}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
    </motion.div>
  )
}

