import * as React from "react"
import { cn } from "../../lib/utils"

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {}

const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <select
        className={cn(
          "flex h-10 w-full rounded-lg border border-slate-200 bg-[#fdfcfb] px-3 py-2 text-sm text-slate-900 transition-colors",
          "focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400",
          "hover:border-slate-300",
          "disabled:cursor-not-allowed disabled:opacity-50",
          "appearance-none bg-[url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E\")] bg-no-repeat bg-[right_0.75rem_center]",
          "dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100",
          "dark:focus:border-indigo-500 dark:hover:border-slate-600",
          className
        )}
        ref={ref}
        {...props}
      >
        {children}
      </select>
    )
  }
)
Select.displayName = "Select"

export { Select }
