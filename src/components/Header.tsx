import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "./ui/button";
import { Menu, X, ArrowRight, Phone, ChevronDown } from "lucide-react";
import { ModeToggle } from "./mode-toggle"; 

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [location]);

  const toggleMobileDropdown = (name: string) => {
    setActiveDropdown(activeDropdown === name ? null : name);
  };

  const isHome = location.pathname === "/";
  const isTransparent = isHome && !isScrolled;

  const headerClass = isTransparent
    ? "bg-transparent border-transparent py-4"
    : "bg-white/95 dark:bg-slate-950/95 backdrop-blur-md shadow-md border-b border-gray-100 dark:border-slate-800 py-2";

  const textColorClass = isTransparent 
    ? "text-white" 
    : "text-slate-800 dark:text-slate-100";

  const hoverColorClass = isTransparent 
    ? "hover:text-blue-200" 
    : "hover:text-blue-600 dark:hover:text-blue-400";
    
  const logoTextClass = isTransparent 
    ? "text-white" 
    : "text-slate-900 dark:text-white";

  const logoSizeClass = isTransparent ? "h-20 md:h-24" : "h-14 md:h-16";

  const dropdownContainerClass = "bg-white dark:bg-slate-900 rounded-lg shadow-xl border border-gray-100 dark:border-slate-800 overflow-hidden py-1";
  const dropdownItemClass = "block px-4 py-3 text-sm text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-slate-800 hover:text-blue-600 dark:hover:text-blue-400 transition-colors";

  // ✅ UPDATED: Project Links based on your 5 Services
  const projectLinks = [
    { name: "Building Construction", path: "/projects/buildings" },
    { name: "Road & Bridge Construction", path: "/projects/road-bridge" },
    { name: "Water Works", path: "/projects/water-works" },
    { name: "Urban Drainage & Flood Protection", path: "/projects/drainage" },
    { name: "Sanitary & Electrical Works", path: "/projects/electrical" }
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out ${headerClass}`}>
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* --- LOGO --- */}
          <Link to="/" className="flex items-center gap-3 group">
            <img 
              src="/kumaConlogo.png" 
              alt="KUMACON" 
              className={`${logoSizeClass} w-auto object-contain transition-all duration-300`}
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                e.currentTarget.nextElementSibling?.classList.remove('hidden');
                e.currentTarget.nextElementSibling?.classList.add('flex');
              }}
            />
            <div className={`hidden flex-col ${logoTextClass} transition-colors`}>
              <h1 className="font-heading text-2xl font-bold leading-none tracking-tight">KUMACON</h1>
              <p className="text-xs uppercase tracking-widest opacity-90 font-medium">Construction</p>
            </div>
          </Link>

          {/* --- DESKTOP NAVIGATION --- */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            <Link to="/" className={`text-base font-medium transition-colors ${textColorClass} ${hoverColorClass}`}>
              Home
            </Link>

            {/* About Dropdown */}
            <div className="relative group h-full flex items-center py-4">
              <button className={`flex items-center gap-1 text-base font-medium transition-colors ${textColorClass} ${hoverColorClass}`}>
                About <ChevronDown size={14} />
              </button>
              <div className="absolute top-full left-0 pt-2 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className={dropdownContainerClass}>
                  <Link to="/about" className={dropdownItemClass}>Who We Are</Link>
                  <Link to="/about/team" className={dropdownItemClass}>Our Team</Link>
                  <Link to="/about/partners" className={dropdownItemClass}>Partners</Link>
                  <Link to="/about/quality-policy" className={dropdownItemClass}>Quality Policy</Link>
                  <Link to="/why-us" className={dropdownItemClass}>Why Us</Link>
                </div>
              </div>
            </div>

            {/* Services Dropdown */}
            <div className="relative group h-full flex items-center py-4">
              <button className={`flex items-center gap-1 text-base font-medium transition-colors ${textColorClass} ${hoverColorClass}`}>
                Services <ChevronDown size={14} />
              </button>
              <div className="absolute top-full left-0 pt-2 w-64 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className={dropdownContainerClass}>
                  <Link to="/services/general-construction" className={dropdownItemClass}>General Construction</Link>
                  <Link to="/services/water-works" className={dropdownItemClass}>Water Works</Link>
                </div>
              </div>
            </div>

            {/* ✅ PROJECTS DROPDOWN (Matches 5 Services) */}
            <div className="relative group h-full flex items-center py-4">
              <button className={`flex items-center gap-1 text-base font-medium transition-colors ${textColorClass} ${hoverColorClass}`}>
                Projects <ChevronDown size={14} />
              </button>
              <div className="absolute top-full left-0 pt-2 w-72 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className={dropdownContainerClass}>
                  {projectLinks.map((link) => (
                    <Link key={link.name} to={link.path} className={dropdownItemClass}>
                      {link.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link to="/news" className={`text-base font-medium transition-colors ${textColorClass} ${hoverColorClass}`}>
              News
            </Link>
          </nav>

          {/* --- RIGHT SIDE ACTIONS --- */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className={isTransparent ? "text-white" : "text-slate-800 dark:text-white"}>
              <ModeToggle /> 
            </div>

            <a href="tel:+251911079215" className={`flex items-center gap-2 text-sm font-medium transition-colors ${textColorClass} ${hoverColorClass}`}>
              <Phone size={18} />
              <span className="hidden xl:inline">+251 91 107 9215</span>
            </a>
            <Link to="/contact">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-6 py-6 text-base shadow-md hover:shadow-lg transition-all border-none">
                Contact Us <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>

          {/* --- MOBILE MENU BUTTONS --- */}
          <div className="flex items-center gap-2 lg:hidden">
            <div className={isTransparent ? "text-white" : "text-slate-800 dark:text-white"}>
               <ModeToggle />
            </div>
            
            <button 
              className={`p-2 transition-colors ${textColorClass}`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
            </button>
          </div>
        </div>

        {/* --- MOBILE MENU OVERLAY --- */}
        <div className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen ? "max-h-[80vh] opacity-100 mt-4" : "max-h-0 opacity-0"}`}>
          <nav className="bg-white dark:bg-slate-900 rounded-xl shadow-2xl border border-gray-100 dark:border-slate-800 p-6 flex flex-col space-y-2 overflow-y-auto max-h-[70vh]">
            <Link to="/" className="p-3 text-base font-semibold text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-slate-800 rounded-lg">Home</Link>
            
            {/* Mobile About */}
            <button onClick={() => toggleMobileDropdown('about')} className="flex items-center justify-between w-full p-3 text-base font-semibold text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-slate-800 rounded-lg">
              About <ChevronDown size={16} className={`transform transition-transform ${activeDropdown === 'about' ? 'rotate-180' : ''}`} />
            </button>
            {activeDropdown === 'about' && (
              <div className="pl-4 bg-gray-50 dark:bg-slate-950 rounded-lg mb-1 space-y-1 border-l-2 border-blue-100 dark:border-slate-800 ml-3">
                <Link to="/about" className="block p-3 text-sm text-gray-600 dark:text-gray-400">Who We Are</Link>
                <Link to="/about/team" className="block p-3 text-sm text-gray-600 dark:text-gray-400">Our Team</Link>
                <Link to="/about/partners" className="block p-3 text-sm text-gray-600 dark:text-gray-400">Partners</Link>
                <Link to="/about/quality-policy" className="block p-3 text-sm text-gray-600 dark:text-gray-400">Quality Policy</Link>
                <Link to="/why-us" className="block p-3 text-sm text-gray-600 dark:text-gray-400">Why Choose Us</Link>
              </div>
            )}

            {/* Mobile Services */}
            <button onClick={() => toggleMobileDropdown('services')} className="flex items-center justify-between w-full p-3 text-base font-semibold text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-slate-800 rounded-lg">
              Services <ChevronDown size={16} className={`transform transition-transform ${activeDropdown === 'services' ? 'rotate-180' : ''}`} />
            </button>
            {activeDropdown === 'services' && (
              <div className="pl-4 bg-gray-50 dark:bg-slate-950 rounded-lg mb-1 space-y-1 border-l-2 border-blue-100 dark:border-slate-800 ml-3">
                <Link to="/services/general-construction" className="block p-3 text-sm text-gray-600 dark:text-gray-400">General Construction</Link>
                <Link to="/services/water-works" className="block p-3 text-sm text-gray-600 dark:text-gray-400">Water Works</Link>
              </div>
            )}

            {/* ✅ MOBILE PROJECTS DROPDOWN (Matches 5 Services) */}
            <button onClick={() => toggleMobileDropdown('projects')} className="flex items-center justify-between w-full p-3 text-base font-semibold text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-slate-800 rounded-lg">
              Projects <ChevronDown size={16} className={`transform transition-transform ${activeDropdown === 'projects' ? 'rotate-180' : ''}`} />
            </button>
            {activeDropdown === 'projects' && (
              <div className="pl-4 bg-gray-50 dark:bg-slate-950 rounded-lg mb-1 space-y-1 border-l-2 border-blue-100 dark:border-slate-800 ml-3">
                {projectLinks.map((link) => (
                  <Link key={link.name} to={link.path} className="block p-3 text-sm text-gray-600 dark:text-gray-400">
                    {link.name}
                  </Link>
                ))}
              </div>
            )}

            <Link to="/news" className="p-3 text-base font-semibold text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-slate-800 rounded-lg">News</Link>

            <div className="pt-4 mt-2 border-t border-gray-100 dark:border-slate-800">
              <Link to="/contact">
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6 text-lg">Contact Us</Button>
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;