import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Car, X, ArrowRight, Filter, Leaf, Loader2, Clock } from 'lucide-react';
import { BackendUrl } from "../constants/Variables.ts";
// API Base URL - adjust this to match your Django server
const API_BASE_URL = BackendUrl; // Change this to your actual API URL

// Type definitions
interface Category {
  id: string;
  name: string;
  emoji: string;
  description: string | null;
}

interface TourPackage {
  id: number;
  title?: string;
  package_name?: string;
  subtitle?: string;
  tour_summary?: string;
  price?: number;
  amount?: number;
  category: string;
  duration?: string;
  place_type?: string;
  main_image: string;
}

// Duration options
const durations = [
  { id: 5, label: '5-Day Package', backend: '5' },
  { id: 7, label: '7-Day Package', backend: '7' },
  { id: 8, label: '8-Day Package', backend: '8' },
  { id: 10, label: '10-Day Package', backend: '10' },
  { id: 14, label: '14-Day Package', backend: '14' },
  { id: 18, label: '18-Day Package', backend: '18' }
];

// Map backend duration to display days
const getDaysFromType = (duration: string): number => {
  const match = durations.find(d => d.backend === duration);
  return match ? match.id : parseInt(duration) || 0;
};

// Icon mapping based on category id or emoji
const getIconForCategory = (categoryId: string, emoji: string) => {
  // Map based on category ID
  const iconMap: { [key: string]: any } = {
    'honeymoon': Heart,
    'tuktuk': Car,
    'nature': Leaf,
    'wildlife': Leaf,
    'adventure': Car,
    'romantic': Heart,
  };

  // Try to match by ID first
  if (iconMap[categoryId.toLowerCase()]) {
    return iconMap[categoryId.toLowerCase()];
  }

  // Fallback based on emoji
  if (emoji.includes('💝') || emoji.includes('❤') || emoji.includes('💕')) return Heart;
  if (emoji.includes('🛺') || emoji.includes('🚗') || emoji.includes('🚙')) return Car;
  if (emoji.includes('🌿') || emoji.includes('🌳') || emoji.includes('🐘')) return Leaf;

  // Default icon
  return Leaf;
};

// Color mappings for UI based on category
const getCategoryColors = (categoryId: string) => {
  const colorMap: { [key: string]: any } = {
    honeymoon: {
      color: 'from-pink-500 to-rose-500',
      bgColor: 'bg-pink-500',
      accentColor: 'text-pink-600',
      glassColor: 'from-pink-400/25 to-rose-400/25',
      glassBorder: 'border-pink-200/50',
    },
    tuktuk: {
      color: 'from-yellow-500 to-orange-500',
      bgColor: 'bg-yellow-500',
      accentColor: 'text-orange-600',
      glassColor: 'from-yellow-400/25 to-orange-400/25',
      glassBorder: 'border-yellow-200/50',
    },
    nature: {
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-500',
      accentColor: 'text-green-600',
      glassColor: 'from-green-400/25 to-emerald-400/25',
      glassBorder: 'border-green-200/50',
    },
    wildlife: {
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-500',
      accentColor: 'text-green-600',
      glassColor: 'from-green-400/25 to-emerald-400/25',
      glassBorder: 'border-green-200/50',
    },
    adventure: {
      color: 'from-blue-500 to-indigo-500',
      bgColor: 'bg-blue-500',
      accentColor: 'text-blue-600',
      glassColor: 'from-blue-400/25 to-indigo-400/25',
      glassBorder: 'border-blue-200/50',
    },
  };

  // Default colors if category not found
  const defaultColors = {
    color: 'from-teal-500 to-cyan-500',
    bgColor: 'bg-teal-500',
    accentColor: 'text-teal-600',
    glassColor: 'from-teal-400/25 to-cyan-400/25',
    glassBorder: 'border-teal-200/50',
  };

  return colorMap[categoryId.toLowerCase()] || defaultColors;
};

