
import React from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { CartItem } from '../types';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onCheckout: () => void;
}

const Cart: React.FC<CartProps> = ({ isOpen, onClose, items, onUpdateQuantity, onRemove, onCheckout }) => {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] overflow-hidden">
      <div className="absolute inset-0 bg-gray-900/50 backdrop-blur-sm" onClick={onClose} />
      
      <div className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-2xl flex flex-col animate-slide-in">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <ShoppingBag className="w-6 h-6 text-green-600" />
            <h2 className="text-xl font-bold text-gray-900">Mon Panier</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition">
            <X className="w-6 h-6 text-gray-500" />
          </button>
        </div>

        <div className="flex-grow overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
              <div className="bg-gray-50 p-6 rounded-full">
                <ShoppingBag className="w-12 h-12 text-gray-300" />
              </div>
              <div>
                <p className="text-lg font-semibold text-gray-900">Votre panier est vide</p>
                <p className="text-gray-500 text-sm">Découvrez nos délicieuses boxs !</p>
              </div>
              <button 
                onClick={onClose}
                className="bg-healthy-green text-white px-8 py-3 rounded-full font-bold hover:bg-green-800 transition"
              >
                Explorer le menu
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {items.map((item) => (
                <div key={item.id} className="flex items-center space-x-4">
                  <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-grow">
                    <div className="flex justify-between">
                      <h4 className="font-bold text-gray-900 text-sm">{item.name}</h4>
                      <button onClick={() => onRemove(item.id)} className="text-gray-400 hover:text-red-500 transition">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-green-600 font-bold text-sm mb-2">{(item.price * item.quantity).toFixed(2)} DH</p>
                    <div className="flex items-center space-x-3 bg-gray-50 w-fit rounded-lg px-2 py-1">
                      <button 
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="p-1 hover:text-green-600 transition"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-sm font-bold text-gray-700 w-4 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="p-1 hover:text-green-600 transition"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 bg-gray-50 border-t border-gray-100 space-y-4">
            <div className="flex justify-between items-center text-gray-600">
              <span>Sous-total</span>
              <span className="font-medium">{total.toFixed(2)} DH</span>
            </div>
            <div className="flex justify-between items-center text-gray-600">
              <span>Livraison</span>
              <span className="font-medium text-green-600">Gratuite</span>
            </div>
            <div className="flex justify-between items-center text-xl font-bold text-gray-900 pt-2 border-t border-gray-200">
              <span>Total</span>
              <span>{total.toFixed(2)} DH</span>
            </div>
            <button 
              onClick={onCheckout}
              className="w-full bg-healthy-green text-white py-4 rounded-2xl font-bold text-lg hover:bg-green-800 transition shadow-lg shadow-green-100"
            >
              Commander
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
