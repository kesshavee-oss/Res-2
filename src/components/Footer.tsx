import { UtensilsCrossed, Facebook, Instagram, Twitter, Phone, Mail, MapPin } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const siteUrl = window.location.origin + '/menu';

  return (
    <footer className="bg-white border-t border-gray-100 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 mb-20">
          {/* Brand */}
          <div className="lg:col-span-5 space-y-8">
            <div className="flex items-center gap-3">
              <div className="bg-orange-600 p-2 rounded-xl">
                <UtensilsCrossed className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-black tracking-tighter text-gray-900 italic">
                Delicious Bites
              </span>
            </div>
            <p className="text-gray-500 text-lg leading-relaxed max-w-sm font-medium">
              We believe in the power of good food to bring people together. Sustainable sourcing and culinary passion since 2010.
            </p>
            <div className="flex gap-4">
              <a href="#" className="h-12 w-12 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400 hover:text-orange-600 hover:bg-orange-50 transition-all">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="h-12 w-12 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400 hover:text-orange-600 hover:bg-orange-50 transition-all">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="h-12 w-12 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400 hover:text-orange-600 hover:bg-orange-50 transition-all">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-gray-900 font-black uppercase text-xs tracking-widest mb-8">Navigation</h4>
            <ul className="space-y-4">
              {['Home', 'Menu', 'About', 'Contact'].map((item) => (
                <li key={item}>
                  <NavLink
                    to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                    className="text-gray-500 text-sm font-bold hover:text-orange-600 transition-colors"
                  >
                    {item}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h4 className="text-gray-900 font-black uppercase text-xs tracking-widest mb-8">Visit Us</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <div className="p-2 bg-orange-50 rounded-lg text-orange-600 shrink-0">
                  <MapPin className="h-4 w-4" />
                </div>
                <span className="text-gray-500 text-sm font-bold leading-relaxed">
                  123 Flavors Street, Gourmet Nagar,<br />Mumbai, Maharashtra 400001
                </span>
              </li>
              <li className="flex items-center gap-4">
                <div className="p-2 bg-orange-50 rounded-lg text-orange-600 shrink-0">
                  <Phone className="h-4 w-4" />
                </div>
                <span className="text-gray-500 text-sm font-black">+91 98765 43210</span>
              </li>
            </ul>
          </div>

          {/* QR Code */}
          <div className="lg:col-span-2">
            <h4 className="text-gray-900 font-black uppercase text-xs tracking-widest mb-8">Digital Menu</h4>
            <div className="bg-white p-5 rounded-[2rem] shadow-xl shadow-gray-100 inline-block border border-gray-100">
              <QRCodeSVG value={siteUrl} size={100} level="H" />
              <p className="text-[10px] text-center mt-3 text-orange-600 font-black uppercase tracking-tighter">
                Scan to Order
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">
            © {currentYear} Delicious Bites. Crafted with passion.
          </p>
          <div className="flex gap-10">
            <a href="#" className="text-gray-400 text-[10px] font-black uppercase tracking-widest hover:text-orange-600 transition-colors">Privacy</a>
            <a href="#" className="text-gray-400 text-[10px] font-black uppercase tracking-widest hover:text-orange-600 transition-colors">Terms</a>
            <a href="#" className="text-gray-400 text-[10px] font-black uppercase tracking-widest hover:text-orange-600 transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
