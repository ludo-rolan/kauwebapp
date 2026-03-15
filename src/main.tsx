import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import createBrowserRouter from './routes'
import './index.css'
import { RouterProvider } from 'react-router/dom'

const router = createBrowserRouter


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
