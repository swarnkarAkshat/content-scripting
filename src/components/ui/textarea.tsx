import * as React from "react"
import { cn } from "../../lib/utils"

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          "flex w-full rounded-lg border border-slate-200 bg-[#fdfcfb] px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 transition-colors resize-none",
          "focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400",
          "hover:border-slate-300",
          "disabled:cursor-not-allowed disabled:opacity-50",
          "dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500",
          "dark:focus:border-indigo-500 dark:hover:border-slate-600",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Textarea.displayName = "Textarea"

export { Textarea }
