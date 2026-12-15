import { render, screen } from '@testing-library/react'
import { StatusBadge } from './StatusBadge'

describe('StatusBadge', () => {
    it('renders the status label', () => {
        render(<StatusBadge>Geplant</StatusBadge>)

        expect(screen.getByText('Geplant')).toBeInTheDocument()
    })

    it('uses the neutral variant by default', () => {
        render(<StatusBadge>Geplant</StatusBadge>)

        expect(screen.getByText('Geplant')).toHaveClass(
            'status-badge--neutral'
        )
    })

    it('applies the correct variant class', () => {
        render(
            <StatusBadge variant="success">
                Abgeschlossen
            </StatusBadge>
        )

        expect(screen.getByText('Abgeschlossen')).toHaveClass(
            'status-badge--success'
        )
    })
})