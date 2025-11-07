import ProjectShowcase from "@/components/ProjectShowcase";
import Navbar from "@/components/Navbar";

// Import project images
import chairMain from "@/assets/project-chair-main.jpg";
import chairDetail1 from "@/assets/project-chair-detail-1.jpg";
import chairDetail2 from "@/assets/project-chair-detail-2.jpg";

import lampMain from "@/assets/project-lamp-main.jpg";
import lampDetail1 from "@/assets/project-lamp-detail-1.jpg";
import lampDetail2 from "@/assets/project-lamp-detail-2.jpg";

import coffeeMain from "@/assets/project-coffee-main.jpg";
import coffeeDetail1 from "@/assets/project-coffee-detail-1.jpg";
import coffeeDetail2 from "@/assets/project-coffee-detail-2.jpg";

const projects = [
  {
    title: "Ergonomic Task Chair",
    subtitle: "Seating Design",
    description:
      "A minimalist approach to workplace seating, combining natural materials with precision engineering. The chair features an adaptive lumbar support system and sustainably sourced hardwood construction, designed for 8+ hour comfort without compromising aesthetic integrity.",
    mainImage: chairMain,
    additionalImages: [chairDetail1, chairDetail2],
  },
  {
    title: "Articulating Desk Lamp",
    subtitle: "Lighting Solutions",
    description:
      "Precision-engineered task lighting with a focus on adjustability and longevity. Features a custom-designed friction hinge system allowing infinite positioning, paired with warm-spectrum LED technology and a 50,000-hour lifespan. Aluminum construction with brushed finish.",
    mainImage: lampMain,
    additionalImages: [lampDetail1, lampDetail2],
  },
  {
    title: "Precision Coffee Brewer",
    subtitle: "Kitchen Appliances",
    description:
      "Redefining the morning ritual through thoughtful material choices and refined proportions. This pour-over system achieves optimal extraction through precise temperature control and a unique geometric dripper design. Stainless steel and ceramic construction.",
    mainImage: coffeeMain,
    additionalImages: [coffeeDetail1, coffeeDetail2],
  },
];

const Index = () => {
  return (
    <main className="w-full">
      <Navbar />
      {/* Hero Section */}
      <header className="min-h-screen flex items-center justify-center px-8 py-24 pt-32 border-b border-border">
        <div className="max-w-4xl text-center space-y-8 animate-fade-in">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-tighter">
            Industrial Design
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
            Exploring the intersection of form, function, and material honesty through
            contemporary product design.
          </p>
        </div>
      </header>

      {/* Project Showcases */}
      {projects.map((project, index) => (
        <ProjectShowcase key={index} {...project} index={index} />
      ))}

      {/* Footer */}
      <footer className="border-t border-border py-12 px-8 text-center">
        <p className="text-sm text-muted-foreground">
          © 2025 Industrial Design Portfolio. All rights reserved.
        </p>
      </footer>
    </main>
  );
};

export default Index;
