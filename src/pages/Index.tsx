import React from "react";
import RevealOnScroll from "@/components/RevealOnScroll"; 
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Projects from "@/components/Projects"; 
import WhyChooseUs from "@/components/WhyChooseUs"; 
import Contact from "@/components/Contact"; 
import NewsPreview from "@/components/NewsPreview"; 

const Index = () => {
  return (
    // ✅ CHANGED: 
    // 1. Removed solid 'bg-white' so the animation shows.
    // 2. Added 'brand-overlay' for the water/flow animation.
    // 3. Added 'hero-pattern' for the subtle texture.
    // 4. Added 'font-sans' to enforce "Outfit" font globally.
    <div className="min-h-screen w-full relative overflow-x-hidden font-sans brand-overlay hero-pattern bg-background text-foreground selection:bg-accent selection:text-accent-foreground">
      
      {/* 
         We wrap content in a relative z-10 div to ensure 
         text sits ON TOP of the background animation 
      */}
      <div className="relative z-10 flex flex-col gap-0">
        
        {/* 1. HERO */}
        <Hero />

        {/* 2. ABOUT US */}
        {/* Note: Ensure <About /> has a transparent or semi-transparent background 
            if you want the flow animation to be visible behind it. */}
        <About />

        {/* 3. SERVICES */}
        <Services />

        {/* 4. FEATURED PROJECTS */}
        <RevealOnScroll>
          <Projects />
        </RevealOnScroll>

        {/* 5. WHY CHOOSE US */}
        <RevealOnScroll>
          <WhyChooseUs />
        </RevealOnScroll>

        {/* 6. LATEST NEWS */}
        <RevealOnScroll>
          <NewsPreview />
        </RevealOnScroll>

        {/* 7. CONTACT CTA */}
        <RevealOnScroll>
          <Contact />
        </RevealOnScroll>
      </div>

    </div>
  );
};

export default Index;