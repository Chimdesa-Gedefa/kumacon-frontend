import { Link, Outlet, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  Menu, X, LogOut, LayoutDashboard, FolderKanban, Newspaper,
  Wrench, Users, Handshake, HelpCircle, Image, Settings,
  Building2, MessageSquare, Mail, CheckCircle, BarChart3 // ✅ Imported BarChart3
} from "lucide-react";

// Import the Header
import AdminHeader from "./AdminHeader";

const AdminLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    // Check if user is logged in
    const user = localStorage.getItem("user");
    if (!user) navigate("/admin/login");
  }, [navigate]);

  // Close sidebar automatically when route changes (for mobile)
  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/admin/login");
  };

  const navItems = [
    { name: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
    
    // Contact Messages
    { name: "Contact Messages", path: "/admin/contact", icon: Mail }, 

    // Company Info (About Us)
    { name: "My Company", path: "/admin/about", icon: Building2 }, 

    // Why Choose Us
    { name: "Why Choose Us", path: "/admin/why-choose", icon: CheckCircle },

    // ✅ NEW: Company Stats
    { name: "Company Stats", path: "/admin/stats", icon: BarChart3 },

    { name: "Partners", path: "/admin/partners", icon: Handshake },

    // Testimonials
    { name: "Testimonials", path: "/admin/testimonials", icon: MessageSquare },

    { name: "Projects", path: "/admin/projects", icon: FolderKanban },
    { name: "News", path: "/admin/news", icon: Newspaper },
    { name: "Services", path: "/admin/services", icon: Wrench },
    { name: "Team Members", path: "/admin/team", icon: Users },
    { name: "FAQs", path: "/admin/faqs", icon: HelpCircle },
    { name: "Gallery", path: "/admin/gallery", icon: Image },

    // Settings
    { name: "Settings", path: "/admin/settings", icon: Settings },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100 font-sans">

      {/* ================= MOBILE HEADER ================= */}
      <div className="lg:hidden fixed top-0 left-0 w-full bg-slate-900 text-white z-40 flex items-center justify-between p-4 shadow-md">
        <span className="font-bold text-lg tracking-wide">KUMACON ADMIN</span>
        <button 
          onClick={() => setSidebarOpen(true)} 
          className="p-2 rounded hover:bg-slate-800 transition"
        >
          <Menu size={24} />
        </button>
      </div>

      {/* ================= MOBILE OVERLAY ================= */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm transition-opacity"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* ================= SIDEBAR ================= */}
      <aside 
        className={`
          fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-white flex flex-col h-full shadow-2xl
          transform transition-transform duration-300 ease-in-out
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} 
          lg:translate-x-0 lg:static lg:shadow-none
        `}
      >
        {/* Sidebar Header */}
        <div className="p-6 text-xl font-bold border-b border-slate-700 flex justify-between items-center">
          <span>Admin Panel</span>
          <button 
            onClick={() => setSidebarOpen(false)} 
            className="lg:hidden text-slate-400 hover:text-white"
          >
            <X size={24} />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto custom-scrollbar">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActive 
                    ? "bg-blue-600 text-white shadow-lg translate-x-1" 
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <item.icon size={18} />
                <span className="font-medium">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Logout Section */}
        <div className="p-4 border-t border-slate-700 bg-slate-900">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 py-2.5 rounded-lg text-white transition font-medium shadow-md hover:shadow-lg"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* ================= MAIN CONTENT AREA ================= */}
      <main className="flex-1 p-4 lg:p-8 pt-20 lg:pt-8 overflow-x-hidden w-full">
        <div className="max-w-7xl mx-auto">
          {/* Header added here so it appears on all pages */}
          <AdminHeader />
          
          <Outlet /> 
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;