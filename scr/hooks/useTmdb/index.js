import { useAtom } from 'jotai';
import atoms from '../../atoms';
import tmdbDataSource from '../../dataSources/tmdb';
import { useMemo } from 'react';

const useTmdb = () => {
  const [nowPlayingMovies, setNowPlayingMovies] = useAtom(atoms.nowPlayingMovies);
  const [popularMovies, setPopularMovies] = useAtom(atoms.popularMovies);
  const [genres, setGenres] = useAtom(atoms.movieGenres);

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

  return {
    nowPlayingMovies,
    getNowPlaying,
    popularMovies,
    getPopularMovies,
    sectionedMovies,
    genres,
    getMovieDetail,
  };
};

export default useTmdb;
