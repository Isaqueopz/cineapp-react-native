import { useAtom } from 'jotai';
import { useCallback, useEffect, useMemo, useRef } from 'react';
import atoms from '../../atoms';
import asyncStorage, { keys } from '../../asyncStorage';

const useFavorites = () => {
  const [favorites, setFavorites] = useAtom(atoms.favoriteMovies);
  const [genres] = useAtom(atoms.movieGenres);
  const isHydrated = useRef(false);

  useEffect(() => {
    asyncStorage.loadData({ key: keys.favoriteMovies }).then((stored) => {
      if (Array.isArray(stored)) {
        setFavorites(stored);
      }
      isHydrated.current = true;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!isHydrated.current) return;
    asyncStorage
      .saveData({ key: keys.favoriteMovies, value: favorites })
      .catch((err) => console.error('Falha ao persistir favoritos:', err));
  }, [favorites]);

  const addFavorite = useCallback(
    (movie) => {
      setFavorites((prev) => {
        if (prev.some((m) => m.id === movie.id)) return prev;
        return [...prev, movie];
      });
    },
    [],
  );

  const removeFavorite = useCallback(
    (movieId) => {
      setFavorites((prev) => prev.filter((m) => m.id !== movieId));
    },
    [],
  );

  const isFavorite = (movieId) => favorites.some((m) => m.id === movieId);

  const favoritesByGenre = useMemo(() => {
    if (favorites.length === 0) return [];

    const sections = {};

    favorites.forEach((movie) => {
      const genreIds = movie.genre_ids ?? [];

      if (genreIds.length === 0) {
        if (!sections.__outros__) {
          sections.__outros__ = { title: 'Outros', genreId: null, data: [] };
        }
        sections.__outros__.data.push(movie);
        return;
      }

      const primaryGenreId = genreIds[0];
      const genreEntry = genres.find((g) => g.id === primaryGenreId);
      const genreName = genreEntry?.name ?? 'Outros';
      const sectionKey = genreEntry ? String(primaryGenreId) : '__outros__';

      if (!sections[sectionKey]) {
        sections[sectionKey] = {
          title: genreName,
          genreId: primaryGenreId,
          data: [],
        };
      }
      sections[sectionKey].data.push(movie);
    });

    return Object.values(sections).sort((a, b) => b.data.length - a.data.length);
  }, [favorites, genres]);

  return {
    favorites,
    favoritesByGenre,
    addFavorite,
    removeFavorite,
    isFavorite,
  };
};

export default useFavorites;
