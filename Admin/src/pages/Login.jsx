import React, { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

const Login = ({ onLogin }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Hardcoded credentials for demonstration
  const allowedEmail = "cityadmin@gmail.com";
  const allowedPassword = "admin#123";

  const handleSubmit = (e) => {
    e.preventDefault();
    // Check email and password against allowed credentials
    if (email === allowedEmail && password === allowedPassword) {
      setError("");
      sessionStorage.setItem("login", "true");
      onLogin && onLogin();
      navigate("/addplace");
    } else {
      setError("Invalid email or password.");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-blue-200 to-gray-200 bg-cover bg-center relative"
      style={{
        backgroundImage: `url('/travel-logo.png'), linear-gradient(135deg, #e0e7ef 0%, #b6c6e3 100%)`,
        backgroundBlendMode: 'overlay',
      }}
    >
      <div className="absolute inset-0 bg-gray-900 bg-opacity-50 z-0" />
      <div className="relative z-10 w-full max-w-md mx-auto p-0 rounded-3xl overflow-hidden shadow-2xl border-0">
        <div className="bg-gradient-to-br from-blue-200/80 via-white/80 to-gray-100/80 backdrop-blur-2xl border border-blue-100 rounded-3xl p-1 animate-border-glow">
          <div className="bg-white/90 rounded-2xl p-10 shadow-xl">
            <div className="text-center mb-8">
              <img src="/travel-logo.png" alt="Logo" className="mx-auto mb-4 w-20 h-20 rounded-full shadow-lg border-4 border-white" />
              <h2 className="text-3xl md:text-4xl font-extrabold text-blue-900 tracking-tight">Sign in</h2>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="mb-6 relative">
                <input
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`peer w-full p-3 pt-6 leading-6 text-base font-medium placeholder-transparent bg-gray-50 shadow border border-blue-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-400`}
                  type="email"
                  placeholder="Email"
                  required
                />
                <label htmlFor="email" className="absolute left-3 top-3 text-blue-900 font-semibold text-sm transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-blue-400 peer-focus:top-3 peer-focus:text-sm peer-focus:text-blue-900 pointer-events-none">Email</label>
              </div>
              <div className="mb-6 relative">
                <input
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`peer w-full p-3 pt-6 leading-6 text-base font-medium placeholder-transparent bg-gray-50 shadow border border-blue-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 pr-12`}
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  required
                />
                <label htmlFor="password" className="absolute left-3 top-3 text-blue-900 font-semibold text-sm transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-blue-400 peer-focus:top-3 peer-focus:text-sm peer-focus:text-blue-900 pointer-events-none">Password</label>
                <button
                  type="button"
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-blue-400 hover:text-blue-700 focus:outline-none"
                  onClick={() => setShowPassword((prev) => !prev)}
                  tabIndex={-1}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <FaEyeSlash size={20} /> : <FaEye size={20} />}
                </button>
              </div>
              {error && (
                <div className="mb-4 text-center text-red-600 font-semibold bg-red-100 rounded p-2 border border-red-300">
                  {error}
                </div>
              )}
              <div className="flex flex-wrap -mx-4 mb-6 items-center justify-between">
                <div className="w-full lg:w-auto px-4 mb-4 lg:mb-0">
                  <label className="text-blue-900 font-semibold">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="mr-1 accent-blue-600"
                    />
                    Remember me
                  </label>
                </div>
                <div className="w-full lg:w-auto px-4">
                  <a
                    className="inline-block font-semibold text-blue-700 hover:underline"
                    href="#"
                  >
                    Forgot your password?
                  </a>
                </div>
              </div>
              <button
                type="submit"
                className="inline-block w-full py-3 px-6 mb-6 text-center text-base leading-6 text-white font-bold bg-gradient-to-r from-blue-700 via-blue-600 to-blue-800 hover:from-blue-800 hover:to-blue-900 border-0 shadow-lg rounded-xl transition duration-200"
              >
                Sign in
              </button>
              {/* <div className="flex items-center my-6">
                <div className="flex-grow h-px bg-blue-200" />
                <span className="mx-4 text-blue-400 font-semibold text-sm">or sign in with</span>
                <div className="flex-grow h-px bg-blue-200" />
              </div>
              <div className="flex justify-center gap-4 mb-6">
                <button type="button" className="flex items-center gap-2 px-4 py-2 bg-white border border-blue-200 rounded-lg shadow hover:bg-blue-50 transition">
                  <svg width="20" height="20" viewBox="0 0 48 48"><g><circle fill="#fff" cx="24" cy="24" r="24"/><path fill="#4285F4" d="M34.6 24.2c0-.7-.1-1.4-.2-2H24v4.1h6c-.3 1.5-1.3 2.7-2.7 3.5v2.9h4.4c2.6-2.4 4.1-5.9 4.1-10.5z"/><path fill="#34A853" d="M24 36c3.6 0 6.6-1.2 8.8-3.2l-4.4-2.9c-1.2.8-2.7 1.3-4.4 1.3-3.4 0-6.2-2.3-7.2-5.3h-4.5v3.1C15.2 33.8 19.3 36 24 36z"/><path fill="#FBBC05" d="M16.8 25.9c-.2-.7-.3-1.4-.3-2.1s.1-1.4.3-2.1v-3.1h-4.5C11.7 20.8 11 22.4 11 24s.7 3.2 1.3 4.4l4.5-3.1z"/><path fill="#EA4335" d="M24 17.7c1.9 0 3.6.6 4.9 1.7l3.7-3.7C30.6 13.8 27.6 12.5 24 12.5c-4.7 0-8.8 2.2-11.2 5.5l4.5 3.1c1-3 3.8-5.3 7.2-5.3z"/></g></svg>
                  <span className="text-blue-900 font-semibold">Google</span>
                </button>
                <button type="button" className="flex items-center gap-2 px-4 py-2 bg-white border border-blue-200 rounded-lg shadow hover:bg-blue-50 transition">
                  <svg width="20" height="20" viewBox="0 0 48 48"><g><circle fill="#3b5998" cx="24" cy="24" r="24"/><path fill="#fff" d="M29.7 24h-3v12h-5V24h-2v-4h2v-2.3c0-2.1 1-5.2 5.2-5.2l3.8.02v4.2h-2.8c-.5 0-1 .4-1 1V20h4l-.5 4z"/></g></svg>
                  <span className="text-blue-900 font-semibold">Facebook</span>
                </button>
              </div>
              <p className="text-center font-semibold text-blue-900">
                Don't have an account?{" "}
                <Link to="/signup" className="text-blue-600 hover:underline">
                  Sign up
                </Link>
              </p> */}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
