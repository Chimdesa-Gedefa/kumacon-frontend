import Footer from "@/components/Footer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import bridgeImage from "@/assets/project-bridge.jpg";
import buildingImage from "@/assets/project-building.jpg";
import roadImage from "@/assets/project-road.jpg";
import waterImage from "@/assets/project-water.jpg";
import drainageImage from "@/assets/project-drainage.jpg";
import teamImage from "@/assets/team-engineers.jpg";

const galleries = {
  buildings: [buildingImage, buildingImage, buildingImage],
  bridges: [bridgeImage, bridgeImage, bridgeImage],
  roads: [roadImage, roadImage, roadImage],
  water: [waterImage, waterImage, waterImage],
  drainage: [drainageImage, drainageImage, drainageImage],
  team: [teamImage, teamImage, teamImage],
};

const Galleries = () => {
  return (
    <div className="min-h-screen">
      {/* HeaderNav Removed */}
      
      <section className="pt-32 pb-24 bg-gradient-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
            <h1 className="font-heading text-5xl md:text-6xl font-bold mb-6">
              Project Galleries
            </h1>
            <p className="text-xl text-primary-foreground/90">
              Explore our portfolio of completed projects and team activities
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <Tabs defaultValue="buildings" className="w-full">
              <TabsList className="grid w-full grid-cols-2 md:grid-cols-6 mb-12 bg-muted">
                <TabsTrigger value="buildings">Buildings</TabsTrigger>
                <TabsTrigger value="bridges">Bridges</TabsTrigger>
                <TabsTrigger value="roads">Roads</TabsTrigger>
                <TabsTrigger value="water">Water Works</TabsTrigger>
                <TabsTrigger value="drainage">Drainage</TabsTrigger>
                <TabsTrigger value="team">Team</TabsTrigger>
              </TabsList>

              {Object.entries(galleries).map(([category, images]) => (
                <TabsContent key={category} value={category}>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {images.map((image, index) => (
                      <div
                        key={index}
                        className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 animate-fade-in-up"
                        style={{ animationDelay: `${index * 0.1}s` }}
                      >
                        <img
                          src={image}
                          alt={`${category} project ${index + 1}`}
                          className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                          <div className="text-primary-foreground">
                            <h3 className="font-heading text-xl font-bold mb-2">
                              Project {index + 1}
                            </h3>
                            <p className="text-sm text-primary-foreground/90">
                              Click to view details
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Galleries;