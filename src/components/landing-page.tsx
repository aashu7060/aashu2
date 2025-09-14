import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { 
  ArrowRight, 
  Truck, 
  Shield, 
  TrendingUp, 
  Users, 
  Globe,
  CheckCircle,
  DollarSign,
  Clock,
  Target
} from "lucide-react";

interface LandingPageProps {
  onGetStarted: (userType: 'farmer' | 'buyer') => void;
}

export function LandingPage({ onGetStarted }: LandingPageProps) {
  const features = [
    {
      icon: Target,
      title: "AI-Powered Matching",
      description: "Smart algorithms match farmer supply with buyer demand in real-time"
    },
    {
      icon: Truck,
      title: "Cold Chain Logistics",
      description: "IoT-enabled cold storage and transport to maintain freshness"
    },
    {
      icon: Shield,
      title: "Secure Payments",
      description: "Escrow system ensures farmers get paid within 24-48 hours"
    },
    {
      icon: TrendingUp,
      title: "Price Analytics",
      description: "Data-driven insights for optimal pricing and crop planning"
    }
  ];

  const stats = [
    { label: "Active Farmers", value: "2,500+", icon: Users },
    { label: "Monthly Orders", value: "₹9Cr+", icon: DollarSign },
    { label: "Avg Payment Time", value: "36hrs", icon: Clock },
    { label: "Success Rate", value: "98%", icon: CheckCircle }
  ];

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <Card className="overflow-hidden">
        <div className="grid md:grid-cols-2 gap-6">
          <CardContent className="p-8">
            <Badge className="mb-4">🚀 Direct Farm-to-Market Platform</Badge>
            <h1 className="text-4xl mb-4 text-green-700">
              Connect Farmers Directly to Buyers
            </h1>
            <p className="text-lg text-gray-600 mb-6">
              Eliminate middlemen, ensure fair pricing, and deliver fresh produce 
              through our AI-powered B2B agricultural marketplace.
            </p>
            
            <div className="flex gap-4 mb-6">
              <Button 
                onClick={() => onGetStarted('farmer')}
                className="bg-green-600 hover:bg-green-700"
              >
                Join as Farmer <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button 
                variant="outline"
                onClick={() => onGetStarted('buyer')}
              >
                Join as Buyer
              </Button>
            </div>

            <div className="text-sm text-gray-500">
              ✓ 5% commission only • ✓ 24-48hr payments • ✓ Quality assured
            </div>
          </CardContent>
          
          <div className="relative h-64 md:h-auto">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1707721690544-781fe6ede937?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2ZWdldGFibGVzJTIwZnJlc2glMjBwcm9kdWNlJTIwbWFya2V0fGVufDF8fHx8MTc1NzgyMDcyNXww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Indian farmer with fresh produce"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </Card>

      {/* Stats Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-4 text-center">
              <stat.icon className="h-8 w-8 mx-auto mb-2 text-green-600" />
              <div className="text-2xl font-semibold">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* How It Works */}
      <Card>
        <CardHeader>
          <CardTitle>How AgriB2B Connect Works</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="mb-2">Farmers List Produce</h3>
              <p className="text-sm text-gray-600">
                Farmers upload crop details, quantity, and quality through our mobile app
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="mb-2">AI Matches Supply & Demand</h3>
              <p className="text-sm text-gray-600">
                Our platform connects farmers with institutional buyers in real-time
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="mb-2">Cold Chain Delivery</h3>
              <p className="text-sm text-gray-600">
                IoT-enabled logistics ensure fresh delivery from farm to buyer
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Features Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {features.map((feature, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="bg-green-100 p-3 rounded-lg">
                  <feature.icon className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <h3 className="mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Revenue Streams */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5" />
            Revenue Model
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 bg-green-50 rounded-lg">
              <h4 className="mb-2">Transaction Commission</h4>
              <p className="text-sm text-gray-600">2-8% per order</p>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg">
              <h4 className="mb-2">Logistics Margin</h4>
              <p className="text-sm text-gray-600">Cold chain transport</p>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg">
              <h4 className="mb-2">Premium Services</h4>
              <p className="text-sm text-gray-600">Analytics & Advisory</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}