import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'

// Eén SCSS-bestand voor de hele app: eigen Bootstrap-variabelen + Bootstrap + eigen styling
import './index.scss'
import 'bootstrap-icons/font/bootstrap-icons.css'

import App from './App.jsx'
import Home from './pages/Home.jsx'
import Projects from './pages/Projects.jsx'
import ProjectDetail from './pages/ProjectDetail.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import NotFound from './pages/NotFound.jsx'

/*
 * De router van de app.
 * App.jsx is de layout (navbar + footer). De pagina's worden
 * via <Outlet /> in die layout getoond.
 *
 * Een nieuwe pagina toevoegen?
 *   1. Maak een component in src/pages/
 *   2. Voeg hieronder een route toe in "children"
 *   3. Voeg een link toe in src/data/navigation.js
 */
const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <Home /> },
      { path: 'projecten', element: <Projects /> },
      { path: 'projecten/:slug', element: <ProjectDetail /> },
      { path: 'over-mij', element: <About /> },
      { path: 'contact', element: <Contact /> },
      { path: '*', element: <NotFound /> },
    ],
  },
], {
  // Zorgt dat de routes ook werken als de site in een submap staat (GitHub Pages)
  basename: import.meta.env.BASE_URL,
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
