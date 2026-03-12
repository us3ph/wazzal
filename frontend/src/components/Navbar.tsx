import { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { LogOut, User, Briefcase, BarChart3, Zap, FileText } from "lucide-react";

// Helper component for Navigation Links
const NavItem = ({ to, icon: Icon, label }: { to: string; icon: any; label: string }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${isActive
        ? "text-sky-400 bg-sky-400/10"
        : "text-slate-400 hover:text-white hover:bg-white/10"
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

      setIsScrolled(currentScrollY > 60);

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
      {/* No spacer — hero is fullscreen and sits under the transparent navbar */}
      <div
        className={`fixed top-0 z-50 w-full transition-all duration-300 ${isVisible ? "translate-y-0" : "-translate-y-full"
          } ${isScrolled
            ? "bg-[#030712]/85 backdrop-blur-xl border-b border-white/10 shadow-[0_1px_32px_rgba(0,0,0,0.4)]"
            : "bg-[#060c1a] border-transparent"
          }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px]">
          <div className="flex justify-between items-center h-full">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-sky-500/15 border border-sky-500/30 flex items-center justify-center group-hover:bg-sky-500/25 transition-colors">
                <Zap className="w-4 h-4 text-sky-400" />
              </div>
              <span className="text-base font-black hidden sm:block text-white tracking-tight" style={{ fontFamily: "'Syne', sans-serif", letterSpacing: "-0.03em" }}>
                ATLASS
              </span>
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
                  <span className="text-sm hidden md:block text-slate-400">
                    Hi, <span className="font-semibold text-white">{user?.fullName}</span>
                  </span>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-1.5 text-xs py-1.5 px-3.5 rounded-full h-8 transition-all border bg-white/6 hover:bg-white/12 text-slate-300 hover:text-white border-white/10 hover:border-white/20"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Logout</span>
                  </button>
                </div>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="text-xs py-1.5 px-3 rounded-full h-8 flex items-center transition-all text-slate-400 hover:text-white"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    className="bg-sky-500 hover:bg-sky-400 text-white text-xs font-semibold py-1.5 px-4 rounded-full h-8 flex items-center transition-all shadow-[0_0_16px_rgba(14,165,233,0.35)] hover:shadow-[0_0_24px_rgba(14,165,233,0.5)]"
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



