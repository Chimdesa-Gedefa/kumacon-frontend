import { useEffect, useState } from "react";
import axios from "axios";
import { Facebook, Twitter, Linkedin, Instagram, ArrowRight, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  // ✅ Dynamic Data State
  const [data, setData] = useState({
    description: "Engineering excellence and premium construction solutions.",
    address: "Addis Ababa, Ethiopia",
    phone1: "+251 91 107 9215",
    phone2: "",
    email1: "info@kumacon.com",
    email2: "",
    facebook: "#",
    twitter: "#",
    linkedin: "#",
    instagram: "#"
  });

  // ✅ Fetch Settings from Backend
  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/settings");
        if (res.data && Object.keys(res.data).length > 0) {
          setData(res.data);
        }
      } catch (err) {
        console.error("Error fetching footer settings:", err);
      }
    };
    fetchSettings();
  }, []);

  return (
    <footer className="bg-slate-900 text-slate-200 dark:bg-slate-950 dark:text-slate-300 border-t border-slate-800 font-sans">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center p-2 shadow-lg overflow-hidden shrink-0">
                <img src="/kumaConlogo.png" alt="KUMACON Logo" className="w-full h-full object-contain" />
              </div>
              <div>
                <h3 className="font-heading text-xl font-bold text-white tracking-wide">KUMACON</h3>
                <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Construction & Water Works</p>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed mb-6">
              {data.description}
            </p>
            <div className="flex space-x-4">
              {data.facebook && <SocialIcon icon={Facebook} href={data.facebook} />}
              {data.twitter && <SocialIcon icon={Twitter} href={data.twitter} />}
              {data.linkedin && <SocialIcon icon={Linkedin} href={data.linkedin} />}
              {data.instagram && <SocialIcon icon={Instagram} href={data.instagram} />}
            </div>
          </div>

          {/* Quick Links (Static) */}
          <div>
            <h4 className="font-heading text-lg font-bold text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <FooterLink to="/">Home</FooterLink>
              <FooterLink to="/about">About Us</FooterLink>
              <FooterLink to="/services/general-construction">Services</FooterLink>
              <FooterLink to="/projects/infrastructure">Projects</FooterLink>
              <FooterLink to="/news">News & Events</FooterLink>
              <FooterLink to="/contact">Contact Us</FooterLink>
            </ul>
          </div>

          {/* Our Services (Static) */}
          <div>
            <h4 className="font-heading text-lg font-bold text-white mb-6">Our Services</h4>
            <ul className="space-y-3">
              <FooterLink to="/services/general-construction">Building Construction</FooterLink>
              <FooterLink to="/projects/roads">Road & Bridge</FooterLink>
              <FooterLink to="/services/water-works">Water Infrastructure</FooterLink>
              <FooterLink to="/projects/drainage">Drainage Systems</FooterLink>
              <FooterLink to="/services/general-construction">Electrical & Sanitary</FooterLink>
            </ul>
          </div>

          {/* Contact Info (Dynamic) */}
          <div>
            <h4 className="font-heading text-lg font-bold text-white mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="text-sm text-slate-400 flex flex-col">
                <span className="text-slate-500 font-bold text-xs uppercase tracking-wider mb-1">Address</span>
                {data.address}
              </li>
              
              <li className="text-sm text-slate-400 flex flex-col gap-1">
                <span className="text-slate-500 font-bold text-xs uppercase tracking-wider mb-1">Phone</span>
                {data.phone1 && <a href={`tel:${data.phone1}`} className="hover:text-orange-400 transition-colors">{data.phone1}</a>}
                {data.phone2 && <a href={`tel:${data.phone2}`} className="hover:text-orange-400 transition-colors">{data.phone2}</a>}
              </li>

              <li className="text-sm text-slate-400 flex flex-col gap-1">
                <span className="text-slate-500 font-bold text-xs uppercase tracking-wider mb-1">Email</span>
                {data.email1 && <a href={`mailto:${data.email1}`} className="hover:text-orange-400 transition-colors">{data.email1}</a>}
                {data.email2 && <a href={`mailto:${data.email2}`} className="hover:text-orange-400 transition-colors">{data.email2}</a>}
              </li>

              <li className="text-sm text-slate-400 flex flex-col">
                <span className="text-slate-500 font-bold text-xs uppercase tracking-wider mb-1">Hours</span>
                Mon - Fri: 8:00 AM - 6:00 PM
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar - Center Aligned & Developer Credit Added */}
        <div className="pt-8 border-t border-slate-800 text-center">
          <div className="flex flex-col items-center justify-center space-y-3">
            <p className="text-sm text-slate-500">
              © {currentYear} KUMACON Construction One Member PLC. All rights reserved.
            </p>
            
            <div className="flex items-center gap-1 text-sm text-slate-600">
              <span>Developed by</span>
              <a 
                href="https://www.facebook.com/profile.php?id=100007245858030" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="font-bold text-blue-500 hover:text-blue-400 transition-colors flex items-center gap-1"
              >
                BushTechs <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Helper Components
const SocialIcon = ({ icon: Icon, href }: { icon: any, href: string }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-orange-500 hover:text-white text-slate-400 transition-all duration-300 transform hover:-translate-y-1">
    <Icon size={20} />
  </a>
);

const FooterLink = ({ to, children }: { to: string, children: React.ReactNode }) => (
  <li>
    <Link to={to} className="text-sm text-slate-400 hover:text-orange-400 transition-colors flex items-center group">
      <span className="w-0 overflow-hidden group-hover:w-4 transition-all duration-300 opacity-0 group-hover:opacity-100 text-orange-500"><ArrowRight size={12} className="mr-1" /></span>
      {children}
    </Link>
  </li>
);

export default Footer;