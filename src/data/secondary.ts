import type { CarForSale, ClassifiedAd, Dealer, TechnicalResource } from '../types';

export const CARS_FOR_SALE: CarForSale[] = [
  {
    id: 'car-demo-1',
    title: '1987 Buick Grand National (Demo Showcase)',
    year: 1987,
    make: 'Buick',
    model: 'Grand National',
    priceText: 'Inquire for Current Inventory',
    mileage: 'Demo / Sample Listing',
    location: 'Brookfield, IL',
    status: 'Demonstration Listing',
    isDemo: true,
    description:
      'Live Cars for Sale inventory on kirbanperformance.com changes frequently as collector vehicles are consigned or sold. Contact Kirban Performance directly at 215-766-1611 for current verified collector Buick Grand National, T-Type, and muscle car availability.',
    details: [
      { label: 'Engine', value: '3.8L SFI Intercooled Turbo V6' },
      { label: 'Transmission', value: '200-4R 4-Speed Automatic' },
      { label: 'Platform', value: 'GM G-Body Coupe' },
      { label: 'Verification', value: 'Live inventory requires backend sync' },
    ],
    images: [
      '/assets/banners/hero-1.jpg',
      '/assets/banners/hero-3.jpg',
    ],
  },
  {
    id: 'car-demo-2',
    title: '1987 Buick Regal Turbo-T (Demo Showcase)',
    year: 1987,
    make: 'Buick',
    model: 'Regal Turbo-T',
    priceText: 'Inquire for Current Inventory',
    mileage: 'Demo / Sample Listing',
    location: 'Brookfield, IL',
    status: 'Demonstration Listing',
    isDemo: true,
    description:
      'Demonstration showcase entry representing Turbo-T collector vehicles featured in Kirban Performance’s Cars for Sale section. Please call 215-766-1611 or visit kirbanperformance.com/cars-for-sale/c14 for active listings.',
    details: [
      { label: 'Engine', value: '3.8L SFI Turbo V6' },
      { label: 'Drivetrain', value: 'Rear-Wheel Drive' },
      { label: 'Verification', value: 'Live inventory requires backend sync' },
    ],
    images: [
      '/assets/banners/hero-2.webp',
    ],
  },
];

export const CLASSIFIED_ADS: ClassifiedAd[] = [
  {
    id: 'cls-demo-1',
    title: 'Turbo Buick Parts & Collector Classifieds (Demo)',
    category: 'Parts Wanted / For Sale',
    priceText: 'Contact Seller',
    postedDate: 'Demonstration Entry',
    location: 'United States',
    description:
      'Kirban Performance hosts community classified advertisements for collector cars and hard-to-find parts. Live classified submissions and active listings require backend integration.',
    contactInfo: 'Call 215-766-1611 or visit kirbanperformance.com/classified-ads/c17',
    isDemo: true,
  },
  {
    id: 'cls-demo-2',
    title: 'GM G-Body Project & Restoration Components (Demo)',
    category: 'Project Vehicles & Parts',
    priceText: 'Inquire',
    postedDate: 'Demonstration Entry',
    location: 'Midwest / East Coast',
    description:
      'Sample classified card demonstrating category filtering and search in the Classified Ads section. Do not treat as a live active advertisement.',
    contactInfo: 'Kirban Performance Support — 215-766-1611',
    isDemo: true,
  },
];

