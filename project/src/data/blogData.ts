export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  date: string;
  category: string;
  readTime: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: 'Top 10 Must-Visit Places in Sri Lanka',
    excerpt: 'Discover the most breathtaking destinations that make Sri Lanka a tropical paradise and cultural treasure trove.',
    content: `Sri Lanka is a land of incredible diversity, packed with stunning landscapes, ancient ruins, and vibrant culture. From the iconic Sigiriya Rock Fortress to the pristine beaches of Mirissa, this island nation offers something for every traveler.

    1. Sigiriya Rock Fortress - Marvel at this 5th-century fortress rising 200m above the jungle, featuring ancient frescoes and stunning views.

    2. Ella - A mountain village offering breathtaking viewpoints, the famous Nine Arch Bridge, and perfect hiking trails.

    3. Galle Fort - Walk through this UNESCO World Heritage colonial Dutch fort with its charming cobblestone streets.

    4. Yala National Park - Experience incredible wildlife including leopards, elephants, and exotic birds on safari.

    5. Temple of the Tooth - Visit this sacred Buddhist temple in Kandy housing a tooth relic of Buddha.

    6. Mirissa Beach - Relax on golden sands and go whale watching in crystal clear waters.

    7. Adam's Peak - Climb this sacred mountain for sunrise views and spiritual significance.

    8. Nuwara Eliya - Explore Ceylon tea country with its cool climate and colonial charm.

    9. Polonnaruwa - Discover well-preserved ruins of this ancient medieval capital.

    10. Arugam Bay - Surf world-class waves at this laid-back beach town on the east coast.

    Each destination offers unique experiences that will create lasting memories of your Sri Lankan adventure.`,
    image: 'https://images.pexels.com/photos/10597979/pexels-photo-10597979.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: 'Rajesh Fernando',
    date: '2024-01-15',
    category: 'Destinations',
    readTime: '8 min read'
  },
  {
    id: 2,
    title: 'The Ultimate Guide to Sri Lankan Cuisine',
    excerpt: 'Explore the rich flavors, aromatic spices, and unique dishes that make Sri Lankan food unforgettable.',
    content: `Sri Lankan cuisine is a delightful fusion of flavors influenced by Indian, Dutch, Portuguese, and British culinary traditions. The liberal use of coconut, spices, and fresh ingredients creates dishes that are both complex and comforting.

    Rice and Curry - The staple meal featuring rice accompanied by multiple curries including dhal, vegetables, and meat or fish.

    Hoppers (Appam) - Bowl-shaped pancakes made from fermented rice flour, perfect for breakfast with egg or sambol.

    Kottu Roti - A popular street food made from chopped roti mixed with vegetables, egg, and meat, cooked on a hot griddle.

    String Hoppers - Steamed rice noodle nests typically served with curry for breakfast or dinner.

    Pol Sambol - A spicy coconut relish mixed with chili, lime, and onions, accompanying most meals.

    Fish Ambul Thiyal - A sour fish curry from southern Sri Lanka made with tuna, black pepper, and goraka fruit.

    Watalappan - A traditional dessert made from coconut milk, jaggery, eggs, and spices like cardamom.

    Ceylon Tea - World-famous tea grown in the hill country, best enjoyed with milk and sugar.

    Don't leave Sri Lanka without trying a traditional rice and curry lunch served on a banana leaf, experiencing the perfect balance of flavors from multiple curries.`,
    image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: 'Priya Wickramasinghe',
    date: '2024-01-20',
    category: 'Food & Culture',
    readTime: '6 min read'
  },
  {
    id: 3,
    title: 'Best Time to Visit Sri Lanka',
    excerpt: 'Plan your perfect trip with our comprehensive guide to Sri Lanka\'s weather patterns and seasonal highlights.',
    content: `Sri Lanka's tropical climate means you can visit year-round, but timing your trip according to the monsoon seasons ensures the best experience.

    December to March - Peak season with dry weather on the west and south coasts, perfect for beach holidays and cultural triangle tours. Expect higher prices and more tourists.

    April to May - Hot season with occasional showers. Great for wildlife viewing as animals gather at water sources. Sinharaja rainforest is lush and beautiful.

    June to September - Southwest monsoon affects west and south coasts, but the east coast (Arugam Bay, Trincomalee) has perfect weather for surfing and beach activities.

    October to November - Inter-monsoon period with short, intense rains. Good deals on accommodation and fewer crowds. Ideal for budget travelers.

    Regional Variations:
    - Hill Country: Visit December to March for clear views and comfortable hiking weather
    - Cultural Triangle: Best from January to April with minimal rain
    - East Coast: April to September offers the best beach weather
    - West & South Coasts: November to April is ideal

    Wildlife enthusiasts should visit during dry season (June to September) when animals congregate around water holes, making sightings easier.

    Festivals to consider: Sinhala and Tamil New Year (April), Esala Perahera in Kandy (July/August), and Vesak Full Moon Poya Day (May) celebrating Buddha's birth.`,
    image: 'https://images.pexels.com/photos/3601425/pexels-photo-3601425.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: 'Chaminda Silva',
    date: '2024-02-01',
    category: 'Travel Tips',
    readTime: '7 min read'
  },
  {
    id: 4,
    title: 'Wildlife Safari Adventures in Sri Lanka',
    excerpt: 'From leopards to elephants, discover the incredible biodiversity that makes Sri Lanka a wildlife lover\'s paradise.',
    content: `Sri Lanka punches well above its weight when it comes to wildlife diversity. This small island nation is home to elephants, leopards, whales, and numerous endemic species.

    Yala National Park - Famous for having the highest density of leopards in the world. Also home to elephants, sloth bears, crocodiles, and over 200 bird species. Best visited February to July.

    Udawalawe National Park - Known for its large elephant herds roaming freely across grasslands. Almost guaranteed elephant sightings year-round. Visit the Elephant Transit Home to see rescued baby elephants.

    Minneriya National Park - Witness "The Gathering" from June to September when 300+ elephants congregate around the ancient Minneriya Tank.

    Wilpattu National Park - Sri Lanka's largest park, famous for natural sand-rimmed water basins called "villus". Excellent for leopard spotting with fewer crowds than Yala.

    Sinharaja Rainforest - UNESCO World Heritage site harboring endemic birds, amphibians, and the purple-faced langur. Paradise for bird watchers and nature enthusiasts.

    Whale Watching - Mirissa and Trincomalee offer opportunities to see blue whales, sperm whales, and dolphins from November to April.

    Safari Tips:
    - Book early morning safaris (6 AM) for best wildlife sightings
    - Bring binoculars, sunscreen, and a hat
    - Hire an experienced tracker guide
    - Be patient and quiet to increase chances of rare sightings
    - Respect wildlife and maintain safe distances

    Sri Lanka's compact size means you can visit multiple parks in one trip, experiencing diverse ecosystems from dry zone to rainforest.`,
    image: 'https://images.pexels.com/photos/631317/pexels-photo-631317.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: 'Dinesh Jayawardena',
    date: '2024-02-10',
    category: 'Wildlife',
    readTime: '9 min read'
  },
  {
    id: 5,
    title: 'Exploring Sri Lanka\'s Tea Country',
    excerpt: 'Journey through misty mountains and emerald tea plantations in the heart of Ceylon tea country.',
    content: `Sri Lanka's hill country is synonymous with tea - the industry that shaped the region and continues to define its character. A journey through tea country is a journey through colonial history, stunning landscapes, and the art of tea cultivation.

    History of Ceylon Tea - Following a coffee blight in 1869, Scottish planter James Taylor introduced tea cultivation to Ceylon. Today, Sri Lankan tea is world-renowned for its quality and flavor.

    Nuwara Eliya - Known as "Little England," this colonial hill station sits at 6,128 feet above sea level. Visit tea factories, play golf, and enjoy the cool climate reminiscent of England.

    Tea Factory Tours:
    - Pedro Tea Estate - Historic working factory offering comprehensive tours
    - Mackwoods Labookellie - Popular estate with stunning views and tea tasting
    - Handunugoda Tea Estate - Unique varieties including white tea and virgin white tea

    The Tea-Making Process:
    1. Plucking - Only the top two leaves and bud are picked
    2. Withering - Leaves are spread out to reduce moisture
    3. Rolling - Breaks cell walls releasing essential oils
    4. Oxidation - Determines the tea type (black, green, white)
    5. Drying - Stops oxidation and reduces moisture
    6. Sorting - Grading by size and quality

    Scenic Train Journey - Take the Kandy to Ella train route, considered one of the most beautiful rail journeys in the world, passing through tea estates, waterfalls, and mountains.

    Best Experiences:
    - Stay in a colonial-era tea bungalow
    - Learn tea plucking from local workers
    - Attend a tea tasting session
    - Visit during the low country tea harvest (March to June)
    - Buy fresh tea directly from estates

    The combination of cool climate, high altitude, and skilled workers produces Ceylon tea's distinctive character, making Sri Lanka's tea country a must-visit destination.`,
    image: 'https://images.pexels.com/photos/1483139/pexels-photo-1483139.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: 'Nisha Perera',
    date: '2024-02-18',
    category: 'Culture',
    readTime: '10 min read'
  },
  {
    id: 6,
    title: 'Surfing Paradise: Arugam Bay Guide',
    excerpt: 'Ride world-class waves at one of Asia\'s premier surf destinations on Sri Lanka\'s wild east coast.',
    content: `Arugam Bay, or "A-Bay" as surfers call it, is Sri Lanka's premier surf destination and one of the top ten surf points in the world. This laid-back beach town on the east coast offers consistent waves, warm water, and a chilled atmosphere.

    Surf Season - April to October is prime surf season when the east coast receives consistent swells from the Indian Ocean. May to September offers the most reliable waves.

    Main Surf Breaks:

    The Point - A legendary right-hand point break, perfect on SE swells. Long rides of up to 400m possible. Best for intermediate to advanced surfers.

    Baby Point - Smaller, mellower waves ideal for beginners and longboarders.

    Pottuvil Point - A world-class right-hand point break 8km north, less crowded than Main Point. Long, fast rides for experienced surfers.

    Whiskey Point - Hollow, barreling reef break south of A-Bay. For advanced surfers only.

    Elephant Rock - Powerful reef break offering challenging tubes and aerial sections.

    Learning to Surf:
    - Numerous surf schools offer lessons for beginners
    - Average lesson costs $25-35 including board
    - Progression from foam boards to shortboards typically takes 3-5 days
    - Hire an instructor for safety and faster learning

    Beyond Surfing:
    - Visit Kumana National Park for bird watching
    - Explore Buddhist temples and dagobas
    - Enjoy fresh seafood and beach BBQs
    - Take yoga classes at sunset
    - Explore lagoons by kayak or paddleboard

    Accommodation ranges from budget guesthouses to boutique hotels. Book ahead during peak season (July-August).

    The combination of perfect waves, warm hospitality, and pristine beaches makes Arugam Bay a surfer's paradise worth the journey to Sri Lanka's wild east coast.`,
    image: 'https://images.pexels.com/photos/390051/surfer-wave-sunset-the-indian-ocean-390051.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: 'Dinesh Jayawardena',
    date: '2024-02-25',
    category: 'Adventure',
    readTime: '8 min read'
  }
];