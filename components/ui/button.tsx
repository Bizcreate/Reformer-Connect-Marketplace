// components/ui/button.tsx
"use client"
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "@radix-ui/react-slot"
import { cn } from "@/lib/utils"

const styles = cva(
  "inline-flex items-center justify-center text-sm font-medium transition-colors disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:opacity-90 rounded-full px-4 py-2",
        outline: "border rounded-full px-4 py-2 hover:bg-muted",
        secondary: "bg-secondary text-secondary-foreground rounded-full px-4 py-2",
      },
      size: { default: "h-10", lg: "h-11 px-6", sm: "h-9 px-3" },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
)

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof styles> { asChild?: boolean }
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, asChild, ...props }, ref) => {
  const Comp = asChild ? Slot : "button"
  return <Comp ref={ref} className={cn(styles({ variant, size }), className)} {...props} />
})
Button.displayName = "Button"
