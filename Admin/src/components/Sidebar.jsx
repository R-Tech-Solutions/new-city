import React from "react";
import { useLocation } from "react-router-dom";
import { FiLogOut } from "react-icons/fi";
import { Link } from "react-router-dom";

// Icons
import { LuBox, LuUser, LuMessageSquare, LuCalendar } from "react-icons/lu";
import { FaHome } from "react-icons/fa";
import { CiUser } from "react-icons/ci";

// Icons//

const Sidebar = () => {
  const location = useLocation();
  const SIDEBAR_LINKS = [
    // { id: 1, path: "/", name: "Dashboard", icon: FaHome },
    { id: 2, path: "/addplace", name: "Add Place", icon: CiUser },
    { id: 3, path: "/orders", name: "Order Conformation", icon: LuMessageSquare },
    { id: 4, path: "/useraccess", name: "Home", icon: LuUser },
    { id: 5, path: "/gellery", name: "Gallery", icon: LuBox },
    { id: 6, path: "/posts", name: "Blog", icon: LuCalendar },
    // { id: 7, path: "/settings", name: "Contact Information", icon: LuCalendar },
    { id: 7, path: "/front", name: "Logo", icon: LuCalendar },
    { id: 8, path: "/aboutus", name: "About Us", icon: LuCalendar },
    { id: 9, path: "/ourteam", name: "Our Team", icon: LuCalendar },
    { id: 10, path: "/contactus", name: "Contact Us", icon: LuCalendar },
    { id: 11, path: "/users", name: "Users", icon: LuCalendar },
  ];
  return (
    <div className="w-16 md:w-56 fixed left-0 top-0 z-20 h-screen pt-8 px-4 bg-gradient-to-br from-white/70 via-blue-50/60 to-blue-100/40 backdrop-blur-xl border-r border-blue-100 shadow-2xl transition-all duration-300 flex flex-col">
      {/* Logo */}
      <div className="mb-8 flex flex-col items-center justify-center">
        <div className="w-20 h-20 rounded-2xl bg-white/70 shadow-lg flex items-center justify-center mb-2 border border-blue-100">
          <img src="/travel-logo.png" alt="logo" className="w-16 h-16 object-contain" />
        </div>
        <span className="text-xs text-blue-700 font-bold tracking-widest mt-1 hidden md:block">TRAVEL ADMIN</span>
      </div>

      {/* Navigation Links Start */}
      <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-blue-200 scrollbar-track-blue-50">
        <ul className="mt-6 space-y-3 relative">
          {SIDEBAR_LINKS.map((link, index) => {
            const isActive = location.pathname === link.path;
            return (
              <li
                key={index}
                className={`group font-medium rounded-xl py-2 px-5 flex items-center gap-3 transition-all duration-200 shadow-sm relative overflow-hidden
                ${isActive ? "bg-gradient-to-r from-blue-200/80 to-blue-100/80 text-blue-800 shadow-lg" : "hover:bg-blue-50 hover:text-blue-700 text-blue-900"}
              `}
                aria-current={isActive ? "page" : undefined}
              >
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 h-8 w-1.5 bg-gradient-to-b from-blue-500 to-blue-300 rounded-r-full shadow-md animate-slidein" />
                )}
                <Link
                  to={link.path}
                  className="flex justify-center md:justify-start items-center md:space-x-5 w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
                  tabIndex={0}
                >
                  <span className={`text-lg transition-transform duration-200 ${isActive ? "scale-110 text-blue-700" : "group-hover:text-blue-700"}`}>{link.icon()}</span>
                  <span className="text-sm font-semibold hidden md:flex">
                    {link.name}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
      {/* Navigation Links End */}

      {/* Logout Button */}
      <div className="w-full px-4 py-2 flex justify-center">
        <button
          onClick={() => {
            sessionStorage.removeItem('login');
            window.location.href = '/login';
          }}
          className="flex items-center gap-2 justify-center w-11/12 md:w-full text-sm font-semibold text-blue-900 py-2 px-5 bg-white/60 backdrop-blur-md border border-blue-200 rounded-2xl shadow-lg hover:bg-blue-100 hover:text-blue-700 transition-all duration-200"
          style={{boxShadow: '0 4px 24px 0 rgba(80,120,255,0.10)'}}
          aria-label="Logout"
        >
          <FiLogOut size={20} className="text-blue-500" />
          <span className="hidden md:inline">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
