const MOCK_CITIES = [
  { id: '1', name: 'João Pessoa' },
  { id: '2', name: 'Recife' },
  { id: '3', name: 'São Paulo' },
  { id: '4', name: 'Fortaleza' },
  { id: '5', name: 'Salvador' },
];

const MOCK_THEATERS = {
  '1': [
    { id: '101', name: 'Cinépolis Manaíra Shopping', city: 'João Pessoa-PB' },
    { id: '102', name: 'Cinépolis Mag Shopping', city: 'João Pessoa-PB' },
  ],
  '2': [
    { id: '201', name: 'Cinépolis RioMar Recife', city: 'Recife-PE' },
    { id: '202', name: 'Cinépolis Shopping Recife', city: 'Recife-PE' },
  ],
  '3': [
    { id: '301', name: 'Cinépolis Eldorado', city: 'São Paulo-SP' },
    { id: '302', name: 'Cinépolis JK Iguatemi', city: 'São Paulo-SP' },
    { id: '303', name: 'Cinépolis Villa-Lobos', city: 'São Paulo-SP' },
  ],
  '4': [
    { id: '401', name: 'Cinépolis North Shopping', city: 'Fortaleza-CE' },
    { id: '402', name: 'Cinépolis RioMar Fortaleza', city: 'Fortaleza-CE' },
  ],
  '5': [
    { id: '501', name: 'Cinépolis Shopping Barra', city: 'Salvador-BA' },
    { id: '502', name: 'Cinépolis Salvador Shopping', city: 'Salvador-BA' },
  ],
};

