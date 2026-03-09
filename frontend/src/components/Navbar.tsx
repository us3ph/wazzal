import { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { LogOut, User, Briefcase, BarChart3, Zap, FileText } from "lucide-react";

// Helper component for Navigation Links
const NavItem = ({ to, icon: Icon, label }: { to: string; icon: any; label: string }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${isActive
        ? "text-primary-600 bg-primary-50"
        : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
      }`
    }
  >
    <Icon className="w-4 h-4" />
    <span>{label}</span>
  </NavLink>
);

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      setIsScrolled(currentScrollY > 20);

      // Hide when scrolling down, show when scrolling up
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <>
      {/* Spacer to preserve document flow */}
      <div className="h-[72px]" />
      <div
        className={`fixed top-0 z-50 w-full transition-all duration-300 ${isVisible ? "translate-y-0" : "-translate-y-full"
          } ${isScrolled
            ? "bg-white/90 backdrop-blur-md border-b border-gray-200 shadow-sm"
            : "bg-transparent border-transparent"
          }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px]">
          <div className="flex justify-between items-center h-full">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-1.5">
              <Zap className="w-6 h-6 text-primary-500" />
              <span className="text-lg font-bold hidden sm:block text-gray-900">ATLASS</span>
            </Link>

            {/* Nav Links */}
            <div className="hidden md:flex items-center gap-1">
              <NavItem to="/jobs" icon={Briefcase} label="Jobs" />

              {isAuthenticated && (
                <>
                  <NavItem to="/dashboard" icon={BarChart3} label="Dashboard" />
                  <NavItem
                    to={user?.role === "company" ? "/applications/manage" : "/applications"}
                    icon={FileText}
                    label="Applications"
                  />
                  {user?.role === "developer" && (
                    <NavItem to="/profile" icon={User} label="Profile" />
                  )}
                </>
              )}
            </div>

            {/* Auth Buttons */}
            <div className="flex items-center gap-3">
              {isAuthenticated ? (
                <div className="flex items-center gap-4">
                  <span className="text-sm hidden md:block text-gray-500">
                    Hi, <span className="font-semibold text-gray-900">{user?.fullName}</span>
                  </span>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-1 text-xs py-1.5 px-3 rounded-full h-8 transition-colors border bg-gray-100 hover:bg-gray-200 text-gray-700 border-gray-200"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Logout</span>
                  </button>
                </div>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="text-xs py-1.5 px-3 rounded-full h-8 flex items-center transition-colors text-gray-600 hover:text-gray-900"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    className="bg-primary-600 hover:bg-primary-500 text-white text-xs py-1.5 px-3 rounded-full h-8 flex items-center transition-colors shadow-sm"
                  >
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </div>
        </nav>
      </div>
    </>
  );
};

export default Navbar;
