
import React from 'react';
import { ArrowRight, Leaf, ShieldCheck, Clock } from 'lucide-react';

interface HeroProps {
  onCtaClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onCtaClick }) => {
  return (
    <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[600px] h-[600px] bg-green-50 rounded-full blur-3xl opacity-60 -z-10" />
      <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[400px] h-[400px] bg-yellow-50 rounded-full blur-3xl opacity-40 -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
          <div className="text-center lg:text-left space-y-8">
            <div className="inline-flex items-center space-x-2 bg-green-100 text-green-700 px-4 py-1.5 rounded-full text-sm font-bold animate-fade-in">
              <Leaf className="w-4 h-4" />
              <span>100% FRAIS & NATUREL</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-extrabold text-gray-900 leading-[1.1]">
              Mangez mieux, <br />
              <span className="text-green-600">vivez plus fort.</span>
            </h1>
            
            <p className="text-xl text-gray-600 max-w-2xl mx-auto lg:mx-0">
              Healthy Box livre chez vous des repas équilibrés, cuisinés par nos chefs avec des produits de saison. Simplifiez votre nutrition sans compromis sur le goût.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <button 
                onClick={onCtaClick}
                className="w-full sm:w-auto bg-healthy-green text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-green-800 transition transform hover:scale-105 shadow-xl shadow-green-100 flex items-center justify-center space-x-2"
              >
                <span>Commander maintenant</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="w-full sm:w-auto bg-white border-2 border-gray-100 text-gray-700 px-8 py-4 rounded-full text-lg font-bold hover:border-green-200 transition">
                Voir le menu
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-gray-100 max-w-md mx-auto lg:mx-0">
              <div className="text-center lg:text-left">
                <div className="text-2xl font-bold text-gray-900">15min</div>
                <div className="text-sm text-gray-500 font-medium">Livraison Express</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl font-bold text-gray-900">50+</div>
                <div className="text-sm text-gray-500 font-medium">Recettes Chef</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl font-bold text-gray-900">10k+</div>
                <div className="text-sm text-gray-500 font-medium">Clients Heureux</div>
              </div>
            </div>
          </div>

          <div className="mt-16 lg:mt-0 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-lg aspect-square">
              <img 
                src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=1000" 
                alt="Healthy Meal Bowl"
                className="w-full h-full object-cover rounded-[3rem] shadow-2xl transform rotate-3"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl animate-bounce-slow">
                <div className="flex items-center space-x-3">
                  <div className="bg-orange-100 p-2 rounded-full">
                    <ShieldCheck className="text-orange-600 w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">Nutri-Score A</div>
                    <div className="text-xs text-gray-500">Validation nutritionnelle</div>
                  </div>
                </div>
              </div>
              <div className="absolute -top-6 -right-6 bg-white p-6 rounded-2xl shadow-xl animate-bounce-slow" style={{ animationDelay: '1s' }}>
                <div className="flex items-center space-x-3">
                  <div className="bg-blue-100 p-2 rounded-full">
                    <Clock className="text-blue-600 w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">Livraison H+1</div>
                    <div className="text-xs text-gray-500">Dans toute la ville</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
