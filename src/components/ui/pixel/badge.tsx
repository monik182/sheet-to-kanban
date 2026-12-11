import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center gap-1 border-2 border-foreground px-1.5 py-0.5 font-pixel text-[11px] leading-none text-foreground",
  {
    variants: {
      variant: {
        default: "bg-primary",
        outline: "bg-white",
        secondary: "bg-secondary",
        accent: "bg-accent",
      },
    },
    defaultVariants: { variant: "outline" },
  }
)

export interface BadgeProps
  extends React.ComponentProps<"span">,
    VariantProps<typeof badgeVariants> {
  asChild?: boolean
}

function Badge({ className, variant, asChild, ...props }: BadgeProps) {
  const Comp = asChild ? Slot.Root : "span"
  return <Comp data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge }
