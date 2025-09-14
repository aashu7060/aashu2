import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { 
  ShoppingCart, 
  Search, 
  Filter, 
  TrendingUp, 
  Package, 
  MapPin,
  Calendar,
  Star,
  Truck,
  Clock,
  CheckCircle,
  AlertCircle
} from "lucide-react";
import { useState } from "react";

export function BuyerDashboard() {
  const [activeTab, setActiveTab] = useState('marketplace');

  const availableProduce = [
    {
      id: 1,
      farmer: "Rajesh Patil",
      crop: "Grapes",
      quantity: "1000 kg",
      quality: "A Grade",
      pricePerKg: "₹55",
      location: "Nashik, Maharashtra", 
      harvestDate: "2024-03-15",
      rating: 4.8,
      deliveryTime: "2-3 days",
      certifications: ["Organic", "FPO Certified"]
    },
    {
      id: 2,
      farmer: "Priya Sharma",
      crop: "Tomatoes",
      quantity: "800 kg",
      quality: "A Grade",
      pricePerKg: "₹38",
      location: "Pune, Maharashtra",
      harvestDate: "2024-03-18",
      rating: 4.6,
      deliveryTime: "1-2 days",
      certifications: ["FPO Certified"]
    },
    {
      id: 3,
      farmer: "Amit Kumar",
      crop: "Onions",
      quantity: "2000 kg",
      quality: "B Grade",
      pricePerKg: "₹28",
      location: "Solapur, Maharashtra",
      harvestDate: "2024-03-20",
      rating: 4.5,
      deliveryTime: "3-4 days",
      certifications: ["Quality Assured"]
    }
  ];

  const myOrders = [
    {
      id: "ORD003",
      farmer: "Rajesh Patil",
      crop: "Grapes",
      quantity: "500 kg",
      totalAmount: "₹27,500",
      status: "Confirmed",
      orderDate: "2024-03-16",
      expectedDelivery: "2024-03-19"
    },
    {
      id: "ORD004",
      farmer: "Priya Sharma", 
      crop: "Tomatoes",
      quantity: "300 kg",
      totalAmount: "₹11,400",
      status: "In Transit",
      orderDate: "2024-03-14",
      expectedDelivery: "2024-03-16"
    }
  ];

  const suppliers = [
    {
      id: 1,
      name: "Rajesh Patil",
      location: "Nashik, Maharashtra",
      rating: 4.8,
      totalOrders: 45,
      specialization: ["Grapes", "Pomegranates"],
      reliability: "99%"
    },
    {
      id: 2,
      name: "Maharashtra FPO Collective",
      location: "Multiple Locations",
      rating: 4.7,
      totalOrders: 120,
      specialization: ["Mixed Vegetables", "Organic Produce"],
      reliability: "97%"
    }
  ];

  const analytics = {
    totalSpent: "₹8,45,000",
    thisMonth: "₹1,24,000", 
    avgOrderValue: "₹15,600",
    activeSuppliers: "12"
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl">Buyer Dashboard</h1>
          <p className="text-gray-600">Source fresh produce directly from farmers</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-700">
            <ShoppingCart className="h-4 w-4 mr-2" />
            Cart (3)
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="h-5 w-5 text-blue-600" />
              <span className="text-sm text-gray-600">Total Spent</span>
            </div>
            <div className="text-2xl">{analytics.totalSpent}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Package className="h-5 w-5 text-green-600" />
              <span className="text-sm text-gray-600">This Month</span>
            </div>
            <div className="text-2xl">{analytics.thisMonth}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <ShoppingCart className="h-5 w-5 text-purple-600" />
              <span className="text-sm text-gray-600">Avg Order Value</span>
            </div>
            <div className="text-2xl">{analytics.avgOrderValue}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Star className="h-5 w-5 text-yellow-600" />
              <span className="text-sm text-gray-600">Active Suppliers</span>
            </div>
            <div className="text-2xl">{analytics.activeSuppliers}</div>
          </CardContent>
        </Card>
      </div>

      {/* Search Bar */}
      <Card>
        <CardContent className="p-4">
          <div className="flex gap-4">
            <div className="flex-1">
              <Input 
                placeholder="Search for crops, farmers, or locations..." 
                className="w-full"
              />
            </div>
            <Select>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Crop Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Crops</SelectItem>
                <SelectItem value="fruits">Fruits</SelectItem>
                <SelectItem value="vegetables">Vegetables</SelectItem>
                <SelectItem value="grains">Grains</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                <SelectItem value="maharashtra">Maharashtra</SelectItem>
                <SelectItem value="gujarat">Gujarat</SelectItem>
                <SelectItem value="karnataka">Karnataka</SelectItem>
              </SelectContent>
            </Select>
            <Button>
              <Search className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Tab Navigation */}
      <div className="flex gap-2">
        {[
          { id: 'marketplace', label: 'Marketplace' },
          { id: 'orders', label: 'My Orders' },
          { id: 'suppliers', label: 'Suppliers' }
        ].map((tab) => (
          <Button
            key={tab.id}
            variant={activeTab === tab.id ? "default" : "outline"}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </Button>
        ))}
      </div>

      {/* Content based on active tab */}
      {activeTab === 'marketplace' && (
        <div className="grid gap-4">
          {availableProduce.map((item) => (
            <Card key={item.id}>
              <CardContent className="p-6">
                <div className="flex justify-between items-start">
                  <div className="flex gap-4">
                    <div className="w-20 h-20 bg-green-100 rounded-lg flex items-center justify-center">
                      <Package className="h-10 w-10 text-green-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-lg">{item.crop}</h3>
                        <Badge variant="secondary">{item.quality}</Badge>
                        {item.certifications.map((cert, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {cert}
                          </Badge>
                        ))}
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 mb-3">
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 text-yellow-500" />
                          <span>{item.farmer}</span>
                          <span>({item.rating})</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {item.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Package className="h-4 w-4" />
                          {item.quantity} available
                        </div>
                        <div className="flex items-center gap-1">
                          <Truck className="h-4 w-4" />
                          {item.deliveryTime}
                        </div>
                      </div>
                      
                      <p className="text-sm text-gray-600">
                        Harvest Date: {item.harvestDate}
                      </p>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-2xl mb-2">{item.pricePerKg}/kg</div>
                    <div className="text-sm text-gray-600 mb-4">
                      Min order: 100kg
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                      <Button size="sm" className="bg-green-600 hover:bg-green-700">
                        Add to Cart
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {activeTab === 'orders' && (
        <div className="space-y-4">
          {myOrders.map((order) => (
            <Card key={order.id}>
              <CardContent className="p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg mb-2">Order #{order.id}</h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">Farmer:</span> {order.farmer}
                      </div>
                      <div>
                        <span className="text-gray-600">Crop:</span> {order.crop}
                      </div>
                      <div>
                        <span className="text-gray-600">Quantity:</span> {order.quantity}
                      </div>
                      <div>
                        <span className="text-gray-600">Expected Delivery:</span> {order.expectedDelivery}
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-xl mb-2">{order.totalAmount}</div>
                    <Badge variant={order.status === 'Confirmed' ? 'default' : 'secondary'}>
                      {order.status === 'Confirmed' && <CheckCircle className="h-3 w-3 mr-1" />}
                      {order.status === 'In Transit' && <Truck className="h-3 w-3 mr-1" />}
                      {order.status}
                    </Badge>
                    <div className="mt-2">
                      <Button variant="outline" size="sm">
                        Track Order
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {activeTab === 'suppliers' && (
        <div className="grid gap-4">
          {suppliers.map((supplier) => (
            <Card key={supplier.id}>
              <CardContent className="p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg mb-2">{supplier.name}</h3>
                    <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 mb-3">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {supplier.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-yellow-500" />
                        {supplier.rating} rating
                      </div>
                      <div>
                        Total Orders: {supplier.totalOrders}
                      </div>
                      <div>
                        Reliability: {supplier.reliability}
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      {supplier.specialization.map((spec, idx) => (
                        <Badge key={idx} variant="outline">
                          {spec}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      View Profile
                    </Button>
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                      Contact
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}