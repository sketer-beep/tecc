
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Leaf, Users, GraduationCap, Heart, Globe, Lightbulb } from "lucide-react";

const initiatives = [
  {
    icon: Leaf,
    title: "Environmental Sustainability",
    description: "Protecting our planet through renewable energy projects, reforestation, and sustainable practices.",
    impact: "15K trees planted",
    color: "green",
    badge: "Active"
  },
  {
    icon: Users,
    title: "Community Development",
    description: "Empowering local communities with resources, training, and infrastructure development.",
    impact: "30 communities served",
    color: "blue",
    badge: "Ongoing"
  },
  {
    icon: GraduationCap,
    title: "Education Access",
    description: "Providing quality education and learning opportunities to underserved populations worldwide.",
    impact: "5K students supported",
    color: "purple",
    badge: "Expanding"
  },
  {
    icon: Heart,
    title: "Healthcare Initiative",
    description: "Improving healthcare access and promoting wellness in rural and urban communities.",
    impact: "10K people treated",
    color: "red",
    badge: "Critical"
  },
  {
    icon: Globe,
    title: "Digital Inclusion",
    description: "Bridging the digital divide by providing technology access and digital literacy training.",
    impact: "20 digital centers",
    color: "indigo",
    badge: "Growing"
  },
  {
    icon: Lightbulb,
    title: "Innovation Hub",
    description: "Supporting entrepreneurs and innovators in developing solutions for social challenges.",
    impact: "50 startups launched",
    color: "orange",
    badge: "New"
  }
];

const Initiatives = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our <span className="text-blue-600">Initiatives</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover the diverse range of programs and projects we're leading to create 
            positive change across the globe.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {initiatives.map((initiative, index) => {
            const IconComponent = initiative.icon;
            return (
              <Card 
                key={index} 
                className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg bg-gradient-to-br from-white to-gray-50"
              >
                <CardHeader className="text-center pb-4">
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-${initiative.color}-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className={`w-8 h-8 text-${initiative.color}-600`} />
                  </div>
                  <div className="flex justify-between items-start mb-2">
                    <CardTitle className="text-xl font-bold text-gray-900 text-left flex-1">
                      {initiative.title}
                    </CardTitle>
                    <Badge 
                      variant="secondary" 
                      className={`bg-${initiative.color}-100 text-${initiative.color}-700 border-${initiative.color}-200`}
                    >
                      {initiative.badge}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {initiative.description}
                  </p>
                  <div className={`text-${initiative.color}-600 font-semibold text-lg`}>
                    {initiative.impact}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Initiatives;