export const TECHNICAL_RESOURCES: TechnicalResource[] = [
  {
    id: 'res-gbody-catalog',
    title: '1984–1987 Buick Turbo Regal Parts & Restoration Guide',
    type: 'catalog',
    category: 'Buick Grand National / T-Type',
    summary:
      'Overview of Kirban Performance reproduction exterior, interior, engine, fuel, and suspension components for 1984–1987 Turbo Regals.',
    applicableVehicles: '1984–1987 Buick Grand National, T-Type, Turbo-T, GNX',
    downloadAvailable: false,
    sourceUrl: 'https://www.kirbanperformance.com/catalogs-parts-listings/c15',
    content: [
      'Kirban Performance’s catalog covers hundreds of reproduction and OEM-grade restoration parts for 1984–1987 Buick Turbo Regals, including body mount bushings, GNX-style fender flares, console appliques, VDO gauge kits, and under-hood braces.',
      'Use the Shop by Category or Vehicle Finder tools in this app to browse available parts by system.',
      'For printed or full archival catalog requests, contact Kirban Performance at 215-766-1611.',
    ],
  },
  {
    id: 'res-monte-carlo',
    title: '1978–1988 Monte Carlo & G-Body Parts Listing',
    type: 'parts_list',
    category: 'Chevrolet G-Body',
    summary:
      'Reference listing for shared GM G-Body suspension, braking, body mount, and chassis stiffening components.',
    applicableVehicles: '1978–1988 Chevrolet Monte Carlo / SS, Oldsmobile Cutlass, Pontiac Grand Prix',
    downloadAvailable: false,
    sourceUrl: 'https://www.kirbanperformance.com/1978-monte-carlo-catalog/c51',
    content: [
      'Many GM G-Body chassis, front coil spring, rear brake conversion, and body mount bushing kits fit across 1978–1988 Buick Regal, Chevrolet Monte Carlo, Oldsmobile Cutlass, and Pontiac Grand Prix platforms.',
      'Always verify specific part compatibility notes on the product detail page before ordering.',
    ],
  },
  {
    id: 'res-zddplus',
    title: 'ZDDPlus™ Flat-Tappet Camshaft Protection Technical Sheet',
    type: 'tech_guide',
    category: 'Engine & Lubrication',
    summary:
      'Technical background on zinc dialkyldithiophosphate (ZDDP) levels in modern motor oils and why classic muscle car engines require ZDDPlus.',
    applicableVehicles: 'Classic flat-tappet V6 & V8 engines (Buick, Pontiac GTO, Chevrolet, Ford, Oldsmobile)',
    downloadAvailable: false,
    sourceUrl: 'https://www.kirbanperformance.com/zddplus-oil-additive/c20',
    content: [
      'Modern API-rated motor oils have reduced ZDDP (zinc and phosphorus) concentrations to protect catalytic converters in late-model vehicles.',
      'Flat-tappet camshafts and lifters in classic 1960s–1980s performance engines rely on ZDDP anti-wear film under high-pressure sliding contact.',
      'Adding one 4-ounce bottle of ZDDPlus (#7176) per oil change restores protective zinc/phosphorus levels without altering oil viscosity.',
    ],
  },
  {
    id: 'res-braces',
    title: 'G-Body Chassis & Frame Bracing Installation Overview',
    type: 'instructions',
    category: 'Suspension & Chassis',
    summary:
      'Installation overview for Kirban under-hood braces (#6756 / kit), rear seat frame braces (#1586), and GNX-style body mount bushings.',
    applicableVehicles: '1978–1987 GM G-Body Coupes (Grand National, T-Type, Monte Carlo)',
    downloadAvailable: false,
    sourceUrl: 'https://www.kirbanperformance.com/customer-service',
    content: [
      'GM G-Body frames flex noticeably over time, especially on T-Top models or high-torque turbocharged builds.',
      'Installing front connecting braces, under-the-hood triangulation braces, and rear seat X-braces ties the front frame horns and rear shock/trunk structure together.',
      'Replace deteriorated rubber body mounts with GNX-style upper/lower body mount bushings before final torqueing of chassis braces.',
    ],
  },
];

export const DEALERS: Dealer[] = [
  {
    id: 'dlr-hq',
    name: 'Kirban Performance Headquarters (Official)',
    city: 'Brookfield',
    state: 'IL',
    zip: '60513',
    country: 'United States',
    phone: '215-766-1611',
    email: 'sales@kirbanperformance.com',
    website: 'https://www.kirbanperformance.com/',
    specialty: 'Official Direct Sales & Technical Support — Buick Grand National, G-Body, GTO, Mustang & Corvette',
    isInternational: false,
    isDemo: false,
  },
  {
    id: 'dlr-demo-intl',
    name: 'International Sales & Export Desk',
    city: 'Brookfield',
    state: 'IL',
    zip: '60513',
    country: 'International',
    phone: '215-766-1611',
    email: 'sales@kirbanperformance.com',
    specialty: 'Worldwide collector car parts shipping & export inquiries (contact prior to ordering)',
    isInternational: true,
    isDemo: false,
  },
];
