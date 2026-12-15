import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Select } from './Select'

const options = [
    { value: 'technical', label: 'Technisch' },
    { value: 'soft-skills', label: 'Soft Skills' },
]

describe('Select', () => {
    it('renders the select with its options', () => {
        render(<Select label="Kategorie" options={options} />)

        expect(screen.getByRole('combobox')).toBeInTheDocument()

        expect(
            screen.getByRole('option', { name: 'Technisch' })
        ).toBeInTheDocument()

        expect(
            screen.getByRole('option', { name: 'Soft Skills' })
        ).toBeInTheDocument()
    })

    it('allows the user to select an option', async () => {
        const user = userEvent.setup()

        render(<Select label="Kategorie" options={options} />)

        const select = screen.getByRole('combobox')

        await user.selectOptions(select, 'soft-skills')

        expect(select).toHaveValue('soft-skills')
    })

    it('displays an error message', () => {
        render(
            <Select
                label="Kategorie"
                options={options}
                error="Bitte wähle eine Kategorie aus."
            />
        )

        expect(
            screen.getByText('Bitte wähle eine Kategorie aus.')
        ).toBeInTheDocument()

        expect(screen.getByRole('combobox')).toHaveAttribute(
            'aria-invalid',
            'true'
        )
    })

    it('prevents selection when disabled', async () => {
        const user = userEvent.setup()

        render(
            <Select
                label="Kategorie"
                options={options}
                defaultValue="technical"
                disabled
            />
        )

        const select = screen.getByRole('combobox')

        expect(select).toBeDisabled()

        await user.selectOptions(select, 'soft-skills')

        expect(select).toHaveValue('technical')
    })

    it('marks the select as required', () => {
        render(<Select options={options} required />)

        expect(screen.getByRole('combobox')).toBeRequired()
    })
})