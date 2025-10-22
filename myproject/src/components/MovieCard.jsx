import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { FavoritesContext } from '../context/FavoritesContext';

export default function MovieCard({ m }) {
  const { ids, toggle } = useContext(FavoritesContext);
  const fav = ids.includes(m.id);
  const poster = m.poster_path ? `https://image.tmdb.org/t/p/w200${m.poster_path}` : '';

  return (
    <div className="p-3 border rounded flex">
      <img src={poster} alt={m.title} style={{ width: 100, height: 150, objectFit: 'cover' }} />
      <div className="ml-3 flex-1">
        <Link to={`/movie/${m.id}`} className="text-lg font-semibold">{m.title}</Link>
        <div className="text-sm text-gray-600">{m.release_date}</div>
        <p className="text-sm mt-2">{m.overview?.slice(0,120)}</p>
        <div className="mt-3">
          <button onClick={() => toggle(m.id)} className="px-2 py-1 border rounded">
            {fav ? 'Unfav' : 'Fav'}
          </button>
        </div>
      </div>
    </div>
  );
}
