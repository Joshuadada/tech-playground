import { describe, it, expect, vi } from 'vitest'
import { render, fireEvent } from '@testing-library/svelte'
import Card from '$lib/components/ui/Card.svelte'

describe('Card component', () => {
  it('renders a plain card without button role when not interactive', () => {
    const { container } = render(Card, {
      props: {
        interactive: false,
      },
    })

    const card = container.firstElementChild
    expect(card).not.toHaveAttribute('role', 'button')
    expect(card).not.toHaveAttribute('tabindex')
  })

  it('renders as keyboard-accessible button when interactive', async () => {
    const handleClick = vi.fn()
    const { getByRole } = render(Card, {
      props: {
        interactive: true,
        onclick: handleClick,
      },
    })

    const card = getByRole('button')
    expect(card).toHaveAttribute('tabindex', '0')

    await fireEvent.click(card)
    expect(handleClick).toHaveBeenCalledTimes(1)

    // Verify keyboard Enter triggers click
    await fireEvent.keyDown(card, { key: 'Enter' })
    expect(handleClick).toHaveBeenCalledTimes(2)
  })
})
