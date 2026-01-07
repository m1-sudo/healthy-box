
import React from 'react';
import { Leaf, Award, Truck, Heart } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <Leaf className="w-8 h-8 text-green-600" />,
      title: "100% Naturel",
      desc: "Zéro conservateurs, zéro produits ultra-transformés. Que du vrai."
    },
    {
      icon: <Award className="w-8 h-8 text-yellow-600" />,
      title: "Cuisiné par des Chefs",
      desc: "Des recettes élaborées pour allier équilibre nutritionnel et plaisir."
    },
    {
      icon: <Truck className="w-8 h-8 text-blue-600" />,
      title: "Livraison Zéro Carbone",
      desc: "Nos coursiers livrent à vélo pour respecter l'environnement."
    },
    {
      icon: <Heart className="w-8 h-8 text-red-600" />,
      title: "Santé Durable",
      desc: "Des menus validés par des nutritionnistes pour votre bien-être."
    }
  ];

  return (
    <div className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl lg:text-5xl font-extrabold text-gray-900 mb-16">Pourquoi choisir Healthy Box ?</h2>
        <div className="grid md:grid-cols-4 gap-12">
          {features.map((f, i) => (
            <div key={i} className="flex flex-col items-center group">
              <div className="bg-pastel-green p-6 rounded-3xl mb-6 transition-transform group-hover:scale-110 duration-300">
                {f.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{f.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Features;
