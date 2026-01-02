"use client"

import Link from "next/link"
import { ChevronRight, Home } from "lucide-react"
import { cn } from "@/lib/utils"

interface BreadcrumbItem {
  label: string
  href?: string
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[]
  className?: string
  variant?: "light" | "dark"
}

export function Breadcrumbs({ items, className, variant = "dark" }: BreadcrumbsProps) {
  const isLight = variant === "light"
  
  return (
    <nav 
      aria-label="Breadcrumb" 
      className={cn(
        "flex flex-row items-center flex-wrap gap-x-1 sm:gap-x-2 text-xs sm:text-sm font-medium",
        isLight ? "text-white" : "text-foreground",
        className
      )}
    >
      <Link
        href="/"
        className={cn(
          "transition-colors inline-flex items-center hover:opacity-80 flex-shrink-0",
          isLight ? "text-white/90 hover:text-white" : "text-muted-foreground hover:text-foreground"
        )}
      >
        <Home className="h-4 w-4" />
      </Link>
      {items.map((item, index) => (
        <span key={index} className="inline-flex items-center gap-x-2 flex-shrink-0">
          <ChevronRight className={cn(
            "h-4 w-4 flex-shrink-0",
            isLight ? "text-white/70" : "text-muted-foreground"
          )} />
          {item.href && index < items.length - 1 ? (
            <Link
              href={item.href}
              className={cn(
                "transition-colors hover:opacity-80 inline-block",
                isLight ? "text-white/90 hover:text-white" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {item.label}
            </Link>
          ) : (
            <span className={cn(
              "inline-block",
              isLight 
                ? "text-white font-semibold" 
                : index === items.length - 1 
                  ? "text-foreground font-semibold" 
                  : "text-muted-foreground"
            )}>
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  )
}

