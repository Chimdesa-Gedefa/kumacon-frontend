import React from "react";
import RevealOnScroll from "@/components/RevealOnScroll"; 

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 pt-32 pb-20 transition-colors duration-300">
      <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
        
        <RevealOnScroll>
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-serif text-blue-900 dark:text-white mb-6">
              Privacy <span className="text-amber-500">Policy</span>
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-300 font-light">
              Last Updated: December 2025
            </p>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={100}>
          <div className="prose dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 leading-relaxed space-y-8">
            
            <section>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">1. Introduction</h3>
              <p>
                Welcome to KUMACON. We respect your privacy and are committed to protecting your personal data. 
                This privacy policy will inform you as to how we look after your personal data when you visit our website 
                and tell you about your privacy rights.
              </p>
            </section>

            <section>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">2. Data We Collect</h3>
              <p>
                We may collect, use, store and transfer different kinds of personal data about you which we have grouped together follows:
              </p>
              <ul className="list-disc pl-6 mt-2 space-y-2">
                <li><strong>Identity Data:</strong> includes first name, last name, username or similar identifier.</li>
                <li><strong>Contact Data:</strong> includes email address and telephone numbers.</li>
                <li><strong>Technical Data:</strong> includes internet protocol (IP) address, browser type and version, time zone setting and location.</li>
              </ul>
            </section>

            <section>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">3. How We Use Your Data</h3>
              <p>
                We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:
              </p>
              <ul className="list-disc pl-6 mt-2 space-y-2">
                <li>To contact you regarding project inquiries.</li>
                <li>To improve our website and customer service.</li>
                <li>To comply with a legal or regulatory obligation.</li>
              </ul>
            </section>

            <section>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">4. Contact Us</h3>
              <p>
                If you have any questions about this privacy policy or our privacy practices, please contact us at: 
                <span className="text-blue-600 dark:text-blue-400 font-medium ml-1">info@kumacon.com</span>
              </p>
            </section>

          </div>
        </RevealOnScroll>
        
      </div>
    </div>
  );
};

export default PrivacyPolicy;