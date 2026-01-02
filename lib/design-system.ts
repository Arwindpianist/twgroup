/**
 * Design System Constants
 * Centralized design tokens for visual consistency
 */

export const typography = {
  h1: "text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight",
  h2: "text-3xl md:text-4xl font-bold tracking-tight",
  h3: "text-2xl font-semibold tracking-tight",
  h4: "text-xl font-semibold tracking-tight",
  body: "text-lg leading-relaxed",
  bodySmall: "text-base leading-relaxed",
}

export const spacing = {
  section: "py-24 px-4",
  sectionSmall: "py-20 px-4",
  container: "container mx-auto",
  gap: {
    small: "gap-6",
    medium: "gap-8",
    large: "gap-10",
  },
}

export const colors = {
  text: {
    primary: "text-foreground",
    secondary: "text-foreground/80",
    muted: "text-muted-foreground",
  },
  bg: {
    section: "bg-background",
    subtle: "bg-muted/20",
  },
}

export const borders = {
  card: "border-b pb-10 hover:border-primary/50 transition-colors",
  divider: "border-t",
}

