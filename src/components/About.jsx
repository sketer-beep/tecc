
import { Button } from "@/components/ui/button";
import { Target, Eye, Award } from "lucide-react";

const About = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-green-50">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                About Our <span className="text-blue-600">Mission</span>
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">
                We are a global initiative dedicated to creating sustainable change and 
                empowering communities worldwide. Through innovative programs and collaborative 
                partnerships, we address critical challenges facing our world today.
              </p>
              <Button 
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Read Our Story
              </Button>
            </div>
          </div>
          
          {/* Values Cards */}
          <div className="space-y-6">
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                  <Target className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Our Mission</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                To create lasting positive impact by empowering communities, protecting our environment, 
                and fostering innovation for a sustainable future.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                  <Eye className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Our Vision</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                A world where every community has the tools, resources, and opportunities 
                to thrive while preserving our planet for future generations.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-4">
                  <Award className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Our Values</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Integrity, collaboration, innovation, and sustainability guide every decision 
                we make and every project we undertake.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
