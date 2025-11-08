// src/App.jsx
import { Outlet, Link } from 'react-router-dom';

function App() {
  return (
    // Clases de Tailwind para los estilos
    <div className="min-h-screen bg-gradient-to-br from-gray-300 to-gray-900 font-sans">
      <header className="bg-red-600 p-4 shadow-md">
        <nav className="container mx-auto flex justify-center items-center">
          {/* Link para volver al inicio */}
          <Link to="/" className="text-white text-2xl font-bold center">
            ¿Cuándo Llega Mi Transantiago?
          </Link>
          {/* (El link a Favoritos se muestra en la HomePage) */}
        </nav>
      </header>
      
      <main className="container mx-auto p-4">
        {/* Outlet: Aquí se renderizan HomePage o StopPage según la URL */}
        <Outlet />
      </main>
    </div>
  );
}

export default App;