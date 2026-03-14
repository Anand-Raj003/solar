import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, MoveRight, ArrowUpRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { searchContent } from '../data/searchContent';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState(searchContent);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    if (query.trim() === '') {
      setResults(searchContent.slice(0, 5));
    } else {
      const filtered = searchContent.filter(item => 
        item.title.toLowerCase().includes(query.toLowerCase()) || 
        item.description.toLowerCase().includes(query.toLowerCase()) ||
        item.type.toLowerCase().includes(query.toLowerCase())
      );
      setResults(filtered);
    }
  }, [query]);

  const handleNavigate = (href: string) => {
    navigate(href);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[10vh] px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-grey-900/60 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.98 }}
            className="relative w-full max-w-md bg-white rounded-3xl shadow-[0_40px_100px_-20px_rgba(0,0,0,0.25)] overflow-hidden border border-grey-100 noise-overlay"
          >
            <div className="p-2 border-b border-grey-100 flex items-center gap-2 bg-grey-50/20">
              <Search className="w-4 h-4 text-grey-400 ml-3" />
              <input
                ref={inputRef}
                type="text"
                placeholder="Search..."
                className="flex-grow bg-transparent border-none focus:ring-0 text-base font-bold text-grey-800 placeholder:text-grey-300 py-3"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Escape' && onClose()}
              />
              <button 
                onClick={onClose}
                className="p-2 hover:bg-grey-100 rounded-xl transition-colors text-grey-400 mr-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[40vh] overflow-y-auto p-2 custom-scrollbar">
              {results.length > 0 ? (
                <div className="space-y-1">
                  {results.slice(0, 8).map((item, index) => (
                    <motion.button
                      key={index}
                      initial={{ opacity: 0, x: -5 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.02 }}
                      onClick={() => handleNavigate(item.href)}
                      className="w-full group flex items-start gap-3 p-3 rounded-2xl hover:bg-grey-50 transition-all text-left"
                    >
                      <div className="mt-0.5 p-2 bg-grey-50 group-hover:bg-white rounded-xl transition-colors border border-grey-100/50">
                        <ArrowUpRight className="w-3.5 h-3.5 text-grey-400 group-hover:text-primary transition-colors" />
                      </div>
                      <div className="flex-grow">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="font-bold text-sm text-grey-900 group-hover:text-primary transition-colors">
                            {item.title}
                          </span>
                        </div>
                        <p className="text-[11px] text-grey-400 line-clamp-1 font-medium italic">
                          {item.type}
                        </p>
                      </div>
                    </motion.button>
                  ))}
                </div>
              ) : (
                <div className="py-10 text-center">
                  <div className="w-12 h-12 bg-grey-50 rounded-2xl flex items-center justify-center mx-auto mb-3">
                    <Search className="w-6 h-6 text-grey-200" />
                  </div>
                  <h3 className="text-sm font-black text-grey-900 mb-1">No results for "{query}"</h3>
                  <p className="text-[10px] text-grey-400 max-w-[150px] mx-auto uppercase tracking-widest font-black">
                    Try another...
                  </p>
                </div>
              )}
            </div>

            <div className="p-2.5 bg-grey-50/30 border-t border-grey-100 flex justify-between items-center px-4">
              <p className="text-[9px] font-black text-grey-300 uppercase tracking-widest">
                RJ Sunsol Search
              </p>
              <span className="text-[9px] font-black text-primary/30 uppercase tracking-[0.2em]">#GreenEnergy</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
