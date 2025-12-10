import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Calendar, Users, Check, X as XIcon, ArrowLeft, MapPin, Clock, Shield, Zap, Globe, Smile, Loader2, Compass, ChevronLeft, ChevronRight, Award } from 'lucide-react';
import ReservationModal from '../components/ReservationModal';
import { BackendUrl } from "../constants/Variables.ts";

// API Base URL - adjust this to match your Django server
const API_BASE_URL = BackendUrl; // Change this to your actual API URL

// Type definitions based on your Django models
interface Activity {
  id: number;
  activity: string;
}

interface ItineraryDay {
  id: number;
  day: number;
  title: string;
  description: string;
  image: string | null;
  activities: Activity[];
}

interface SubImage {
  id: number;
  image: string;
}

interface TourInclusion {
  id: number;
  inclusion: string;
}

interface OptionalAddon {
  id: number;
  addon: string;
}

interface WhyTravelWithUs {
  id: number;
  reason: string;
}

interface TourPackage {
  id: number;
  category: string;
  category_name: string;
  category_emoji: string;
  duration: string;
  package_name: string;
  amount: number;
  main_image: string;
  tour_summary: string;
  flexible_customizable: string;
  sub_images: SubImage[];
  itinerary_days: ItineraryDay[];
  tour_inclusions: TourInclusion[];
  optional_addons: OptionalAddon[];
  why_travel_with_us: WhyTravelWithUs[];
  created_at: string;
  updated_at: string;
}

// Map backend duration to display days
const getDaysFromDuration = (duration: string): number => {
  const durationMap: { [key: string]: number } = {
    '5': 5,
    '7': 7,
    '8': 8,
    '10': 10,
    '14': 14,
    '18': 18
  };
  return durationMap[duration] || parseInt(duration) || 0;
};

// Get nights from days
const getNightsFromDays = (days: number): number => {
  return days > 0 ? days - 1 : 0;
};

