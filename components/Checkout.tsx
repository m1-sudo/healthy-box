
import React, { useState } from 'react';
import { CreditCard, Truck, ShieldCheck, MapPin, CheckCircle } from 'lucide-react';

interface CheckoutProps {
  total: number;
  onSuccess: () => void;
  onBack: () => void;
}

const Checkout: React.FC<CheckoutProps> = ({ total, onSuccess, onBack }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulated payment processing
    setTimeout(() => {
      setLoading(false);
      onSuccess();
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-12">
        <div className={`flex flex-col items-center space-y-2 ${step >= 1 ? 'text-green-600' : 'text-gray-300'}`}>
          <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center font-bold ${step >= 1 ? 'border-green-600 bg-green-50' : 'border-gray-200'}`}>1</div>
          <span className="text-sm font-semibold">Livraison</span>
        </div>
        <div className={`flex-grow h-0.5 mx-4 ${step >= 2 ? 'bg-green-600' : 'bg-gray-100'}`} />
        <div className={`flex flex-col items-center space-y-2 ${step >= 2 ? 'text-green-600' : 'text-gray-300'}`}>
          <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center font-bold ${step >= 2 ? 'border-green-600 bg-green-50' : 'border-gray-200'}`}>2</div>
          <span className="text-sm font-semibold">Paiement</span>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          {step === 1 ? (
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
              <div className="flex items-center space-x-2 text-xl font-bold text-gray-900 mb-4">
                <MapPin className="text-green-600" />
                <h2>Adresse de livraison</h2>
              </div>
              <form className="grid grid-cols-2 gap-4">
                <div className="col-span-1">
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Prénom</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-100 focus:ring-2 focus:ring-green-500 outline-none transition" placeholder="Ahmed" required />
                </div>
                <div className="col-span-1">
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Nom</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-100 focus:ring-2 focus:ring-green-500 outline-none transition" placeholder="Mansouri" required />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Adresse</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-100 focus:ring-2 focus:ring-green-500 outline-none transition" placeholder="12 Avenue Hassan II" required />
                </div>
                <div className="col-span-1">
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Ville</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-100 focus:ring-2 focus:ring-green-500 outline-none transition" placeholder="Agadir" required />
                </div>
                <div className="col-span-1">
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Code Postal</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-100 focus:ring-2 focus:ring-green-500 outline-none transition" placeholder="80000" required />
                </div>
                <button 
                  type="button"
                  onClick={() => setStep(2)}
                  className="col-span-2 bg-healthy-green text-white py-4 rounded-xl font-bold mt-4 hover:bg-green-800 transition"
                >
                  Continuer vers le paiement
                </button>
              </form>
            </div>
          ) : (
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
              <div className="flex items-center space-x-2 text-xl font-bold text-gray-900 mb-4">
                <CreditCard className="text-green-600" />
                <h2>Paiement Sécurisé</h2>
              </div>
              <div className="flex space-x-4 mb-6">
                <div className="flex-1 border-2 border-green-600 rounded-xl p-4 bg-green-50 flex items-center justify-center space-x-2 cursor-pointer">
                  <CreditCard className="text-green-600" />
                  <span className="font-bold text-green-800">Carte Bancaire</span>
                </div>
                <div className="flex-1 border-2 border-gray-100 rounded-xl p-4 flex items-center justify-center space-x-2 cursor-pointer grayscale opacity-50">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-5" />
                </div>
              </div>
              <form onSubmit={handlePayment} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Numéro de carte</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-100 focus:ring-2 focus:ring-green-500 outline-none" placeholder="**** **** **** ****" required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Expiration</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-100 focus:ring-2 focus:ring-green-500 outline-none" placeholder="MM/YY" required />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">CVV</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-100 focus:ring-2 focus:ring-green-500 outline-none" placeholder="123" required />
                  </div>
                </div>
                <div className="flex items-center space-x-2 text-xs text-gray-500 pt-2">
                  <ShieldCheck className="w-4 h-4 text-green-500" />
                  <span>Vos données sont cryptées et sécurisées.</span>
                </div>
                <button 
                  disabled={loading}
                  className="w-full bg-healthy-green text-white py-4 rounded-xl font-bold mt-4 hover:bg-green-800 transition disabled:opacity-70 flex items-center justify-center"
                >
                  {loading ? (
                    <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    `Payer ${total.toFixed(2)} DH`
                  )}
                </button>
                <button 
                  type="button"
                  onClick={() => setStep(1)}
                  className="w-full text-gray-500 font-medium py-2"
                >
                  Retour
                </button>
              </form>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Récapitulatif</h3>
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Plats selectionnés</span>
                <span className="font-bold text-gray-900">{total.toFixed(2)} DH</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Livraison</span>
                <span className="text-green-600 font-bold">Gratuit</span>
              </div>
              <div className="pt-3 border-t border-gray-200 flex justify-between text-lg font-bold text-gray-900">
                <span>Total</span>
                <span>{total.toFixed(2)} DH</span>
              </div>
            </div>
            <div className="bg-green-100 p-4 rounded-xl text-green-800 text-xs flex items-start space-x-3">
              <Truck className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <p>Livraison prévue demain entre 11h30 et 12h30 à votre domicile à Agadir.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
