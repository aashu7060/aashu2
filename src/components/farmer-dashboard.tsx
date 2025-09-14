import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { 
  Plus, 
  TrendingUp, 
  DollarSign, 
  Package, 
  Calendar,
  MapPin,
  Thermometer,
  CheckCircle,
  Clock,
  AlertCircle
} from "lucide-react";
import { useState } from "react";

export function FarmerDashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  const crops = [
    {
      id: 1,
      name: "Grapes",
      quantity: "1000 kg",
      quality: "A Grade",
      pricePerKg: "₹55",
      harvestDate: "2024-03-15",
      status: "Listed",
      location: "Nashik, Maharashtra",
      temperature: "4°C"
    },
    {
      id: 2,
      name: "Tomatoes",
      quantity: "500 kg",
      quality: "B Grade", 
      pricePerKg: "₹32",
      harvestDate: "2024-03-18",
      status: "Sold",
      location: "Nashik, Maharashtra",
      temperature: "6°C"
    }
  ];

  const orders = [
    {
      id: "ORD001",
      buyer: "Reliance Fresh",
      crop: "Grapes",
      quantity: "800 kg",
      totalAmount: "₹44,000",
      status: "In Transit",
      orderDate: "2024-03-16"
    },
    {
      id: "ORD002", 
      buyer: "BigBasket",
      crop: "Tomatoes",
      quantity: "300 kg",
      totalAmount: "₹9,600",
      status: "Delivered",
      orderDate: "2024-03-14"
    }
  ];

  const analytics = {
    totalEarnings: "₹1,24,000",
    thisMonth: "₹53,600",
    avgPricePerKg: "₹43",
    successRate: "98%"
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl">Farmer Dashboard</h1>
          <p className="text-gray-600">Manage your crops and track earnings</p>
        </div>
        <Button className="bg-green-600 hover:bg-green-700">
          <Plus className="h-4 w-4 mr-2" />
          List New Crop
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="h-5 w-5 text-green-600" />
              <span className="text-sm text-gray-600">Total Earnings</span>
            </div>
            <div className="text-2xl">{analytics.totalEarnings}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="h-5 w-5 text-blue-600" />
              <span className="text-sm text-gray-600">This Month</span>
            </div>
            <div className="text-2xl">{analytics.thisMonth}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Package className="h-5 w-5 text-purple-600" />
              <span className="text-sm text-gray-600">Avg Price/Kg</span>
            </div>
            <div className="text-2xl">{analytics.avgPricePerKg}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <span className="text-sm text-gray-600">Success Rate</span>
            </div>
            <div className="text-2xl">{analytics.successRate}</div>
          </CardContent>
        </Card>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-2">
        {[
          { id: 'overview', label: 'My Crops' },
          { id: 'orders', label: 'Orders' },
          { id: 'add-crop', label: 'Add New Crop' }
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
      {activeTab === 'overview' && (
        <div className="grid gap-4">
          {crops.map((crop) => (
            <Card key={crop.id}>
              <CardContent className="p-6">
                <div className="flex justify-between items-start">
                  <div className="flex gap-4">
                    <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center">
                      <Package className="h-8 w-8 text-green-600" />
                    </div>
                    <div>
                      <h3 className="text-lg mb-1">{crop.name}</h3>
                      <div className="flex gap-4 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <Package className="h-4 w-4" />
                          {crop.quantity}
                        </span>
                        <span className="flex items-center gap-1">
                          <DollarSign className="h-4 w-4" />
                          {crop.pricePerKg}/kg
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {crop.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Thermometer className="h-4 w-4" />
                          {crop.temperature}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <Badge variant={crop.status === 'Listed' ? 'default' : 'secondary'}>
                      {crop.status}
                    </Badge>
                    <p className="text-sm text-gray-600 mt-1">Quality: {crop.quality}</p>
                    <p className="text-sm text-gray-600">Harvest: {crop.harvestDate}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {activeTab === 'orders' && (
        <div className="space-y-4">
          {orders.map((order) => (
            <Card key={order.id}>
              <CardContent className="p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg mb-2">Order #{order.id}</h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">Buyer:</span> {order.buyer}
                      </div>
                      <div>
                        <span className="text-gray-600">Crop:</span> {order.crop}
                      </div>
                      <div>
                        <span className="text-gray-600">Quantity:</span> {order.quantity}
                      </div>
                      <div>
                        <span className="text-gray-600">Order Date:</span> {order.orderDate}
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-xl mb-2">{order.totalAmount}</div>
                    <Badge variant={order.status === 'Delivered' ? 'default' : 'secondary'}>
                      {order.status === 'In Transit' && <Clock className="h-3 w-3 mr-1" />}
                      {order.status === 'Delivered' && <CheckCircle className="h-3 w-3 mr-1" />}
                      {order.status}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {activeTab === 'add-crop' && (
        <Card>
          <CardHeader>
            <CardTitle>List New Crop</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="crop-name">Crop Name</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select crop" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="grapes">Grapes</SelectItem>
                    <SelectItem value="tomatoes">Tomatoes</SelectItem>
                    <SelectItem value="onions">Onions</SelectItem>
                    <SelectItem value="potatoes">Potatoes</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="quantity">Quantity (kg)</Label>
                <Input id="quantity" type="number" placeholder="Enter quantity" />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="quality">Quality Grade</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select quality" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="a">A Grade (Premium)</SelectItem>
                    <SelectItem value="b">B Grade (Standard)</SelectItem>
                    <SelectItem value="c">C Grade (Basic)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="price">Price per Kg (₹)</Label>
                <Input id="price" type="number" placeholder="Enter price" />
              </div>
            </div>
            
            <div>
              <Label htmlFor="harvest-date">Harvest Date</Label>
              <Input id="harvest-date" type="date" />
            </div>
            
            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" placeholder="Add details about farming practices, certifications, etc." />
            </div>
            
            <Button className="w-full bg-green-600 hover:bg-green-700">
              List Crop for Sale
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}