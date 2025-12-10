import { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { BackendUrl } from "../constants/Variables.ts";

// API Base URL - adjust this to your backend URL
const API_BASE_URL = BackendUrl;

// Type for backend response
type GalleryAPI = {
  id: number;
  title: string;
  description: string;
  image: string;
};

// Type for frontend gallery item
type GalleryItem = {
  id: number;
  title: string;
  description: string;
  url: string;
};

export default function Gallery() {
  const [images, setImages] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  // Fetch gallery images from backend
  useEffect(() => {
    const fetchGallery = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(`${API_BASE_URL}/gallery/all/`);

        if (!response.ok) {
          throw new Error('Failed to fetch gallery images');
        }

        const data: GalleryAPI[] = await response.json();

        // Map backend data to frontend format
        const mappedImages: GalleryItem[] = data.map((item) => ({
          id: item.id,
          title: item.title,
          description: item.description,
          url: item.image.startsWith('http')
            ? item.image
            : `${API_BASE_URL.replace('/api', '')}${item.image}`,
        }));

        setImages(mappedImages);
      } catch (err) {
        console.error('Error fetching gallery:', err);
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchGallery();
  }, []);

  // Get selected image data
  const selectedImageData = selectedImage
    ? images.find((img) => img.id === selectedImage)
    : null;

  // Get selected image index
  const selectedIndex = selectedImage
    ? images.findIndex((img) => img.id === selectedImage)
    : -1;

  // Navigation functions
  const goToPrevious = () => {
    if (selectedIndex > 0) {
      setSelectedImage(images[selectedIndex - 1].id);
    }
  };

  const goToNext = () => {
    if (selectedIndex < images.length - 1) {
      setSelectedImage(images[selectedIndex + 1].id);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedImage) return;

      if (e.key === 'Escape') {
        setSelectedImage(null);
      } else if (e.key === 'ArrowLeft') {
        goToPrevious();
      } else if (e.key === 'ArrowRight') {
        goToNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImage, selectedIndex]);

  // Loading state
  if (loading) {
    return (
      <section id="gallery" className="py-20 px-4 bg-primary">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-heading font-bold text-white mb-4">Gallery</h2>
            <p className="text-xl text-gray-400">Loading...</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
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
      <section id="gallery" className="py-20 px-4 bg-primary">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-heading font-bold text-white mb-4">Gallery</h2>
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
  if (images.length === 0) {
    return (
      <section id="gallery" className="py-20 px-4 bg-primary">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-heading font-bold text-white mb-4">Gallery</h2>
            <p className="text-xl text-gray-400">No images available at the moment.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="gallery" className="py-20 px-4 bg-primary">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 animate-slide-up">
          <h2 className="text-5xl font-heading font-bold text-white mb-4">Gallery</h2>
          <p className="text-xl text-gray-400">
            Glimpses of the paradise that awaits you
          </p>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((image, index) => (
            <div
              key={image.id}
              className="group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer transform transition-all duration-500 hover:scale-105 hover:shadow-[0_0_20px_rgba(251,191,36,0.2)] animate-fade-in border border-white/5"
              style={{ animationDelay: `${index * 0.05}s` }}
              onClick={() => setSelectedImage(image.id)}
            >
              <img
                src={image.url}
                alt={image.title}
                className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                onError={(e) => {
                  e.currentTarget.src = 'https://images.pexels.com/photos/10597979/pexels-photo-10597979.jpeg?auto=compress&cs=tinysrgb&w=800';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="font-bold text-lg text-shadow font-heading text-accent">{image.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && selectedImageData && (
        <div className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-fade-in">
          {/* Close Button */}
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 bg-white/10 p-3 rounded-full text-white hover:bg-accent hover:text-primary transition-all z-10"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Previous Button */}
          {selectedIndex > 0 && (
            <button
              onClick={goToPrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 p-3 rounded-full text-white hover:bg-accent hover:text-primary transition-all z-10"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          {/* Next Button */}
          {selectedIndex < images.length - 1 && (
            <button
              onClick={goToNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 p-3 rounded-full text-white hover:bg-accent hover:text-primary transition-all z-10"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}

          {/* Image Display */}
          <div className="max-w-5xl w-full animate-slide-up">
            <img
              src={selectedImageData.url}
              alt={selectedImageData.title}
              className="w-full h-auto max-h-[80vh] object-contain rounded-2xl shadow-2xl border border-white/10"
              onError={(e) => {
                e.currentTarget.src = 'https://images.pexels.com/photos/10597979/pexels-photo-10597979.jpeg?auto=compress&cs=tinysrgb&w=800';
              }}
            />
            <div className="text-center mt-6">
              <h3 className="text-accent text-2xl font-bold font-heading">{selectedImageData.title}</h3>
              {selectedImageData.description && (
                <p className="text-gray-300 text-lg mt-2">{selectedImageData.description}</p>
              )}
              <p className="text-gray-500 text-sm mt-2">
                {selectedIndex + 1} / {images.length}
              </p>
            </div>
          </div>
        </div>
      )}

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
        .text-shadow {
          text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
        }
      `}</style>
    </section>
  );
}