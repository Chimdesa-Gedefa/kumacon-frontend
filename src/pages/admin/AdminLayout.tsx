import { Link, Outlet, useNavigate, useLocation } from "react-router-dom";
import { useEffect } from "react";

const AdminLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Check if user is logged in
    const user = localStorage.getItem("user");
    if (!user) navigate("/admin/login");
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/admin/login");
  };

  // ✅ Updated Navigation Items
  const navItems = [
    { name: "Dashboard", path: "/admin/dashboard" },
    { name: "Who We Are", path: "/admin/about" },   // New
    { name: "Partners", path: "/admin/partners" },  // New
    { name: "Projects", path: "/admin/projects" },
    { name: "News", path: "/admin/news" },
    { name: "Services", path: "/admin/services" },
    { name: "Team Members", path: "/admin/team" },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100 font-sans">
      {/* SIDEBAR */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col fixed h-full z-50">
        <div className="p-6 text-xl font-bold border-b border-slate-700">
          Kumacon Admin
        </div>
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`block px-4 py-2 rounded transition-colors ${
                  isActive 
                    ? "bg-blue-600 text-white font-medium" 
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-slate-700">
          <button
            onClick={handleLogout}
            className="w-full bg-red-600 hover:bg-red-700 py-2 rounded text-white transition font-medium"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 ml-64 p-8">
        <Outlet /> 
      </main>
    </div>
  );
};

export default AdminLayout;