export default function PackageDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  const [packageData, setPackageData] = useState<TourPackage | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Helper to make image URLs absolute
  const toAbsoluteUrl = (url: string | null) => {
    if (!url) return 'https://images.pexels.com/photos/1007426/pexels-photo-1007426.jpeg?auto=compress&cs=tinysrgb&w=800';
    if (url.startsWith('http')) return url;
    // Remove /api from base URL and append the image path
    return `${API_BASE_URL.replace('/api', '')}${url}`;
  };

  // Fetch package data from backend
  useEffect(() => {
    const fetchPackageData = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(`${API_BASE_URL}/tour-packages/${id}/`);
        const data = await response.json();

        if (data.success) {
          setPackageData(data.data);
        } else {
          setError(data.error || 'Failed to load package');
        }
      } catch (err) {
        console.error('Error fetching package:', err);
        setError('Failed to connect to server');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      window.scrollTo(0, 0);
      fetchPackageData();
    }
  }, [id]);

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20 bg-primary">
        <div className="text-center">
          <Loader2 className="w-16 h-16 animate-spin text-accent mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-white mb-2">Loading Package Details...</h2>
          <p className="text-gray-400">Please wait while we fetch the information</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20 bg-primary">
        <div className="text-center">
          <div className="w-24 h-24 bg-gradient-to-r from-red-500/20 to-red-600/20 rounded-full flex items-center justify-center mx-auto mb-6 border border-red-500/30">
            <XIcon className="w-12 h-12 text-red-500" />
          </div>
          <h2 className="text-4xl font-bold text-white mb-4">Error Loading Package</h2>
          <p className="text-gray-400 mb-8 max-w-md">{error}</p>
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => window.location.reload()}
              className="bg-accent hover:bg-accent-dark text-primary px-8 py-4 rounded-full font-bold transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Retry
            </button>
            <button
              onClick={() => navigate('/packages')}
              className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-full font-bold transition-all duration-300 transform hover:scale-105 shadow-lg border border-white/10"
            >
              Browse All Packages
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Not found state
  if (!packageData) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20 bg-primary">
        <div className="text-center">
          <div className="w-24 h-24 bg-gradient-to-r from-accent/20 to-accent-dark/20 rounded-full flex items-center justify-center mx-auto mb-6 border border-accent/30">
            <MapPin className="w-12 h-12 text-accent" />
          </div>
          <h2 className="text-4xl font-bold text-white mb-4">Package Not Found</h2>
          <p className="text-gray-400 mb-8 max-w-md">We couldn't find the package you're looking for.</p>
          <button
            onClick={() => navigate('/packages')}
            className="bg-accent hover:bg-accent-dark text-primary px-8 py-4 rounded-full font-bold transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Browse All Packages
          </button>
        </div>
      </div>
    );
  }

  const days = getDaysFromDuration(packageData.duration);
  const nights = getNightsFromDays(days);

  // Create array of images for gallery
  const allImages = [
    packageData.main_image,
    ...(packageData.sub_images || []).map((img) => img.image)
  ].filter(Boolean);

  // Parse flexible_customizable text into array (if it's stored as JSON or comma-separated)
  const parseFlexibleFeatures = (text: string): string[] => {
    if (!text) return [];
    try {
      // Try parsing as JSON array first
      const parsed = JSON.parse(text);
      if (Array.isArray(parsed)) return parsed;
    } catch {
      // If not JSON, split by newlines or periods
      return text.split(/[.\n]/).filter(item => item.trim().length > 0).map(item => item.trim());
    }
    return [text];
  };

  const flexibleFeatures = parseFlexibleFeatures(packageData.flexible_customizable);

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedImage((prev) => (prev === 0 ? allImages.length - 1 : prev - 1));
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedImage((prev) => (prev === allImages.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="min-h-screen bg-primary pb-20">
      {/* Immersive Hero Section */}
      <div className="relative h-[85vh] w-full overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={toAbsoluteUrl(packageData.main_image)}
            alt={packageData.package_name}
            className="w-full h-full object-cover animate-scale-slow"
            onError={(e: any) => {
              e.currentTarget.src = 'https://images.pexels.com/photos/1007426/pexels-photo-1007426.jpeg?auto=compress&cs=tinysrgb&w=800';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent opacity-90" />
        </div>

        {/* Hero Content */}
        <div className="absolute bottom-0 left-0 right-0 px-8 pt-8 pb-32 md:px-16 md:pt-16 md:pb-32 max-w-7xl mx-auto z-10">
          <button
            onClick={() => navigate(-1)}
            className="mb-8 flex items-center gap-2 text-white/80 hover:text-accent transition-colors group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            Back to Packages
          </button>

          <div className="flex flex-wrap items-center gap-4 mb-6 animate-slide-up">
            <span className="bg-accent/20 text-accent border border-accent/20 px-4 py-1.5 rounded-full text-sm font-bold backdrop-blur-md flex items-center gap-2">
              {packageData.category_emoji} {packageData.category_name}
            </span>
            <span className="bg-white/10 text-white border border-white/10 px-4 py-1.5 rounded-full text-sm font-bold backdrop-blur-md flex items-center gap-2">
              <Clock className="w-4 h-4" /> {days} Days / {nights} Nights
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-heading font-bold text-white mb-6 leading-tight text-glow animate-slide-up" style={{ animationDelay: '0.1s' }}>
            {packageData.package_name}
          </h1>

          <div className="flex flex-wrap gap-6 text-gray-300 text-lg animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-accent" />
              <span>Multiple Destinations</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-accent" />
              <span>Group & Private Tours</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-20 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Column: Main Content */}
          <div className="lg:col-span-2 space-y-12">

            {/* Overview Section */}
            <section className="glass-card rounded-3xl p-8 md:p-10 border border-white/10 shadow-2xl backdrop-blur-xl animate-slide-up" style={{ animationDelay: '0.3s' }}>
              <h2 className="text-3xl font-heading font-bold text-white mb-6 flex items-center gap-3">
                <Globe className="w-8 h-8 text-accent" />
                Tour Overview
              </h2>
              <p className="text-lg text-gray-300 leading-relaxed whitespace-pre-line">
                {packageData.tour_summary}
              </p>


            </section>

            {/* Gallery Grid */}
            <section className="animate-slide-up" style={{ animationDelay: '0.4s' }}>
              <h2 className="text-3xl font-heading font-bold text-white mb-6 px-4">Gallery</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-96">
                {allImages.slice(0, 5).map((img, idx) => (
                  <div
                    key={idx}
                    className={`relative rounded-3xl overflow-hidden cursor-pointer group ${idx === 0 ? 'col-span-2 row-span-2 h-full' : 'col-span-1 h-full'}`}
                    onClick={() => {
                      setSelectedImage(idx);
                      setIsLightboxOpen(true);
                    }}
                  >
                    <img
                      src={toAbsoluteUrl(img)}
                      alt=""
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      onError={(e: any) => e.currentTarget.src = 'https://images.pexels.com/photos/1007426/pexels-photo-1007426.jpeg?auto=compress&cs=tinysrgb&w=800'}
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                    {idx === 0 && (
                      <div className="absolute bottom-4 right-4 bg-black/50 backdrop-blur-md text-white px-3 py-1 rounded-full text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                        View All Photos
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Itinerary Timeline */}
            {packageData.itinerary_days && packageData.itinerary_days.length > 0 && (
              <section className="glass-card rounded-3xl p-8 md:p-10 border border-white/10 shadow-2xl backdrop-blur-xl animate-slide-up" style={{ animationDelay: '0.5s' }}>
                <h2 className="text-3xl font-heading font-bold text-white mb-10 flex items-center gap-3">
                  <Compass className="w-8 h-8 text-accent" />
                  Your Journey
                </h2>
                <div className="space-y-12 relative before:absolute before:left-4 md:before:left-8 before:top-4 before:bottom-4 before:w-0.5 before:bg-gradient-to-b before:from-accent before:via-white/20 before:to-transparent">
                  {packageData.itinerary_days
                    .sort((a, b) => a.day - b.day)
                    .map((day, index) => (
                      <div key={day.id} className="relative pl-12 md:pl-20 group">
                        {/* Timeline Dot */}
                        <div className="absolute left-0 md:left-4 top-0 w-8 h-8 md:w-9 md:h-9 bg-primary border-2 border-accent rounded-full flex items-center justify-center z-10 group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(251,191,36,0.5)]">
                          <span className="text-accent text-xs md:text-sm font-bold">{day.day}</span>
                        </div>

                        <div className="bg-white/5 border border-white/5 rounded-2xl p-6 hover:bg-white/10 transition-colors">
                          <h3 className="text-xl font-bold text-white mb-3">{day.title}</h3>
                          <p className="text-gray-400 mb-4 leading-relaxed">{day.description}</p>

                          {day.image && (
                            <img
                              src={toAbsoluteUrl(day.image)}
                              alt={day.title}
                              className="w-full h-48 object-cover rounded-xl mb-4 opacity-80 group-hover:opacity-100 transition-opacity"
                              onError={(e: any) => e.currentTarget.src = 'https://images.pexels.com/photos/1007426/pexels-photo-1007426.jpeg?auto=compress&cs=tinysrgb&w=800'}
                            />
                          )}

                          {day.activities && day.activities.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                              {day.activities.map((act: any, idx: number) => (
                                <span key={act.id || idx} className="text-xs bg-accent/10 text-accent px-3 py-1 rounded-full border border-accent/20">
                                  {typeof act === 'string' ? act : act.activity}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                </div>
              </section>
            )}

            {/* Inclusions & Exclusions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-slide-up" style={{ animationDelay: '0.6s' }}>
              <section className="glass-card rounded-3xl p-8 border border-white/10">
                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <Check className="w-6 h-6 text-green-500" /> Included
                </h3>
                <ul className="space-y-4">
                  {packageData.tour_inclusions?.map((item) => (
                    <li key={item.id} className="flex items-start gap-3 text-gray-300">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2.5" />
                      {item.inclusion}
                    </li>
                  ))}
                </ul>
              </section>

              {packageData.optional_addons && packageData.optional_addons.length > 0 && (
                <section className="glass-card rounded-3xl p-8 border border-white/10">
                  <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                    <Zap className="w-6 h-6 text-accent" /> Add-ons
                  </h3>
                  <ul className="space-y-4">
                    {packageData.optional_addons.map((item) => (
                      <li key={item.id} className="flex items-start gap-3 text-gray-300">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2.5" />
                        {item.addon}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>

            {/* Flexible & Customizable Section */}
            {packageData.flexible_customizable && (
              <section className="glass-card rounded-3xl p-8 md:p-10 border border-white/10 shadow-2xl backdrop-blur-xl animate-slide-up" style={{ animationDelay: '0.7s' }}>
                <h2 className="text-3xl font-heading font-bold text-white mb-6 flex items-center gap-3">
                  <Zap className="w-8 h-8 text-accent" />
                  Flexible & Customizable
                </h2>
                <div className="bg-white/5 rounded-2xl p-8 backdrop-blur-sm border border-white/5">
                  {flexibleFeatures.length > 1 ? (
                    <ul className="space-y-3">
                      {flexibleFeatures.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-gray-300 text-lg">
                          <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2.5 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-lg text-gray-300 leading-relaxed whitespace-pre-line">
                      {packageData.flexible_customizable}
                    </p>
                  )}
                </div>
              </section>
            )}

            {/* Why Travel With Us Section */}
            {packageData.why_travel_with_us && packageData.why_travel_with_us.length > 0 && (
              <section className="glass-card rounded-3xl p-8 md:p-10 border border-white/10 shadow-2xl backdrop-blur-xl animate-slide-up" style={{ animationDelay: '0.8s' }}>
                <h2 className="text-3xl font-heading font-bold text-white mb-6 flex items-center gap-3">
                  <Award className="w-8 h-8 text-accent" />
                  Why Travel With Us?
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {packageData.why_travel_with_us.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-4 bg-white/5 backdrop-blur-sm rounded-2xl p-4 shadow-sm hover:bg-white/10 transition-all duration-300 group border border-white/5">
                      <div className="bg-gradient-to-br from-accent to-accent-dark w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300">
                        <Check className="w-5 h-5 text-primary" />
                      </div>
                      <span className="text-gray-300 text-lg font-medium">{item.reason}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Right Column: Sticky Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6 animate-slide-up" style={{ animationDelay: '0.4s' }}>
              {/* Booking Card */}
              <div className="glass-card rounded-3xl p-8 border border-white/10 shadow-2xl backdrop-blur-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-3xl -mr-16 -mt-16" />

                <div className="mb-8">
                  <p className="text-gray-400 text-sm mb-1">Starting from</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-bold text-white">${packageData.amount}</span>
                    <span className="text-gray-400">/ person</span>
                  </div>
                </div>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center justify-between text-gray-300 py-3 border-b border-white/5">
                    <span className="flex items-center gap-2"><Clock className="w-4 h-4" /> Duration</span>
                    <span className="font-semibold text-white">{days} Days</span>
                  </div>
                  <div className="flex items-center justify-between text-gray-300 py-3 border-b border-white/5">
                    <span className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Type</span>
                    <span className="font-semibold text-white">{packageData.category_name}</span>
                  </div>
                  <div className="flex items-center justify-between text-gray-300 py-3 border-b border-white/5">
                    <span className="flex items-center gap-2"><Shield className="w-4 h-4" /> Cancellation</span>
                    <span className="font-semibold text-green-400">Flexible</span>
                  </div>
                </div>

                <button
                  onClick={() => setIsReservationOpen(true)}
                  className="w-full bg-accent hover:bg-accent-dark text-primary font-bold py-4 rounded-xl transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-accent/25 flex items-center justify-center gap-2"
                >
                  <Calendar className="w-5 h-5" />
                  Book Now
                </button>

                <p className="text-center text-xs text-gray-500 mt-4">
                  No payment required today
                </p>
              </div>

              {/* Need Help Card */}
              <div className="bg-white/5 rounded-3xl p-6 border border-white/5 backdrop-blur-md">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center border border-white/10">
                    <Smile className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white">Need Help?</h4>
                    <p className="text-sm text-gray-400">Talk to an expert</p>
                  </div>
                </div>
                <button className="w-full bg-white/10 hover:bg-white/20 text-white font-semibold py-3 rounded-xl transition-colors border border-white/10">
                  Contact Us
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
        packageData={{
          id: packageData.id,
          title: packageData.package_name,
          price: `$${packageData.amount}`,
          days: days,
          category: packageData.category,
          categoryName: packageData.category_name,
          categoryEmoji: packageData.category_emoji
        }}
      />

      {/* Lightbox Modal */}
      {isLightboxOpen && (
        <div
          className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setIsLightboxOpen(false)}
        >
          <button
            onClick={() => setIsLightboxOpen(false)}
            className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors p-2"
          >
            <XIcon className="w-8 h-8" />
          </button>

          <button
            onClick={handlePrevImage}
            className="absolute left-4 md:left-8 text-white/50 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-full"
          >
            <ChevronLeft className="w-10 h-10" />
          </button>

          <img
            src={toAbsoluteUrl(allImages[selectedImage])}
            alt={`Gallery image ${selectedImage + 1}`}
            className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl animate-scale-up"
            onClick={(e) => e.stopPropagation()}
          />

          <button
            onClick={handleNextImage}
            className="absolute right-4 md:right-8 text-white/50 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-full"
          >
            <ChevronRight className="w-10 h-10" />
          </button>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/80 font-medium bg-black/50 px-4 py-2 rounded-full backdrop-blur-md">
            {selectedImage + 1} / {allImages.length}
          </div>
        </div>
      )}

      <style>{`
        @keyframes scale-slow {
          0% { transform: scale(1); }
          100% { transform: scale(1.1); }
        }
        .animate-scale-slow {
          animation: scale-slow 20s linear infinite alternate;
        }
        .text-glow {
          text-shadow: 0 0 30px rgba(251, 191, 36, 0.3);
        }
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slide-up {
          animation: slide-up 0.6s ease-out;
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
        @keyframes scale-up {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .animate-scale-up {
          animation: scale-up 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}