import * as React from "react"
import { Dialog as DialogPrimitive } from "radix-ui"
import { cn } from "@/lib/utils"

const Dialog = DialogPrimitive.Root
const DialogTitle = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn("font-pixel text-base leading-none text-foreground", className)}
    {...props}
  />
))
DialogTitle.displayName = "DialogTitle"

/** Full screen on mobile, centered box on md+. Header/body/footer stack so the body scrolls and the footer stays visible. */
function DialogContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Content>) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/50" />
      <DialogPrimitive.Content
        data-slot="dialog-content"
        aria-describedby={undefined}
        className={cn(
          "fixed z-50 flex flex-col overflow-hidden border-foreground bg-white outline-none",
          "inset-0 border-0",
          "md:inset-auto md:left-1/2 md:top-1/2 md:w-[calc(100%-2rem)] md:max-w-md md:max-h-[90dvh] md:-translate-x-1/2 md:-translate-y-1/2 md:border-2 md:shadow-[4px_4px_0_0_var(--foreground)]",
          className
        )}
        {...props}
      >
        {children}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  )
}

function DialogHeader({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-header"
      className={cn("flex shrink-0 items-center justify-between gap-3 border-b-2 border-foreground bg-primary px-4 py-3", className)}
      {...props}
    >
      {children}
      <DialogPrimitive.Close
        aria-label="Close"
        className="flex size-8 max-md:size-10 shrink-0 cursor-pointer items-center justify-center border-2 border-foreground bg-white font-pixel text-base leading-none shadow-[2px_2px_0_0_var(--foreground)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
      >
        <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
          <path d="M1 1h2v2H1zm8 0h2v2H9zM3 3h2v2H3zm4 0h2v2H7zM5 5h2v2H5zM3 7h2v2H3zm4 0h2v2H7zM1 9h2v2H1zm8 0h2v2H9z" />
        </svg>
      </DialogPrimitive.Close>
    </div>
  )
}

function DialogBody({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-body"
      className={cn("px-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain p-4", className)}
      {...props}
    />
  )
}

function DialogFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn("flex shrink-0 justify-end gap-2 border-t-2 border-foreground bg-white px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]", className)}
      {...props}
    />
  )
}

export { Dialog, DialogBody, DialogContent, DialogFooter, DialogHeader, DialogTitle }
