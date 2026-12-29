/**
 * Centralized product category & image catalog for Dogare E-Commerce.
 *
 * TO REPLACE PLACEHOLDER IMAGES:
 * 1. Save real Dogare photos into /public/images/<category-id>/
 * 2. Update the `image` field below to e.g. '/images/furniture/bed-01.webp'
 * 3. Keep titles and descriptions factual (no invented prices, stock, or warranties).
 */
export const serviceCategories = [
  {
    id: 'furniture',
    number: '01',
    name: 'Furniture',
    heading: 'Comfort Meets Elegance.',
    startingPrice: 'Starting from ₦50,000',
    description:
      'Discover luxury beds, stylish sofas and furniture designed to transform your living space.',
    whatsappMessage:
      "Hello Dogare, I'm interested in your furniture collection. Kindly share more details.",
    items: [
      {
        id: 'furniture-bed-01',
        title: 'Luxury Upholstered Bed',
        description: 'Refined channel-tufted bed frame designed for comfort and modern style.',
        price: 'Starting from ₦55,000',
        image: '/images/furniture/furniture-luxury-bed.jpg',
        alt: 'Black channel-tufted luxury upholstered bed frame in a modern bedroom',
      },
      {
        id: 'furniture-sofa-01',
        title: 'Modern Sectional Sofa',
        description: 'Spacious U-shaped lounge sofa with built-in wooden side shelf finish.',
        price: 'Starting from ₦50,000',
        image: '/images/furniture/furniture-sectional-sofa.jpg',
        alt: 'Grey textured modern U-shaped sectional sofa with integrated wood armrest tray',
      },
      {
        id: 'furniture-dining-01',
        title: 'Luxury Dining Set',
        description: 'Marble-top dining table paired with plush tufted chairs for hosting.',
        image: '/images/furniture/furniture-dining-set.jpg',
        alt: 'White marble-top dining table with six tufted tan and espresso chairs',
      },
      {
        id: 'furniture-wardrobe-01',
        title: 'Custom Wood Wardrobe',
        description: 'Full-height wardrobe featuring closed cabinets, drawers, and display shelving.',
        price: 'Starting from ₦50,000',
        image: '/images/furniture/furniture-wardrobe.jpg',
        alt: 'Light woodgrain full-height built-in wardrobe with open corner shelves and drawers',
      },
    ],
  },
  {
    id: 'gadgets',
    number: '02',
    name: 'Gadgets',
    heading: 'Stay Connected. Stay Ahead.',
    startingPrice: 'Starting from ₦40,000',
    description:
      'Explore smartphones, laptops and everyday technology designed to keep you connected and productive.',
    whatsappMessage:
      "Hello Dogare, I'm interested in your gadgets. Kindly share available options.",
    items: [
      {
        id: 'gadgets-samsung-01',
        title: 'Samsung Galaxy S24 Ultra',
        description: 'Boxed flagship smartphones in multiple colour finishes with stylus support.',
        image: '/images/gadgets/gadgets-galaxy-s24-ultra.jpg',
        alt: 'Four Samsung Galaxy S24 Ultra smartphones with stylus and boxes in multiple colours',
      },
      {
        id: 'gadgets-iphones-01',
        title: 'iPhone Collection',
        description: 'Wide range of modern smartphones in popular colour options and styles.',
        price: 'Starting from ₦100,000',
        image: '/images/gadgets/gadgets-iphones-collection.jpg',
        alt: 'Showcase display of modern iPhones in assorted colour finishes',
      },
      {
        id: 'gadgets-laptop-01',
        title: 'Business & Everyday Laptops',
        description: 'Reliable portable laptops suited for professionals, students, and daily work.',
        price: 'Starting from ₦80,000',
        image: '/images/gadgets/gadgets-hp-laptops.jpg',
        alt: 'Stack of silver HP laptops ready for work and everyday computing',
      },
      {
        id: 'gadgets-accessories-01',
        title: 'Over-Ear Wireless Headphones',
        description: 'Boxed over-ear wireless headphones available across sleek colour finishes.',
        image: '/images/gadgets/gadgets-wireless-headphones.jpg',
        alt: 'Boxes of over-ear wireless headphones in multiple colours including black, red, green, blue, and silver',
      },
      {
        id: 'gadgets-ipad-01',
        title: 'Apple iPad Collection',
        description: 'Lightweight tablets in vibrant finishes suited for study, work, and media.',
        price: 'Starting from ₦70,000',
        image: '/images/gadgets/gadgets-ipad-collection.jpg',
        alt: 'Four Apple iPads arranged in blue, silver, yellow, and pink colour finishes',
      },
    ],
  },
  {
    id: 'automobiles',
    number: '03',
    name: 'Automobiles',
    heading: 'Find Your Next Drive.',
    startingPrice: 'Starting from ₦1,000,000',
    description:
      'Explore vehicles that combine comfort, performance and style.',
    whatsappMessage:
      "Hello Dogare, I'd like to enquire about your available vehicles.",
    items: [
      {
        id: 'auto-mercedes-01',
        title: 'Mercedes-Benz Luxury SUVs',
        description: 'Sleek performance SUVs combining road presence with executive comfort.',
        image: '/images/automobiles/automobiles-mercedes-suv.jpg',
        alt: 'Black Mercedes-Benz luxury coupe SUV parked outside a modern building',
      },
      {
        id: 'auto-toyota-01',
        title: 'Toyota Pickup Trucks',
        description: 'Bold full-size utility trucks built for capability, space, and style.',
        image: '/images/automobiles/automobiles-toyota-truck.jpg',
        alt: 'Blue Toyota pickup truck with doors open inside a bright showroom',
      },
      {
        id: 'auto-chevy-01',
        title: 'Chevrolet Pickup Trucks',
        description: 'Heavy-duty pickup trucks featuring aggressive styling and rugged stance.',
        image: '/images/automobiles/automobiles-chevy-pickup.jpg',
        alt: 'Dark Chevrolet single-cab pickup truck inside a bright indoor showroom',
      },
      {
        id: 'auto-bike-01',
        title: 'Sport Motorcycles',
        description: 'Modern sport bikes crafted for agile performance and head-turning looks.',
        image: '/images/automobiles/automobiles-sport-bike.jpg',
        alt: 'Blue and black Yamaha sport motorcycle parked outdoors',
      },
    ],
  },
  {
    id: 'electronics',
    number: '04',
    name: 'Electronics',
    heading: 'Power Your Everyday Living.',
    startingPrice: 'Starting from ₦50,000',
    description:
      'Discover televisions, household appliances, generators and practical solutions for everyday living.',
    whatsappMessage:
      "Hello Dogare, I'm interested in your electronics collection.",
    items: [
      {
        id: 'elec-tv-01',
        title: 'Smart Televisions',
        description: 'Crisp widescreen smart TVs built to elevate everyday home entertainment.',
        price: 'Starting from ₦70,000',
        image: '/images/electronics/electronics-smart-tv.jpg',
        alt: 'Modern widescreen smart television displaying streaming apps',
      },
      {
        id: 'elec-audio-01',
        title: 'Home Theatre Speaker System',
        description: 'Multi-speaker sound systems designed for rich bass and immersive audio.',
        image: '/images/electronics/electronics-home-theatre.jpg',
        alt: 'Black home theatre subwoofer and surround speaker system with blue LED accents',
      },
      {
        id: 'elec-fans-01',
        title: 'Standing Fans',
        description: 'Durable high-airflow standing fans suited for homes, shops, and offices.',
        image: '/images/electronics/electronics-standing-fans.jpg',
        alt: 'Three black standing pedestal fans with metal blades',
      },
    ],
  },
  {
    id: 'real-estate',
    number: '05',
    name: 'Real Estate',
    heading: 'Spaces Worth Calling Home.',
    startingPrice: 'Price on enquiry',
    description:
      'Explore modern houses and properties that bring comfort, convenience and value.',
    whatsappMessage:
      "Hello Dogare, I'd like to enquire about your available properties.",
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
  {
    id: 'home-appliances',
    number: '06',
    name: 'Home Appliances',
    heading: 'Built for Everyday Comfort.',
    startingPrice: 'Price on enquiry',
    description:
      'Explore washing machines, refrigerators, gas cookers and essential appliances for your home.',
    whatsappMessage:
      "Hello Dogare, I'm interested in your home appliances collection. Kindly share more details.",
    items: [
      {
        id: 'ha-twin-tub-01',
        title: 'Twin-Tub Washing Machines',
        description: 'Practical semi-automatic washers suited for everyday family laundry.',
        image: '/images/home-appliances/home-appliances-twin-tub-washer.jpg',
        alt: 'Row of white and green twin-tub washing machines in store',
      },
      {
        id: 'ha-front-load-01',
        title: 'Front-Load Washer & Dryer Pair',
        description: 'Modern front-loading laundry units designed for clean, efficient care.',
        image: '/images/home-appliances/home-appliances-front-load-pair.jpg',
        alt: 'Pair of dark navy front-load washing machine and dryer units',
      },
      {
        id: 'ha-fridge-01',
        title: 'Double-Door Refrigerators',
        description: 'Stainless-finish refrigerators offering generous everyday cooling and freezer space.',
        image: '/images/home-appliances/home-appliances-double-door-fridge.jpg',
        alt: 'Row of silver stainless double-door refrigerators in store',
      },
      {
        id: 'ha-cooker-01',
        title: 'Standing Gas Cookers',
        description: 'Multi-burner stainless gas cookers with built-in oven compartments for daily cooking.',
        image: '/images/home-appliances/home-appliances-gas-cooker.jpg',
        alt: 'Pair of stainless steel standing gas cookers with glass oven doors',
      },
    ],
  },
];
