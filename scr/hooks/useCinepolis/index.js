import { useState } from 'react';
import { useAtom } from 'jotai';
import atoms from '../../atoms';
import cinepolisDataSource from '../../dataSources/cinepolis';

const useCinepolis = () => {
  const [cities, setCities] = useAtom(atoms.cinepolisCities);
  const [theaters, setTheaters] = useAtom(atoms.cinepolisTheaters);
  const [currentSessions, setCurrentSessions] = useAtom(atoms.cinepolisCurrentSessions);
  const [loading, setLoading] = useState(false);

  const getCities = async () => {
    setLoading(true);
    const response = await cinepolisDataSource.getCities();
    setCities(response.cities);
    setLoading(false);
  };

  const getTheatersByCity = async (cityId) => {
    setLoading(true);
    setCurrentSessions(null);
    const response = await cinepolisDataSource.getMovieTheaters(cityId);
    setTheaters(response.movie_theaters);
    setLoading(false);
  };

  const getSessionsByTheater = async (theaterId) => {
    setLoading(true);
    const response = await cinepolisDataSource.getMovieTheaterSessions(theaterId);
    if (response.success) setCurrentSessions(response.movie_theater);
    setLoading(false);
  };

  return {
    cities,
    theaters,
    currentSessions,
    loading,
    getCities,
    getTheatersByCity,
    getSessionsByTheater,
  };
};

export default useCinepolis;
