import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap font-pixel text-[13px] leading-none border-2 border-foreground shadow-[2px_2px_0_0_var(--foreground)] cursor-pointer select-none outline-none transition-[transform,box-shadow,background-color] duration-75 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-white text-foreground hover:bg-muted",
        secondary: "bg-secondary text-foreground hover:brightness-95",
        success: "bg-success text-foreground hover:brightness-95",
        warning: "bg-warning text-foreground hover:brightness-95",
        destructive: "bg-destructive text-white hover:brightness-95",
        link: "border-0 bg-transparent px-1 shadow-none text-foreground underline underline-offset-4 active:translate-x-0 active:translate-y-0",
      },
      size: {
        default: "h-9 px-3 max-md:h-10",
        sm: "h-8 px-2.5 max-md:h-10",
        icon: "size-8 max-md:size-10",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
)

export interface ButtonProps
  extends React.ComponentProps<"button">,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

function Button({ className, variant, size, asChild, ...props }: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button"
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export { Button }
