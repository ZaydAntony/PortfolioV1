import { renderToString } from 'react-dom/server'
import App from './App.jsx'

export { allRoutes, routePath, headHtml } from './routes.js'

export function render(route) {
  return renderToString(<App route={route} />)
}
