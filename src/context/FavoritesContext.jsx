// src/context/FavoritesContext.jsx
import { createContext, useContext, useState, useEffect } from 'react';
import PropTypes from 'prop-types';

const FavoritesContext = createContext();

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites debe ser usado dentro de un FavoritesProvider');
  }
  return context;
};

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState(() => {
    try {
      const storedFavorites = localStorage.getItem('busStopFavorites');
      return storedFavorites ? JSON.parse(storedFavorites) : [];
    } catch (error) {
      console.error('Error al leer localStorage', error);
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('busStopFavorites', JSON.stringify(favorites));
    } catch (error) {
      console.error('Error al guardar en localStorage', error);
    }
  }, [favorites]);

  // Función para agregar/quitar en la página del paradero
  const toggleFavorite = (stopData) => {
    setFavorites((prevFavorites) => {
      const isFavorite = prevFavorites.some(fav => fav.id === stopData.id);
      
      if (isFavorite) {
        return prevFavorites.filter(fav => fav.id !== stopData.id);
      } else {
        const newFavorite = { id: stopData.id, name: stopData.name };
        return [...prevFavorites, newFavorite];
      }
    });
  };

  // --- 1. NUEVA FUNCIÓN AÑADIDA ---
  // Función dedicada a eliminar desde la lista principal
  const removeFavorite = (stopId) => {
    setFavorites((prevFavorites) => {
      return prevFavorites.filter(fav => fav.id !== stopId);
    });
  };

  // --- 2. VALOR ACTUALIZADO ---
  const value = {
    favorites,
    toggleFavorite,
    removeFavorite, // <-- Añadimos la nueva función
  };

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
};

FavoritesProvider.propTypes = {
  children: PropTypes.node.isRequired,
};