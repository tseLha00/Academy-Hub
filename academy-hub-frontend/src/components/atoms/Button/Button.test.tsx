import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Button } from './Button'

describe('Button', () => {
    it('renders the button with its label', () => {
        render(<Button>Speichern</Button>)

        expect(
            screen.getByRole('button', { name: 'Speichern' })
        ).toBeInTheDocument()
    })

    it('calls onClick when clicked', async () => {
        const user = userEvent.setup()
        const onClick = vi.fn()

        render(<Button onClick={onClick}>Speichern</Button>)

        await user.click(screen.getByRole('button'))

        expect(onClick).toHaveBeenCalledTimes(1)
    })

    it('does not call onClick when disabled', async () => {
        const user = userEvent.setup()
        const onClick = vi.fn()

        render(
            <Button disabled onClick={onClick}>
                Speichern
            </Button>
        )

        const button = screen.getByRole('button')

        expect(button).toBeDisabled()

        await user.click(button)

        expect(onClick).not.toHaveBeenCalled()
    })

    it('applies the correct variant class', () => {
        render(<Button variant="danger">Löschen</Button>)

        expect(screen.getByRole('button')).toHaveClass('btn--danger')
    })
})