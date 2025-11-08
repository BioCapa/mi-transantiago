// src/pages/StopPage.jsx
import { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';

// Función Helper para calcular la hora de llegada
const getArrivalTime = (minutes) => {
  if (typeof minutes !== 'number') return '';
  const now = new Date();
  now.setMinutes(now.getMinutes() + minutes);
  const hours = now.getHours().toString().padStart(2, '0');
  const mins = now.getMinutes().toString().padStart(2, '0');
  return `${hours}:${mins}`;
};

function StopPage() {
  const { stopId } = useParams(); 
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { favorites, toggleFavorite } = useFavorites();

  // useEffect para buscar los datos (usando el proxy /api/)
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      setData(null); 
      try {
        const response = await fetch(`/api/red/bus-stop/${stopId}`);
        if (!response.ok) {
          throw new Error(`Error de red: ${response.status}`);
        }
        const apiData = await response.json(); 
        if (apiData.status_code === 0) {
          setData(apiData);
        } else {
          setError(apiData.status_description || 'Paradero no encontrado.');
        }
      } catch (err) {
        setError('No pudimos obtener información en estos momentos.');
      }
      setLoading(false);
    };
    fetchData();
  }, [stopId]);

  // Lógica de 'getBuses'
  const buses = useMemo(() => {
    
    
    if (!data || !data.services) return [];
    
    const allBuses = [];
    
    data.services.forEach(service => {
      if (service.buses.length > 0) {
        service.buses.forEach(bus => {
          // Lógica robusta para claves inconsistentes
          const minTime = bus.min_arrival_time || bus["min arrival time"];
          const maxTime = bus.max_arrival_time || bus["max arrival time"];
          const distance = bus.meters_distance || bus["meters distance"];

          if (minTime !== undefined && maxTime !== undefined && distance !== undefined) {
            allBuses.push({
              serviceId: service.id,
              id: bus.id,
              meters_distance: distance,
              min_arrival_time: minTime,
              max_arrival_time: maxTime,
              min_clock_time: getArrivalTime(minTime),
              max_clock_time: getArrivalTime(maxTime),
            });
          }
        });
      }
    });
    
    allBuses.sort((a, b) => a.min_arrival_time - b.min_arrival_time);
    return allBuses;
  }, [data]); // Se recalcula solo si 'data' cambia

  // Lógica de 'isFavorite'
  const isFavorite = useMemo(() => {
    if (!data) return false;
    return favorites.some(fav => fav.id === data.id);
  }, [data, favorites]);

  const handleFavoriteClick = () => {
    if (data) {
      toggleFavorite({ id: data.id, name: data.name });
    }
  };

  // --- RENDERIZADO CONDICIONAL ---
  return (
    <div className="bg-white p-6 rounded-lg shadow-md max-w-2xl mx-auto">
      <Link to="/" className="text-blue-600 hover:text-blue-800 mb-4 inline-block">
        &larr; Buscar otro paradero
      </Link>
      
      {loading && (
        <p className="text-center text-gray-500">
          Cargando datos del paradero {stopId}...
        </p>
      )}
      
      {!loading && error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
          <strong className="font-bold">Error: </strong>
          <span className="block sm:inline">{error}</span>
        </div>
      )}

      {!loading && !error && data && (
        <>
          <div className="flex justify-between items-center mb-4 pb-4 border-b">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{data.id}</h1>
              <h2 className="text-lg text-gray-600">{data.name}</h2>
            </div>
            <button
              onClick={handleFavoriteClick}
              className={`px-4 py-2 rounded-md font-medium text-sm ${isFavorite ? 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200' : 'bg-green-300 text-gray-800 hover:bg-green-400'}`}
            >
              {isFavorite ? '⭐ Quitar de Favoritos' : '☆ Agregar a Favoritos'}
            </button>
          </div>
          
          {buses.length > 0 ? (
            <ul className="divide-y divide-gray-200">
              {buses.map((bus) => (
                <li key={`${bus.serviceId}-${bus.id}`} className="flex justify-between items-center py-4">
                  <div className="flex items-center">
                    <span className="bg-gray-800 text-white font-bold py-1 px-3 rounded-md text-lg w-20 text-center">
                      {bus.serviceId}
                    </span>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900 text-lg">
                      {bus.min_arrival_time === 0 ? "Menos de 5" : `${bus.min_arrival_time} - ${bus.max_arrival_time}`} min.
                    </p>
                    <p className="text-sm text-gray-500">
                      Aprox. {bus.min_arrival_time === 0 
                        ? bus.max_clock_time 
                        : `${bus.min_clock_time} - ${bus.max_clock_time}`
                      }
                    </p>
                    <p className="text-sm text-gray-500 mt-1"> 
                      {(bus.meters_distance / 1000).toFixed(1)} km
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-center text-gray-500">No hay buses próximos para este paradero.</p>
          )}
        </>
      )}
    </div>
  );
}

export default StopPage;