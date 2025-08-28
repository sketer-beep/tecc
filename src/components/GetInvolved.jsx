
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HandHeart, DollarSign, Users, MessageSquare } from "lucide-react";

const ways = [
  {
    icon: HandHeart,
    title: "Volunteer",
    description: "Join our team of dedicated volunteers and make a direct impact in your community.",
    action: "Start Volunteering",
    color: "blue"
  },
  {
    icon: DollarSign,
    title: "Donate",
    description: "Support our initiatives with a financial contribution to help us reach more communities.",
    action: "Make a Donation",
    color: "green"
  },
  {
    icon: Users,
    title: "Partner",
    description: "Collaborate with us as an organization to amplify our collective impact.",
    action: "Become a Partner",
    color: "purple"
  },
  {
    icon: MessageSquare,
    title: "Advocate",
    description: "Spread awareness about our cause and help us reach more people who can make a difference.",
    action: "Share Our Story",
    color: "orange"
  }
];

const GetInvolved = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Get <span className="text-blue-600">Involved</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            There are many ways you can join our mission and help create positive change. 
            Choose the path that resonates with you and start making a difference today.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {ways.map((way, index) => {
            const IconComponent = way.icon;
            return (
              <Card 
                key={index} 
                className="group text-center hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg"
              >
                <CardHeader className="pb-4">
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-${way.color}-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className={`w-8 h-8 text-${way.color}-600`} />
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-900">
                    {way.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {way.description}
                  </p>
                  <Button 
                    className={`w-full bg-${way.color}-600 hover:bg-${way.color}-700 text-white font-semibold rounded-xl transition-all duration-300`}
                  >
                    {way.action}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
        
        {/* Newsletter Signup */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-green-600 rounded-3xl p-8 md:p-12 text-center text-white">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">Stay Connected</h3>
          <p className="text-xl mb-8 opacity-90">
            Subscribe to our newsletter for updates on our latest initiatives and impact stories.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-xl text-gray-900 border-0 focus:ring-4 focus:ring-white/20 outline-none"
            />
            <Button 
              className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 font-semibold rounded-xl transition-all duration-300"
            >
              Subscribe
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GetInvolved;
