import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { 
  Wheat, 
  ShoppingCart, 
  BarChart3, 
  Truck, 
  Bell,
  User,
  Home
} from "lucide-react";

interface NavigationProps {
  currentView: string;
  onViewChange: (view: string) => void;
  userType: 'farmer' | 'buyer' | 'admin' | null;
}

export function Navigation({ currentView, onViewChange, userType }: NavigationProps) {
  const navigationItems = [
    { id: 'home', label: 'Home', icon: Home, show: true },
    { id: 'farmer-dashboard', label: 'Farmer Dashboard', icon: Wheat, show: userType === 'farmer' || !userType },
    { id: 'buyer-dashboard', label: 'Buyer Dashboard', icon: ShoppingCart, show: userType === 'buyer' || !userType },
    { id: 'marketplace', label: 'Marketplace', icon: BarChart3, show: true },
    { id: 'logistics', label: 'Logistics', icon: Truck, show: true },
  ];

  return (
    <Card className="p-4 mb-6">
      <div className="flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Wheat className="h-6 w-6 text-green-600" />
            <h1 className="text-xl font-semibold text-green-700">AgriB2B Connect</h1>
          </div>
          
          <div className="flex gap-2">
            {navigationItems.filter(item => item.show).map((item) => (
              <Button
                key={item.id}
                variant={currentView === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => onViewChange(item.id)}
                className="flex items-center gap-1"
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="flex items-center gap-1">
            <Bell className="h-3 w-3" />
            3 alerts
          </Badge>
          <Button variant="outline" size="sm">
            <User className="h-4 w-4" />
            Profile
          </Button>
        </div>
      </div>
    </Card>
  );
}