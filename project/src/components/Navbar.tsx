import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import axios from "axios";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [companyLogo, setCompanyLogo] = useState("https://img.icons8.com/fluency/48/beach.png");
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchLogo = async () => {
      try {
        const response = await axios.get('http://localhost:8000/api/logo/all/');
        if (response.data.length > 0) {
          const logoData = response.data[0];
          setCompanyLogo(`http://localhost:8000${logoData.logo_image}`);
        }
      } catch (error) {
        console.error('Error fetching logo:', error);
      }
    };

    fetchLogo();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToPackages = () => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const packagesSection = document.getElementById("packages");
        packagesSection?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      const packagesSection = document.getElementById("packages");
      packagesSection?.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? "glass-dark py-4" : "bg-transparent py-6"
        }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-accent/20 blur-xl rounded-full group-hover:bg-accent/40 transition-all duration-500" />
              <img
                src={companyLogo}
                alt="City Tours"
                className="relative w-12 h-12 object-contain group-hover:scale-110 transition-transform duration-500 drop-shadow-2xl"
              />
            </div>
            <span className="text-2xl font-heading font-bold text-white tracking-wide group-hover:text-accent transition-colors duration-300">
              City Tour
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-10">
            {['Home', 'Blog'].map((item) => (
              <Link
                key={item}
                to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                className="relative text-sm font-medium text-text-main hover:text-accent transition-colors duration-300 uppercase tracking-widest group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
            <button
              onClick={scrollToPackages}
              className="bg-accent hover:bg-accent-dark text-primary font-bold px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_20px_rgba(251,191,36,0.4)]"
            >
              Book Now
            </button>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-white p-2 hover:text-accent transition-colors"
          >
            {isMobileMenuOpen ? (
              <X className="w-8 h-8" />
            ) : (
              <Menu className="w-8 h-8" />
            )}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 glass-dark rounded-3xl p-8 space-y-6 animate-slide-up border border-white/10">
            <Link
              to="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block text-lg font-medium text-white hover:text-accent transition-colors text-center"
            >
              Home
            </Link>
            <Link
              to="/blog"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block text-lg font-medium text-white hover:text-accent transition-colors text-center"
            >
              Blog
            </Link>
            <button
              onClick={scrollToPackages}
              className="w-full bg-accent hover:bg-accent-dark text-primary font-bold px-6 py-4 rounded-xl transition-all duration-300 shadow-lg"
            >
              Book Now
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}