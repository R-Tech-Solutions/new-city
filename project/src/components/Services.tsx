import { useState, useEffect } from 'react';
import { X, Car, Hotel, User, Mountain, Compass, Users, Plane, Camera, Ship, LucideIcon } from 'lucide-react';
import { BackendUrl } from "../constants/Variables.ts";
// API Base URL - adjust this to your backend URL
const API_BASE_URL = BackendUrl;

// Type for backend response
type ServiceAPI = {
  id: number;
  title: string;
  description: string;
};

// Type for frontend service
type Service = {
  id: number;
  title: string;
  description: string;
  icon: LucideIcon;
};

// Icon mapping based on service title
const iconMapping: { [key: string]: LucideIcon } = {
  "Airport Pickup": Car,
  "Hotel Booking": Hotel,
  "Tour Guide": User,
  "Adventure Trips": Mountain,
  "Custom Tour Packages": Compass,
  "Group Tours": Users,
  "Flight Booking": Plane,
  "Photography Tours": Camera,
  "Cruise Tours": Ship,
};

const defaultIcon = Compass;

// Get icon based on service title
const getIcon = (title: string): LucideIcon => {
  return iconMapping[title] || defaultIcon;
};

export default function Services() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedService, setSelectedService] = useState<number | null>(null);

  // Fetch services from backend
  useEffect(() => {
    const fetchServices = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(`${API_BASE_URL}/service/all/`);

        if (!response.ok) {
          throw new Error('Failed to fetch services');
        }

        const data: ServiceAPI[] = await response.json();

        // Map backend data to frontend format with icons
        const mappedServices: Service[] = data.map((item) => ({
          id: item.id,
          title: item.title,
          description: item.description,
          icon: getIcon(item.title),
        }));

        setServices(mappedServices);
      } catch (err) {
        console.error('Error fetching services:', err);
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  // Get selected service details
  const getSelectedService = (): Service | undefined => {
    return services.find((s) => s.id === selectedService);
  };

  // Loading state
  if (loading) {
    return (
      <section id="services" className="py-20 px-4 bg-primary">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-heading font-bold text-white mb-4">Our Services</h2>
            <p className="text-xl text-gray-400">Loading...</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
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
      <section id="services" className="py-20 px-4 bg-primary">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-heading font-bold text-white mb-4">Our Services</h2>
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
  if (services.length === 0) {
    return (
      <section id="services" className="py-20 px-4 bg-primary">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-heading font-bold text-white mb-4">Our Services</h2>
            <p className="text-xl text-gray-400">No services available at the moment.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="services" className="py-20 px-4 bg-primary">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-5xl font-heading font-bold text-white mb-4">Our Services</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Everything you need for an unforgettable Sri Lankan adventure
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="group glass-card rounded-2xl p-8 hover:shadow-[0_0_30px_rgba(251,191,36,0.1)] transition-all duration-500 transform hover:-translate-y-2 cursor-pointer animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => setSelectedService(service.id)}
              >
                <div className="bg-gradient-to-br from-accent to-accent-dark w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-accent transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-400 leading-relaxed line-clamp-3">
                  {service.description}
                </p>
                <div className="mt-4 text-accent font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-2">
                  Click to learn more <span className="text-xl">→</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal Popup */}
      {selectedService && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-primary-light border border-white/10 rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl animate-slide-up">
            <div className="relative bg-gradient-to-br from-accent to-accent-dark p-8">
              <div className="flex items-center gap-4">
                <div className="bg-white/20 w-20 h-20 rounded-2xl flex items-center justify-center backdrop-blur-md">
                  {(() => {
                    const Icon = getSelectedService()?.icon || Compass;
                    return <Icon className="w-10 h-10 text-primary" />;
                  })()}
                </div>
                <h3 className="text-3xl font-bold text-primary">
                  {getSelectedService()?.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 bg-black/20 p-2 rounded-full text-primary hover:bg-black/30 transition-all"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-8">
              <p className="text-gray-300 text-lg leading-relaxed">
                {getSelectedService()?.description}
              </p>
              <div className="mt-8 flex gap-4">
                <button className="bg-accent hover:bg-accent-dark text-primary px-6 py-3 rounded-full font-bold transition-all duration-300 shadow-lg hover:shadow-accent/50">
                  Book This Service
                </button>
                <button
                  onClick={() => setSelectedService(null)}
                  className="border-2 border-accent text-accent hover:bg-accent hover:text-primary px-6 py-3 rounded-full font-bold transition-all duration-300"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}