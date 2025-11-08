// src/pages/HomePage.jsx
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';

function HomePage() {
  const [stopId, setStopId] = useState('');
  const navigate = useNavigate();
  const { favorites, removeFavorite } = useFavorites(); // (Incluyo la función 'remove')

  const handleSubmit = (e) => {
    e.preventDefault();
    if (stopId.trim()) {
      navigate(`/paradero/${stopId.trim().toUpperCase()}`);
    }
  };

  const handleRemoveClick = (e, stopId) => {
    e.stopPropagation();
    e.preventDefault();
    removeFavorite(stopId);
  };

  return (
    <div className="mt-3 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
      
      {/* Columna 1: Formulario de Búsqueda */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold mb-4 text-center">
          Consulta tu Paradero
        </h1>
        <form onSubmit={handleSubmit}>
          <label htmlFor="stopId" className="block text-sm font-medium text-gray-700">
            Código del Paradero (Ej: PA10)
          </label>

          <div className="mt-3 flex rounded-md shadow-sm ring-1 ring-gray-400 focus-within:ring-2 focus-within:ring-red-600">
            
            {/* --- 2. INPUT MODIFICADO --- */}
            <input
              type="text"
              id="stopId"
              value={stopId}
              onChange={(e) => setStopId(e.target.value)}
              className="ps-2 flex-1 block w-full rounded-none rounded-l-md border-0 focus:ring-0 sm:text-sm"
              placeholder="PA10"
            />

            {/* --- 3. BOTÓN MODIFICADO --- */}
            <button
              type="submit"
              className="inline-flex items-center rounded-r-md border-0 bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 focus:outline-none"
            >
              Buscar
            </button>
          </div>
        </form>
      </div>

      {/* Columna 2: Lista de Favoritos (sigue igual) */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4 text-center">
          ⭐ Mis Favoritos
        </h2>
        {favorites.length > 0 ? (
          <ul className="divide-y divide-gray-200">
            {favorites.map((fav) => (
              <li 
                key={fav.id} 
                className="py-3 flex justify-between items-center"
              >
                <Link
                  to={`/paradero/${fav.id}`}
                  className="group block rounded-md p-3 hover:bg-gray-50 flex-grow"
                >
                  <p className="text-lg font-medium text-red-600 group-hover:text-red-800">
                    {fav.id}
                  </p>
                  <p className="text-sm text-gray-500">{fav.name}</p>
                </Link>
                <button
                  onClick={(e) => handleRemoveClick(e, fav.id)}
                  className="ml-4 p-2 rounded-full text-gray-400 hover:text-red-600 hover:bg-red-100"
                  title="Eliminar favorito"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-center text-gray-500">
            Aún no tienes paraderos favoritos.
            <br />
            Busca uno y agrégalo.
          </p>
        )}
      </div>

    </div>
  );
}

export default HomePage;