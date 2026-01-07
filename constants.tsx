
import { Product, Review } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Box Énergie SEMAINE',
    description: '5 repas complets riches en protéines et vitamines pour booster votre semaine.',
    price: 599.00,
    image: 'https://images.unsplash.com/photo-1543353071-10c8ba85a904?auto=format&fit=crop&q=80&w=800',
    category: 'box',
    calories: 650,
    tags: ['Best Seller', 'Protéiné']
  },
  {
    id: '2',
    name: 'Box Detox VÉGÉ',
    description: 'Une sélection de 5 repas 100% végétaux, légers et drainants.',
    price: 549.00,
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800',
    category: 'box',
    calories: 450,
    tags: ['Vegan', 'Léger']
  },
  {
    id: '3',
    name: 'Saumon Teriyaki & Quinoa',
    description: 'Pavé de saumon frais, sauce soja légère, légumes croquants et quinoa bio.',
    price: 145.00,
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&q=80&w=800',
    category: 'meal',
    calories: 520,
    tags: ['Omega 3', 'Sans Gluten']
  },
  {
    id: '4',
    name: 'Bowl Méditerranéen',
    description: 'Pois chiches rôtis, feta, olives Kalamata, concombre et sauce tahini.',
    price: 129.00,
    image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&q=80&w=800',
    category: 'meal',
    calories: 480,
    tags: ['Végétarien', 'Frais']
  },
  {
    id: '5',
    name: 'Poulet Citronnelle & Riz Noir',
    description: 'Émincé de poulet fermier, infusion citronnelle, riz noir vénéré et brocolis.',
    price: 139.00,
    image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&q=80&w=800',
    category: 'meal',
    calories: 510,
    tags: ['Équilibré']
  },
  {
    id: '6',
    name: 'Granola Maison & Yaourt Grec',
    description: 'Mélange de noix, flocons d\'avoine, miel et fruits rouges de saison.',
    price: 65.00,
    image: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&q=80&w=800',
    category: 'snack',
    calories: 320,
    tags: ['Petit-dej', 'Healthy']
  }
];

export const REVIEWS: Review[] = [
  {
    id: '1',
    author: 'Sophie Martin',
    rating: 5,
    comment: 'Les box Healthy Box ont changé mon quotidien ! Les repas sont savoureux et je gagne un temps fou.',
    avatar: 'https://i.pravatar.cc/150?u=sophie'
  },
  {
    id: '2',
    author: 'Marc Lefebvre',
    rating: 4,
    comment: 'Qualité irréprochable. On sent que les produits sont frais. Livraison toujours à l\'heure.',
    avatar: 'https://i.pravatar.cc/150?u=marc'
  },
  {
    id: '3',
    author: 'Léa Bernard',
    rating: 5,
    comment: 'Enfin des repas sains qui ont du goût ! Le Bowl Méditerranéen est une tuerie.',
    avatar: 'https://i.pravatar.cc/150?u=lea'
  }
];
