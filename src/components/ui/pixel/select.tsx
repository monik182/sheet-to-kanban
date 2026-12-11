import * as React from "react"
import { Select as SelectPrimitive } from "radix-ui"
import { cn } from "@/lib/utils"

const Select = SelectPrimitive.Root
const SelectValue = SelectPrimitive.Value
const SelectGroup = SelectPrimitive.Group

function SelectTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Trigger>) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      className={cn(
        "flex h-9 max-md:h-10 w-full min-w-0 items-center justify-between gap-2 border-2 border-foreground bg-white px-2 font-pixel text-[13px] text-foreground shadow-[2px_2px_0_0_var(--foreground)] outline-none cursor-pointer data-[placeholder]:text-muted-foreground focus-visible:bg-[color-mix(in_srgb,var(--ring)_25%,white)] disabled:cursor-not-allowed disabled:opacity-50 [&>span]:truncate",
        className
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon asChild>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" className="shrink-0" aria-hidden="true">
          <path d="M1 3h2v2h2v2h2V5h2V3h2v2h-2v2H8v2H4V7H2V5H1z" />
        </svg>
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  )
}

function SelectContent({
  className,
  children,
  position = "popper",
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Content>) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        data-slot="select-content"
        position={position}
        sideOffset={6}
        collisionPadding={12}
        className={cn(
          "z-[100] min-w-[var(--radix-select-trigger-width)] max-h-[min(var(--radix-select-content-available-height),18rem)] border-2 border-foreground bg-white text-foreground shadow-[3px_3px_0_0_var(--foreground)]",
          className
        )}
        {...props}
      >
        <SelectPrimitive.Viewport className="px-scroll overscroll-contain p-1">
          {children}
        </SelectPrimitive.Viewport>
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  )
}

function SelectItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Item>) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        "relative flex min-h-9 max-md:min-h-11 w-full cursor-pointer select-none items-center py-1 pl-2 pr-7 font-pixel text-[13px] outline-none data-[highlighted]:bg-ring data-[state=checked]:bg-muted data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        className
      )}
      {...props}
    >
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator className="absolute right-2">
        <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor" aria-hidden="true">
          <path d="M8 1h2v2H8v2H6v2H4v2H2V7H0V5h2v2h2V5h2V3h2z" />
        </svg>
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  )
}

export { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue }
