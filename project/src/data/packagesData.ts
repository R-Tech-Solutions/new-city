export interface Package {
  id: number;
  title: string;
  days: number;
  image: string;
  price: string;
  rating: number;
  category: string;
  trending: boolean;
  highlights: string[];
  description: string;
  subImages: string[];
  itinerary: {
    day: number;
    title: string;
    description: string;
    activities: string[];
  }[];
  included: string[];
  excluded: string[];
}

export const packagesData: Package[] = [
  {
    id: 1,
    title: 'Cultural Triangle Explorer',
    days: 5,
    image: 'https://images.pexels.com/photos/10597979/pexels-photo-10597979.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: '$599',
    rating: 4.9,
    category: 'cultural',
    trending: true,
    highlights: ['Sigiriya', 'Polonnaruwa', 'Dambulla', 'Anuradhapura'],
    description: 'Immerse yourself in Sri Lanka\'s ancient history with visits to UNESCO World Heritage sites. This tour takes you through the Cultural Triangle, showcasing magnificent rock fortresses, ancient kingdoms, and sacred temples that tell the story of a 2,500-year-old civilization.',
    subImages: [
      'https://images.pexels.com/photos/10597979/pexels-photo-10597979.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/127160/pexels-photo-127160.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/9373053/pexels-photo-9373053.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3155683/pexels-photo-3155683.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival & Dambulla Cave Temple',
        description: 'Welcome to Sri Lanka! Transfer to Dambulla and visit the famous cave temple complex.',
        activities: ['Airport pickup', 'Drive to Dambulla', 'Visit Dambulla Cave Temple', 'Hotel check-in']
      },
      {
        day: 2,
        title: 'Sigiriya Rock Fortress',
        description: 'Climb the iconic Sigiriya Rock and explore the ancient frescoes and gardens.',
        activities: ['Early morning Sigiriya climb', 'Explore Lion Rock fortress', 'Visit Sigiriya Museum', 'Village tour']
      },
      {
        day: 3,
        title: 'Polonnaruwa Ancient City',
        description: 'Discover the medieval capital of Sri Lanka with its well-preserved ruins.',
        activities: ['Polonnaruwa archaeological tour', 'Cycling through ancient ruins', 'Visit Gal Vihara', 'Sunset at Parakrama Samudra']
      },
      {
        day: 4,
        title: 'Anuradhapura Sacred City',
        description: 'Visit the first capital of Sri Lanka and see the sacred Bodhi tree.',
        activities: ['Explore Anuradhapura ruins', 'Visit Sri Maha Bodhi', 'Temple of the Tooth Relic', 'Traditional lunch']
      },
      {
        day: 5,
        title: 'Departure',
        description: 'Transfer to airport with unforgettable memories.',
        activities: ['Hotel checkout', 'Optional shopping', 'Airport transfer', 'Departure']
      }
    ],
    included: [
      'Accommodation in 4-star hotels',
      'Daily breakfast and dinner',
      'Air-conditioned vehicle with driver',
      'Professional English-speaking guide',
      'All entrance fees',
      'Bottled water during tours',
      'Airport transfers'
    ],
    excluded: [
      'International flights',
      'Lunch',
      'Travel insurance',
      'Personal expenses',
      'Tips and gratuities',
      'Visa fees',
      'Optional activities'
    ]
  },
  {
    id: 2,
    title: 'Hill Country & Tea Trails',
    days: 7,
    image: 'https://images.pexels.com/photos/1483139/pexels-photo-1483139.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: '$799',
    rating: 4.8,
    category: 'nature',
    trending: true,
    highlights: ['Nuwara Eliya', 'Ella', 'Kandy', 'Horton Plains'],
    description: 'Journey through misty mountains, lush tea plantations, and scenic railways. Experience the cool climate of the hill country, visit colonial-era tea estates, and witness breathtaking waterfalls and viewpoints.',
    subImages: [
      'https://images.pexels.com/photos/1483139/pexels-photo-1483139.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1619317/pexels-photo-1619317.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3601422/pexels-photo-3601422.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3155726/pexels-photo-3155726.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival & Kandy',
        description: 'Transfer to Kandy, the cultural capital of Sri Lanka.',
        activities: ['Airport pickup', 'Drive to Kandy', 'City tour', 'Hotel check-in']
      },
      {
        day: 2,
        title: 'Kandy Exploration',
        description: 'Visit the Temple of the Tooth and Royal Botanical Gardens.',
        activities: ['Temple of the Tooth Relic', 'Botanical Gardens', 'Cultural dance show', 'Kandy Lake walk']
      },
      {
        day: 3,
        title: 'Nuwara Eliya - Little England',
        description: 'Travel through tea country to the colonial hill station.',
        activities: ['Scenic drive', 'Tea factory visit', 'Victoria Park', 'Gregory Lake']
      },
      {
        day: 4,
        title: 'Horton Plains National Park',
        description: 'Early morning hike to World\'s End viewpoint.',
        activities: ['Horton Plains trek', 'World\'s End viewpoint', 'Baker\'s Falls', 'Return to Nuwara Eliya']
      },
      {
        day: 5,
        title: 'Train to Ella',
        description: 'Experience one of the world\'s most scenic train rides.',
        activities: ['Scenic train journey', 'Arrive in Ella', 'Nine Arch Bridge', 'Little Adam\'s Peak']
      },
      {
        day: 6,
        title: 'Ella Adventures',
        description: 'Explore the stunning viewpoints and waterfalls.',
        activities: ['Ella Rock hike', 'Ravana Falls', 'Flying Ravana zipline', 'Cooking class']
      },
      {
        day: 7,
        title: 'Departure',
        description: 'Transfer to Colombo for departure.',
        activities: ['Drive to Colombo', 'Optional city tour', 'Airport transfer', 'Departure']
      }
    ],
    included: [
      'Accommodation in boutique hotels',
      'Daily breakfast',
      'Train tickets (Nuwara Eliya to Ella)',
      'Air-conditioned vehicle with driver',
      'English-speaking guide',
      'Tea factory tour',
      'National park entrance fees',
      'Airport transfers'
    ],
    excluded: [
      'International flights',
      'Lunch and dinner',
      'Travel insurance',
      'Personal expenses',
      'Optional activities',
      'Tips',
      'Visa fees'
    ]
  },
  {
    id: 3,
    title: 'Beach Paradise Escape',
    days: 5,
    image: 'https://images.pexels.com/photos/1007426/pexels-photo-1007426.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: '$649',
    rating: 4.7,
    category: 'beach',
    trending: false,
    highlights: ['Mirissa', 'Galle', 'Bentota', 'Unawatuna'],
    description: 'Relax on pristine beaches, go whale watching, and explore colonial Dutch forts. This coastal tour offers the perfect blend of relaxation and adventure along Sri Lanka\'s stunning southern coastline.',
    subImages: [
      'https://images.pexels.com/photos/1007426/pexels-photo-1007426.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/9373053/pexels-photo-9373053.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3155726/pexels-photo-3155726.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3155683/pexels-photo-3155683.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival & Bentota',
        description: 'Transfer to Bentota beach resort.',
        activities: ['Airport pickup', 'Drive to Bentota', 'Beach relaxation', 'Hotel check-in']
      },
      {
        day: 2,
        title: 'Galle Fort Exploration',
        description: 'Visit the UNESCO-listed Dutch colonial fort.',
        activities: ['Galle Fort tour', 'Lighthouse visit', 'Shopping in Fort', 'Sunset on ramparts']
      },
      {
        day: 3,
        title: 'Unawatuna & Jungle Beach',
        description: 'Explore beautiful beaches and snorkel in clear waters.',
        activities: ['Unawatuna beach', 'Snorkeling', 'Jungle Beach visit', 'Sea turtle hatchery']
      },
      {
        day: 4,
        title: 'Mirissa Whale Watching',
        description: 'Early morning whale and dolphin watching excursion.',
        activities: ['Whale watching tour', 'Beach time', 'Coconut Hill sunset', 'Seafood dinner']
      },
      {
        day: 5,
        title: 'Departure',
        description: 'Transfer to airport with beach memories.',
        activities: ['Morning beach walk', 'Checkout', 'Airport transfer', 'Departure']
      }
    ],
    included: [
      'Beach resort accommodation',
      'Daily breakfast',
      'Whale watching tour',
      'Galle Fort guided tour',
      'Snorkeling equipment',
      'Vehicle with driver',
      'Airport transfers'
    ],
    excluded: [
      'International flights',
      'Lunch and dinner',
      'Travel insurance',
      'Water sports activities',
      'Spa treatments',
      'Tips',
      'Visa fees'
    ]
  },
  {
    id: 4,
    title: 'Complete Island Adventure',
    days: 8,
    image: 'https://images.pexels.com/photos/3601425/pexels-photo-3601425.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: '$999',
    rating: 5.0,
    category: 'adventure',
    trending: true,
    highlights: ['Yala Safari', 'Ella', 'Sigiriya', 'Galle', 'Beaches'],
    description: 'The ultimate Sri Lankan experience combining culture, nature, wildlife, and beaches. This comprehensive tour covers the island\'s top attractions from ancient ruins to jungle safaris and tropical beaches.',
    subImages: [
      'https://images.pexels.com/photos/3601425/pexels-photo-3601425.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/631317/pexels-photo-631317.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/10597979/pexels-photo-10597979.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1007426/pexels-photo-1007426.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival & Dambulla',
        description: 'Welcome to Sri Lanka and transfer to cultural triangle.',
        activities: ['Airport pickup', 'Dambulla Cave Temple', 'Hotel check-in', 'Welcome dinner']
      },
      {
        day: 2,
        title: 'Sigiriya Rock',
        description: 'Climb the iconic Lion Rock fortress.',
        activities: ['Sigiriya climb', 'Village safari', 'Traditional lunch', 'Minneriya safari']
      },
      {
        day: 3,
        title: 'Kandy Cultural Capital',
        description: 'Drive to Kandy and explore the city.',
        activities: ['Spice garden', 'Temple of the Tooth', 'Cultural show', 'Kandy Lake']
      },
      {
        day: 4,
        title: 'Ella Hill Country',
        description: 'Scenic drive through tea plantations to Ella.',
        activities: ['Tea factory', 'Ravana Falls', 'Nine Arch Bridge', 'Little Adam\'s Peak']
      },
      {
        day: 5,
        title: 'Yala Wildlife Safari',
        description: 'Transfer to Yala for an exciting safari adventure.',
        activities: ['Drive to Yala', 'Afternoon safari', 'Leopard spotting', 'Bush camp dinner']
      },
      {
        day: 6,
        title: 'Second Safari & Beach Transfer',
        description: 'Morning safari and drive to southern beaches.',
        activities: ['Early safari', 'Elephant watching', 'Drive to Mirissa', 'Beach relaxation']
      },
      {
        day: 7,
        title: 'Galle & Beach Day',
        description: 'Explore Galle Fort and enjoy beach activities.',
        activities: ['Galle Fort tour', 'Whale watching', 'Beach time', 'Sunset dinner']
      },
      {
        day: 8,
        title: 'Departure',
        description: 'Final day and airport transfer.',
        activities: ['Morning leisure', 'Shopping', 'Airport transfer', 'Departure']
      }
    ],
    included: [
      'Luxury hotel accommodation',
      'Daily breakfast and dinner',
      'Two Yala safari drives',
      'All entrance fees',
      'Vehicle with driver',
      'Professional guide',
      'Whale watching tour',
      'Airport transfers'
    ],
    excluded: [
      'International flights',
      'Lunch',
      'Travel insurance',
      'Personal expenses',
      'Optional activities',
      'Tips',
      'Visa fees'
    ]
  },
  {
    id: 5,
    title: 'Wildlife & Nature Safari',
    days: 7,
    image: 'https://images.pexels.com/photos/631317/pexels-photo-631317.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: '$849',
    rating: 4.9,
    category: 'adventure',
    trending: false,
    highlights: ['Yala', 'Udawalawe', 'Sinharaja', 'Minneriya'],
    description: 'A nature lover\'s dream focusing on Sri Lanka\'s incredible biodiversity. Experience multiple safaris, rainforest treks, and close encounters with elephants, leopards, and exotic birds.',
    subImages: [
      'https://images.pexels.com/photos/631317/pexels-photo-631317.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3601425/pexels-photo-3601425.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3155666/pexels-photo-3155666.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1483139/pexels-photo-1483139.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival & Minneriya',
        description: 'Transfer to Habarana and evening safari.',
        activities: ['Airport pickup', 'Drive to Habarana', 'Minneriya elephant safari', 'Hotel check-in']
      },
      {
        day: 2,
        title: 'Sigiriya & Kaudulla',
        description: 'Combine culture and wildlife.',
        activities: ['Sigiriya Rock climb', 'Village tour', 'Kaudulla safari', 'Bird watching']
      },
      {
        day: 3,
        title: 'Transfer to Udawalawe',
        description: 'Drive to Udawalawe National Park.',
        activities: ['Scenic drive', 'Elephant Transit Home', 'Afternoon safari', 'Eco lodge stay']
      },
      {
        day: 4,
        title: 'Udawalawe Safari',
        description: 'Full day exploring the park.',
        activities: ['Morning safari', 'Elephant herds', 'Afternoon safari', 'Wildlife photography']
      },
      {
        day: 5,
        title: 'Sinharaja Rainforest',
        description: 'Explore the UNESCO World Heritage rainforest.',
        activities: ['Drive to Sinharaja', 'Rainforest trek', 'Endemic species spotting', 'Waterfall visit']
      },
      {
        day: 6,
        title: 'Yala National Park',
        description: 'Transfer to Yala for leopard safari.',
        activities: ['Drive to Yala', 'Afternoon safari', 'Leopard tracking', 'Beach camp']
      },
      {
        day: 7,
        title: 'Final Safari & Departure',
        description: 'Morning safari and transfer to airport.',
        activities: ['Early morning safari', 'Wildlife photography', 'Brunch', 'Airport transfer']
      }
    ],
    included: [
      'Eco-lodge accommodation',
      'All meals',
      'Five safari drives',
      'Sinharaja trek with naturalist',
      'Vehicle with driver',
      'Professional wildlife guide',
      'Park entrance fees',
      'Airport transfers'
    ],
    excluded: [
      'International flights',
      'Travel insurance',
      'Personal expenses',
      'Camera permits',
      'Tips',
      'Visa fees',
      'Optional activities'
    ]
  },
  {
    id: 6,
    title: 'Romantic Honeymoon Special',
    days: 8,
    image: 'https://images.pexels.com/photos/3601422/pexels-photo-3601422.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: '$1299',
    rating: 5.0,
    category: 'luxury',
    trending: true,
    highlights: ['Luxury Hotels', 'Private Tours', 'Spa', 'Beach Dinners'],
    description: 'A romantic escape designed for couples seeking luxury and intimacy. Enjoy private tours, candlelit beach dinners, couples spa treatments, and stays at Sri Lanka\'s finest boutique hotels.',
    subImages: [
      'https://images.pexels.com/photos/3601422/pexels-photo-3601422.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1007426/pexels-photo-1007426.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1483139/pexels-photo-1483139.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3155726/pexels-photo-3155726.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival & Luxury Welcome',
        description: 'VIP airport pickup and transfer to boutique hotel.',
        activities: ['VIP airport service', 'Luxury hotel check-in', 'Welcome champagne', 'Couples spa treatment']
      },
      {
        day: 2,
        title: 'Sigiriya Private Tour',
        description: 'Exclusive morning tour of Sigiriya Rock.',
        activities: ['Private Sigiriya climb', 'Hot air balloon ride', 'Champagne breakfast', 'Infinity pool relaxation']
      },
      {
        day: 3,
        title: 'Romantic Kandy',
        description: 'Drive to Kandy with scenic stops.',
        activities: ['Royal Botanical Gardens', 'Private temple visit', 'Sunset cocktails', 'Romantic dinner']
      },
      {
        day: 4,
        title: 'Tea Country Romance',
        description: 'Journey to the misty hills.',
        activities: ['Scenic drive', 'Private tea tasting', 'Boutique hotel', 'Couples cooking class']
      },
      {
        day: 5,
        title: 'Ella Mountain Views',
        description: 'Train ride and Ella exploration.',
        activities: ['First-class train journey', 'Private villa', 'Sunset viewpoint', 'Wine and cheese']
      },
      {
        day: 6,
        title: 'Beach Paradise Transfer',
        description: 'Drive to southern beaches.',
        activities: ['Scenic coastal drive', 'Beach resort check-in', 'Private beach setup', 'Spa treatments']
      },
      {
        day: 7,
        title: 'Beach Bliss',
        description: 'Full day of relaxation and romance.',
        activities: ['Private yacht trip', 'Snorkeling', 'Beach massage', 'Candlelit dinner on beach']
      },
      {
        day: 8,
        title: 'Departure',
        description: 'Final relaxation and departure.',
        activities: ['Leisurely breakfast', 'Pool time', 'VIP airport transfer', 'Departure']
      }
    ],
    included: [
      '5-star boutique hotels',
      'All meals and beverages',
      'Private vehicle with driver',
      'Personal tour guide',
      'Couples spa treatments',
      'Candlelit beach dinner',
      'Hot air balloon ride',
      'VIP airport service',
      'Champagne and flowers'
    ],
    excluded: [
      'International flights',
      'Travel insurance',
      'Personal shopping',
      'Additional spa treatments',
      'Tips',
      'Visa fees'
    ]
  }

