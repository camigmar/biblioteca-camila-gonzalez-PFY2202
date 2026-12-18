import { ApolloClient, ApolloProvider, InMemoryCache } from '@apollo/client'
import { render } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import App from '../App.jsx'
import { apolloClient } from '../api/apolloClient.js'

// Muestra la app completa en la ruta indicada y devuelve el usuario simulado
export function renderApp(ruta = '/') {
  // Cliente nuevo con la caché vacía; usa la misma conexión que la app
  const cliente = new ApolloClient({ link: apolloClient.link, cache: new InMemoryCache() })

  render(
    <ApolloProvider client={cliente}>
      <MemoryRouter initialEntries={[ruta]}>
        <App />
      </MemoryRouter>
    </ApolloProvider>,
  )

  return userEvent.setup()
}
