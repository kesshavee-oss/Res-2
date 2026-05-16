import React from 'react';
import { ArrowRight, Star, Clock, Heart, Users, UtensilsCrossed } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { MENU_ITEMS } from '../constants';
import FoodCard from '../components/FoodCard';

import { QRCodeSVG } from 'qrcode.react';

export default function Home() {
  const featuredItems = MENU_ITEMS.filter(item => ['s1', 'mc1', 'b1', 'd2'].includes(item.id));
  const siteUrl = window.location.origin + '/menu';

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-white">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-orange-600/5 -skew-x-12 translate-x-20 z-0 hidden lg:block" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="order-2 lg:order-1"
            >
              <div className="inline-flex items-center gap-3 bg-white border border-orange-100 text-orange-600 px-5 py-2 rounded-full text-xs font-black uppercase tracking-widest mb-10 shadow-sm">
                <Star className="h-4 w-4 fill-orange-600" />
                <span>Excellence in every bite</span>
              </div>
              <h1 className="text-6xl md:text-8xl font-black text-gray-900 leading-[1] mb-10 tracking-tighter">
                Savor the <br /> 
                <span className="text-orange-600 italic">Ordinary.</span>
              </h1>
              <p className="text-xl text-gray-500 mb-12 max-w-lg leading-relaxed font-medium">
                Delicious Bites brings you a curated experience of local ingredients and global techniques. A place where families gather and stories unfold.
              </p>
              <div className="flex flex-col sm:flex-row gap-6">
                <Link
                  to="/menu"
                  className="bg-orange-600 text-white px-10 py-5 rounded-[2rem] text-lg font-black flex items-center justify-center gap-3 hover:bg-orange-700 hover:shadow-2xl hover:shadow-orange-200 transition-all active:scale-95 group"
                >
                  View Full Menu
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-2" />
                </Link>
                <Link
                  to="/about"
                  className="bg-white border-2 border-gray-100 text-gray-900 px-10 py-5 rounded-[2rem] text-lg font-black flex items-center justify-center gap-2 hover:bg-gray-50 hover:border-orange-600 transition-all active:scale-95"
                >
                  Explore Our Story
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="relative order-1 lg:order-2"
            >
              <div className="relative z-10 w-full aspect-square rounded-[4rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(251,146,60,0.3)]">
                <img
                  src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop"
                  alt="Delicious Food"
                  className="w-full h-full object-cover"
                />
              </div>
              
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -bottom-10 -left-10 bg-white p-8 rounded-[2.5rem] shadow-2xl z-20 border border-gray-100 hidden md:flex items-center gap-5"
              >
                <div className="h-16 w-16 bg-orange-100 rounded-2xl flex items-center justify-center">
                  <Clock className="h-8 w-8 text-orange-600" />
                </div>
                <div>
                  <p className="font-black text-gray-900 text-xl tracking-tight">Rapid Delivery</p>
                  <p className="text-gray-500 font-bold uppercase text-[10px] tracking-widest">Fresh to your door</p>
                </div>
              </motion.div>

              <div className="absolute -top-10 -right-10 h-64 w-64 bg-orange-600/10 rounded-full blur-3xl opacity-60 pointer-events-none" />
              <div className="absolute bottom-20 right-0 h-40 w-40 bg-orange-200/20 rounded-full blur-3xl opacity-60 pointer-events-none" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="absolute top-1/2 left-0 w-64 h-64 bg-orange-100 rounded-full blur-[100px] -translate-y-1/2 -z-10 opacity-60" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <motion.div
              whileHover={{ y: -10 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="p-6 bg-gray-50 rounded-[2.5rem] mb-8 group-hover:bg-orange-600 group-hover:text-white transition-all duration-500 shadow-sm">
                <Heart className="h-10 w-10" />
              </div>
              <h3 className="text-2xl font-black text-gray-900 mb-4 tracking-tight italic">Made with Love</h3>
              <p className="text-gray-500 font-medium leading-relaxed">Every dish is prepared with the utmost care and affection, treating every customer like family.</p>
            </motion.div>
            <motion.div
              whileHover={{ y: -10 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="p-6 bg-gray-50 rounded-[2.5rem] mb-8 group-hover:bg-orange-600 group-hover:text-white transition-all duration-500 shadow-sm">
                <Users className="h-10 w-10" />
              </div>
              <h3 className="text-2xl font-black text-gray-900 mb-4 tracking-tight italic">Family Friendly</h3>
              <p className="text-gray-500 font-medium leading-relaxed">A perfect ambiance for your family gatherings, celebrations, and weekend dinners.</p>
            </motion.div>
            <motion.div
              whileHover={{ y: -10 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="p-6 bg-gray-50 rounded-[2.5rem] mb-8 group-hover:bg-orange-600 group-hover:text-white transition-all duration-500 shadow-sm">
                <Clock className="h-10 w-10" />
              </div>
              <h3 className="text-2xl font-black text-gray-900 mb-4 tracking-tight italic">Fresh every Day</h3>
              <p className="text-gray-500 font-medium leading-relaxed">We source our ingredients daily from local farmers to ensure highest quality and freshness.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Dishes */}
      <section className="py-32 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end gap-10 mb-20">
            <div className="max-w-2xl">
              <p className="text-orange-600 font-black uppercase tracking-[0.4em] text-xs mb-6">Epicurean Delights</p>
              <h2 className="text-5xl md:text-7xl font-black text-gray-900 tracking-tighter italic leading-none">
                Signature <br /> 
                <span className="text-orange-600 underline decoration-orange-200 underline-offset-8">Creations.</span>
              </h2>
            </div>
            <Link 
              to="/menu" 
              className="group inline-flex items-center gap-4 text-gray-900 font-black uppercase text-xs tracking-[0.3em] hover:text-orange-600 transition-all border-b-2 border-transparent hover:border-orange-600 pb-2"
            >
              Explore Full Collection
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-2" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {featuredItems.map((item, idx) => (
              <FoodCard key={item.id} item={item} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* QR Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gray-900 rounded-[4rem] p-12 md:p-20 flex flex-col lg:flex-row items-center gap-20 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 p-20 opacity-5 -z-0">
               <QRCodeSVG value={siteUrl} size={400} />
            </div>
            
            <div className="relative z-10 shrink-0">
              <div className="bg-white p-8 rounded-[3rem] shadow-2xl rotate-3">
                <QRCodeSVG value={siteUrl} size={180} level="H" />
                <p className="text-[10px] text-center mt-5 text-gray-400 font-black uppercase tracking-[0.3em]">Delicious Bites</p>
              </div>
            </div>

            <div className="relative z-10 text-center lg:text-left">
              <h2 className="text-4xl md:text-6xl font-black text-white mb-10 tracking-tighter italic leading-none">
                The Table <br /> 
                <span className="text-orange-500 underline decoration-orange-900/50 underline-offset-4">is Virtual.</span>
              </h2>
              <p className="text-gray-400 text-xl leading-relaxed mb-12 max-w-xl font-medium opacity-80">
                Access our full digital sanctuary from your palm. Scan to browse our secret recipes, allergen info, and latest chef specials instantly.
              </p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-8">
                 <div className="flex items-center gap-3">
                    <div className="h-2 w-2 bg-orange-600 rounded-full" />
                    <span className="text-white text-[10px] font-black uppercase tracking-widest">Safe & Secured</span>
                 </div>
                 <div className="flex items-center gap-3">
                    <div className="h-2 w-2 bg-orange-600 rounded-full" />
                    <span className="text-white text-[10px] font-black uppercase tracking-widest">Always Updated</span>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-40 bg-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-6xl md:text-9xl font-black text-gray-900 mb-12 tracking-tighter opacity-10 uppercase select-none pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 w-full">
              Hungry Now?
            </h2>
            <h2 className="text-5xl md:text-7xl font-black text-gray-900 mb-10 tracking-tighter italic relative">
              Your Seat <br /> <span className="text-orange-600">is Waiting.</span>
            </h2>
            <p className="text-gray-500 text-xl mb-16 max-w-xl mx-auto font-medium leading-relaxed italic">
              Join us today for an experience that blends culinary craft with the comfort of home.
            </p>
            <div className="flex flex-col sm:flex-row gap-8 justify-center">
              <Link 
                to="/menu" 
                className="bg-orange-600 text-white px-12 py-6 rounded-[2.5rem] font-black text-xl hover:bg-orange-700 hover:shadow-2xl hover:shadow-orange-200 transition-all active:scale-95 flex items-center justify-center gap-3"
              >
                Launch Menu
                <ArrowRight className="h-6 w-6" />
              </Link>
              <Link 
                to="/contact" 
                className="bg-white border-2 border-gray-100 text-gray-900 px-12 py-6 rounded-[2.5rem] font-black text-xl hover:bg-gray-50 hover:border-orange-600 transition-all active:scale-95"
              >
                Inquire Table
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