, {
  id: 7,
  title: 'Grand Island Explorer',
  days: 10,
  image: 'https://images.pexels.com/photos/3155666/pexels-photo-3155666.jpeg?auto=compress&cs=tinysrgb&w=800',
  price: '$1,299',
  rating: 4.9,
  category: 'adventure',
  trending: true,
  highlights: ['Sigiriya', 'Kandy', 'Ella', 'Yala', 'Galle', 'Mirissa'],
  description: 'A comprehensive 10-day journey covering Sri Lanka\'s cultural, natural, and coastal highlights. This tour offers a perfect balance of adventure, relaxation, and cultural immersion.',
  subImages: [
    'https://images.pexels.com/photos/3155666/pexels-photo-3155666.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/10597979/pexels-photo-10597979.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/1007426/pexels-photo-1007426.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/3601425/pexels-photo-3601425.jpeg?auto=compress&cs=tinysrgb&w=800'
  ],
  itinerary: [
    {
      day: 1,
      title: 'Arrival & Negombo',
      description: 'Welcome to Sri Lanka with a relaxing beach stay.',
      activities: ['Airport pickup', 'Negombo beach walk', 'Hotel check-in', 'Welcome dinner']
    },
    {
      day: 2,
      title: 'Cultural Triangle',
      description: 'Transfer to Dambulla and explore ancient sites.',
      activities: ['Dambulla Cave Temple', 'Sigiriya Rock climb', 'Village tour', 'Cultural show']
    },
    {
      day: 3,
      title: 'Polonnaruwa & Minneriya',
      description: 'Ancient city and wildlife safari.',
      activities: ['Polonnaruwa ruins', 'Minneriya National Park safari', 'Elephant watching', 'Sunset at the tank']
    },
    {
      day: 4,
      title: 'Kandy Cultural Capital',
      description: 'Explore Sri Lanka\'s cultural heart.',
      activities: ['Temple of the Tooth', 'Royal Botanical Gardens', 'Kandy Lake walk', 'Cultural dance show']
    },
    {
      day: 5,
      title: 'Tea Country',
      description: 'Journey through scenic tea plantations.',
      activities: ['Tea factory visit', 'Nuwara Eliya city tour', 'Gregory Lake', 'Scenic train ride']
    },
    {
      day: 6,
      title: 'Ella Adventures',
      description: 'Explore the hill country\'s most scenic spots.',
      activities: ['Little Adam\'s Peak hike', 'Nine Arch Bridge', 'Ravana Falls', 'Ella Rock']
    },
    {
      day: 7,
      title: 'Yala Safari',
      description: 'Wildlife adventure in Yala National Park.',
      activities: ['Morning safari', 'Leopard spotting', 'Afternoon safari', 'Beach camp']
    },
    {
      day: 8,
      title: 'Galle & Beach',
      description: 'Explore the historic fort and relax by the sea.',
      activities: ['Galle Fort tour', 'Unawatuna Beach', 'Jungle Beach', 'Sea turtle hatchery']
    },
    {
      day: 9,
      title: 'Mirissa Whale Watching',
      description: 'Marine adventure and beach relaxation.',
      activities: ['Whale watching tour', 'Beach time', 'Coconut Hill sunset', 'Seafood dinner']
    },
    {
      day: 10,
      title: 'Departure',
      description: 'Final day and airport transfer.',
      activities: ['Morning beach walk', 'Shopping', 'Airport transfer', 'Departure']
    }
  ],
  included: [
    'Comfortable hotel accommodation',
    'Daily breakfast and dinner',
    'All entrance fees',
    'Vehicle with driver',
    'Professional guide',
    'Safari experiences',
    'Whale watching tour',
    'Airport transfers'
  ],
  excluded: [
    'International flights',
    'Lunch',
    'Travel insurance',
    'Personal expenses',
    'Optional activities',
    'Tips',
    'Visa fees'
  ]
},
{
  id: 8,
  title: 'Ultimate Sri Lanka Experience',
  days: 14,
  image: 'https://images.pexels.com/photos/1619317/pexels-photo-1619317.jpeg?auto=compress&cs=tinysrgb&w=800',
  price: '$1,899',
  rating: 5.0,
  category: 'luxury',
  trending: true,
  highlights: ['Colombo', 'Sigiriya', 'Kandy', 'Ella', 'Yala', 'Galle', 'Mirissa', 'Jaffna'],
  description: 'The most comprehensive Sri Lanka tour covering all major attractions and hidden gems. This 14-day journey offers an in-depth exploration of the island\'s diverse landscapes, cultures, and experiences.',
  subImages: [
    'https://images.pexels.com/photos/1619317/pexels-photo-1619317.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/3155666/pexels-photo-3155666.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/10597979/pexels-photo-10597979.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/1007426/pexels-photo-1007426.jpeg?auto=compress&cs=tinysrgb&w=800'
  ],
  itinerary: [
    {
      day: 1,
      title: 'Arrival & Colombo',
      description: 'Welcome to Sri Lanka with a city tour.',
      activities: ['Airport pickup', 'Colombo city tour', 'Gangaramaya Temple', 'Galle Face Green', 'Hotel check-in']
    },
    {
      day: 2,
      title: 'Negombo & Cultural Triangle',
      description: 'Transfer to Negombo and explore local culture.',
      activities: ['Fish market visit', 'Dutch Canal tour', 'Cultural show', 'Beach walk']
    },
    {
      day: 3,
      title: 'Dambulla & Sigiriya',
      description: 'Explore ancient rock temples and fortresses.',
      activities: ['Dambulla Cave Temple', 'Sigiriya Rock climb', 'Village tour', 'Sunset at Pidurangala']
    },
    {
      day: 4,
      title: 'Polonnaruwa & Minneriya',
      description: 'Ancient city and wildlife safari.',
      activities: ['Polonnaruwa ruins', 'Minneriya National Park safari', 'Elephant watching', 'Cultural show']
    },
    {
      day: 5,
      title: 'Kandy Cultural Capital',
      description: 'Explore Sri Lanka\'s cultural heart.',
      activities: ['Temple of the Tooth', 'Royal Botanical Gardens', 'Kandy Lake walk', 'Cultural dance show']
    },
    {
      day: 6,
      title: 'Tea Country',
      description: 'Journey through scenic tea plantations.',
      activities: ['Tea factory visit', 'Nuwara Eliya city tour', 'Gregory Lake', 'Scenic train ride']
    },
    {
      day: 7,
      title: 'Ella Adventures',
      description: 'Explore the hill country\'s most scenic spots.',
      activities: ['Little Adam\'s Peak hike', 'Nine Arch Bridge', 'Ravana Falls', 'Ella Rock']
    },
    {
      day: 8,
      title: 'Yala Safari',
      description: 'Wildlife adventure in Yala National Park.',
      activities: ['Morning safari', 'Leopard spotting', 'Afternoon safari', 'Beach camp']
    },
    {
      day: 9,
      title: 'Galle & Beach',
      description: 'Explore the historic fort and relax by the sea.',
      activities: ['Galle Fort tour', 'Unawatuna Beach', 'Jungle Beach', 'Sea turtle hatchery']
    },
    {
      day: 10,
      title: 'Mirissa Whale Watching',
      description: 'Marine adventure and beach relaxation.',
      activities: ['Whale watching tour', 'Beach time', 'Coconut Hill sunset', 'Seafood dinner']
    },
    {
      day: 11,
      title: 'Tangalle & Bundala',
      description: 'Explore lesser-known coastal and wildlife areas.',
      activities: ['Bundala National Park', 'Tangalle Beach', 'Blowhole visit', 'Local village experience']
    },
    {
      day: 12,
      title: 'Jaffna Cultural Experience',
      description: 'Discover the unique Tamil culture of northern Sri Lanka.',
      activities: ['Jaffna Fort', 'Nallur Kandaswamy Temple', 'Local cuisine tasting', 'Cultural tour']
    },
    {
      day: 13,
      title: 'Trincomalee Beaches',
      description: 'Relax on the pristine east coast beaches.',
      activities: ['Nilaveli Beach', 'Pigeon Island snorkeling', 'Fort Frederick', 'Sunset at Swami Rock']
    },
    {
      day: 14,
      title: 'Departure',
      description: 'Final day and airport transfer.',
      activities: ['Morning beach walk', 'Shopping', 'Airport transfer', 'Departure']
    }
  ],
  included: [
    'Luxury hotel accommodation',
    'Daily breakfast and dinner',
    'All entrance fees',
    'Private vehicle with driver',
    'Professional guide',
    'Multiple safari experiences',
    'Whale watching tour',
    'Domestic flights',
    'Airport transfers'
  ],
  excluded: [
    'International flights',
    'Lunch',
    'Travel insurance',
    'Personal expenses',
    'Optional activities',
    'Tips',
    'Visa fees'
  ]
},
{
  id: 9,
  title: 'Around the Island Adventure',
  days: 18,
  image: 'https://images.pexels.com/photos/3155726/pexels-photo-3155726.jpeg?auto=compress&cs=tinysrgb&w=800',
  price: '$2,499',
  rating: 5.0,
  category: 'adventure',
  trending: true,
  highlights: ['Colombo', 'Jaffna', 'Trincomalee', 'Kandy', 'Ella', 'Yala', 'Galle', 'Mirissa', 'Sinharaja'],
  description: 'An epic 18-day journey circumnavigating the entire island of Sri Lanka. This comprehensive tour covers all major regions, from the cultural north to the wild east, the scenic hill country, and the tropical south.',
  subImages: [
    'https://images.pexels.com/photos/3155726/pexels-photo-3155726.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/1619317/pexels-photo-1619317.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/3155666/pexels-photo-3155666.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/10597979/pexels-photo-10597979.jpeg?auto=compress&cs=tinysrgb&w=800'
  ],
  itinerary: [
    {
      day: 1,
      title: 'Arrival & Colombo',
      description: 'Welcome to Sri Lanka with a city tour.',
      activities: ['Airport pickup', 'Colombo city tour', 'Gangaramaya Temple', 'Galle Face Green', 'Hotel check-in']
    },
    {
      day: 2,
      title: 'Negombo Exploration',
      description: 'Discover the coastal town and its culture.',
      activities: ['Fish market visit', 'Dutch Canal tour', 'Cultural show', 'Beach walk']
    },
    {
      day: 3,
      title: 'Cultural Triangle',
      description: 'Explore ancient rock temples and fortresses.',
      activities: ['Dambulla Cave Temple', 'Sigiriya Rock climb', 'Village tour', 'Sunset at Pidurangala']
    },
    {
      day: 4,
      title: 'Polonnaruwa & Minneriya',
      description: 'Ancient city and wildlife safari.',
      activities: ['Polonnaruwa ruins', 'Minneriya National Park safari', 'Elephant watching', 'Cultural show']
    },
    {
      day: 5,
      title: 'Anuradhapura',
      description: 'Explore the ancient capital of Sri Lanka.',
      activities: ['Sacred Bodhi Tree', 'Ruwanwelisaya Dagoba', 'Isurumuniya Temple', 'Twin Ponds']
    },
    {
      day: 6,
      title: 'Jaffna Cultural Experience',
      description: 'Discover the unique Tamil culture of northern Sri Lanka.',
      activities: ['Jaffna Fort', 'Nallur Kandaswamy Temple', 'Local cuisine tasting', 'Cultural tour']
    },
    {
      day: 7,
      title: 'Jaffna to Trincomalee',
      description: 'Travel to the east coast with scenic stops.',
      activities: ['Elephant Pass', 'Trincomalee beaches', 'Fort Frederick', 'Sunset at Swami Rock']
    },
    {
      day: 8,
      title: 'Trincomalee Exploration',
      description: 'Discover the beauty of the east coast.',
      activities: ['Nilaveli Beach', 'Pigeon Island snorkeling', 'Whale watching', 'Local village visit']
    },
    {
      day: 9,
      title: 'Kandy Cultural Capital',
      description: 'Explore Sri Lanka\'s cultural heart.',
      activities: ['Temple of the Tooth', 'Royal Botanical Gardens', 'Kandy Lake walk', 'Cultural dance show']
    },
    {
      day: 10,
      title: 'Tea Country',
      description: 'Journey through scenic tea plantations.',
      activities: ['Tea factory visit', 'Nuwara Eliya city tour', 'Gregory Lake', 'Scenic train ride']
    },
    {
      day: 11,
      title: 'Ella Adventures',
      description: 'Explore the hill country\'s most scenic spots.',
      activities: ['Little Adam\'s Peak hike', 'Nine Arch Bridge', 'Ravana Falls', 'Ella Rock']
    },
    {
      day: 12,
      title: 'Yala Safari',
      description: 'Wildlife adventure in Yala National Park.',
      activities: ['Morning safari', 'Leopard spotting', 'Afternoon safari', 'Beach camp']
    },
    {
      day: 13,
      title: 'Sinharaja Rainforest',
      description: 'Explore the UNESCO World Heritage rainforest.',
      activities: ['Rainforest trek', 'Bird watching', 'Waterfall visit', 'Endemic species spotting']
    },
    {
      day: 14,
      title: 'Galle & Beach',
      description: 'Explore the historic fort and relax by the sea.',
      activities: ['Galle Fort tour', 'Unawatuna Beach', 'Jungle Beach', 'Sea turtle hatchery']
    },
    {
      day: 15,
      title: 'Mirissa Whale Watching',
      description: 'Marine adventure and beach relaxation.',
      activities: ['Whale watching tour', 'Beach time', 'Coconut Hill sunset', 'Seafood dinner']
    },
    {
      day: 16,
      title: 'Tangalle & Bundala',
      description: 'Explore lesser-known coastal and wildlife areas.',
      activities: ['Bundala National Park', 'Tangalle Beach', 'Blowhole visit', 'Local village experience']
    },
    {
      day: 17,
      title: 'Bentota Relaxation',
      description: 'Final beach relaxation before departure.',
      activities: ['Beach activities', 'Water sports', 'Spa treatments', 'Farewell dinner']
    },
    {
      day: 18,
      title: 'Departure',
      description: 'Final day and airport transfer.',
      activities: ['Morning beach walk', 'Shopping', 'Airport transfer', 'Departure']
    }
  ],
  included: [
    'Luxury hotel accommodation',
    'Daily breakfast and dinner',
    'All entrance fees',
    'Private vehicle with driver',
    'Professional guide',
    'Multiple safari experiences',
    'Whale watching tour',
    'Domestic flights',
    'Airport transfers',
    'Special cultural experiences'
  ],
  excluded: [
    'International flights',
    'Lunch',
    'Travel insurance',
    'Personal expenses',
    'Optional activities',
    'Tips',
    'Visa fees'
  ]
},
{
  id: 10,
  title: 'Complete Island Discovery',
  days: 20,
  image: 'https://images.pexels.com/photos/631317/pexels-photo-631317.jpeg?auto=compress&cs=tinysrgb&w=800',
  price: '$2,999',
  rating: 5.0,
  category: 'luxury',
  trending: true,
  highlights: ['Colombo', 'Jaffna', 'Trincomalee', 'Kandy', 'Ella', 'Yala', 'Galle', 'Mirissa', 'Sinharaja', 'Adam\'s Peak'],
  description: 'The ultimate 20-day Sri Lankan experience covering every major region and attraction. This luxury tour offers an unparalleled journey through Sri Lanka\'s diverse landscapes, cultures, and experiences with premium accommodations and services.',
  subImages: [
    'https://images.pexels.com/photos/631317/pexels-photo-631317.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/3155726/pexels-photo-3155726.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/1619317/pexels-photo-1619317.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/3155666/pexels-photo-3155666.jpeg?auto=compress&cs=tinysrgb&w=800'
  ],
  itinerary: [
    {
      day: 1,
      title: 'Arrival & Colombo',
      description: 'VIP welcome to Sri Lanka with a premium city tour.',
      activities: ['VIP airport pickup', 'Luxury hotel check-in', 'Private Colombo city tour', 'Gourmet welcome dinner']
    },
    {
      day: 2,
      title: 'Negombo & Cultural Introduction',
      description: 'Discover the coastal town and its culture in depth.',
      activities: ['Private fish market tour', 'Dutch Canal cruise', 'Cooking class', 'Beach relaxation']
    },
    {
      day: 3,
      title: 'Cultural Triangle',
      description: 'Explore ancient rock temples and fortresses with expert guides.',
      activities: ['Dambulla Cave Temple with historian', 'Sigiriya Rock climb at sunrise', 'Exclusive village tour', 'Sunset at Pidurangala with champagne']
    },
    {
      day: 4,
      title: 'Polonnaruwa & Minneriya',
      description: 'In-depth exploration of ancient city and wildlife safari.',
      activities: ['Private Polonnaruwa ruins tour', 'Premium Minneriya National Park safari', 'Elephant watching with expert', 'Exclusive cultural show']
    },
    {
      day: 5,
      title: 'Anuradhapura',
      description: 'Comprehensive tour of the ancient capital.',
      activities: ['Sacred Bodhi Tree visit', 'Ruwanwelisaya Dagoba', 'Isurumuniya Temple', 'Twin Ponds', 'Archaeological museum']
    },
    {
      day: 6,
      title: 'Jaffna Cultural Immersion',
      description: 'Deep dive into the unique Tamil culture of northern Sri Lanka.',
      activities: ['Jaffna Fort exploration', 'Nallur Kandaswamy Temple visit', 'Local cuisine cooking class', 'Cultural tour with historian']
    },
    {
      day: 7,
      title: 'Jaffna to Trincomalee',
      description: 'Scenic journey to the east coast with special stops.',
      activities: ['Elephant Pass visit', 'Trincomalee beaches exploration', 'Fort Frederick tour', 'Sunset at Swami Rock with private setup']
    },
    {
      day: 8,
      title: 'Trincomalee Adventure',
      description: 'Premium experiences on the east coast.',
      activities: ['Private Nilaveli Beach setup', 'Exclusive Pigeon Island snorkeling', 'Whale watching with marine biologist', 'Local village cultural immersion']
    },
    {
      day: 9,
      title: 'Kandy Cultural Experience',
      description: 'Luxury exploration of Sri Lanka\'s cultural heart.',
      activities: ['Private Temple of the Tooth visit', 'Royal Botanical Gardens tour', 'Exclusive Kandy Lake experience', 'Private cultural dance performance']
    },
    {
      day: 10,
      title: 'Tea Country Luxury',
      description: 'Premium journey through scenic tea plantations.',
      activities: ['Private tea factory tour', 'Nuwara Eliya city exploration', 'Gregory Lake boat ride', 'Scenic train ride in first class']
    },
    {
      day: 11,
      title: 'Ella Premium Adventures',
      description: 'Exclusive exploration of the hill country\'s most scenic spots.',
      activities: ['Private Little Adam\'s Peak hike', 'Nine Arch Bridge photography session', 'Ravana Falls visit', 'Exclusive Ella Rock experience']
    },
    {
      day: 12,
      title: 'Adam\'s Peak Pilgrimage',
      description: 'Spiritual journey to the sacred mountain.',
      activities: ['Night climb of Adam\'s Peak', 'Sunrise at the summit', 'Rest and recovery at luxury hotel', 'Cultural discussion']
    },
    {
      day: 13,
      title: 'Yala Luxury Safari',
      description: 'Premium wildlife adventure in Yala National Park.',
      activities: ['Private morning safari', 'Leopard tracking with expert', 'Luxury afternoon safari', 'Exclusive beach camp dinner']
    },
    {
      day: 14,
      title: 'Sinharaja Rainforest Expedition',
      description: 'In-depth exploration of the UNESCO World Heritage rainforest.',
      activities: ['Private rainforest trek with naturalist', 'Bird watching expedition', 'Waterfall visit with picnic', 'Endemic species spotting']
    },
    {
      day: 15,
      title: 'Galle & Beach Luxury',
      description: 'Premium exploration of the historic fort and beach relaxation.',
      activities: ['Private Galle Fort tour', 'Exclusive Unawatuna Beach experience', 'Jungle Beach relaxation', 'Private sea turtle hatchery visit']
    },
    {
      day: 16,
      title: 'Mirissa Premium Experience',
      description: 'Luxury marine adventure and beach relaxation.',
      activities: ['Private whale watching tour with marine biologist', 'Beach relaxation with premium setup', 'Exclusive Coconut Hill sunset experience', 'Gourmet seafood dinner']
    },
    {
      day: 17,
      title: 'Tangalle & Bundala',
      description: 'Premium exploration of coastal and wildlife areas.',
      activities: ['Private Bundala National Park safari', 'Exclusive Tangalle Beach experience', 'Blowhole visit with guide', 'Authentic local village experience']
    },
    {
      day: 18,
      title: 'Bentota Luxury Relaxation',
      description: 'Final premium beach relaxation before departure.',
      activities: ['Private beach activities', 'Premium water sports', 'Luxury spa treatments', 'Exclusive farewell dinner']
    },
    {
      day: 19,
      title: 'Colombo Premium Experience',
      description: 'Final exploration of the capital with luxury touches.',
      activities: ['Private shopping tour', 'Gourmet dining experiences', 'Cultural performances', 'Relaxation at luxury hotel']
    },
    {
      day: 20,
      title: 'Departure',
      description: 'VIP departure with lasting memories.',
      activities: ['Leisurely morning', 'Private airport transfer', 'VIP departure assistance', 'Farewell gifts']
    }
  ],
  included: [
    'Premium luxury hotel accommodation',
    'All meals with gourmet options',
    'All entrance fees with VIP access',
    'Private vehicle with premium driver',
    'Expert professional guides',
    'Multiple premium safari experiences',
    'Exclusive whale watching tour',
    'Domestic flights in business class',
    'VIP airport transfers',
    'Special cultural experiences',
    'All premium activities and experiences',
    '24/7 concierge service'
  ],
  excluded: [
    'International flights',
    'Travel insurance',
    'Personal shopping expenses',
    'Optional premium activities',
    'Tips and gratuities',
    'Visa fees'
  ]
}
];
