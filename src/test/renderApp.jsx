import { ApolloClient, ApolloProvider, InMemoryCache } from '@apollo/client'
import { render } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router'
import App from '../App.jsx'
import { apolloClient } from '../api/apolloClient.js'
import { crearStore } from '../store/index.js'

// Muestra la app completa en la ruta indicada y devuelve el usuario simulado
export function renderApp(ruta = '/') {
  // Cliente nuevo con la caché vacía; usa la misma conexión que la app
  const cliente = new ApolloClient({ link: apolloClient.link, cache: new InMemoryCache() })
  // Store nuevo en cada prueba para que no se mezclen
  const store = crearStore()

  render(
    <Provider store={store}>
      <ApolloProvider client={cliente}>
        <MemoryRouter initialEntries={[ruta]}>
          <App />
        </MemoryRouter>
      </ApolloProvider>
    </Provider>,
  )

  return userEvent.setup()
}
