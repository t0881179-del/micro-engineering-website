import { Card, CardContent } from "@/components/ui/card";
import { Award, Target, Users, Cog } from "lucide-react";
import facilityImage from "@assets/generated_images/About_us_facility_9f21aa6f.png";

export default function About() {
  const capabilities = [
    {
      icon: Cog,
      title: "Precision Machining",
      description: "Multi-axis CNC machining with tolerances up to ±0.001mm",
    },
    {
      icon: Award,
      title: "Quality Assurance",
      description: "ISO 9001 certified with comprehensive quality control",
    },
    {
      icon: Target,
      title: "Custom Solutions",
      description: "Tailored manufacturing solutions for unique requirements",
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Experienced engineers and machinists with deep expertise",
    },
  ];

  return (
    <div>
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">About Micro Engineering</h1>
              <p className="text-lg text-muted-foreground mb-6">
                Founded in 1998, Micro Engineering has been at the forefront of precision manufacturing and tool room services. Our commitment to quality, innovation, and customer satisfaction has made us a trusted partner for businesses across multiple industries.
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                With state-of-the-art facilities and a team of highly skilled professionals, we deliver exceptional results on every project, from simple components to complex assemblies.
              </p>
              <p className="text-lg text-muted-foreground">
                Our ISO 9001 certification and rigorous quality control processes ensure that every product meets the highest standards of precision and reliability.
              </p>
            </div>
            <div className="aspect-[4/3] overflow-hidden rounded-md">
              <img
                src={facilityImage}
                alt="Micro Engineering facility"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="mb-20">
            <h2 className="text-3xl md:text-4xl font-semibold mb-12 text-center">Our Capabilities</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {capabilities.map((capability, index) => (
                <Card key={index} data-testid={`card-capability-${index}`}>
                  <CardContent className="p-6 text-center">
                    <div className="h-12 w-12 bg-primary/10 rounded-md flex items-center justify-center mx-auto mb-4">
                      <capability.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold mb-2">{capability.title}</h3>
                    <p className="text-sm text-muted-foreground">{capability.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="bg-card rounded-md p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-semibold mb-8 text-center">
              Certifications & Awards
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="h-20 w-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-10 w-10 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">ISO 9001:2015</h3>
                <p className="text-sm text-muted-foreground">Quality Management System</p>
              </div>
              <div>
                <div className="h-20 w-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-10 w-10 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">AS9100</h3>
                <p className="text-sm text-muted-foreground">Aerospace Quality Standards</p>
              </div>
              <div>
                <div className="h-20 w-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-10 w-10 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Excellence Award</h3>
                <p className="text-sm text-muted-foreground">Industry Recognition 2023</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
