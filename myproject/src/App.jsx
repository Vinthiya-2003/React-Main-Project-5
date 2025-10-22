import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { FavoritesProvider } from './context/FavoritesContext';
const Search = lazy(() => import('./pages/Search'));
const Details = lazy(() => import('./pages/Details'));

export default function App() {
  return (
    <FavoritesProvider>
      <BrowserRouter>
        <nav className="bg-white p-3 shadow">
          <div className="max-w-4xl mx-auto">
            <Link to="/" className="font-bold">Movie Search</Link>
          </div>
        </nav>
        <main>
          <Suspense fallback={<div className="p-6">Loading...</div>}>
            <Routes>
              <Route path="/" element={<Search />} />
              <Route path="/movie/:id" element={<Details />} />
            </Routes>
          </Suspense>
        </main>
      </BrowserRouter>
    </FavoritesProvider>
  );
}
