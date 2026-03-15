import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from 'react-router'
import './index.css'
import App from '../App.tsx'
import { RouterProvider } from 'react-router/dom'

const router = createBrowserRouter([
  {
    path: '/home',
    Component: App,
  },
])


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
