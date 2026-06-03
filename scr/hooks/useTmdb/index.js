import { useAtom } from 'jotai';
import atoms from '../../atoms';
import tmdbDataSource from '../../dataSources/tmdb';
import { useMemo, useState } from 'react';

const useTmdb = () => {
  const [nowPlayingMovies, setNowPlayingMovies] = useAtom(atoms.nowPlayingMovies);
  const [popularMovies, setPopularMovies] = useAtom(atoms.popularMovies);
  const [genres, setGenres] = useAtom(atoms.movieGenres);
  const [loading, setLoading] = useState(false);

  const sectionedMovies = useMemo(() => {
    const sections = [];
    if (nowPlayingMovies.length > 0) {
      sections.push({ title: 'Now Showing', data: nowPlayingMovies, orientation: 'horizontal' });
    }
    if (popularMovies.length > 0) {
      sections.push({ title: 'Popular Movies', data: popularMovies, orientation: 'vertical' });
    }
    return sections;
  }, [nowPlayingMovies, popularMovies]);

  const getNowPlaying = async () => {
    const response = await tmdbDataSource.getNowPlaying();
    const { results } = response;
    setNowPlayingMovies(results);
  };

  const getGenres = async () => {
    const response = await tmdbDataSource.getGenres();
    setGenres(response.genres);
  };

  const getPopularMovies = async () => {
    getGenres();
    const response = await tmdbDataSource.getPopularMovies();
    const { results } = response;
    setPopularMovies(results);
  };

  const getMovieDetail = async (id) => {
    return tmdbDataSource.getMovieDetail(id);
  };

  const searchMovies = async (query) => {
    setLoading(true);
    try {
      const response = await tmdbDataSource.searchMovies(query);
      return response.results ?? [];
    } finally {
      setLoading(false);
    }
  };

  return {
    nowPlayingMovies,
    getNowPlaying,
    popularMovies,
    getPopularMovies,
    sectionedMovies,
    genres,
    getMovieDetail,
    searchMovies,
    loading,
  };
};

export default useTmdb;
