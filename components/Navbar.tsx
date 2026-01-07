
import React, { useState } from 'react';
import { ShoppingBasket, Menu, X, User } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
  onNavigate: (view: 'home' | 'catalog') => void;
}

const Navbar: React.FC<NavbarProps> = ({ cartCount, onCartClick, onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center cursor-pointer" onClick={() => onNavigate('home')}>
            <div className="bg-healthy-green p-2 rounded-lg mr-2">
              <ShoppingBasket className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-bold text-gray-900 tracking-tight">Healthy<span className="text-green-600">Box</span></span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => onNavigate('home')} className="text-gray-600 hover:text-green-600 font-medium transition">Accueil</button>
            <button onClick={() => onNavigate('catalog')} className="text-gray-600 hover:text-green-600 font-medium transition">Notre Carte</button>
            <a href="#how-it-works" className="text-gray-600 hover:text-green-600 font-medium transition">Concept</a>
            <a href="#about" className="text-gray-600 hover:text-green-600 font-medium transition">À Propos</a>
            <button 
              onClick={onCartClick}
              className="relative p-2 text-gray-600 hover:text-green-600 transition"
            >
              <ShoppingBasket className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-green-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full ring-2 ring-white">
                  {cartCount}
                </span>
              )}
            </button>
            <button className="bg-healthy-green text-white px-6 py-2.5 rounded-full font-semibold hover:bg-green-800 transition shadow-lg shadow-green-100">
              Commander
            </button>
          </div>

          <div className="md:hidden flex items-center space-x-4">
            <button onClick={onCartClick} className="relative p-2 text-gray-600">
              <ShoppingBasket className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-green-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 p-4 space-y-4">
          <button onClick={() => { onNavigate('home'); setIsOpen(false); }} className="block w-full text-left py-2 text-gray-600 font-medium">Accueil</button>
          <button onClick={() => { onNavigate('catalog'); setIsOpen(false); }} className="block w-full text-left py-2 text-gray-600 font-medium">Notre Carte</button>
          <a href="#how-it-works" onClick={() => setIsOpen(false)} className="block py-2 text-gray-600 font-medium">Concept</a>
          <button onClick={() => { onNavigate('catalog'); setIsOpen(false); }} className="w-full bg-healthy-green text-white py-3 rounded-xl font-bold">Commander maintenant</button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
