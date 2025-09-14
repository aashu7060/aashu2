import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { 
  Truck, 
  MapPin, 
  Thermometer,
  Clock,
  Package,
  CheckCircle,
  AlertTriangle,
  Navigation,
  Zap,
  BarChart3
} from "lucide-react";

export function Logistics() {
  const activeShipments = [
    {
      id: "SHIP001",
      orderId: "ORD001",
      farmer: "Rajesh Patil",
      buyer: "Reliance Fresh",
      crop: "Grapes",
      quantity: "800 kg",
      route: "Nashik → Mumbai",
      currentLocation: "Thane",
      temperature: "4°C",
      humidity: "85%",
      progress: 75,
      estimatedArrival: "2 hours",
      status: "On Time",
      driver: "Suresh Kumar",
      vehicleNumber: "MH-15-AB-1234"
    },
    {
      id: "SHIP002", 
      orderId: "ORD002",
      farmer: "Priya Sharma",
      buyer: "BigBasket",
      crop: "Tomatoes",
      quantity: "500 kg", 
      route: "Pune → Bangalore",
      currentLocation: "Satara",
      temperature: "6°C",
      humidity: "80%",
      progress: 45,
      estimatedArrival: "8 hours",
      status: "On Time",
      driver: "Ravi Patel",
      vehicleNumber: "MH-12-CD-5678"
    },
    {
      id: "SHIP003",
      orderId: "ORD003",
      farmer: "Amit Kumar", 
      buyer: "Zomato Supply",
      crop: "Onions",
      quantity: "1000 kg",
      route: "Solapur → Hyderabad",
      currentLocation: "Gulbarga",
      temperature: "8°C",
      humidity: "75%",
      progress: 60,
      estimatedArrival: "5 hours",
      status: "Delayed",
      driver: "Mahesh Singh",
      vehicleNumber: "KA-09-EF-9012"
    }
  ];

  const coldStorageCenters = [
    {
      id: 1,
      name: "Nashik Cold Storage Hub",
      location: "Nashik, Maharashtra",
      capacity: "5000 kg",
      currentStock: "3200 kg",
      utilization: 64,
      temperature: "2-4°C",
      crops: ["Grapes", "Pomegranates"],
      status: "Operational"
    },
    {
      id: 2,
      name: "Pune Logistics Center", 
      location: "Pune, Maharashtra",
      capacity: "8000 kg",
      currentStock: "6100 kg",
      utilization: 76,
      temperature: "4-6°C",
      crops: ["Tomatoes", "Leafy Greens"],
      status: "Operational"
    },
    {
      id: 3,
      name: "Solapur Collection Point",
      location: "Solapur, Maharashtra", 
      capacity: "3000 kg",
      currentStock: "2800 kg",
      utilization: 93,
      temperature: "6-8°C",
      crops: ["Onions", "Potatoes"],
      status: "Near Capacity"
    }
  ];

  const logisticsStats = {
    totalShipments: "156",
    onTimeDelivery: "96.8%",
    avgTemperature: "5.2°C",
    totalDistance: "12,450 km"
  };

  const alerts = [
    {
      type: "warning",
      message: "SHIP003 delayed by 45 minutes due to traffic",
      time: "5 mins ago"
    },
    {
      type: "info", 
      message: "Cold storage at Pune reaching 80% capacity",
      time: "15 mins ago"
    },
    {
      type: "success",
      message: "SHIP001 temperature maintained perfectly",
      time: "1 hour ago"
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl">Cold Chain Logistics</h1>
          <p className="text-gray-600">Real-time tracking and IoT monitoring</p>
        </div>
        <div className="flex gap-2">
          <Badge className="bg-green-100 text-green-700">
            <Zap className="h-3 w-3 mr-1" />
            IoT Active
          </Badge>
          <Button className="bg-blue-600 hover:bg-blue-700">
            <Navigation className="h-4 w-4 mr-2" />
            Route Optimizer
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Truck className="h-5 w-5 text-blue-600" />
              <span className="text-sm text-gray-600">Active Shipments</span>
            </div>
            <div className="text-2xl">{logisticsStats.totalShipments}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <span className="text-sm text-gray-600">On-Time Delivery</span>
            </div>
            <div className="text-2xl">{logisticsStats.onTimeDelivery}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Thermometer className="h-5 w-5 text-purple-600" />
              <span className="text-sm text-gray-600">Avg Temperature</span>
            </div>
            <div className="text-2xl">{logisticsStats.avgTemperature}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <BarChart3 className="h-5 w-5 text-orange-600" />
              <span className="text-sm text-gray-600">Total Distance</span>
            </div>
            <div className="text-2xl">{logisticsStats.totalDistance}</div>
          </CardContent>
        </Card>
      </div>

      {/* Alerts */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            System Alerts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {alerts.map((alert, index) => (
              <div key={index} className={`flex items-start gap-3 p-3 rounded-lg ${
                alert.type === 'warning' ? 'bg-yellow-50 border-l-4 border-yellow-400' :
                alert.type === 'info' ? 'bg-blue-50 border-l-4 border-blue-400' :
                'bg-green-50 border-l-4 border-green-400'
              }`}>
                <div className="flex-1">
                  <p className="text-sm">{alert.message}</p>
                  <p className="text-xs text-gray-500 mt-1">{alert.time}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Active Shipments */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Truck className="h-5 w-5" />
            Active Shipments
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {activeShipments.map((shipment) => (
              <div key={shipment.id} className="border rounded-lg p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-lg font-medium mb-1">
                      Shipment {shipment.id}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {shipment.farmer} → {shipment.buyer}
                    </p>
                    <p className="text-sm text-gray-600">
                      {shipment.crop} • {shipment.quantity}
                    </p>
                  </div>
                  <Badge 
                    variant={shipment.status === 'On Time' ? 'default' : 'destructive'}
                  >
                    {shipment.status}
                  </Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="h-4 w-4" />
                      <span className="font-medium">Route:</span>
                    </div>
                    <p className="text-sm text-gray-600">{shipment.route}</p>
                    <p className="text-sm">Current: {shipment.currentLocation}</p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <Thermometer className="h-4 w-4" />
                      <span className="font-medium">Conditions:</span>
                    </div>
                    <p className="text-sm">Temperature: {shipment.temperature}</p>
                    <p className="text-sm">Humidity: {shipment.humidity}</p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="h-4 w-4" />
                      <span className="font-medium">Delivery:</span>
                    </div>
                    <p className="text-sm">ETA: {shipment.estimatedArrival}</p>
                    <p className="text-sm">Driver: {shipment.driver}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progress</span>
                    <span>{shipment.progress}%</span>
                  </div>
                  <Progress value={shipment.progress} className="h-2" />
                </div>

                <div className="flex gap-2 mt-4">
                  <Button variant="outline" size="sm">
                    Track Live
                  </Button>
                  <Button variant="outline" size="sm">
                    Contact Driver
                  </Button>
                  <Button variant="outline" size="sm">
                    Download POD
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Cold Storage Centers */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="h-5 w-5" />
            Cold Storage Centers
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {coldStorageCenters.map((center) => (
              <div key={center.id} className="border rounded-lg p-4">
                <div className="flex justify-between items-start mb-3">
                  <h4 className="font-medium">{center.name}</h4>
                  <Badge 
                    variant={center.status === 'Operational' ? 'default' : 'destructive'}
                  >
                    {center.status}
                  </Badge>
                </div>

                <div className="space-y-2 text-sm text-gray-600 mb-4">
                  <div className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {center.location}
                  </div>
                  <div className="flex items-center gap-1">
                    <Thermometer className="h-3 w-3" />
                    {center.temperature}
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span>Capacity Utilization</span>
                    <span>{center.utilization}%</span>
                  </div>
                  <Progress value={center.utilization} className="h-2" />
                  <p className="text-xs text-gray-500">
                    {center.currentStock} / {center.capacity}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1">
                  {center.crops.map((crop, idx) => (
                    <Badge key={idx} variant="outline" className="text-xs">
                      {crop}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Map Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Navigation className="h-5 w-5" />
            Live Tracking Map
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative h-64 bg-gray-100 rounded-lg flex items-center justify-center">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1726776230751-183496c51f00?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb2dpc3RpY3MlMjB0cnVjayUyMHRyYW5zcG9ydCUyMHdhcmVob3VzZXxlbnwxfHx8fDE3NTc4MjA3Mjd8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Logistics and transportation"
              className="w-full h-full object-cover rounded-lg opacity-60"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center p-6 bg-white bg-opacity-90 rounded-lg">
                <Navigation className="h-12 w-12 mx-auto mb-4 text-blue-600" />
                <h3 className="text-lg font-medium mb-2">Interactive Map</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Real-time tracking of all shipments, routes, and storage centers
                </p>
                <Button>Launch Map View</Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}