
import React from 'react';
import { ShoppingBasket, Instagram, Facebook, Twitter, Mail, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center">
              <div className="bg-green-600 p-2 rounded-lg mr-2">
                <ShoppingBasket className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-bold tracking-tight">Healthy<span className="text-green-500">Box</span></span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Votre partenaire nutrition au quotidien. Nous croyons qu'une vie saine commence par une assiette pleine de couleurs et de nutriments.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-green-600 transition"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-green-600 transition"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-green-600 transition"><Twitter className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Explore</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-green-500 transition">Le Menu</a></li>
              <li><a href="#" className="hover:text-green-500 transition">Nos Boxs</a></li>
              <li><a href="#" className="hover:text-green-500 transition">Comment ça marche</a></li>
              <li><a href="#" className="hover:text-green-500 transition">Abonnement</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Support</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-green-500 transition">FAQ</a></li>
              <li><a href="#" className="hover:text-green-500 transition">Contact</a></li>
              <li><a href="#" className="hover:text-green-500 transition">Livraison</a></li>
              <li><a href="#" className="hover:text-green-500 transition">CGV</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Contact</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-green-500" />
                <span>hello@healthybox.ma</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-green-500" />
                <span>+212 5 28 84 00 00</span>
              </li>
              <li className="text-sm">
                Agadir, Maroc
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
          <p>© 2024 Healthy Box. Créé avec amour pour votre santé à Agadir.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
