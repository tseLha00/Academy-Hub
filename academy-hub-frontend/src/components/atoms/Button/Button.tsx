import type { ReactNode } from 'react'
import '../atoms.css'

interface ButtonProps {
    children: ReactNode
    variant?: 'primary' | 'secondary' | 'danger'
    disabled?: boolean
    onClick?: () => void
    type?: 'button' | 'submit' | 'reset'
    className?: string
}

export function Button({
                           children,
                           variant = 'primary',
                           disabled = false,
                           onClick,
                           type = 'button',
                           className = '',
                       }: ButtonProps) {
    return (
        <button
            className={`btn btn--${variant} ${className}`.trim()}
            disabled={disabled}
            onClick={onClick}
            type={type}
        >
            {children}
        </button>
    )
}