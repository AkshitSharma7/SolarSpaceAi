import React from 'react';
import { Link } from 'react-router-dom';
import { Sun } from 'lucide-react';
import Button from '../common/Button';

const Header: React.FC = () => {
  // We'll show a simple dark header everywhere.
  
  return (
    <header className="sticky top-0 z-50 bg-[#111111]/80 backdrop-blur-md border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 text-white hover:text-solar-400 transition-colors shrink-0">
            <Sun className="w-5 h-5 sm:w-6 sm:h-6 text-solar-500" />
            <span className="font-bold text-lg sm:text-xl tracking-tight hidden sm:block">SolarSpace AI</span>
          </Link>

          {/* Right side buttons */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            <Link to="/">
              <Button variant="outline" className="border-gray-700 text-gray-300 hover:text-white px-3 py-1.5 sm:px-4 sm:py-2 text-sm">
                Home
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button variant="primary" className="px-3 py-1.5 sm:px-4 sm:py-2 text-sm">
                Dashboard
              </Button>
            </Link>
          </div>

        </div>
      </div>
    </header>
  );
};

export default Header;
