import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';

interface SolarProductPageProps {
  title: string;
  description: string;
  features: string[];
  price?: number;
  productId?: string;
}

export default function SolarProductPage({ title, description, features, price, productId }: SolarProductPageProps) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    if (productId && price) {
      addToCart({
        id: productId,
        name: title,
        price,
        image: `https://picsum.photos/seed/${title.replace(/\s+/g, '')}/800/800`,
        description,
      });
    }
  };

  return (
    <main className="flex-grow pt-[calc(var(--header-height)+3rem)] pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              {title}
            </h1>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              {description}
            </p>
            {price && (
              <p className="text-2xl font-bold text-primary mb-4">${price}</p>
            )}
            <div className="space-y-4 mb-8">
              {features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0" />
                  <span className="text-slate-700 font-medium">{feature}</span>
                </div>
              ))}
            </div>
            <div className="flex gap-4">
              <Link
                to="/contact"
                className="inline-flex bg-primary text-white px-8 py-4 rounded-full font-bold hover:bg-primary-dark transition-colors items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary"
              >
                Get a Quote <ArrowRight className="w-5 h-5" />
              </Link>
              {price && productId && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleAddToCart}
                  className="inline-flex bg-blue-600 text-white px-8 py-4 rounded-full font-bold hover:bg-blue-700 transition-colors items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-600"
                >
                  Add to Cart <ShoppingCart className="w-5 h-5" />
                </motion.button>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden bg-slate-100 relative z-10 shadow-2xl">
              <img
                src={`https://picsum.photos/seed/${title.replace(/\s+/g, '')}/800/800`}
                alt={title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent mix-blend-overlay" />
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary/20 rounded-full blur-3xl z-0" />
            <div className="absolute -top-6 -right-6 w-40 h-40 bg-blue-400/20 rounded-full blur-3xl z-0" />
          </motion.div>
        </div>
      </div>
    </main>
  );
}
