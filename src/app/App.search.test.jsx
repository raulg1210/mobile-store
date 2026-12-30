import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from './App'

// Con el router real del navegador: el de los demás tests no reproduce el salto del cursor.
describe('buscador con el router del navegador', () => {
  it('mantiene el cursor al escribir en medio del texto', async () => {
    render(<App />)
    const input = await screen.findByRole('searchbox')
    await userEvent.type(input, 'iconia')

    await userEvent.type(input, 'acer ', { initialSelectionStart: 0, initialSelectionEnd: 0 })

    expect(input).toHaveValue('acer iconia')
  })
})
