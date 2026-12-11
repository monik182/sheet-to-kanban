import * as React from "react"
import { cn } from "@/lib/utils"

const fieldClass =
  "w-full min-w-0 border-2 border-foreground bg-white px-2 font-body text-base md:text-sm text-foreground shadow-[2px_2px_0_0_var(--foreground)] outline-none placeholder:text-muted-foreground focus-visible:bg-[color-mix(in_srgb,var(--ring)_25%,white)] disabled:cursor-not-allowed disabled:opacity-50"

function Input({ className, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      data-slot="input"
      className={cn(fieldClass, "h-9 max-md:h-10", className)}
      {...props}
    />
  )
}

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(fieldClass, "py-1.5 resize-none", className)}
      {...props}
    />
  )
}

export { Input, Textarea }
