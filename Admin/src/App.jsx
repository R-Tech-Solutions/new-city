import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import AddPlace from "./pages/AddPlace";
import Login from "./pages/Login";
import Signup from "./pages/SighnUp"; // ✅ Corrected import
import Orders  from "./pages/Orders";
import UserAccess from "./pages/UserAccess";
import { useState, useEffect } from "react";
import Gellery from "./pages/Gellery";
import Posts from "./pages/Posts";
import Front from "./pages/Front.jsx";
import AboutUs from "./pages/AboutUs.jsx";
import OurTeam from "./pages/OurTeam.jsx";
import ContacUs from "./pages/ContectUs.jsx";
import Users from "./pages/Users.jsx";


function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => sessionStorage.getItem("login") === "true");

  // Sync isAuthenticated with sessionStorage changes (optional, for robustness)
  useEffect(() => {
    const handleStorage = () => {
      setIsAuthenticated(sessionStorage.getItem("login") === "true");
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  // Handle successful login
  const handleLogin = () => {
    setIsAuthenticated(true);
    sessionStorage.setItem("login", "true");
  };

  // Handle logout
  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.setItem("login", "false");
  };

  // Protected route wrapper
  const ProtectedRoute = ({ children }) => {
    if (!isAuthenticated) {
      return <Navigate to="/login" replace />;
    }
    return children;
  };

  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/signup" element={<Signup />} /> ✅ Signup Route

        Protected routes
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Layout onLogout={handleLogout} />
            </ProtectedRoute>
          }
        >
          <Route index element={<Home />} />
          <Route path="addplace" element={<AddPlace />} />
          <Route path="orders" element={<Orders />} />
          <Route path="useraccess" element={<UserAccess />} />
          <Route path="gellery" element={<Gellery />} />
          <Route path="posts" element={<Posts />} />
          <Route path="front" element={<Front/>}/>
          <Route path="aboutus" element={<AboutUs/>}/>
          <Route path="ourteam" element={<OurTeam/>}/>
          <Route path="contactus" element={<ContacUs/>}/>
          <Route path="users" element={<Users/>}/>
          
        </Route>

        {/* Catch-all route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
