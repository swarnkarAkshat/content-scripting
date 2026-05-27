declare module 'lucide-react' {
  import { FC, SVGProps } from 'react'

  export interface IconProps extends SVGProps<SVGSVGElement> {
    size?: number | string
    color?: string
    strokeWidth?: number | string
    absoluteStrokeWidth?: boolean
  }

  export type LucideIcon = FC<IconProps>

  export const Sparkles: LucideIcon
  export const Copy: LucideIcon
  export const Check: LucideIcon
  export const Zap: LucideIcon
  export const Target: LucideIcon
  export const FileText: LucideIcon
  export const Globe: LucideIcon
  export const Mic2: LucideIcon
  export const MessageSquare: LucideIcon
  export const StickyNote: LucideIcon
  export const ChevronRight: LucideIcon
}
