
import React from 'react';
import { Plus, Flame, Tag } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full">
      <div className="relative overflow-hidden aspect-[4/3]">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.tags.map(tag => (
            <span key={tag} className="bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-green-700 shadow-sm">
              {tag}
            </span>
          ))}
        </div>
        <div className="absolute bottom-4 left-4 right-4 translate-y-12 group-hover:translate-y-0 transition-transform duration-300">
           <button 
            onClick={() => onAddToCart(product)}
            className="w-full bg-white text-gray-900 py-3 rounded-xl font-bold flex items-center justify-center space-x-2 shadow-lg hover:bg-green-600 hover:text-white transition"
          >
            <Plus className="w-5 h-5" />
            <span>Ajouter au panier</span>
          </button>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-gray-900 group-hover:text-green-600 transition">
            {product.name}
          </h3>
          <span className="text-xl font-bold text-green-700">{product.price.toFixed(2)} DH</span>
        </div>
        
        <p className="text-gray-500 text-sm mb-4 line-clamp-2 flex-grow">
          {product.description}
        </p>

        <div className="flex items-center space-x-4 pt-4 border-t border-gray-50">
          <div className="flex items-center text-gray-400 text-xs">
            <Flame className="w-3.5 h-3.5 mr-1 text-orange-500" />
            <span>{product.calories} kcal</span>
          </div>
          <div className="flex items-center text-gray-400 text-xs">
            <Tag className="w-3.5 h-3.5 mr-1 text-blue-500" />
            <span>{product.category === 'box' ? 'Box Repas' : 'Plat Individuel'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
