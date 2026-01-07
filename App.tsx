
import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import Features from './components/Features';
import Footer from './components/Footer';
import { PRODUCTS, REVIEWS } from './constants';
import { CartItem, Product, ViewState } from './types';
// Fixed missing imports: ShoppingBasket and CheckCircle
import { Star, MessageCircle, ArrowRight, BrainCircuit, Sparkles, X, ShoppingBasket, CheckCircle } from 'lucide-react';
import { getMealRecommendation } from './services/geminiService';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<'all' | 'box' | 'meal' | 'snack'>('all');
  
  // AI Advisor State
  const [advisorOpen, setAdvisorOpen] = useState(false);
  const [advisorGoal, setAdvisorGoal] = useState('');
  const [advisorPrefs, setAdvisorPrefs] = useState('');
  const [advisorResult, setAdvisorResult] = useState<string | null>(null);
  const [isAdvisorLoading, setIsAdvisorLoading] = useState(false);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleAiConsult = async () => {
    if (!advisorGoal) return;
    setIsAdvisorLoading(true);
    const result = await getMealRecommendation(advisorGoal, advisorPrefs);
    setAdvisorResult(result || "Erreur de connexion.");
    setIsAdvisorLoading(false);
  };

  const filteredProducts = activeCategory === 'all' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen">
      <Navbar 
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)} 
        onCartClick={() => setIsCartOpen(true)}
        onNavigate={(v) => {
            setView(v);
            window.scrollTo(0,0);
        }}
      />

      {view === 'home' && (
        <>
          <Hero onCtaClick={() => setView('catalog')} />
          <Features />
          
          {/* How it works */}
          <section id="how-it-works" className="py-24 bg-pastel-green">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-3xl mx-auto mb-20">
                <h2 className="text-4xl font-extrabold text-gray-900 mb-6">Comment ça marche ?</h2>
                <p className="text-gray-600 text-lg">C'est aussi simple qu'un clic pour transformer votre nutrition.</p>
              </div>
              <div className="grid md:grid-cols-3 gap-12">
                {[
                  { step: "01", title: "Choisissez vos plats", desc: "Parcourez notre catalogue et sélectionnez les boxs ou plats qui vous font envie." },
                  { step: "02", title: "Cuisiné avec passion", desc: "Nos chefs préparent vos repas le matin même avec des ingrédients frais et locaux d'Agadir." },
                  { step: "03", title: "Livraison à domicile", desc: "Recevez vos repas dans des contenants recyclables, directement chez vous ou au bureau à Agadir." }
                ].map((s, i) => (
                  <div key={i} className="bg-white p-10 rounded-3xl relative overflow-hidden group hover:shadow-xl transition duration-300">
                    <span className="text-7xl font-black text-green-50 absolute -top-4 -right-4 transition-transform group-hover:-translate-y-2">{s.step}</span>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4 relative z-10">{s.title}</h3>
                    <p className="text-gray-500 leading-relaxed relative z-10">{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Testimonials */}
          <section className="py-24 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
                <h2 className="text-4xl font-extrabold text-gray-900">Ils adorent Healthy Box Agadir</h2>
                <div className="flex items-center space-x-2 bg-yellow-100 px-4 py-2 rounded-full">
                  <div className="flex text-yellow-500">
                    {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
                  </div>
                  <span className="font-bold text-yellow-800 text-sm">4.9/5 sur Google Reviews</span>
                </div>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                {REVIEWS.map(r => (
                  <div key={r.id} className="p-8 border border-gray-100 rounded-3xl bg-white shadow-sm hover:shadow-md transition">
                    <div className="flex items-center space-x-4 mb-6">
                      <img src={r.avatar} alt={r.author} className="w-12 h-12 rounded-full object-cover" />
                      <div>
                        <h4 className="font-bold text-gray-900">{r.author}</h4>
                        <div className="flex text-yellow-400">
                          {Array.from({ length: r.rating }).map((_, i) => <Star key={i} className="w-3 h-3 fill-current" />)}
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-600 italic leading-relaxed">"{r.comment}"</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-24 bg-healthy-green relative overflow-hidden">
            <div className="absolute top-0 right-0 p-20 text-white/5 pointer-events-none">
              <ShoppingBasket className="w-96 h-96" />
            </div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
              <h2 className="text-4xl lg:text-6xl font-extrabold text-white mb-8">Prêt à réinventer votre assiette ?</h2>
              <p className="text-green-100 text-xl mb-12 max-w-2xl mx-auto">Rejoignez des milliers d'Agadirois qui ont déjà fait le choix d'une alimentation saine et sans stress.</p>
              <button 
                onClick={() => setView('catalog')}
                className="bg-white text-green-800 px-12 py-5 rounded-full text-xl font-bold hover:bg-green-50 transition shadow-2xl flex items-center justify-center mx-auto space-x-3"
              >
                <span>Démarrer l'aventure</span>
                <ArrowRight className="w-6 h-6" />
              </button>
            </div>
          </section>
        </>
      )}

      {view === 'catalog' && (
        <div className="pt-32 pb-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
              <div>
                <h1 className="text-5xl font-extrabold text-gray-900 mb-4">Notre Carte</h1>
                <p className="text-gray-500 text-lg">Cuisiné frais à Agadir, livré avec amour.</p>
              </div>
              <div className="flex flex-wrap gap-3">
                {[
                  { id: 'all', label: 'Tout' },
                  { id: 'box', label: 'Nos Boxs' },
                  { id: 'meal', label: 'Plats Individuels' },
                  { id: 'snack', label: 'Snacks' }
                ].map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id as any)}
                    className={`px-6 py-3 rounded-full font-bold transition ${activeCategory === cat.id ? 'bg-healthy-green text-white shadow-lg' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
              ))}
            </div>
          </div>
        </div>
      )}

      {view === 'checkout' && (
        <div className="pt-32 pb-24">
          <Checkout 
            total={cartTotal} 
            onSuccess={() => setView('success')}
            onBack={() => setView('catalog')}
          />
        </div>
      )}

      {view === 'success' && (
        <div className="pt-32 pb-24 flex flex-col items-center justify-center text-center px-4">
          <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-8 animate-bounce-slow">
            <CheckCircle className="w-12 h-12" />
          </div>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Commande Confirmée !</h1>
          <p className="text-gray-600 text-lg mb-8 max-w-md">Merci pour votre confiance. Votre Healthy Box est en cours de préparation et sera livrée demain chez vous à Agadir.</p>
          <div className="space-x-4">
            <button 
              onClick={() => {
                setCart([]);
                setView('home');
              }}
              className="bg-healthy-green text-white px-8 py-4 rounded-full font-bold hover:bg-green-800 transition shadow-lg"
            >
              Retour à l'accueil
            </button>
          </div>
        </div>
      )}

      <Footer />

      <Cart 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
        onCheckout={() => {
          setIsCartOpen(false);
          setView('checkout');
        }}
      />

      {/* AI Meal Advisor Floating Button */}
      <div className="fixed bottom-6 right-6 z-[90]">
        <button 
          onClick={() => setAdvisorOpen(true)}
          className="bg-green-600 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition flex items-center space-x-2 group"
        >
          <BrainCircuit className="w-6 h-6" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 whitespace-nowrap font-bold">Conseiller IA</span>
        </button>
      </div>

      {/* AI Advisor Modal */}
      {advisorOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm" onClick={() => setAdvisorOpen(false)} />
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden relative animate-pop">
            <div className="bg-healthy-green p-6 text-white flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-yellow-300" />
                <h3 className="font-bold text-xl">Conseiller Healthy IA</h3>
              </div>
              <button onClick={() => setAdvisorOpen(false)} className="hover:rotate-90 transition duration-300">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="p-8 space-y-6">
              {!advisorResult ? (
                <>
                  <p className="text-gray-600 text-sm">Décrivez votre objectif (ex: perdre du poids, prendre du muscle) et vos goûts, et l'IA choisira pour vous !</p>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Quel est votre objectif ?</label>
                    <input 
                      type="text" 
                      value={advisorGoal}
                      onChange={(e) => setAdvisorGoal(e.target.value)}
                      placeholder="Ex: Performance sportive"
                      className="w-full px-4 py-3 rounded-xl border border-gray-100 focus:ring-2 focus:ring-green-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Préférences / Allergies</label>
                    <input 
                      type="text" 
                      value={advisorPrefs}
                      onChange={(e) => setAdvisorPrefs(e.target.value)}
                      placeholder="Ex: Pas de poisson, sans lactose"
                      className="w-full px-4 py-3 rounded-xl border border-gray-100 focus:ring-2 focus:ring-green-500 outline-none"
                    />
                  </div>
                  <button 
                    onClick={handleAiConsult}
                    disabled={isAdvisorLoading || !advisorGoal}
                    className="w-full bg-healthy-green text-white py-4 rounded-xl font-bold hover:bg-green-800 transition flex items-center justify-center space-x-2 disabled:opacity-50"
                  >
                    {isAdvisorLoading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <><span>Obtenir mon conseil</span> <BrainCircuit className="w-5 h-5" /></>}
                  </button>
                </>
              ) : (
                <div className="text-center space-y-6 py-4">
                   <div className="bg-green-50 p-6 rounded-2xl text-green-900 leading-relaxed italic border border-green-100">
                    "{advisorResult}"
                   </div>
                   <button 
                    onClick={() => {
                      setAdvisorResult(null);
                      setView('catalog');
                      setAdvisorOpen(false);
                    }}
                    className="w-full bg-healthy-green text-white py-4 rounded-xl font-bold hover:bg-green-800 transition"
                   >
                     Voir le menu recommandé
                   </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
