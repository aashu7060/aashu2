import { useState } from 'react';
import { Navigation } from './components/navigation';
import { LandingPage } from './components/landing-page';
import { FarmerDashboard } from './components/farmer-dashboard';
import { BuyerDashboard } from './components/buyer-dashboard';
import { Marketplace } from './components/marketplace';
import { Logistics } from './components/logistics';

export default function App() {
  const [currentView, setCurrentView] = useState('home');
  const [userType, setUserType] = useState<'farmer' | 'buyer' | 'admin' | null>(null);

  const handleGetStarted = (type: 'farmer' | 'buyer') => {
    setUserType(type);
    if (type === 'farmer') {
      setCurrentView('farmer-dashboard');
    } else {
      setCurrentView('buyer-dashboard');
    }
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'home':
        return <LandingPage onGetStarted={handleGetStarted} />;
      case 'farmer-dashboard':
        return <FarmerDashboard />;
      case 'buyer-dashboard':
        return <BuyerDashboard />;
      case 'marketplace':
        return <Marketplace />;
      case 'logistics':
        return <Logistics />;
      default:
        return <LandingPage onGetStarted={handleGetStarted} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto">
        <Navigation 
          currentView={currentView}
          onViewChange={setCurrentView}
          userType={userType}
        />
        {renderCurrentView()}
      </div>
    </div>
  );
}