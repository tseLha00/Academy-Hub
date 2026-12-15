import { useId } from 'react'
import type { InputHTMLAttributes } from 'react'
import '../atoms.css'

interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string
    error?: string
}

export function TextInput({
                              label,
                              error,
                              id,
                              required,
                              className = '',
                              type = 'text',
                              ...props
                          }: TextInputProps) {
    const generatedId = useId()
    const inputId = id ?? generatedId

    return (
        <div className="text-input-wrapper">
            {label && (
                <label className="text-input-label" htmlFor={inputId}>
                    {label}
                    {required && (
                        <span className="text-input-required"> *</span>
                    )}
                </label>
            )}

            <input
                {...props}
                id={inputId}
                type={type}
                required={required}
                className={`text-input ${error ? 'text-input--error' : ''} ${className}`.trim()}
                aria-invalid={!!error}
                aria-describedby={error ? `${inputId}-error` : props['aria-describedby']}
            />

            {error && (
                <span
                    id={`${inputId}-error`}
                    className="text-input-error"
                >
          {error}
        </span>
            )}
        </div>
    )
}