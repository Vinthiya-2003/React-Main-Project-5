import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getMovie } from '../utils/api';

export default function Details() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    getMovie(id).then(res => { if (mounted) setMovie(res.data); }).finally(()=> mounted && setLoading(false));
    return ()=> mounted = false;
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (!movie) return <div>Not found</div>;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <Link to="/" className="text-blue-600 underline">Back</Link>
      <h1 className="text-2xl font-bold mt-2">{movie.title}</h1>
      <div className="mt-4 prose">{movie.overview}</div>
    </div>
  );
}
