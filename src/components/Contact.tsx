import React, { useState } from "react";
import RevealOnScroll from "./RevealOnScroll"; 
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Mail, Phone, MapPin, Clock, Send, ChevronDown, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", serviceType: "", message: "" });
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // ✅ CONNECTED TO BACKEND
      const response = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to send message");
      }

      toast({
        title: "Message Sent!",
        description: "Thank you for contacting KUMACON. We'll respond within 24 hours.",
      });
      
      // Clear form
      setFormData({ name: "", email: "", phone: "", serviceType: "", message: "" });

    } catch (error) {
      console.error(error);
      toast({
        title: "Submission Error",
        description: "Could not send message. Is the server running?",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 bg-slate-50 dark:bg-slate-900 transition-colors duration-300 overflow-hidden">
      
      <style>{`
        @keyframes shine {
          0% { background-position: 200% center; }
          100% { background-position: -200% center; }
        }
        .premium-shimmer {
          background-size: 200% auto;
          animation: shine 3s linear infinite;
        }
      `}</style>
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          
          <RevealOnScroll>
            <div className="text-center mb-16">
              <div className="inline-block relative group mb-6">
                <div className="absolute -inset-1 bg-gradient-to-r from-orange-400 to-amber-400 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative px-6 py-2 bg-white dark:bg-slate-900 backdrop-blur-md rounded-full border border-slate-200 dark:border-slate-700 shadow-sm">
                  <span className="font-heading font-bold text-xs md:text-sm uppercase tracking-[0.2em] bg-gradient-to-r from-orange-600 via-amber-400 to-orange-600 dark:from-orange-400 dark:via-yellow-200 dark:to-orange-400 bg-clip-text text-transparent premium-shimmer">
                    Get In Touch
                  </span>
                </div>
              </div>
              <h2 className="text-4xl md:text-5xl font-serif text-blue-900 dark:text-white mb-6">
                Let's Build Your Vision <span className="text-amber-500">Together</span>
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
                Contact our team to discuss your construction needs. We're ready to bring your vision to life with precision and excellence.
              </p>
            </div>
          </RevealOnScroll>

          <div className="grid lg:grid-cols-2 gap-12">
            
            <RevealOnScroll delay={0}>
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 border border-slate-200 dark:border-slate-800 shadow-xl relative overflow-hidden group h-full">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 to-blue-500 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                
                <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide">Full Name</label>
                      <Input id="name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="h-12 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 focus:ring-orange-500 focus:border-orange-500" placeholder="John Doe" required />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide">Email Address</label>
                      <Input id="email" type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="h-12 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 focus:ring-orange-500 focus:border-orange-500" placeholder="john@example.com" required />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="phone" className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide">Phone Number</label>
                      <Input id="phone" type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="h-12 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 focus:ring-orange-500 focus:border-orange-500" placeholder="+251 91 107 9215" />
                    </div>
                    <div className="space-y-2 relative">
                      <label htmlFor="service" className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide">Service Interest</label>
                      <div className="relative">
                        <select id="service" value={formData.serviceType} onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })} className="w-full h-12 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md px-3 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent appearance-none cursor-pointer" required>
                          <option value="" disabled className="text-slate-400">Select a service...</option>
                          <option value="Building Construction">Building Construction</option>
                          <option value="Road & Bridge">Road & Bridge</option>
                          <option value="Water Infrastructure">Water Infrastructure</option>
                          <option value="Drainage Systems">Drainage Systems</option>
                          <option value="Electrical Works">Electrical Works</option>
                          <option value="Project Management">Project Management</option>
                          <option value="Other">Other Inquiry</option>
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide">Project Details</label>
                    <Textarea id="message" value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className="min-h-[150px] bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 focus:ring-orange-500 focus:border-orange-500 resize-none p-4" placeholder="Tell us about your project requirements..." required />
                  </div>
                  
                  <Button type="submit" disabled={isSubmitting} className="w-full h-14 bg-gradient-to-r from-slate-900 to-slate-800 dark:from-white dark:to-slate-200 text-white dark:text-slate-900 font-bold text-lg rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                    {isSubmitting ? (
                        <span className="flex items-center gap-2"><Loader2 className="w-5 h-5 animate-spin"/> Sending...</span>
                    ) : (
                        <span className="flex items-center gap-2">Send Message <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" /></span>
                    )}
                  </Button>
                </form>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={200}>
              <div className="space-y-8">
                <div className="group relative bg-white dark:bg-slate-900 rounded-2xl p-8 border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300">
                  <div className="absolute inset-0 bg-blue-900 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out origin-bottom z-0"></div>
                  <div className="space-y-8 relative z-10">
                    <ContactItem icon={MapPin} title="Office Location" line1="Project Office" line2="Addis Ababa, Ethiopia" />
                    <ContactItem icon={Phone} title="Phone" line1="+251 91 107 9215" line2="+251 91 392 1566" />
                    <ContactItem icon={Mail} title="Email" line1="info@kumacon.com" line2="Kumaatkebede@gmail.com" />
                    <ContactItem icon={Clock} title="Business Hours" line1="Mon - Fri: 8:00 AM - 6:00 PM" line2="Sat: 9:00 AM - 1:00 PM" />
                  </div>
                </div>
                <div className="bg-white dark:bg-slate-900 rounded-2xl p-1 border border-slate-200 dark:border-slate-800 shadow-xl group relative overflow-hidden h-[300px]">
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 to-orange-500 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 z-10"></div>
                  <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d252230.02028974562!2d38.61332804049261!3d8.963479542403238!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85cef5ab402d%3A0x8467b6b037a24d49!2sAddis%20Ababa!5e0!3m2!1sen!2set!4v1710338267259!5m2!1sen!2set" width="100%" height="100%" style={{ border: 0, borderRadius: '0.75rem' }} allowFullScreen={true} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="grayscale hover:grayscale-0 transition-all duration-500"></iframe>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
};

// ... Helper Component for Contact Items (Corrected: No TypeScript) ...
const ContactItem = ({ icon: Icon, title, line1, line2 }) => (
  <div className="flex items-start space-x-5 group/item">
    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 group-hover:bg-white/10 group-hover:text-amber-400 transition-colors duration-300 shadow-sm`}>
      <Icon size={24} />
    </div>
    <div>
      <h3 className="font-heading text-lg font-bold text-slate-900 dark:text-white mb-1 group-hover:text-white transition-colors">{title}</h3>
      <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed group-hover:text-blue-100 transition-colors">{line1}{line2 && <br />}{line2}</p>
    </div>
  </div>
);

export default Contact;