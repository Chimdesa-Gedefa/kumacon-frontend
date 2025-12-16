import { useEffect, useState } from "react";
import axios from "axios";
import RevealOnScroll from "./RevealOnScroll"; // Assuming you have this helper

interface Partner {
  id: number;
  name: string;
  category: string;
  website: string;
  logo: string;
}

const OurPartners = () => {
  const [partners, setPartners] = useState<Partner[]>([]);
  const API_URL = "http://localhost:5000"; // Ensure this matches your backend

  useEffect(() => {
    axios.get(`${API_URL}/api/partners`)
      .then(res => setPartners(res.data))
      .catch(err => console.error(err));
  }, []);

  // Group partners by category for a cleaner layout
  const groupedPartners = partners.reduce((acc, partner) => {
    (acc[partner.category] = acc[partner.category] || []).push(partner);
    return acc;
  }, {} as Record<string, Partner[]>);

  return (
    <section className="py-20 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
      <div className="container mx-auto px-4">
        
        <RevealOnScroll>
          <div className="text-center mb-16">
            <span className="text-blue-600 font-bold tracking-wider uppercase text-sm">Our Network</span>
            <h2 className="text-3xl md:text-4xl font-serif text-slate-900 dark:text-white mt-2">
              Trusted Partners & Clients
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto mt-6 rounded-full"></div>
          </div>
        </RevealOnScroll>

        {Object.keys(groupedPartners).length === 0 ? (
          <div className="text-center text-slate-500">Loading partners...</div>
        ) : (
          <div className="space-y-12">
            {Object.entries(groupedPartners).map(([category, items], idx) => (
              <RevealOnScroll key={category} delay={idx * 100}>
                <div className="mb-8">
                  <h3 className="text-lg font-bold text-slate-700 dark:text-slate-300 mb-6 border-l-4 border-orange-500 pl-3">
                    {category}
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                    {items.map((partner) => (
                      <a 
                        key={partner.id} 
                        href={partner.website || "#"} 
                        target={partner.website ? "_blank" : "_self"}
                        rel="noreferrer"
                        className={`group flex items-center justify-center p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 hover:border-blue-200 hover:shadow-lg transition-all duration-300 ${!partner.website ? 'cursor-default' : ''}`}
                      >
                        {partner.logo ? (
                          <img 
                            src={`${API_URL}${partner.logo}`} 
                            alt={partner.name} 
                            className="max-h-16 w-auto grayscale group-hover:grayscale-0 opacity-70 group-hover:opacity-100 transition-all duration-300" 
                          />
                        ) : (
                          <span className="text-slate-400 font-bold text-sm text-center">{partner.name}</span>
                        )}
                      </a>
                    ))}
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default OurPartners;