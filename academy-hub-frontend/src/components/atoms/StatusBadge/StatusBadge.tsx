import type { ReactNode } from 'react'
import '../atoms.css'

interface StatusBadgeProps {
    children: ReactNode
    variant?: 'neutral' | 'info' | 'success' | 'warning' | 'error'
    className?: string
}

export function StatusBadge({
                                children,
                                variant = 'neutral',
                                className = '',
                            }: StatusBadgeProps) {
    return (
        <span
            className={`status-badge status-badge--${variant} ${className}`.trim()}
        >
      {children}
    </span>
    )
}