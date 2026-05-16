import { motion } from 'motion/react';
import { Send, MapPin, Phone, Mail, Clock } from 'lucide-react';
import React, { useState } from 'react';
import { cn } from '../lib/utils';

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', phone: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormState({ name: '', email: '', phone: '', message: '' });
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-orange-600 py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay grayscale" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="text-orange-100 font-bold uppercase tracking-[0.4em] text-xs mb-6">Stay Connected</p>
            <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-8 italic">
              Speak to Us
            </h1>
            <p className="text-orange-50 text-xl max-w-2xl mx-auto font-medium opacity-80">
              Whether you have a query about our menu or a special request for an event, we're here to help make your experience perfect.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-32">
          {/* Contact Details */}
          <div>
            <h2 className="text-4xl font-black text-gray-900 mb-16 tracking-tight">Location & Reach</h2>
            <div className="space-y-16">
              <div className="flex items-start gap-8">
                <div className="p-5 bg-orange-50 rounded-3xl text-orange-600 shadow-sm border border-orange-100">
                  <MapPin className="h-7 w-7" />
                </div>
                <div>
                  <h4 className="font-black text-gray-900 text-xl tracking-tight mb-2">Our Sanctuary</h4>
                  <p className="text-gray-500 font-medium leading-relaxed">
                    123 Flavors Street, Gourmet Nagar,<br />
                    Mumbai, Maharashtra 400001
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-8">
                <div className="p-5 bg-orange-50 rounded-3xl text-orange-600 shadow-sm border border-orange-100">
                  <Phone className="h-7 w-7" />
                </div>
                <div>
                  <h4 className="font-black text-gray-900 text-xl tracking-tight mb-2">Private Bookings</h4>
                  <p className="text-gray-900 font-black text-2xl tracking-tighter">+91 98765 43210</p>
                  <p className="text-gray-500 font-bold uppercase text-[10px] tracking-widest mt-1">Available 11 AM - 11 PM</p>
                </div>
              </div>
              <div className="flex items-start gap-8">
                <div className="p-5 bg-orange-50 rounded-3xl text-orange-600 shadow-sm border border-orange-100">
                  <Mail className="h-7 w-7" />
                </div>
                <div>
                  <h4 className="font-black text-gray-900 text-xl tracking-tight mb-2">Digital Inquiry</h4>
                  <p className="text-gray-500 font-bold hover:text-orange-600 transition-colors">hello@deliciousbites.com</p>
                  <p className="text-gray-500 font-bold hover:text-orange-600 transition-colors">concierge@deliciousbites.com</p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <a 
              href="https://maps.google.com" 
              target="_blank" 
              rel="noreferrer"
              className="mt-20 bg-gray-50 rounded-[3rem] h-80 flex items-center justify-center border border-gray-100 overflow-hidden relative group cursor-pointer block shadow-sm"
            >
                <div className="absolute inset-0 grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700">
                   <img src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=1200&auto=format&fit=crop" alt="Map View" className="w-full h-full object-cover" />
                </div>
                <div className="relative z-10 bg-white px-8 py-4 rounded-[2rem] shadow-xl text-gray-900 font-black uppercase text-xs tracking-widest flex items-center gap-3 transition-all group-hover:bg-orange-600 group-hover:text-white">
                   <MapPin className="h-4 w-4 text-orange-600 group-hover:text-white" />
                   Get Directions
                </div>
            </a>
          </div>

          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-gray-50/50 p-12 md:p-16 rounded-[4rem] border border-gray-100 shadow-2xl shadow-gray-100"
          >
            <h3 className="text-3xl font-black text-gray-900 mb-12 tracking-tight italic">Send a Message</h3>
            
            {isSuccess ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-12 text-center h-full"
              >
                <div className="h-24 w-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-8 shadow-inner shadow-green-200">
                   <Send className="h-10 w-10" />
                </div>
                <h4 className="text-3xl font-black text-gray-900 mb-2 tracking-tight">Handled with Care</h4>
                <p className="text-gray-500 font-medium mb-12 max-w-xs mx-auto leading-relaxed">Your message has been sent successfully. We will be in touch shortly.</p>
                <button 
                  onClick={() => setIsSuccess(false)}
                  className="text-orange-600 font-black uppercase text-xs tracking-[0.2em] hover:underline"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="flex flex-col gap-3">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Your Name</label>
                    <input 
                      required
                      type="text" 
                      placeholder="e.g. Rahul Sharma"
                      value={formState.name}
                      onChange={(e) => setFormState({...formState, name: e.target.value})}
                      className="bg-white border-2 border-transparent px-8 py-4 rounded-3xl focus:outline-none focus:border-orange-100 focus:bg-white transition-all font-bold text-gray-900 shadow-sm" 
                    />
                  </div>
                  <div className="flex flex-col gap-3">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Email Connection</label>
                    <input 
                      required
                      type="email" 
                      placeholder="rahul@example.com"
                      value={formState.email}
                      onChange={(e) => setFormState({...formState, email: e.target.value})}
                      className="bg-white border-2 border-transparent px-8 py-4 rounded-3xl focus:outline-none focus:border-orange-100 focus:bg-white transition-all font-bold text-gray-900 shadow-sm" 
                    />
                  </div>
                </div>
                
                <div className="flex flex-col gap-3">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Phone Number</label>
                  <input 
                    required
                    type="tel" 
                    placeholder="+91 XXXXX XXXXX"
                    value={formState.phone}
                    onChange={(e) => setFormState({...formState, phone: e.target.value})}
                    className="bg-white border-2 border-transparent px-8 py-4 rounded-3xl focus:outline-none focus:border-orange-100 focus:bg-white transition-all font-bold text-gray-900 shadow-sm" 
                  />
                </div>
                
                <div className="flex flex-col gap-3">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Your Narrative</label>
                  <textarea 
                    required
                    rows={6}
                    placeholder="How can we help today?"
                    value={formState.message}
                    onChange={(e) => setFormState({...formState, message: e.target.value})}
                    className="bg-white border-2 border-transparent px-8 py-4 rounded-[2.5rem] focus:outline-none focus:border-orange-100 focus:bg-white transition-all font-bold text-gray-900 shadow-sm resize-none"
                  />
                </div>

                <button 
                  disabled={isSubmitting}
                  type="submit" 
                  className="w-full bg-orange-600 text-white py-5 rounded-[2.5rem] font-black text-lg flex items-center justify-center gap-3 hover:bg-orange-700 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_20px_40px_-5px_rgba(251,146,60,0.4)]"
                >
                  {isSubmitting ? 'Sending Request...' : 'Initiate Contact'}
                  <Send className={cn("h-5 w-5", isSubmitting && "animate-pulse")} />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
