import Footer from "@/components/Footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What services does KUMACON provide?",
    answer: "We provide building construction, roads, bridges, water works, drainage, and electrical & sanitary installations. Our comprehensive services cover all aspects of construction and infrastructure development.",
  },
  {
    question: "Where do you operate?",
    answer: "We work across Ethiopia on both government and private projects. Our project portfolio spans multiple regions, and we have the capacity to mobilize resources to any location within the country.",
  },
  {
    question: "How can we request a quotation?",
    answer: "You can contact us through the Contact page on our website, email us directly at info@kumacon.com, or call our office. Our team will respond promptly to discuss your project requirements and provide a detailed quotation.",
  },
  {
    question: "Do you handle large projects?",
    answer: "Yes. Our team and machinery allow us to execute medium to large-scale projects. We have successfully completed projects worth over 120M ETB and have the technical and financial capacity for complex infrastructure development.",
  },
  {
    question: "What certifications does KUMACON hold?",
    answer: "KUMACON is a Grade-level construction company certified by Ethiopian authorities. We comply with all Ethiopian construction standards and maintain ISO-certified quality management processes.",
  },
  {
    question: "How do you ensure project quality?",
    answer: "We implement strict quality control measures at every project phase, use only certified materials, conduct continuous inspections, and employ experienced engineers who follow international best practices.",
  },
  {
    question: "What is your typical project timeline?",
    answer: "Project timelines vary based on scope and complexity. We have a 95% on-time completion rate. During the quotation phase, we provide realistic timelines based on detailed project assessments.",
  },
  {
    question: "Do you provide maintenance services after project completion?",
    answer: "Yes, we offer post-completion maintenance and support services. We stand behind our work and ensure that all projects continue to perform optimally after handover.",
  },
];

const FAQs = () => {
  return (
    <div className="min-h-screen">
      {/* HeaderNav Removed */}
      
      <section className="pt-32 pb-24 bg-gradient-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
            <h1 className="font-heading text-5xl md:text-6xl font-bold mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-xl text-primary-foreground/90">
              Find answers to common questions about KUMACON and our services
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Accordion type="single" collapsible className="w-full space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="border-2 border-border rounded-lg px-6 bg-card animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <AccordionTrigger className="text-left font-heading text-lg text-primary hover:text-accent">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed pt-2">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            <div className="mt-16 text-center bg-muted p-8 rounded-lg animate-fade-in">
              <h3 className="font-heading text-2xl font-bold text-primary mb-4">
                Still have questions?
              </h3>
              <p className="text-muted-foreground mb-6">
                Can't find the answer you're looking for? Contact our team and we'll be happy to help.
              </p>
              <a href="/contact">
                <button className="inline-flex items-center px-8 py-4 bg-gradient-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity shadow-lg">
                  Contact Us
                </button>
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default FAQs;