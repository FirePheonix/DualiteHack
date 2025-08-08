import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="fixed top-4 left-4 right-4 z-50">
      <div className="bg-[#F2F2F2]/95 backdrop-blur-sm border-2 border-[#DDDDDD] rounded-full mx-auto max-w-7xl">
        <div className="flex items-center justify-between h-20 lg:h-20 px-8 lg:px-12">
          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-8 xl:space-x-12">
            <a href="#about" className="font-inter font-light text-nav text-black hover:text-gray-600 transition-colors">
              About
            </a>
            <a href="#development" className="font-inter font-light text-nav text-black hover:text-gray-600 transition-colors">
              Timeline
            </a>
            <a href="#development" className="font-inter font-light text-nav text-black hover:text-gray-600 transition-colors">
              Features
            </a>
            <a href="#volunteer" className="font-inter font-light text-nav text-black hover:text-gray-600 transition-colors">
              Volunteer
            </a>
            <a href="#products" className="font-inter font-light text-nav text-black hover:text-gray-600 transition-colors">
              Products
            </a>
          </nav>

          {/* Mobile menu button */}
          <button className="lg:hidden text-black">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {/* Book a Meet Button */}
          <div className="bg-purple-button shadow-nav rounded-full px-6 py-3 lg:px-8 lg:py-4">
            <button className="font-inter font-medium text-button text-black hover:text-gray-600 transition-colors">
              Register Now
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
