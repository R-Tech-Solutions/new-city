import { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { BackendUrl } from "../constants/Variables.ts";
// API Base URL - adjust this to your backend URL
const API_BASE_URL = BackendUrl; // Change this to your actual API URL

// Type for backend response
type WelcomeSectionAPI = {
  id: number;
  title: string;
  description: string;
  welcome_image: string;
};

// Type for frontend destination
type Destination = {
  id: number | string;
  name: string;
  image: string;
  description?: string;
};

export default function Welcome() {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedDestination, setSelectedDestination] = useState<number | string | null>(null);

  // Fetch welcome sections from backend
  useEffect(() => {
    const fetchWelcomeSections = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(`${API_BASE_URL}/welcome/all/`);

        if (!response.ok) {
          throw new Error('Failed to fetch welcome sections');
        }

        const data: WelcomeSectionAPI[] = await response.json();

        // Map backend data to frontend format
        const mappedDestinations: Destination[] = data.map((item) => ({
          id: item.id,
          name: item.title,
          image: item.welcome_image.startsWith('http')
            ? item.welcome_image
            : `${API_BASE_URL.replace('/api', '')}${item.welcome_image}`, // Handle relative URLs
          description: item.description,
        }));

        setDestinations(mappedDestinations);
      } catch (err) {
        console.error('Error fetching welcome sections:', err);
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchWelcomeSections();
  }, []);

  // Loading state
  if (loading) {
    return (
      <section id="welcome" className="py-20 px-4 bg-primary">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-heading font-bold text-white mb-4">
              Welcome to Sri Lanka
            </h2>
            <p className="text-xl text-gray-400">Loading...</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="rounded-2xl shadow-lg h-64 bg-white/5 animate-pulse"
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Error state
  if (error) {
    return (
      <section id="welcome" className="py-20 px-4 bg-primary">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-heading font-bold text-white mb-4">
              Welcome to Sri Lanka
            </h2>
            <p className="text-xl text-red-500">Error: {error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 bg-accent hover:bg-accent-dark text-primary px-6 py-3 rounded-full font-bold transition-all duration-300"
            >
              Try Again
            </button>
          </div>
        </div>
      </section>
    );
  }

  // Empty state
  if (destinations.length === 0) {
    return (
      <section id="welcome" className="py-20 px-4 bg-primary">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-heading font-bold text-white mb-4">
              Welcome to Sri Lanka
            </h2>
            <p className="text-xl text-gray-400">No destinations available at the moment.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="welcome" className="py-20 px-4 bg-primary">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-5xl font-heading font-bold text-white mb-4">
            Welcome to Sri Lanka
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            A land of endless beauty, ancient culture, and warm hospitality.
            Discover the magic that awaits you at every corner of this tropical paradise.
          </p>
        </div>

        <div className="relative group/carousel">
          {/* Navigation Buttons */}
          <button
            onClick={() => {
              const container = document.getElementById('destinations-container');
              if (container) container.scrollBy({ left: -300, behavior: 'smooth' });
            }}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-20 bg-accent text-primary p-3 rounded-full shadow-lg opacity-0 group-hover/carousel:opacity-100 transition-all duration-300 hover:scale-110 hidden md:block"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={() => {
              const container = document.getElementById('destinations-container');
              if (container) container.scrollBy({ left: 300, behavior: 'smooth' });
            }}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-20 bg-accent text-primary p-3 rounded-full shadow-lg opacity-0 group-hover/carousel:opacity-100 transition-all duration-300 hover:scale-110 hidden md:block"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Scrollable Container */}
          <div
            id="destinations-container"
            className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory hide-scrollbar"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {destinations.map((dest, index) => (
              <div
                key={dest.id}
                className="min-w-[300px] md:min-w-[350px] flex-shrink-0 snap-center group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer transform transition-all duration-500 hover:shadow-[0_0_30px_rgba(251,191,36,0.2)] animate-slide-up border border-white/10"
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => setSelectedDestination(dest.id)}
              >
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = 'https://images.pexels.com/photos/10597979/pexels-photo-10597979.jpeg?auto=compress&cs=tinysrgb&w=800';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-white text-2xl font-bold font-heading text-shadow group-hover:text-accent transition-colors">
                    {dest.name}
                  </h3>
                </div>
                <div className="absolute inset-0 glass-dark opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-6 backdrop-blur-sm">
                  <p className="text-accent font-bold text-center text-sm tracking-wider uppercase border border-accent/50 px-4 py-2 rounded-full">
                    Click to learn more
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {selectedDestination && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-primary-light border border-white/10 rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl animate-slide-up">
            <div className="relative">
              <img
                src={destinations.find(d => d.id === selectedDestination)?.image}
                alt=""
                className="w-full h-80 object-cover"
                onError={(e) => {
                  e.currentTarget.src = 'https://images.pexels.com/photos/10597979/pexels-photo-10597979.jpeg?auto=compress&cs=tinysrgb&w=800';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-light to-transparent opacity-60" />
              <button
                onClick={() => setSelectedDestination(null)}
                className="absolute top-4 right-4 bg-black/40 backdrop-blur-md p-2 rounded-full text-white hover:bg-accent hover:text-primary transition-all"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-8 -mt-12 relative z-10">
              <h3 className="text-4xl font-heading font-bold text-white mb-4 drop-shadow-lg">
                {destinations.find(d => d.id === selectedDestination)?.name}
              </h3>
              <p className="text-gray-300 text-lg leading-relaxed">
                {destinations.find(d => d.id === selectedDestination)?.description}
              </p>
              <button className="mt-8 bg-accent hover:bg-accent-dark text-primary px-8 py-3 rounded-full font-bold transition-all duration-300 shadow-lg hover:shadow-accent/50 w-full md:w-auto">
                Book This Destination
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}