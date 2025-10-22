import axios from 'axios';
const TMDB_KEY = import.meta.env.VITE_TMDB_KEY;
const client = axios.create({ baseURL: 'https://api.themoviedb.org/3' });

export const searchMovies = (query, page=1) =>
  client.get('/search/movie', { params: { api_key: TMDB_KEY, query, page } });

export const getMovie = (id) =>
  client.get(`/movie/${id}`, { params: { api_key: TMDB_KEY, append_to_response: 'credits' }});
