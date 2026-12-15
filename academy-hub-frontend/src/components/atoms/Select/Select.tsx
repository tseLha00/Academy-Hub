import { useId } from 'react'
import type { SelectHTMLAttributes } from 'react'
import '../atoms.css'

interface SelectOption {
    value: string
    label: string
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
    label?: string
    options: SelectOption[]
    placeholder?: string
    error?: string
}

export function Select({
                           label,
                           options,
                           placeholder,
                           error,
                           id,
                           required,
                           className = '',
                           ...props
                       }: SelectProps) {
    const generatedId = useId()
    const selectId = id ?? generatedId

    return (
        <div className="text-input-wrapper">
            {label && (
                <label className="text-input-label" htmlFor={selectId}>
                    {label}
                    {required && (
                        <span className="text-input-required"> *</span>
                    )}
                </label>
            )}

            <select
                {...props}
                id={selectId}
                required={required}
                className={`text-input select ${error ? 'text-input--error' : ''} ${className}`.trim()}
                aria-invalid={!!error}
                aria-describedby={error ? `${selectId}-error` : props['aria-describedby']}
            >
                {placeholder && (
                    <option value="" disabled>
                        {placeholder}
                    </option>
                )}

                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>

            {error && (
                <span
                    id={`${selectId}-error`}
                    className="text-input-error"
                >
          {error}
        </span>
            )}
        </div>
    )
}