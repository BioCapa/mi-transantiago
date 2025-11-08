// src/main.jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { FavoritesProvider } from './context/FavoritesContext' 

import App from './App.jsx'
import HomePage from './pages/HomePage.jsx' // La página de inicio
import StopPage from './pages/StopPage.jsx' // La página de resultados
import './index.css'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { 
        // ESTA SECCIÓN LE DICE A LA APP:
        // "En la ruta raíz (/), muestra la HomePage"
        index: true, 
        element: <HomePage />, 
      },
      { 
        // ESTA SECCIÓN LE DICE A LA APP:
        // "En la ruta /paradero/ID, muestra la StopPage"
        path: '/paradero/:stopId', 
        element: <StopPage />, 
      }
    ]
  }
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <FavoritesProvider>
      <RouterProvider router={router} />
    </FavoritesProvider>
  </React.StrictMode>,
)