export default function Packages() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedDuration, setSelectedDuration] = useState<number | null>(null);
  const [showCategoryModal, setShowCategoryModal] = useState(false);

  // State for fetched data
  const [categories, setCategories] = useState<Category[]>([]);
  const [packages, setPackages] = useState<TourPackage[]>([]);

  // Loading and error states
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [loadingPackages, setLoadingPackages] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();

  // Fetch categories from backend
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoadingCategories(true);
        const response = await fetch(`${API_BASE_URL}/categories/all/`);
        const data = await response.json();

        if (data.success) {
          setCategories(data.data);
        } else {
          setError('Failed to load categories');
        }
      } catch (err) {
        console.error('Error fetching categories:', err);
        setError('Failed to connect to server');
      } finally {
        setLoadingCategories(false);
      }
    };

    fetchCategories();
  }, []);

  // Fetch packages from backend
  useEffect(() => {
    const fetchPackages = async () => {
      try {
        setLoadingPackages(true);
        let url = `${API_BASE_URL}/tour-packages/all/`;

        // Add category filter if selected
        if (selectedCategory) {
          url += `?category=${selectedCategory}`;
        }

        const response = await fetch(url);
        const data = await response.json();

        if (data.success) {
          setPackages(data.data);
        } else {
          setError('Failed to load packages');
        }
      } catch (err) {
        console.error('Error fetching packages:', err);
        setError('Failed to connect to server');
      } finally {
        setLoadingPackages(false);
      }
    };

    fetchPackages();
  }, [selectedCategory]); // Refetch when category changes

  // Helper to make image URLs absolute
  const toAbsoluteUrl = (url: string) => {
    if (!url) return 'https://images.pexels.com/photos/1007426/pexels-photo-1007426.jpeg?auto=compress&cs=tinysrgb&w=800';
    if (url.startsWith('http')) return url;
    return `${API_BASE_URL.replace('/api', '')}${url}`;
  };

  const handleOpenModal = () => {
    setShowCategoryModal(true);
  };

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setSelectedDuration(null);
    setShowCategoryModal(false);
  };

  const handleDurationSelect = (duration: number) => {
    setSelectedDuration(duration);
  };

  const handleReset = () => {
    setSelectedCategory(null);
    setSelectedDuration(null);
  };

  const handleViewDetails = (packageId: number) => {
    navigate(`/package/${packageId}`);
  };

  // Filter packages based on duration (category filtering is done by API)
  const filteredPackages = packages.filter(pkg => {
    if (!selectedDuration) return true;
    const pkgDays = getDaysFromType(pkg.duration || '');
    return pkgDays === selectedDuration;
  });

  const selectedCategoryData = categories.find(cat => cat.id === selectedCategory);
  const selectedCategoryColors = selectedCategory ? getCategoryColors(selectedCategory) : null;

  // Loading state
  if (loadingCategories || loadingPackages) {
    return (
      <section className="py-20 px-4 bg-primary">
        <div className="max-w-7xl mx-auto flex flex-col items-center justify-center min-h-[400px]">
          <Loader2 className="w-12 h-12 animate-spin text-accent mb-4" />
          <p className="text-gray-400 text-lg">Loading packages...</p>
        </div>
      </section>
    );
  }

  // Error state
  if (error) {
    return (
      <section className="py-20 px-4 bg-primary">
        <div className="max-w-7xl mx-auto flex flex-col items-center justify-center min-h-[400px]">
          <p className="text-red-500 text-lg mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-accent text-primary rounded-full hover:bg-accent-dark transition-colors font-bold"
          >
            Retry
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="packages" className="py-20 px-4 bg-primary">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 animate-slide-up">
          <h2 className="text-5xl font-heading font-bold text-white mb-4">
            Tour Packages
          </h2>
          <p className="text-xl text-gray-400">
            Carefully crafted experiences for every traveler
          </p>
        </div>

        {/* Filter Button - Shows when no category selected */}
        {!selectedCategory && (
          <div className="text-center mb-12">
            <button
              onClick={handleOpenModal}
              className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-accent to-accent-dark text-primary text-lg font-bold rounded-full shadow-lg hover:shadow-[0_0_20px_rgba(251,191,36,0.4)] transition-all duration-300 transform hover:scale-105"
            >
              <Filter className="w-6 h-6" />
              Filter by Package Type
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
            <p className="text-gray-500 mt-4">Or browse all packages below</p>
          </div>
        )}

        {/* Category Selection Modal - SCROLLABLE */}
        {showCategoryModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in overflow-y-auto">
            <div className="bg-primary-light border border-white/10 rounded-3xl shadow-2xl max-w-4xl w-full my-8 animate-slide-up">
              {/* Sticky Header */}
              <div className="sticky top-0 bg-primary-light rounded-t-3xl z-10 p-8 pb-4 border-b border-white/10">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-3xl font-bold text-white">Select Package Type</h3>
                  <button
                    onClick={() => setShowCategoryModal(false)}
                    className="p-2 rounded-full hover:bg-white/10 transition-colors duration-300"
                  >
                    <X className="w-6 h-6 text-gray-400" />
                  </button>
                </div>
                <p className="text-gray-400 text-center">Choose your adventure style and explore available packages</p>
              </div>

              {/* Scrollable Content */}
              <div className="p-8 pt-6 max-h-[calc(90vh-200px)] overflow-y-auto scrollbar-custom">
                {categories.length === 0 ? (
                  <p className="text-center text-gray-500 py-8">No categories available</p>
                ) : (
                  <div className="grid md:grid-cols-2 gap-6">
                    {categories.map((category) => {
                      const colors = getCategoryColors(category.id);
                      const Icon = getIconForCategory(category.id, category.emoji);
                      return (
                        <button
                          key={category.id}
                          onClick={() => handleCategorySelect(category.id)}
                          className="w-full group relative overflow-hidden bg-white/5 rounded-2xl border border-white/10 p-8 hover:border-accent/50 hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
                        >
                          <div className={`absolute inset-0 bg-gradient-to-br ${colors.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`} />
                          <div className="relative z-10">
                            <Icon className="w-16 h-16 mx-auto mb-4 text-gray-400 group-hover:text-accent transition-colors duration-300" />
                            <h4 className="text-2xl font-bold text-white mb-2 transition-colors duration-300">
                              {category.emoji} {category.name}
                            </h4>
                            <p className="text-gray-400 group-hover:text-white transition-colors duration-300 mb-4 line-clamp-2">
                              {category.description || 'Explore this amazing category'}
                            </p>
                            <ArrowRight className="w-6 h-6 mx-auto mt-4 text-gray-600 group-hover:text-accent transition-colors duration-300" />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Breadcrumb & Controls */}
        {selectedCategory && selectedCategoryColors && (
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3 text-lg">
              <span className="text-gray-400">Selected:</span>
              <span className={`px-4 py-2 rounded-full bg-gradient-to-r ${selectedCategoryColors.color} text-white font-semibold shadow-lg`}>
                {selectedCategoryData?.emoji} {selectedCategoryData?.name}
              </span>
              {selectedDuration && (
                <>
                  <span className="text-gray-600">→</span>
                  <span className="px-4 py-2 rounded-full bg-accent text-primary font-bold">
                    {selectedDuration} Days
                  </span>
                </>
              )}
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleOpenModal}
                className="flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-full font-semibold transition-all duration-300 border border-white/10"
              >
                <Filter className="w-5 h-5" />
                Change Type
              </button>
              <button
                onClick={handleReset}
                className="flex items-center gap-2 px-6 py-3 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-full font-semibold transition-all duration-300 border border-red-500/20"
              >
                <X className="w-5 h-5" />
                Clear All
              </button>
            </div>
          </div>
        )}

        {/* Enhanced Color Glassmorphism Poetic Category Description Banner */}
        {selectedCategory && selectedCategoryData && selectedCategoryColors && (
          <div className="mb-10">
            {/* Enhanced Color Glassmorphism Card */}
            <div className="relative overflow-hidden rounded-3xl mb-8">
              {/* Stronger gradient background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${selectedCategoryColors.color} opacity-10`}></div>

              {/* Main Glass Card with enhanced color */}
              <div className={`relative backdrop-blur-2xl bg-white/5 border border-white/10 rounded-3xl p-8 shadow-2xl`}>
                {/* Decorative floating glass elements with color */}
                <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${selectedCategoryColors.color} opacity-20 rounded-full blur-3xl -mr-32 -mt-32`}></div>
                <div className={`absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-br ${selectedCategoryColors.color} opacity-15 rounded-full blur-3xl -ml-40 -mb-40`}></div>

                <div className="relative z-10 max-w-4xl mx-auto">
                  <div className="flex items-center justify-center gap-4 mb-4">
                    {/* Icon with enhanced colored glass effect */}
                    {(() => {
                      const Icon = getIconForCategory(selectedCategoryData.id, selectedCategoryData.emoji);
                      return (
                        <div className={`p-4 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 shadow-xl`}>
                          <Icon className={`w-10 h-10 text-white`} />
                        </div>
                      );
                    })()}

                    <div className="text-center">
                      {/* Poetic Title */}
                      <h3 className="text-2xl md:text-3xl font-bold mb-1 text-white">
                        {selectedCategoryData.name}
                      </h3>
                      <p className="text-sm md:text-base text-gray-300 font-medium">
                        {selectedCategoryData.emoji} Experience the magic
                      </p>
                    </div>
                  </div>

                  {/* Compact Poetic Description */}
                  <p className="text-center text-base md:text-lg leading-relaxed text-gray-300 px-4 font-medium">
                    {selectedCategoryData.description || 'Discover amazing experiences in this category'}
                  </p>

                  {/* Decorative divider with colored glass effect */}
                  <div className="flex items-center justify-center gap-3 mt-6">
                    <div className={`w-16 h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-full`}></div>
                    <div className={`p-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 shadow-lg`}>
                      <span className="text-2xl">{selectedCategoryData.emoji}</span>
                    </div>
                    <div className={`w-16 h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-full`}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Duration Selection */}
            <h4 className="text-xl font-bold text-white mb-5 text-center">Select Your Trip Duration</h4>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                onClick={() => setSelectedDuration(null)}
                className={`px-5 py-2.5 rounded-full font-semibold transition-all duration-300 text-sm ${selectedDuration === null
                  ? 'bg-accent text-primary shadow-lg scale-105 font-bold'
                  : 'bg-white/5 backdrop-blur-md border border-white/10 text-gray-300 hover:border-accent hover:text-accent'
                  }`}
              >
                All Durations
              </button>
              {durations.map((duration) => (
                <button
                  key={duration.id}
                  onClick={() => handleDurationSelect(duration.id)}
                  className={`px-5 py-2.5 rounded-full font-semibold transition-all duration-300 text-sm ${selectedDuration === duration.id
                    ? 'bg-accent text-primary shadow-lg scale-105 font-bold'
                    : 'bg-white/5 backdrop-blur-md border border-white/10 text-gray-300 hover:border-accent hover:text-accent'
                    }`}
                >
                  {duration.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Package Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPackages.length > 0 ? (
            filteredPackages.map((pkg, index) => {
              const days = getDaysFromType(pkg.duration || '');
              const packageCategoryData = categories.find(cat => cat.id === pkg.category);


              // Handle both demo data format and API format
              const title = pkg.package_name || pkg.title || 'Untitled Package';
              const subtitle = pkg.tour_summary || pkg.subtitle || '';
              const price = pkg.amount || pkg.price || 0;

              return (
                <div
                  key={pkg.id}
                  className="group relative bg-white/5 border border-white/10 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-accent/10 hover:border-accent/30 transition-all duration-500 animate-slide-up cursor-pointer flex flex-col h-full"
                  style={{ animationDelay: `${index * 0.1}s` }}
                  onClick={() => handleViewDetails(pkg.id)}
                >
                  {/* Image Container */}
                  <div className="relative h-72 overflow-hidden">
                    <img
                      src={toAbsoluteUrl(pkg.main_image)}
                      alt={title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      onError={(e: any) => {
                        e.currentTarget.src = 'https://images.pexels.com/photos/1007426/pexels-photo-1007426.jpeg?auto=compress&cs=tinysrgb&w=800';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent opacity-60" />

                    {/* Floating Badges */}
                    <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
                      {days > 0 && (
                        <div className="bg-black/40 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-full text-white text-xs font-bold flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-accent" />
                          {days} Days
                        </div>
                      )}
                      {packageCategoryData && (
                        <div className="bg-accent/90 backdrop-blur-md text-primary px-3 py-1.5 rounded-full text-xs font-bold shadow-lg">
                          {packageCategoryData.emoji} {packageCategoryData.name}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Content Container */}
                  <div className="flex-1 p-6 flex flex-col relative">
                    {/* Decorative glow */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />

                    <h3 className="text-2xl font-heading font-bold text-white mb-2 group-hover:text-accent transition-colors line-clamp-2">
                      {title}
                    </h3>

                    <p className="text-gray-400 text-sm mb-6 line-clamp-2 flex-1">
                      {subtitle}
                    </p>

                    <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between gap-4">
                      <div className="flex flex-col">
                        <span className="text-xs text-gray-500 uppercase tracking-wider font-medium">Starting from</span>
                        <div className="flex items-baseline gap-1">
                          <span className="text-2xl font-bold text-white group-hover:text-accent transition-colors">${price}</span>
                          <span className="text-xs text-gray-500">/person</span>
                        </div>
                      </div>

                      <button className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-accent group-hover:border-accent transition-all duration-300 shadow-lg">
                        <ArrowRight className="w-5 h-5 text-white group-hover:text-primary transition-colors" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-gray-400 text-xl mb-4">
                {selectedCategory
                  ? `No packages available for ${selectedDuration ? 'this duration' : 'this category'}.`
                  : 'No packages available at the moment.'
                }
              </p>
              {selectedCategory && selectedDuration && (
                <button
                  onClick={() => setSelectedDuration(null)}
                  className="px-6 py-3 bg-accent text-primary rounded-full font-bold hover:bg-accent-dark transition-all duration-300"
                >
                  View All {selectedCategoryData?.name}
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-slide-up {
          animation: slide-up 0.4s ease-out;
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
        
        /* Custom Scrollbar Styling */
        .scrollbar-custom::-webkit-scrollbar {
          width: 8px;
        }
        .scrollbar-custom::-webkit-scrollbar-track {
          background: #1a1a1a;
          border-radius: 10px;
        }
        .scrollbar-custom::-webkit-scrollbar-thumb {
          background: #333;
          border-radius: 10px;
        }
        .scrollbar-custom::-webkit-scrollbar-thumb:hover {
          background: #444;
        }
      `}</style>
    </section>
  );
}