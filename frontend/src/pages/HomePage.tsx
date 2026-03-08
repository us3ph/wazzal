import { useRef, useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ArrowRight, Globe2, Cpu, Users, Rocket } from "lucide-react";

const HomePage = () => {
  const { isAuthenticated } = useAuth();
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleScroll = useCallback(() => {
    if (!heroRef.current) return;
    const heroHeight = heroRef.current.offsetHeight;
    const scrollY = window.scrollY;
    // Progress goes from 0 (at top) to 1 (when scrolled past hero)
    const progress = Math.min(scrollY / (heroHeight * 0.6), 1);
    setScrollProgress(progress);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // run once on mount
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  // Derived values from scroll progress
  const scale = 1 - scrollProgress * 0.15;       // 1 → 0.85
  const opacity = 1 - scrollProgress * 1.2;        // 1 → 0 (fades faster)
  const translateY = scrollProgress * -40;          // 0 → -40px (drifts up slightly)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section — container is taller so we can scroll to trigger the parallax effect */}
      <section
        ref={heroRef}
        className="relative px-4 sm:px-6 lg:px-8 pb-12 pt-6"
        style={{ minHeight: "140vh" }}
      >
        {/* Floating, rounded, sticky hero card */}
        <div
          className="sticky top-[88px] w-full bg-gradient-to-br from-primary-500 via-blue-600 to-[#00308F] text-white overflow-hidden rounded-2xl shadow-2xl flex items-center justify-center"
          style={{ height: "calc(100vh - 110px)" }}
        >
          {/* Noise texture overlay for that gritty, vibrant look */}
          <div className="absolute inset-0 opacity-[0.25] mix-blend-overlay pointer-events-none bg-[url('data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMjAwIDIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZmlsdGVyIGlkPSJub2lzZUZpbHRlciI+PGZlVHVyYnVsZW5jZSB0eXBlPSJmcmFjdGFsTm9pc2UiIGJhc2VGcmVxdWVuY3k9IjAuODUiIG51bU9jdGF2ZXM9IjMiIHN0aXRjaFRpbGVzPSJzdGl0Y2giLz48L2ZpbHRlcj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWx0ZXI9InVybCgjbm9pc2VGaWx0ZXIpIi8+PC9zdmc+')] tile" />

          {/* Subtle gradient orbs for depth */}
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-white/20 rounded-full blur-3xl hero-zoom" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl hero-zoom" />

          {/* Hero content — transforms based on scroll */}
          <div
            ref={contentRef}
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative w-full flex justify-center text-center"
            style={{
              transform: `scale(${scale}) translateY(${translateY}px)`,
              opacity: Math.max(opacity, 0),
              transition: "none",
              willChange: "transform, opacity",
            }}
          >
            <div className="max-w-3xl">
              {/* Badge */}
              <div className="hero-fade-1 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-md text-sm font-medium mb-6 mx-auto border border-white/10 shadow-sm">
                <Rocket className="w-4 h-4 text-blue-300" />
                AI-Powered Job Matching for African Engineers
              </div>

              {/* Heading */}
              <h1 className="hero-fade-2 text-4xl md:text-6xl font-extrabold leading-tight tracking-tight mb-6 mt-4">
                Connect Your Skills
                <br />
                <span className="text-white/90">to Global Opportunities</span>
              </h1>

              {/* Description */}
              <p className="hero-fade-3 text-lg md:text-xl text-white/80 mb-10 max-w-2xl leading-relaxed mx-auto">
                ATLASS uses AI to match Moroccan and African software engineers
                with remote jobs, global tech companies, and open-source projects.
                Your next career move starts here.
              </p>

              {/* Buttons */}
              <div className="hero-fade-4 flex flex-col sm:flex-row gap-4 justify-center">
                {isAuthenticated ? (
                  <Link to="/dashboard" className="btn-secondary text-lg py-3 px-8 flex items-center gap-2 border-none">
                    Go to Dashboard
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                ) : (
                  <>
                    <Link to="/register" className="btn-secondary text-lg py-3 px-8 flex items-center gap-2 border-none shadow-lg text-primary-600 hover:text-primary-700">
                      Get Started Free
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                    <Link to="/jobs" className="btn-secondary text-lg py-3 px-8 bg-white/10 border-white/20 text-white hover:bg-white/20 backdrop-blur-sm">
                      Browse Jobs
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content below scrolls over the hero */}
      <div className="relative z-10 bg-gray-50">
        {/* Features */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                How ATLASS Works
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Three simple steps to connect with your next global opportunity
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <div className="text-center p-8">
                <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Users className="w-8 h-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Build Your Profile
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Showcase your skills, experience, and projects. Let companies
                  discover what makes you exceptional.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="text-center p-8">
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Cpu className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  AI-Powered Matching
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Our AI analyzes your profile against job requirements and gives
                  you a match score with detailed reasoning.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="text-center p-8">
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Globe2 className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Go Global
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Connect with companies worldwide. Access remote opportunities, exciting
                  projects, and career growth like never before.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="px-4 sm:px-6 lg:px-8 pb-12">
          <div className="relative bg-gradient-to-br from-[#00B5E2] to-[#1F456E] rounded-2xl shadow-xl overflow-hidden py-20 px-4 sm:px-6 text-center">
            {/* Noise texture overlay */}
            <div className="absolute inset-0 opacity-[0.25] mix-blend-overlay pointer-events-none bg-[url('data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMjAwIDIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZmlsdGVyIGlkPSJub2lzZUZpbHRlciI+PGZlVHVyYnVsZW5jZSB0eXBlPSJmcmFjdGFsTm9pc2UiIGJhc2VGcmVxdWVuY3k9IjAuODUiIG51bU9jdGF2ZXM9IjMiIHN0aXRjaFRpbGVzPSJzdGl0Y2giLz48L2ZpbHRlcj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWx0ZXI9InVybCgjbm9pc2VGaWx0ZXIpIi8+PC9zdmc+')] tile" />

            {/* Soft gradient orbs for depth */}
            <div className="absolute -top-40 -left-40 w-96 h-96 bg-white/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl" />

            <div className="relative z-10 max-w-4xl mx-auto text-white">
              <h2 className="text-3xl md:text-4xl font-extrabold mb-6">
                Ready to Find Your Next Opportunity?
              </h2>
              <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                Join thousands of African engineers who are already connecting with
                global tech companies through ATLASS.
              </p>
              <Link
                to="/register"
                className="inline-flex items-center gap-2 bg-white text-primary-600 font-bold py-3.5 px-8 rounded-full hover:bg-gray-50 hover:text-primary-700 transition-all shadow-lg hover:shadow-xl text-lg border border-white/20"
              >
                Create Your Free Account
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default HomePage;
