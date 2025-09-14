import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { 
  TrendingUp, 
  TrendingDown,
  BarChart3, 
  Activity,
  DollarSign,
  Package,
  Zap,
  Target,
  Clock,
  MapPin,
  Star
} from "lucide-react";

export function Marketplace() {
  const priceData = [
    { crop: "Grapes", currentPrice: "₹55/kg", change: "+8%", trend: "up", volume: "12,500 kg" },
    { crop: "Tomatoes", currentPrice: "₹38/kg", change: "-3%", trend: "down", volume: "8,900 kg" },
    { crop: "Onions", currentPrice: "₹28/kg", change: "+12%", trend: "up", volume: "15,600 kg" },
    { crop: "Potatoes", currentPrice: "₹22/kg", change: "+5%", trend: "up", volume: "18,200 kg" }
  ];

  const aiMatches = [
    {
      id: 1,
      farmer: "Rajesh Patil",
      buyer: "Reliance Fresh", 
      crop: "Grapes",
      quantity: "800 kg",
      matchScore: 95,
      priceAgreement: "₹55/kg",
      deliveryDate: "Mar 19, 2024",
      status: "Negotiating"
    },
    {
      id: 2,
      farmer: "Priya Sharma",
      buyer: "BigBasket",
      crop: "Tomatoes", 
      quantity: "500 kg",
      matchScore: 89,
      priceAgreement: "₹38/kg",
      deliveryDate: "Mar 17, 2024",
      status: "Confirmed"
    },
    {
      id: 3,
      farmer: "Amit Kumar",
      buyer: "Zomato Supply",
      crop: "Onions",
      quantity: "1000 kg", 
      matchScore: 87,
      priceAgreement: "₹28/kg",
      deliveryDate: "Mar 22, 2024",
      status: "Pending"
    }
  ];

  const logisticsUpdates = [
    {
      orderId: "ORD001",
      route: "Nashik → Mumbai",
      status: "In Transit",
      temperature: "4°C",
      estimatedArrival: "2 hours",
      progress: 75
    },
    {
      orderId: "ORD002", 
      route: "Pune → Bangalore",
      status: "Loading",
      temperature: "6°C",
      estimatedArrival: "Starting soon",
      progress: 25
    }
  ];

  const marketInsights = [
    {
      title: "Demand Surge",
      description: "Tomato prices expected to rise 15% due to festival season",
      impact: "High",
      timeframe: "Next 7 days"
    },
    {
      title: "Weather Alert",
      description: "Heavy rains predicted in Maharashtra - prepare cold storage",
      impact: "Medium", 
      timeframe: "Next 3 days"
    },
    {
      title: "Export Opportunity",
      description: "Premium grapes in high demand in Middle East markets",
      impact: "High",
      timeframe: "Next 30 days"
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl">AI-Powered Marketplace</h1>
          <p className="text-gray-600">Real-time matching, pricing, and logistics intelligence</p>
        </div>
        <div className="flex gap-2">
          <Badge className="bg-green-100 text-green-700">
            <Activity className="h-3 w-3 mr-1" />
            Live Market
          </Badge>
          <Badge className="bg-blue-100 text-blue-700">
            <Zap className="h-3 w-3 mr-1" />
            AI Active
          </Badge>
        </div>
      </div>

      {/* Market Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <BarChart3 className="h-5 w-5 text-blue-600" />
              <span className="text-sm text-gray-600">Active Listings</span>
            </div>
            <div className="text-2xl">1,247</div>
            <div className="text-sm text-green-600">+23 today</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Target className="h-5 w-5 text-green-600" />
              <span className="text-sm text-gray-600">AI Matches</span>
            </div>
            <div className="text-2xl">89</div>
            <div className="text-sm text-green-600">+12 today</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="h-5 w-5 text-purple-600" />
              <span className="text-sm text-gray-600">Volume Today</span>
            </div>
            <div className="text-2xl">₹45L</div>
            <div className="text-sm text-green-600">+8% vs yesterday</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="h-5 w-5 text-orange-600" />
              <span className="text-sm text-gray-600">Avg Match Time</span>
            </div>
            <div className="text-2xl">4.2hrs</div>
            <div className="text-sm text-green-600">-1.2hrs improved</div>
          </CardContent>
        </Card>
      </div>

      {/* Price Trends */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Live Price Trends
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {priceData.map((item, index) => (
              <div key={index} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                <div>
                  <h4 className="font-medium">{item.crop}</h4>
                  <p className="text-2xl">{item.currentPrice}</p>
                  <p className="text-sm text-gray-600">Volume: {item.volume}</p>
                </div>
                <div className="text-right">
                  <div className={`flex items-center gap-1 ${
                    item.trend === 'up' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {item.trend === 'up' ? (
                      <TrendingUp className="h-4 w-4" />
                    ) : (
                      <TrendingDown className="h-4 w-4" />
                    )}
                    {item.change}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* AI Matches */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            AI-Powered Matches
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {aiMatches.map((match) => (
              <div key={match.id} className="border rounded-lg p-4">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-medium mb-1">
                      {match.farmer} → {match.buyer}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {match.crop} • {match.quantity} • {match.priceAgreement}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-600 mb-1">Match Score</div>
                    <div className="text-lg font-semibold text-green-600">
                      {match.matchScore}%
                    </div>
                  </div>
                </div>
                
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {match.deliveryDate}
                    </span>
                    <Badge 
                      variant={match.status === 'Confirmed' ? 'default' : 'secondary'}
                    >
                      {match.status}
                    </Badge>
                  </div>
                  <Button size="sm" variant="outline">
                    View Details
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Logistics & Market Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Logistics Tracking */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5" />
              Live Logistics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {logisticsUpdates.map((update, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <h4 className="font-medium">Order {update.orderId}</h4>
                    <Badge variant="outline">{update.status}</Badge>
                  </div>
                  <p className="text-sm text-gray-600">{update.route}</p>
                  <div className="flex justify-between text-sm">
                    <span>Temperature: {update.temperature}</span>
                    <span>ETA: {update.estimatedArrival}</span>
                  </div>
                  <Progress value={update.progress} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Market Insights */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Market Insights
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {marketInsights.map((insight, index) => (
                <div key={index} className="border-l-4 border-blue-500 pl-4">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-medium">{insight.title}</h4>
                    <Badge 
                      variant={insight.impact === 'High' ? 'destructive' : 'secondary'}
                    >
                      {insight.impact}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{insight.description}</p>
                  <p className="text-xs text-gray-500">{insight.timeframe}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}