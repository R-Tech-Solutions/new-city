import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, User, Clock, ArrowRight, Loader2, FileText } from 'lucide-react';
import { BackendUrl } from "../constants/Variables.ts";
// API Base URL - adjust based on your Django server
const API_BASE_URL = BackendUrl;

// Type for frontend blog posts
type BlogPost = {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  date: string;
  readTime: string;
};

// Type for backend response
type BackendBlogPost = {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  blog_image: string;
  author: string;
  date: string;
  readtime: string;
};

export default function BlogPage() {
  const navigate = useNavigate();
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedPost, setSelectedPost] = useState<number | null>(null);

  // Fetch blog posts on component mount
  useEffect(() => {
    fetchBlogPosts();
  }, []);

  // Fetch all blog posts from Django API
  const fetchBlogPosts = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE_URL}/blog/all/`);

      if (!response.ok) {
        throw new Error('Failed to fetch blog posts');
      }

      const data: BackendBlogPost[] = await response.json();

      // Transform backend data to match frontend structure
      const transformedData: BlogPost[] = data.map((post) => ({
        id: post.id,
        title: post.title,
        excerpt: post.excerpt,
        content: post.content,
        image: post.blog_image
          ? `${API_BASE_URL.replace('/api', '')}${post.blog_image}`
          : '',
        author: post.author,
        date: post.date,
        readTime: post.readtime
      }));

      setBlogPosts(transformedData);
    } catch (err) {
      console.error('Error fetching blog posts:', err);
      setError(err instanceof Error ? err.message : 'An error occurred');
      // Use fallback data on error
      setBlogPosts(getFallbackPosts());
    } finally {
      setLoading(false);
    }
  };

  // Fallback blog posts (used when API fails)
  const getFallbackPosts = (): BlogPost[] => {
    return [
      {
        id: 1,
        title: "Exploring Ella – Sri Lanka's Mountain Paradise",
        excerpt: "Experience the breathtaking views, hiking trails and Sri Lankan natural beauty...",
        content:
          "Ella is a small town in the Badulla District known for its beautiful viewpoints...\n\nFull article content goes here.",
        image: "https://images.pexels.com/photos/414171/pexels-photo-414171.jpeg",
        author: "Travel Team",
        date: "2025-01-01",
        readTime: "4 min read"
      },
      {
        id: 2,
        title: "Best Beaches to Visit in Sri Lanka",
        excerpt: "From Mirissa to Pasikuda, Sri Lanka offers stunning coastlines...",
        content:
          "Sri Lanka's beaches are known for their soft golden sand...\n\nMore beach details...",
        image: "https://images.pexels.com/photos/457882/pexels-photo-457882.jpeg",
        author: "Travel Team",
        date: "2025-02-10",
        readTime: "3 min read"
      },
      {
        id: 3,
        title: "The Cultural Triangle – A Journey Through Time",
        excerpt: "Discover ancient history and the royal capitals of Sri Lanka...",
        content:
          "Sri Lanka's cultural triangle covers Anuradhapura, Polonnaruwa and Kandy...\n\nMore content...",
        image: "https://images.pexels.com/photos/602351/pexels-photo-602351.jpeg",
        author: "Travel Team",
        date: "2025-03-18",
        readTime: "6 min read"
      }
    ];
  };

  const selectedBlogPost = selectedPost
    ? blogPosts.find(post => post.id === selectedPost)
    : null;

  const handleBookNow = () => {
    navigate('/');
    setTimeout(() => {
      const packagesSection = document.getElementById('packages');
      packagesSection?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleSelectPost = (postId: number) => {
    setSelectedPost(postId);
  };

  // -------------------------
  // -------- LOADING STATE ---
  // -------------------------
  // -------------------------
  // -------- LOADING STATE ---
  // -------------------------
  if (loading) {
    return (
      <div className="min-h-screen bg-primary pt-20">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-heading font-bold text-white mb-4">
              Travel Stories & Guides
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Explore insider tips, destination guides, and inspiring stories from Sri Lanka
            </p>
          </div>
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-12 h-12 text-accent animate-spin" />
            <span className="ml-3 text-lg text-gray-400">Loading blog posts...</span>
          </div>
        </div>
      </div>
    );
  }

  // -------------------------
  // -------- EMPTY STATE -----
  // -------------------------
  if (blogPosts.length === 0) {
    return (
      <div className="min-h-screen bg-primary pt-20">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-heading font-bold text-white mb-4">
              Travel Stories & Guides
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Explore insider tips, destination guides, and inspiring stories from Sri Lanka
            </p>
          </div>
          <div className="text-center py-12">
            <FileText className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <p className="text-lg text-gray-400">No blog posts available at the moment</p>
            <button
              onClick={fetchBlogPosts}
              className="mt-4 px-6 py-2 bg-accent text-primary font-bold rounded-lg hover:bg-accent-dark transition-colors"
            >
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  // -------------------------
  // -------- DETAILS PAGE ----
  // -------------------------
  if (selectedBlogPost) {
    return (
      <div className="min-h-screen bg-primary pt-20">
        <div className="max-w-4xl mx-auto px-4 py-12">
          <button
            onClick={() => setSelectedPost(null)}
            className="text-accent hover:text-accent-glow font-semibold mb-8 transition-colors flex items-center gap-2"
          >
            <ArrowRight className="w-4 h-4 rotate-180" /> Back to Blog
          </button>

          <img
            src={selectedBlogPost.image}
            alt={selectedBlogPost.title}
            className="w-full h-96 object-cover rounded-3xl shadow-2xl mb-8 border border-white/10"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = 'https://via.placeholder.com/800x400/cccccc/666666?text=Blog+Image';
            }}
          />

          <div className="glass-card rounded-3xl p-8 border border-white/10">
            <div className="flex flex-wrap gap-4 items-center text-gray-400 mb-6">
              <span className="flex items-center gap-2">
                <User className="w-4 h-4 text-accent" />
                {selectedBlogPost.author}
              </span>
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-accent" />
                {new Date(selectedBlogPost.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </span>
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-accent" />
                {selectedBlogPost.readTime}
              </span>
            </div>

            <h1 className="text-4xl font-heading font-bold text-white mb-6">
              {selectedBlogPost.title}
            </h1>

            <div className="prose prose-lg prose-invert max-w-none">
              {selectedBlogPost.content.split('\n\n').map((paragraph, index) => (
                <p key={index} className="text-gray-300 leading-relaxed mb-4">
                  {paragraph.trim()}
                </p>
              ))}
            </div>

            <div className="mt-12 pt-8 border-t border-white/10 text-center">
              <h3 className="text-2xl font-bold text-white mb-4">
                Ready to Experience This?
              </h3>
              <p className="text-gray-400 mb-6">
                Book your Sri Lankan adventure today and create your own unforgettable stories!
              </p>
              <button
                onClick={handleBookNow}
                className="bg-accent hover:bg-accent-dark text-primary px-8 py-3 rounded-full font-bold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-accent/50"
              >
                Book Now
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // -------------------------
  // -------- BLOG LIST -------
  // -------------------------
  return (
    <div className="min-h-screen relative pt-20 bg-primary">
      {/* Dark overlay at top behind navbar */}
      <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-black/40 to-transparent z-0 pointer-events-none"></div>

      <div className="relative z-10">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="text-center mb-12 animate-slide-up">
            <h1 className="text-5xl font-heading font-bold text-white mb-4">
              Travel Stories & Guides
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Explore insider tips, destination guides, and inspiring stories from Sri Lanka
            </p>
            {error && (
              <p className="text-sm text-orange-500 mt-2">
                (Showing cached data - {error})
              </p>
            )}
          </div>

          {/* Blog Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {blogPosts.map((post, index) => (
              <article
                key={post.id}
                className="group glass-card rounded-3xl overflow-hidden shadow-lg hover:shadow-[0_0_30px_rgba(251,191,36,0.15)] transition-all duration-500 transform hover:-translate-y-2 cursor-pointer animate-slide-up border border-white/5"
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => handleSelectPost(post.id)}
              >
                <div className="relative overflow-hidden h-64">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = 'https://via.placeholder.com/400x300/cccccc/666666?text=Blog+Image';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-gray-400 mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4 text-accent" />
                      {new Date(post.date).toLocaleDateString('en-US')}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4 text-accent" />
                      {post.readTime}
                    </span>
                  </div>

                  <h2 className="text-2xl font-bold font-heading text-white mb-3 group-hover:text-accent transition-colors">
                    {post.title}
                  </h2>

                  <p className="text-gray-400 mb-4 line-clamp-3">{post.excerpt}</p>

                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <div className="flex items-center gap-2 text-gray-400">
                      <User className="w-4 h-4 text-accent" />
                      <span className="text-sm">{post.author}</span>
                    </div>
                    <button className="flex items-center gap-2 text-accent font-semibold group-hover:gap-3 transition-all">
                      Read More <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}