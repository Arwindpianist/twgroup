import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { Loader2 } from "lucide-react"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-all duration-150 ease-out active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105 active:scale-95 shadow-md hover:shadow-lg transition-all duration-150",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90 hover:scale-105 active:scale-95 shadow-md hover:shadow-lg transition-all duration-150",
        outline:
          "border-2 border-primary bg-background text-primary hover:bg-primary hover:text-primary-foreground hover:scale-105 active:scale-95 transition-all duration-150",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80 hover:scale-105 active:scale-95 transition-all duration-150",
        ghost: "hover:bg-accent hover:text-accent-foreground hover:scale-105 active:scale-95 transition-all duration-150",
        link: "text-primary underline-offset-4 hover:underline hover:scale-105 active:scale-95 transition-all duration-150",
        navy: "bg-gradient-to-br from-brand-navy to-brand-navy-dark text-brand-navy-foreground hover:from-brand-navy-light hover:to-brand-navy hover:scale-105 active:scale-95 shadow-strong hover:shadow-navy-glow active:shadow-md transition-all duration-150",
        blue: "bg-gradient-to-br from-brand-teal to-brand-teal-dark text-white hover:from-brand-teal-light hover:to-brand-teal hover:scale-105 active:scale-95 shadow-strong hover:shadow-teal-glow active:shadow-md transition-all duration-150",
        teal: "bg-gradient-to-br from-brand-teal to-brand-teal-dark text-white hover:from-brand-teal-light hover:to-brand-teal hover:scale-105 active:scale-95 shadow-strong hover:shadow-teal-glow active:shadow-md transition-all duration-150",
        yellow: "bg-gradient-to-br from-brand-yellow to-brand-yellow-dark text-black hover:from-brand-yellow-light hover:to-brand-yellow hover:scale-105 active:scale-95 shadow-strong hover:shadow-yellow-glow active:shadow-md transition-all duration-150",
        "on-image": "bg-white text-brand-teal hover:bg-white/95 border-2 border-white hover:scale-105 active:scale-95 shadow-strong hover:shadow-strong hover:shadow-teal-glow/30 active:shadow-md font-semibold transition-all duration-150",
      },
      size: {
        default: "h-10 px-4 py-2 min-h-[44px]",
        sm: "h-9 rounded-md px-3 min-h-[40px]",
        lg: "h-12 sm:h-11 rounded-md px-6 sm:px-8 min-h-[48px]",
        icon: "h-10 w-10 min-h-[44px] min-w-[44px]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
  loading?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, loading = false, children, disabled, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        disabled={disabled || loading}
        {...props}
      >
        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {children}
      </Comp>
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }

