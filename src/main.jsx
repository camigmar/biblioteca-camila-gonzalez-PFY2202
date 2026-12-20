import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { ApolloProvider } from '@apollo/client'
import { Provider } from 'react-redux'
import '@fontsource-variable/plus-jakarta-sans'
import './styles/global.css'
import './styles/tailwind.css'
import App from './App.jsx'
import { apolloClient } from './api/apolloClient.js'
import { store } from './store/index.js'

// Ruta base del sitio (la "base" de vite.config.js), sin la barra final
const rutaBase = import.meta.env.BASE_URL.replace(/\/$/, '')

// Inicia MSW (el backend simulado). Corre también en producción,
// porque GitHub Pages no tiene backend
async function enableMocking() {
  const { worker } = await import('./mocks/browser.js')
  await worker.start({
    serviceWorker: { url: `${import.meta.env.BASE_URL}mockServiceWorker.js` },
    // Lo que no tenga handler (imágenes, scripts...) pasa normal
    onUnhandledRequest: 'bypass',
  })

  // Solo dentro de Cypress: deja MSW en la ventana para cambiar respuestas en las pruebas
  if (window.Cypress) {
    const { http, graphql, HttpResponse } = await import('msw')
    window.msw = { worker, http, graphql, HttpResponse }
  }
}

// Se renderiza recién cuando MSW está listo, así ninguna petición se escapa
await enableMocking()

// Provider para Redux, ApolloProvider para GraphQL y BrowserRouter para las rutas
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <ApolloProvider client={apolloClient}>
        <BrowserRouter basename={rutaBase}>
          <App />
        </BrowserRouter>
      </ApolloProvider>
    </Provider>
  </StrictMode>,
)
