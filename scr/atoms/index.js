import { atom } from 'jotai';

const nowPlayingMovies = atom([]);
const popularMovies = atom([]);
const movieGenres = atom([]);
const favoriteMovies = atom([]);

const cinepolisCities = atom([]);
const cinepolisTheaters = atom([]);
const cinepolisCurrentSessions = atom(null);

const atoms = {
  nowPlayingMovies,
  popularMovies,
  movieGenres,
  favoriteMovies,
  cinepolisCities,
  cinepolisTheaters,
  cinepolisCurrentSessions,
};

export default atoms;
