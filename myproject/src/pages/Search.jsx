import React, { useState } from 'react';
import useMovies from '../hooks/useMovies';
import MovieCard from '../components/MovieCard';
import Pagination from '../components/Pagination';

export default function Search() {
  const [q, setQ] = useState('');
  const [page, setPage] = useState(1);
  const { data, loading, error } = useMovies(q, page);

  function onSearch(e) { e.preventDefault(); setPage(1); /* hook will run */ }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Movie Search</h1>
      <form onSubmit={onSearch} className="flex gap-2 mb-4">
        <input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Search movies..." className="flex-1 p-2 border rounded" />
        <button className="px-3 py-2 bg-blue-600 text-white rounded">Search</button>
      </form>

      {loading && <div>Loading...</div>}
      {error && <div className="text-red-600">{error}</div>}

      <div className="space-y-3">
        {data.results?.map(m => <MovieCard key={m.id} m={m} />)}
      </div>

      {data.total_pages > 1 && (
        <div className="mt-4">
          <Pagination page={data.page} total={Math.min(500, data.total_pages)} onChange={(p)=>setPage(p)} />
        </div>
      )}
    </div>
  );
}
