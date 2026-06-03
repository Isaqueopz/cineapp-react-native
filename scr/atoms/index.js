import { atom } from 'jotai';

const nowPlayingMovies = atom([]);
const popularMovies = atom([]);
const movieGenres = atom([]);
const favoriteMovies = atom([]);
const purchasedTickets = atom([]);

const cinepolisCities = atom([]);
const cinepolisTheaters = atom([]);
const cinepolisCurrentSessions = atom(null);
const movieWatchProviders = atom(null);

const atoms = {
  nowPlayingMovies,
  popularMovies,
  movieGenres,
  favoriteMovies,
  purchasedTickets,
  cinepolisCities,
  cinepolisTheaters,
  cinepolisCurrentSessions,
  movieWatchProviders,
};

export default atoms;
