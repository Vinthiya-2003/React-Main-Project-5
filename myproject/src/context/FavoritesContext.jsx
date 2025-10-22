import React, { createContext, useState, useEffect } from 'react';

export const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [ids, setIds] = useState(() => {
    try { return JSON.parse(localStorage.getItem('fav_movies')||'[]'); } catch { return []; }
  });

  useEffect(() => { localStorage.setItem('fav_movies', JSON.stringify(ids)); }, [ids]);

  function toggle(id) {
    setIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  }
  return (
    <FavoritesContext.Provider value={{ ids, toggle }}>
      {children}
    </FavoritesContext.Provider>
  );
}
