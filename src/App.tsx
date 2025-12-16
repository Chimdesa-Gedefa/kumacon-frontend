import { useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation, Outlet } from "react-router-dom";
import { ThemeProvider } from "@/components/theme-provider";
import ScrollToTop from "@/components/ScrollToTop";
import Header from "@/components/Header";
import Footer from "@/components/Footer"; 

// ✅ IMPORT THE AI ASSISTANT
import AiAssistant from "./components/AiAssistant";

// Import Public Pages
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import AboutUs from "./pages/about/AboutUs";
import FAQs from "./pages/about/FAQs";
import Galleries from "./pages/about/Galleries";
import OurTeam from "./pages/about/OurTeam";
import Partners from "./pages/about/Partners";
import QualityPolicy from "./pages/about/QualityPolicy";

// Services Pages
import GeneralConstruction from "./pages/services/GeneralConstruction";
import WaterWorksService from "./pages/services/WaterWorks";

// Project Pages
import Projects from "./pages/projects/Projects"; 
import Buildings from "./pages/projects/Buildings";         
import Roads from "./pages/projects/road-bridge";           
import WaterProjectPage from "./pages/projects/water-works"; 
import Drainage from "./pages/projects/Drainage";           
import Electromechanical from "./pages/projects/electrical"; 
import Infrastructure from "./pages/projects/Infrastructure"; 
// ✅ NEW IMPORT FOR SINGLE PROJECT DETAIL
import ProjectDetail from "./pages/projects/ProjectDetail"; 

// Other Pages
import News from "./pages/News";
import NewsDetail from "./components/NewsDetail"; 
import WhyUs from "./pages/WhyUs";
import ContactPage from "./pages/ContactPage";

// Admin Imports
import Login from "./pages/admin/Login"; 
import Dashboard from "./pages/admin/Dashboard"; 
import AdminProjects from "./pages/admin/AdminProjects"; 
import AdminNews from "./pages/admin/AdminNews"; 
import AdminServices from "./pages/admin/AdminServices"; 
import AdminTeam from "./pages/admin/AdminTeam"; 
import AdminPartners from "./pages/admin/AdminPartners"; 
import AdminFAQs from "./pages/admin/AdminFAQs"; 
import AdminGallery from "./pages/admin/AdminGallery"; 
import AdminSettings from "./pages/admin/AdminSettings"; 
import AdminCompanyInfo from "./pages/admin/AdminCompanyInfo";
import AdminLayout from "./components/admin/AdminLayout"; 
import AdminTestimonials from "./pages/admin/AdminTestimonials";
import AdminContact from "./pages/admin/AdminContact"; 
import WhyChooseUsAdmin from "./pages/admin/WhyChooseAdmin"; 
import StatsAdmin from "./pages/admin/StatsAdmin"; 

const queryClient = new QueryClient();

const ScrollHandler = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const PublicLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider defaultTheme="system" storageKey="kumacon-theme">
      <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-50 transition-colors duration-300">
        <TooltipProvider>
          <Toaster />
          <Sonner />
          
          <BrowserRouter future={{ v7_relativeSplatPath: true, v7_startTransition: true }}>
            <ScrollHandler />
            <ScrollToTop />
            
            <Routes>
              
              {/* PUBLIC ROUTES */}
              <Route element={<PublicLayout />}>
                <Route path="/" element={<Index />} />
                <Route path="/about" element={<AboutUs />} />
                <Route path="/about/faqs" element={<FAQs />} />
                <Route path="/about/galleries" element={<Galleries />} />
                <Route path="/about/team" element={<OurTeam />} />
                <Route path="/about/partners" element={<Partners />} />
                <Route path="/about/quality-policy" element={<QualityPolicy />} />
                
                <Route path="/services/general-construction" element={<GeneralConstruction />} />
                <Route path="/services/water-works" element={<WaterWorksService />} />
                
                {/* PROJECT ROUTES */}
                {/* 1. Main Project List */}
                <Route path="/projects" element={<Projects />} />
                
                {/* 2. Specific Project Categories (Must come before :id) */}
                <Route path="/projects/buildings" element={<Buildings />} />
                <Route path="/projects/road-bridge" element={<Roads />} /> 
                <Route path="/projects/water-works" element={<WaterProjectPage />} />
                <Route path="/projects/drainage" element={<Drainage />} />
                <Route path="/projects/electromechanical" element={<Electromechanical />} />
                <Route path="/projects/electrical" element={<Electromechanical />} />
                <Route path="/projects/infrastructure" element={<Infrastructure />} />

                {/* 3. ✅ DYNAMIC ROUTE FOR SINGLE PROJECT DETAIL */}
                {/* This handles /projects/1, /projects/25, etc. */}
                <Route path="/projects/:id" element={<ProjectDetail />} />

                {/* NEWS ROUTES */}
                <Route path="/news" element={<News />} />
                <Route path="/news/:id" element={<NewsDetail />} />
                
                <Route path="/why-us" element={<WhyUs />} />
                <Route path="/contact" element={<ContactPage />} />
              </Route>

              {/* ADMIN ROUTES */}
              <Route path="/login" element={<Login />} />
              <Route path="/admin/login" element={<Login />} />

              <Route path="/admin" element={<AdminLayout />}>
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="contact" element={<AdminContact />} />
                <Route path="why-choose" element={<WhyChooseUsAdmin />} />
                <Route path="stats" element={<StatsAdmin />} />
                <Route path="projects" element={<AdminProjects />} />
                <Route path="news" element={<AdminNews />} />
                <Route path="services" element={<AdminServices />} />
                <Route path="team" element={<AdminTeam />} />
                <Route path="about" element={<AdminCompanyInfo />} />
                <Route path="partners" element={<AdminPartners />} />
                <Route path="testimonials" element={<AdminTestimonials />} />
                <Route path="faqs" element={<AdminFAQs />} />
                <Route path="gallery" element={<AdminGallery />} />
                <Route path="settings" element={<AdminSettings />} />
              </Route>
              
              <Route path="*" element={<NotFound />} />
              
            </Routes>

            {/* AI Assistant */}
            <AiAssistant telegramUsername="Im_blassed" />

          </BrowserRouter>
        </TooltipProvider>
      </div>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;