import { renderToString } from 'react-dom/server'
import App from './App'

export { cabinet } from './contactConfig'

export function render(page) {
  return renderToString(<App page={page} />)
}
