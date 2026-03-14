import React from 'react';
import { motion } from 'motion/react';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

const products = [
  {
    id: '1',
    title: 'Solar Panel 300W',
    description: 'High-efficiency solar panel for residential use with advanced technology.',
    price: 250,
    features: ['300W output', '25-year warranty', 'High efficiency', 'Easy installation'],
  },
  {
    id: '2',
    title: 'Solar Inverter 5KW',
    description: 'Powerful inverter for solar power systems with smart grid compatibility.',
    price: 800,
    features: ['5KW capacity', 'Smart grid ready', 'MPPT technology', 'Remote monitoring'],
  },
  {
    id: '3',
    title: 'Solar Battery 10KWh',
    description: 'Energy storage solution for solar systems with long cycle life.',
    price: 1200,
    features: ['10KWh capacity', '5000 cycles', 'Lithium-ion', 'Backup power'],
  },
  {
    id: '4',
    title: 'Solar Mounting Kit',
    description: 'Complete mounting solution for rooftop solar panel installation.',
    price: 150,
    features: ['Stainless steel', 'Weather resistant', 'Adjustable angle', 'Quick install'],
  },
];

export default function ProductsPage() {
  const { addToCart } = useCart();

  const handleAddToCart = (product: typeof products[0]) => {
    addToCart({
      id: product.id,
      name: product.title,
      price: product.price,
      image: `https://picsum.photos/seed/${product.title.replace(/\s+/g, '')}/400/400`,
      description: product.description,
    });
  };

  return (
    <main className="flex-grow pb-20">
      {/* Hero Section */}
      <section className="relative pt-40 pb-32 overflow-hidden bg-grey-900 mb-12">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=2000" 
            alt="Products Banner"
            className="w-full h-full object-cover opacity-40 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-grey-900 via-grey-900/60 to-transparent" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
              Our Solar <span className="text-blue-400">Products</span>
            </h1>
            <p className="text-xl text-grey-300 max-w-2xl mx-auto mt-6">
              High-efficiency solar solutions and components for all your energy needs.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={`https://picsum.photos/seed/${product.title.replace(/\s+/g, '')}/400/400`}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{product.title}</h3>
                <p className="text-gray-600 mb-4">{product.description}</p>
                <p className="text-2xl font-bold text-primary mb-4">${product.price}</p>
                <ul className="mb-4 space-y-1">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="text-sm text-gray-700 flex items-center">
                      <span className="w-2 h-2 bg-primary rounded-full mr-2"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleAddToCart(product)}
                  className="w-full bg-primary text-white py-3 rounded-lg font-bold hover:bg-primary-dark transition-colors flex items-center justify-center gap-2"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Add to Cart
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}