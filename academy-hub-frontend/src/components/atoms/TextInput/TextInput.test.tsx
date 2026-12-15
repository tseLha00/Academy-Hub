import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TextInput } from './TextInput'

describe('TextInput', () => {
    it('renders the input with its label', () => {
        render(<TextInput label="Training Name" />)

        expect(
            screen.getByLabelText('Training Name')
        ).toBeInTheDocument()
    })

    it('accepts user input', async () => {
        const user = userEvent.setup()

        render(<TextInput label="Training Name" />)

        const input = screen.getByLabelText('Training Name')

        await user.type(input, 'Docker Basics')

        expect(input).toHaveValue('Docker Basics')
    })

    it('displays an error message', () => {
        render(
            <TextInput
                label="Training Name"
                error="Dieses Feld ist erforderlich."
            />
        )

        expect(
            screen.getByText('Dieses Feld ist erforderlich.')
        ).toBeInTheDocument()

        expect(screen.getByRole('textbox')).toHaveAttribute(
            'aria-invalid',
            'true'
        )
    })

    it('prevents editing when disabled', async () => {
        const user = userEvent.setup()

        render(
            <TextInput
                label="Training Name"
                defaultValue="Docker Basics"
                disabled
            />
        )

        const input = screen.getByLabelText('Training Name')

        expect(input).toBeDisabled()

        await user.type(input, 'Test')

        expect(input).toHaveValue('Docker Basics')
    })

    it('marks the input as required', () => {
        render(<TextInput label="Training Name" required />)

        expect(screen.getByRole('textbox')).toBeRequired()
    })
})