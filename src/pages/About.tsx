import { motion } from 'motion/react';
import { Heart, Users, Leaf, Utensils } from 'lucide-react';
import { cn } from '../lib/utils';
import { NavLink } from 'react-router-dom';

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-32 overflow-hidden bg-gray-900">
        <div className="absolute inset-0 grayscale opacity-40">
          <img 
            src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2000&auto=format&fit=crop" 
            alt="Chef Cooking" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-transparent" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <p className="text-orange-500 font-black uppercase tracking-[0.4em] text-xs mb-8">Established 2010</p>
            <h1 className="text-5xl md:text-8xl font-black text-white tracking-tighter mb-10 italic leading-[0.9]">
              The Soul of <br /> Our Kitchen
            </h1>
            <div className="h-2 w-24 bg-orange-600 mx-auto rounded-full mb-10" />
            <p className="text-gray-300 text-xl max-w-2xl mx-auto font-medium leading-relaxed italic opacity-80">
              "Cooking is not just about ingredients; it's about the heart you put into every plate."
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Sections */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center mb-32">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-[4rem] overflow-hidden shadow-2xl shadow-gray-200">
                <img 
                  src="https://images.unsplash.com/photo-1551218808-94e220e084d2?q=80&w=1200&auto=format&fit=crop" 
                  alt="Our Heritage" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" 
                />
              </div>
              <div className="absolute -bottom-10 -right-10 bg-orange-600 text-white p-12 rounded-[3rem] shadow-2xl hidden md:block border-8 border-white">
                <p className="text-5xl font-black italic tracking-tighter">14+</p>
                <p className="text-[10px] uppercase font-black tracking-widest mt-2">Years of Legacy</p>
              </div>
            </motion.div>

            <div>
              <h2 className="text-4xl font-black text-gray-900 mb-10 tracking-tight italic">Our Humble Beginning</h2>
              <div className="space-y-8">
                <p className="text-gray-500 text-lg leading-relaxed font-medium">
                  What started as a small dining corner in Mumbai has grown into a beloved sanctuary for food enthusiasts. Founded by the Sharma family in 2010, Delicious Bites was born out of a desire to serve authentic, soul-warming recipes that remind you of home.
                </p>
                <p className="text-gray-500 text-lg leading-relaxed font-medium pb-8 border-b border-gray-100">
                  Every spice we use is ground in-house, and every ingredient is sourced from local farmers who share our commitment to quality and sustainability.
                </p>
                <div className="flex items-center gap-6">
                  <div className="h-16 w-16 bg-gray-50 rounded-2xl flex items-center justify-center text-orange-600">
                    <Utensils className="h-8 w-8" />
                  </div>
                  <div>
                    <h4 className="font-black text-gray-900 uppercase text-xs tracking-widest italic">Our Philosophy</h4>
                    <p className="text-gray-500 font-bold text-sm">Honesty, Quality, and Community.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy/Values */}
      <section className="py-32 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24">
            <h2 className="text-4xl font-black text-gray-900 tracking-tight mb-4 italic">The Delicious Pillars</h2>
            <p className="text-gray-500 font-medium">We don't just serve food; we serve experiences built on these values.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { 
                icon: Heart, 
                title: "Made with Love", 
                desc: "Every dish is handled with the same care we give our own families.",
                bg: "bg-white"
              },
              { 
                icon: Leaf, 
                title: "Strictly Fresh", 
                desc: "No preservatives. No shortcuts. Just the purest seasonal ingredients.",
                bg: "bg-orange-600 text-white"
              },
              { 
                icon: Users, 
                title: "Local Community", 
                desc: "We support over 20 local families through our sustainable sourcing.",
                bg: "bg-white"
              }
            ].map((value, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={cn("p-12 rounded-[3.5rem] shadow-xl shadow-gray-100 border border-gray-100 group transition-all hover:scale-105", value.bg)}
              >
                <div className={cn("inline-flex p-5 rounded-3xl mb-8 group-hover:rotate-12 transition-transform", value.bg === 'bg-white' ? 'bg-orange-50 text-orange-600' : 'bg-white/20 text-white')}>
                  <value.icon className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-black mb-4 tracking-tight italic">{value.title}</h3>
                <p className={cn("font-medium leading-relaxed opacity-80", value.bg === 'bg-white' ? 'text-gray-500' : 'text-orange-50')}>
                  {value.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-white flex flex-col items-center text-center px-4">
        <h2 className="text-4xl font-black text-gray-900 mb-8 tracking-tighter italic">Experience Delicious Bites</h2>
        <p className="text-gray-500 font-medium max-w-xl mb-12">
          Join us for an unforgettable dining experience where every detail is crafted for your comfort and joy.
        </p>
        <div className="flex flex-col sm:flex-row gap-6">
          <NavLink
            to="/menu"
            className="bg-orange-600 text-white px-10 py-5 rounded-[2rem] text-lg font-black hover:bg-orange-700 transition-all active:scale-95 shadow-xl shadow-orange-100"
          >
            Reserve Your Plate
          </NavLink>
          <NavLink
            to="/contact"
            className="bg-white border-2 border-gray-100 text-gray-900 px-10 py-5 rounded-[2rem] text-lg font-black hover:bg-gray-50 hover:border-orange-600 transition-all active:scale-95"
          >
            Locate Sanctuary
          </NavLink>
        </div>
      </section>
    </div>
  );
}