const MOCK_SESSIONS = {
  '101': {
    name: 'Cinépolis Manaíra Shopping',
    city: 'João Pessoa-PB',
    sessions: [
      {
        movie: { name: 'Mufasa: O Rei Leão', pg: 'L', dubbed: true, subtitled: false },
        hours: ['14h00', '16h30', '19h00', '21h30'],
      },
      {
        movie: { name: 'Capitão América: Admirável Mundo Novo', pg: '12', dubbed: true, subtitled: false },
        hours: ['15h15', '18h00', '20h45'],
      },
      {
        movie: { name: 'Minecraft: O Filme', pg: 'L', dubbed: true, subtitled: false },
        hours: ['13h00', '15h30', '18h00'],
      },
    ],
  },
  '102': {
    name: 'Cinépolis Mag Shopping',
    city: 'João Pessoa-PB',
    sessions: [
      {
        movie: { name: 'Mufasa: O Rei Leão', pg: 'L', dubbed: true, subtitled: false },
        hours: ['14h30', '17h00', '19h30'],
      },
      {
        movie: { name: 'Missão: Impossível – Acerto Final', pg: '14', dubbed: false, subtitled: true },
        hours: ['20h00', '22h30'],
      },
    ],
  },
  '201': {
    name: 'Cinépolis RioMar Recife',
    city: 'Recife-PE',
    sessions: [
      {
        movie: { name: 'Capitão América: Admirável Mundo Novo', pg: '12', dubbed: true, subtitled: false },
        hours: ['13h30', '16h00', '18h30', '21h00'],
      },
      {
        movie: { name: 'Missão: Impossível – Acerto Final', pg: '14', dubbed: false, subtitled: true },
        hours: ['15h00', '18h00', '21h00'],
      },
      {
        movie: { name: 'Minecraft: O Filme', pg: 'L', dubbed: true, subtitled: false },
        hours: ['14h00', '16h30'],
      },
    ],
  },
  '202': {
    name: 'Cinépolis Shopping Recife',
    city: 'Recife-PE',
    sessions: [
      {
        movie: { name: 'Mufasa: O Rei Leão', pg: 'L', dubbed: true, subtitled: false },
        hours: ['13h00', '15h30', '18h00', '20h30'],
      },
      {
        movie: { name: 'Capitão América: Admirável Mundo Novo', pg: '12', dubbed: true, subtitled: false },
        hours: ['14h15', '17h00', '20h00'],
      },
    ],
  },
  '301': {
    name: 'Cinépolis Eldorado',
    city: 'São Paulo-SP',
    sessions: [
      {
        movie: { name: 'Missão: Impossível – Acerto Final', pg: '14', dubbed: false, subtitled: true },
        hours: ['13h00', '16h00', '19h00', '22h00'],
      },
      {
        movie: { name: 'Mufasa: O Rei Leão', pg: 'L', dubbed: true, subtitled: false },
        hours: ['14h00', '17h00', '20h00'],
      },
    ],
  },
  '302': {
    name: 'Cinépolis JK Iguatemi',
    city: 'São Paulo-SP',
    sessions: [
      {
        movie: { name: 'Capitão América: Admirável Mundo Novo', pg: '12', dubbed: true, subtitled: false },
        hours: ['15h00', '17h30', '20h00', '22h30'],
      },
      {
        movie: { name: 'Missão: Impossível – Acerto Final', pg: '14', dubbed: false, subtitled: true },
        hours: ['14h30', '17h30', '21h00'],
      },
      {
        movie: { name: 'Minecraft: O Filme', pg: 'L', dubbed: true, subtitled: false },
        hours: ['13h30', '16h00'],
      },
    ],
  },
  '303': {
    name: 'Cinépolis Villa-Lobos',
    city: 'São Paulo-SP',
    sessions: [
      {
        movie: { name: 'Mufasa: O Rei Leão', pg: 'L', dubbed: true, subtitled: false },
        hours: ['13h00', '15h30', '18h00', '20h30'],
      },
    ],
  },
  '401': {
    name: 'Cinépolis North Shopping',
    city: 'Fortaleza-CE',
    sessions: [
      {
        movie: { name: 'Minecraft: O Filme', pg: 'L', dubbed: true, subtitled: false },
        hours: ['14h00', '16h30', '19h00'],
      },
      {
        movie: { name: 'Capitão América: Admirável Mundo Novo', pg: '12', dubbed: true, subtitled: false },
        hours: ['17h00', '20h00'],
      },
    ],
  },
  '402': {
    name: 'Cinépolis RioMar Fortaleza',
    city: 'Fortaleza-CE',
    sessions: [
      {
        movie: { name: 'Missão: Impossível – Acerto Final', pg: '14', dubbed: false, subtitled: true },
        hours: ['14h30', '17h30', '20h30'],
      },
      {
        movie: { name: 'Mufasa: O Rei Leão', pg: 'L', dubbed: true, subtitled: false },
        hours: ['13h00', '15h30', '18h00'],
      },
    ],
  },
  '501': {
    name: 'Cinépolis Shopping Barra',
    city: 'Salvador-BA',
    sessions: [
      {
        movie: { name: 'Capitão América: Admirável Mundo Novo', pg: '12', dubbed: true, subtitled: false },
        hours: ['15h00', '18h00', '21h00'],
      },
      {
        movie: { name: 'Minecraft: O Filme', pg: 'L', dubbed: true, subtitled: false },
        hours: ['13h30', '16h00', '18h30'],
      },
    ],
  },
  '502': {
    name: 'Cinépolis Salvador Shopping',
    city: 'Salvador-BA',
    sessions: [
      {
        movie: { name: 'Mufasa: O Rei Leão', pg: 'L', dubbed: true, subtitled: false },
        hours: ['14h00', '16h30', '19h00', '21h30'],
      },
      {
        movie: { name: 'Missão: Impossível – Acerto Final', pg: '14', dubbed: false, subtitled: true },
        hours: ['15h30', '18h30', '21h30'],
      },
    ],
  },
};

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const getCities = async () => {
  await delay(400);
  return { cities: MOCK_CITIES };
};

const getMovieTheaters = async (cityId) => {
  await delay(300);
  return { movie_theaters: MOCK_THEATERS[cityId] ?? [] };
};

const getMovieTheaterSessions = async (theaterId) => {
  await delay(300);
  const data = MOCK_SESSIONS[theaterId];
  if (!data) return { success: false, movie_theater: null };
  return { success: true, movie_theater: data };
};

const cinepolisDataSource = {
  getCities,
  getMovieTheaters,
  getMovieTheaterSessions,
};

export default cinepolisDataSource;
