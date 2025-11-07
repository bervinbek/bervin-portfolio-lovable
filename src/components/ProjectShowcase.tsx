import { useState } from "react";

interface ProjectShowcaseProps {
  title: string;
  subtitle: string;
  description: string;
  mainImage: string;
  additionalImages: string[];
  index: number;
}

const ProjectShowcase = ({
  title,
  subtitle,
  description,
  mainImage,
  additionalImages,
  index,
}: ProjectShowcaseProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const isImageLeft = index % 2 === 0;

  return (
    <section className="min-h-screen grid lg:grid-cols-2 grid-cols-1">
      {/* Image Section */}
      <div
        className={`relative overflow-hidden bg-muted ${
          isImageLeft ? "lg:order-1" : "lg:order-2"
        }`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="h-full relative">
          {/* Main Image - slides up on hover */}
          <div
            className={`absolute inset-0 transition-transform duration-[800ms] ease-in-out ${
              isHovered ? "-translate-y-full" : "translate-y-0"
            }`}
          >
            <img
              src={mainImage}
              alt={title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Additional Images - revealed when main image slides up */}
          <div className="absolute inset-0 flex flex-col">
            {additionalImages.map((image, idx) => (
              <div key={idx} className="flex-1 relative overflow-hidden">
                <img
                  src={image}
                  alt={`${title} detail ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Text Section */}
      <div
        className={`flex items-center justify-center px-8 md:px-16 lg:px-24 py-16 lg:py-24 ${
          isImageLeft ? "lg:order-2" : "lg:order-1"
        }`}
      >
        <div className="max-w-xl space-y-6 animate-fade-in">
          <h2 className="text-secondary">{subtitle}</h2>
          <h1 className="text-primary">{title}</h1>
          <p className="text-muted-foreground leading-relaxed">{description}</p>
        </div>
      </div>
    </section>
  );
};

export default ProjectShowcase;
