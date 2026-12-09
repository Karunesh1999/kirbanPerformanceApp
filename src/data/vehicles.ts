import type { VehicleMake } from '../types';

export const VEHICLE_MAKES: VehicleMake[] = [
  {
    id: 'buick',
    name: 'Buick',
    slug: 'buick',
    tagline: '1984–1987 Grand National, T-Type, Turbo-T & GNX Specialists',
    models: [
      {
        id: 'grand-national',
        name: 'Grand National',
        years: [1987, 1986, 1985, 1984],
        notes: '3.8L SFI Turbo V6 (1986–1987 Intercooled; 1984–1985 Hot Air)',
      },
      {
        id: 'regal-t-type',
        name: 'Regal / T-Type / Turbo-T',
        years: [1987, 1986, 1985, 1984, 1983, 1982, 1981, 1980, 1979, 1978],
        notes: 'G-Body Regal & Turbo Regal platform',
      },
      {
        id: 'gnx',
        name: 'GNX',
        years: [1987],
        notes: 'Limited-production McLaren / ASC Buick GNX',
      },
    ],
  },
  {
    id: 'chevrolet',
    name: 'Chevrolet',
    slug: 'chevrolet',
    tagline: 'G-Body Monte Carlo SS, Corvette (C4/C5/C6) & Camaro',
    models: [
      {
        id: 'monte-carlo',
        name: 'Monte Carlo / Monte Carlo SS',
        years: [1988, 1987, 1986, 1985, 1984, 1983, 1982, 1981, 1980, 1979, 1978],
        notes: 'GM G-Body platform (1978–1988)',
      },
      {
        id: 'corvette',
        name: 'Corvette (C4 / C5 / C6)',
        years: [2013, 2012, 2010, 2008, 2006, 2004, 2002, 2000, 1998, 1996, 1994, 1992, 1990, 1988, 1986, 1984],
        notes: 'C4 (1984–1996), C5 (1997–2004), C6 (2005–2013)',
      },
      {
        id: 'camaro',
        name: 'Camaro',
        years: [1992, 1990, 1988, 1987, 1985, 1982, 1979, 1978],
      },
    ],
  },
  {
    id: 'pontiac',
    name: 'Pontiac',
    slug: 'pontiac',
    tagline: 'GTO Heritage, Grand Prix G-Body & Turbo Trans Am',
    models: [
      {
        id: 'gto',
        name: 'GTO',
        years: [1974, 1973, 1972, 1971, 1970, 1969, 1968, 1967, 1966, 1965, 1964],
        notes: 'Kirban Performance original heritage platform',
      },
      {
        id: 'grand-prix',
        name: 'Grand Prix (G-Body)',
        years: [1987, 1986, 1985, 1984, 1983, 1982, 1981, 1980, 1979, 1978],
      },
      {
        id: 'trans-am',
        name: 'Firebird / Turbo Trans Am',
        years: [1989, 1987, 1985, 1982, 1979, 1978],
        notes: 'Includes 1989 20th Anniversary Turbo Trans Am (3.8L Turbo)',
      },
    ],
  },
  {
    id: 'oldsmobile',
    name: 'Oldsmobile',
    slug: 'oldsmobile',
    tagline: 'Cutlass Supreme, Hurst/Olds & 442 G-Body',
    models: [
      {
        id: 'cutlass-442',
        name: 'Cutlass Supreme / 442 / Hurst Olds',
        years: [1988, 1987, 1986, 1985, 1984, 1983, 1982, 1981, 1980, 1979, 1978],
        notes: 'GM G-Body platform (1978–1988)',
      },
    ],
  },
  {
    id: 'ford',
    name: 'Ford',
    slug: 'ford',
    tagline: 'Fox-Body & Classic Mustang Performance & Dress-Up',
    models: [
      {
        id: 'mustang',
        name: 'Mustang',
        years: [2004, 2002, 2000, 1998, 1996, 1993, 1992, 1991, 1990, 1989, 1988, 1987, 1986],
        notes: 'Fox-Body & SN-95 Mustang applications',
      },
    ],
  },
];
