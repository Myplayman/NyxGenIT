import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/*
 * Pill buttons. Orange is the primary call to action (black text on orange
 * passes AA); other variants take their colours from the surface tokens.
 */
const buttonVariants = cva(
  "group/btn relative inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-sans font-bold tracking-[0.01em] border transition-[background-color,color,border-color,transform] duration-300 ease-out active:scale-[0.96] active:duration-100 [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--orange)] disabled:pointer-events-none disabled:opacity-60 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:transition-transform [&_svg]:duration-500 [&_svg]:ease-[var(--ease-nyx)] hover:[&_svg]:translate-x-0.5 hover:[&_svg]:-translate-y-0.5",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--orange)] text-[#0b0b0f] border-[var(--orange)] hover:bg-white hover:border-white hover:text-[#0b0b0f] active:bg-white active:border-white",
        primary:
          "bg-[var(--orange)] text-[#0b0b0f] border-[var(--orange)] hover:bg-white hover:border-white hover:text-[#0b0b0f] active:bg-white active:border-white",
        outline:
          "bg-transparent [border-color:var(--button-outline)] text-foreground hover:border-[var(--orange)] hover:text-[var(--orange)]",
        secondary:
          "bg-transparent [border-color:var(--button-outline)] text-foreground hover:border-foreground",
        ghost: "border-transparent hover:bg-foreground/5",
        link: "border-transparent text-foreground underline underline-offset-4 decoration-[var(--orange)]",
        destructive: "bg-destructive text-destructive-foreground border-destructive",
      },
      size: {
        default: "min-h-11 px-6 text-[0.9375rem]",
        sm: "min-h-10 px-4 text-sm",
        lg: "min-h-12 px-7 text-base",
        xl: "min-h-14 px-5 sm:px-8 text-[1.0625rem]", // px-5 on phones: the longest labels fit a 320px screen
        icon: "h-11 w-11",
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
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
