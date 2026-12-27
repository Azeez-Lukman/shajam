/**
 * Centralized product category & placeholder image catalog for Shajam Marketing Agency.
 *
 * TO REPLACE PLACEHOLDER IMAGES:
 * 1. Save real Shajam photos into /public/images/<category-id>/
 * 2. Update the `image` field below to e.g. '/images/furniture/bed-01.webp'
 * 3. Keep titles and descriptions factual (no invented prices, stock, or warranties).
 */
export const serviceCategories = [
  {
    id: 'furniture',
    number: '01',
    name: 'Furniture',
    heading: 'Comfort Meets Elegance.',
    description:
      'Discover luxury beds, stylish sofas and furniture designed to transform your living space.',
    whatsappMessage:
      "Hello Shajam, I'm interested in your furniture collection. Kindly share more details.",
    items: [
      {
        id: 'furniture-bed-01',
        title: 'Luxury Upholstered Bed',
        description: 'Refined bedroom centerpiece built for comfort and timeless appeal.',
        image:
          'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=960&q=80',
        alt: 'Luxury upholstered modern bed in a warm contemporary bedroom',
      },
      {
        id: 'furniture-sofa-01',
        title: 'Contemporary Living Room Sofa',
        description: 'Inviting seating designed to anchor modern lounges and living rooms.',
        image:
          'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=960&q=80',
        alt: 'Contemporary upholstered sofa styled in a minimalist living room',
      },
      {
        id: 'furniture-bedroom-01',
        title: 'Modern Bedroom Suite',
        description: 'Coordinated beds, bedside pieces, and warm ambient finishes.',
        image:
          'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=960&q=80',
        alt: 'Modern bedroom suite featuring a padded headboard and clean furnishings',
      },
      {
        id: 'furniture-lounge-01',
        title: 'Executive Lounge Seating',
        description: 'Statement chairs and coffee table arrangements for hosting in style.',
        image:
          'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=960&q=80',
        alt: 'Bright living room lounge seating arrangement with modern sofa and table',
      },
      {
        id: 'furniture-dining-01',
        title: 'Dining & Living Ensemble',
        description: 'Balanced wood and fabric pieces suited for everyday family living.',
        image:
          'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=960&q=80',
        alt: 'Modern wooden dining table and upholstered chairs in a stylish interior',
      },
    ],
  },
  {
    id: 'gadgets',
    number: '02',
    name: 'Gadgets',
    heading: 'Stay Connected. Stay Ahead.',
    description:
      'Explore smartphones, laptops and everyday technology designed to keep you connected and productive.',
    whatsappMessage:
      "Hello Shajam, I'm interested in your gadgets. Kindly share available options.",
    items: [
      {
        id: 'gadgets-phone-01',
        title: 'Modern Smartphones',
        description: 'Sleek everyday handsets suited for communication, work, and media.',
        image:
          'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=960&q=80',
        alt: 'Close-up of a modern smartphone resting on a clean desk surface',
      },
      {
        id: 'gadgets-laptop-01',
        title: 'Business & Everyday Laptops',
        description: 'Portable computing options for professionals, students, and creatives.',
        image:
          'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=960&q=80',
        alt: 'Open sleek laptop computer on a minimalist wooden workspace',
      },
      {
        id: 'gadgets-workspace-01',
        title: 'Computing Setups',
        description: 'Clean desktop and workstation gear designed for focused productivity.',
        image:
          'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=960&q=80',
        alt: 'Modern slim laptop in a softly lit workspace environment',
      },
      {
        id: 'gadgets-tablet-01',
        title: 'Tablets & Mobile Devices',
        description: 'Versatile touch devices for reading, presentations, and travel.',
        image:
          'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=960&q=80',
        alt: 'Sleek modern tablet computer displayed on a flat surface',
      },
      {
        id: 'gadgets-accessories-01',
        title: 'Audio & Tech Accessories',
        description: 'Headphones and practical everyday companions for your devices.',
        image:
          'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=960&q=80',
        alt: 'Over-ear wireless headphones photographed against a clean backdrop',
      },
    ],
  },
  {
    id: 'automobiles',
    number: '03',
    name: 'Automobiles',
    heading: 'Find Your Next Drive.',
    description:
      'Explore vehicles that combine comfort, performance and style.',
    whatsappMessage:
      "Hello Shajam, I'd like to enquire about your available vehicles.",
    items: [
      {
        id: 'auto-suv-01',
        title: 'Executive SUVs',
        description: 'Spacious utility vehicles offering road presence and cabin comfort.',
        image:
          'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=960&q=80',
        alt: 'Modern executive SUV parked outdoors in soft daylight',
      },
      {
        id: 'auto-sedan-01',
        title: 'Contemporary Sedans',
        description: 'Balanced styling and refined interiors for daily commuting.',
        image:
          'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=960&q=80',
        alt: 'Sleek modern sedan photographed from a three-quarter front angle',
      },
      {
        id: 'auto-luxury-01',
        title: 'Luxury Automobiles',
        description: 'Distinctive vehicles tailored for drivers who appreciate fine detail.',
        image:
          'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=960&q=80',
        alt: 'Dark luxury coupe parked on an open asphalt road',
      },
      {
        id: 'auto-interior-01',
        title: 'Refined Driver Cabins',
        description: 'Modern dashboards, supportive seating, and intuitive controls.',
        image:
          'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=960&q=80',
        alt: 'Modern automobile exterior styled along a clean urban street',
      },
      {
        id: 'auto-crossover-01',
        title: 'Versatile Crossovers',
        description: 'Practical everyday options blending agility with generous space.',
        image:
          'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=960&q=80',
        alt: 'Modern crossover SUV driving along a scenic paved road',
      },
    ],
  },
  {
    id: 'electronics',
    number: '04',
    name: 'Electronics',
    heading: 'Power Your Everyday Living.',
    description:
      'Discover televisions, household appliances, generators and practical solutions for everyday living.',
    whatsappMessage:
      "Hello Shajam, I'm interested in your electronics collection.",
    items: [
      {
        id: 'elec-tv-01',
        title: 'Smart Televisions',
        description: 'Crisp widescreen displays built to elevate home entertainment.',
        image:
          'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=960&q=80',
        alt: 'Wall-mounted smart flat-screen television in a modern living room',
      },
      {
        id: 'elec-fridge-01',
        title: 'Refrigerators & Cooling',
        description: 'Practical kitchen appliances suited for modern homes and offices.',
        image:
          'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&w=960&q=80',
        alt: 'Stainless steel refrigerator inside a clean contemporary kitchen',
      },
      {
        id: 'elec-washer-01',
        title: 'Washing Machines',
        description: 'Efficient laundry solutions designed for busy everyday households.',
        image:
          'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=960&q=80',
        alt: 'Modern front-load washing machine in a bright laundry area',
      },
      {
        id: 'elec-kitchen-01',
        title: 'Home & Kitchen Appliances',
        description: 'Essential everyday appliances that simplify household routines.',
        image:
          'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=960&q=80',
        alt: 'Contemporary kitchen equipped with modern built-in household appliances',
      },
      {
        id: 'elec-power-01',
        title: 'Power & Generator Solutions',
        description: 'Backup power options to help keep homes and workspaces running.',
        image:
          'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=960&q=80',
        alt: 'Electrical power infrastructure representing home and business backup power solutions',
      },
    ],
  },
  {
    id: 'real-estate',
    number: '05',
    name: 'Real Estate',
    heading: 'Spaces Worth Calling Home.',
    description:
      'Explore modern houses and properties that bring comfort, convenience and value.',
    whatsappMessage:
      "Hello Shajam, I'd like to enquire about your available properties.",
    items: [
      {
        id: 're-house-01',
        title: 'Modern Residential Houses',
        description: 'Well-finished family residences designed with contemporary curb appeal.',
        image:
          'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=960&q=80',
        alt: 'Modern residential house exterior with clean architecture and landscaped yard',
      },
      {
        id: 're-duplex-01',
        title: 'Luxury Duplexes',
        description: 'Spacious multi-level homes combining privacy, light, and refined design.',
        image:
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=960&q=80',
        alt: 'Contemporary luxury duplex house featuring large glass windows',
      },
      {
        id: 're-apartment-01',
        title: 'Contemporary Apartments',
        description: 'Well-proportioned living spaces tailored for urban convenience.',
        image:
          'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=960&q=80',
        alt: 'Modern residential apartment building facade at dusk',
      },
      {
        id: 're-interior-01',
        title: 'Signature Property Interiors',
        description: 'Open-plan living areas with thoughtful lighting and modern finishes.',
        image:
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=960&q=80',
        alt: 'Bright open-plan modern home interior with refined finishes',
      },
      {
        id: 're-villa-01',
        title: 'Executive Homes',
        description: 'Distinctive properties suited for comfortable living or investment.',
        image:
          'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=960&q=80',
        alt: 'Modern executive residence with clean white exterior and swimming pool',
      },
    ],
  },
];
