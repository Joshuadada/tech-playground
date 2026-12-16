import { describe, it, expect, vi } from 'vitest'
import { render, fireEvent } from '@testing-library/svelte'
import Button from '$lib/components/ui/Button.svelte'

describe('Button component', () => {
  it('renders a button element with default attributes', () => {
    const { getByRole } = render(Button, {
      props: {
        ariaLabel: 'Action trigger',
      },
    })

    const button = getByRole('button', { name: 'Action trigger' })
    expect(button).toBeInTheDocument()
    expect(button).toHaveAttribute('type', 'button')
  })

  it('triggers click event when clicked', async () => {
    const handleClick = vi.fn()
    const { getByRole } = render(Button, {
      props: {
        ariaLabel: 'Submit button',
        onclick: handleClick,
      },
    })

    const button = getByRole('button', { name: 'Submit button' })
    await fireEvent.click(button)

    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('does not fire click when disabled', async () => {
    const handleClick = vi.fn()
    const { getByRole } = render(Button, {
      props: {
        ariaLabel: 'Disabled trigger',
        disabled: true,
        onclick: handleClick,
      },
    })

    const button = getByRole('button', { name: 'Disabled trigger' })
    expect(button).toBeDisabled()
    await fireEvent.click(button)

    expect(handleClick).not.toHaveBeenCalled()
  })
})
