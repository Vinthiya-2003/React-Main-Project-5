import { useState, useEffect } from 'react';
import { searchMovies } from '../utils/api';

export default function useMovies(query, page) {
  const [data, setData] = useState({ results: [], page: 1, total_pages: 1 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!query) { setData({ results: [], page: 1, total_pages: 1 }); return; }
    let mounted = true;
    setLoading(true);
    setError(null);
    searchMovies(query, page)
      .then(res => { if (mounted) setData(res.data); })
      .catch(err => { if (mounted) setError(err.message || 'Failed'); })
      .finally(() => { if (mounted) setLoading(false); });
    return () => { mounted = false; };
  }, [query, page]);

  return { data, loading, error };
}
