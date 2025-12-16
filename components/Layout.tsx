import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Plane, Phone, MapPin, Facebook, Mail, ShieldCheck, Instagram, Linkedin } from 'lucide-react';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Corporate', path: '/corporate' },
  { label: 'Contact', path: '/contact' },
];

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <div className="flex flex-col min-h-screen font-sans">
      {/* Top Bar - Premium Dark */}
      <div className="bg-ite-darkBlue text-slate-300 py-2.5 text-xs md:text-sm hidden md:block border-b border-white/5">
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center space-x-8">
            <span className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer"><Phone size={14} className="text-ite-gold" /> +233 54 685 5120</span>
            <span className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer"><MapPin size={14} className="text-ite-gold" /> Accra, Ghana & New York, USA</span>
          </div>
          <div className="flex items-center space-x-6">
            <span className="text-ite-gold font-medium">Est. 1992</span>
            <div className="h-4 w-px bg-white/10"></div>
            <div className="flex gap-4">
               <a href="#" className="hover:text-ite-gold transition-colors"><Facebook size={16} /></a>
               <a href="#" className="hover:text-ite-gold transition-colors"><Instagram size={16} /></a>
               <a href="#" className="hover:text-ite-gold transition-colors"><Linkedin size={16} /></a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header - Glass Effect */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'glass-nav shadow-soft py-3' : 'bg-white py-5 shadow-sm'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="bg-gradient-to-br from-ite-blue to-ite-darkBlue p-2.5 rounded-xl shadow-lg group-hover:shadow-glow transition-all duration-300">
              <Plane className="text-white h-6 w-6 transform -rotate-45" strokeWidth={2.5} />
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-bold text-2xl text-ite-blue leading-none tracking-tight">ITE</span>
              <span className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-medium">Travel Exchange</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm font-medium tracking-wide transition-all duration-300 relative group py-2 ${
                  location.pathname === item.path ? 'text-ite-gold' : 'text-slate-600 hover:text-ite-blue'
                }`}
              >
                {item.label}
                <span className={`absolute bottom-0 left-0 h-0.5 bg-ite-gold transition-all duration-300 ${location.pathname === item.path ? 'w-full' : 'w-0 group-hover:w-1/2'}`}></span>
              </Link>
            ))}
            <Link 
              to="/contact" 
              className="bg-gradient-to-r from-ite-gold to-amber-500 hover:from-amber-600 hover:to-amber-700 text-white px-7 py-3 rounded-full font-bold text-sm shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
            >
              Book Now
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-slate-800 p-2 hover:bg-slate-100 rounded-lg transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav */}
        <div className={`md:hidden absolute top-full left-0 w-full bg-white border-t border-slate-100 shadow-xl overflow-hidden transition-all duration-300 ease-in-out ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
            <div className="flex flex-col p-6 space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`text-lg font-medium px-4 py-3 rounded-xl transition-colors ${
                    location.pathname === item.path ? 'bg-amber-50 text-ite-gold' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Link 
                to="/contact" 
                className="bg-ite-gold text-white text-center py-4 rounded-xl font-bold shadow-md mx-4 mt-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Plan Your Trip
              </Link>
            </div>
        </div>
      </header>

      <main className="flex-grow">
        {children}
      </main>

      {/* Footer - Redesigned */}
      <footer className="bg-ite-darkBlue text-white pt-20 pb-10 border-t-4 border-ite-gold">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            
            {/* Brand Column */}
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="bg-white/10 p-2 rounded-lg">
                  <Plane className="text-ite-gold h-6 w-6 transform -rotate-45" />
                </div>
                <span className="font-serif font-bold text-3xl tracking-tight">ITE</span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
                Your trusted partner for global travel since 1992. We bridge continents with integrity and excellence, ensuring your journey is as memorable as the destination.
              </p>
              <div className="flex space-x-3">
                <a href="#" className="bg-slate-800/50 p-2.5 rounded-full hover:bg-ite-gold hover:text-white transition-all duration-300 group">
                  <Facebook size={18} />
                </a>
                <a href="#" className="bg-slate-800/50 p-2.5 rounded-full hover:bg-ite-gold hover:text-white transition-all duration-300 group">
                  <Instagram size={18} />
                </a>
                <a href="mailto:info@flyite.com" className="bg-slate-800/50 p-2.5 rounded-full hover:bg-ite-gold hover:text-white transition-all duration-300 group">
                  <Mail size={18} />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-serif font-bold text-xl mb-6 text-white">Company</h3>
              <ul className="space-y-4 text-slate-400 text-sm">
                <li><Link to="/about" className="hover:text-ite-gold transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 bg-ite-gold rounded-full opacity-0 hover:opacity-100 transition-opacity"></span>About Us</Link></li>
                <li><Link to="/services" className="hover:text-ite-gold transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 bg-ite-gold rounded-full opacity-0 hover:opacity-100 transition-opacity"></span>Services</Link></li>
                <li><Link to="/corporate" className="hover:text-ite-gold transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 bg-ite-gold rounded-full opacity-0 hover:opacity-100 transition-opacity"></span>Corporate</Link></li>
                <li><Link to="/contact" className="hover:text-ite-gold transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 bg-ite-gold rounded-full opacity-0 hover:opacity-100 transition-opacity"></span>Contact</Link></li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="font-serif font-bold text-xl mb-6 text-white">Services</h3>
              <ul className="space-y-4 text-slate-400 text-sm">
                <li className="hover:text-white transition-colors">Domestic Flights</li>
                <li className="hover:text-white transition-colors">International Booking</li>
                <li className="hover:text-white transition-colors">Safari Tours</li>
                <li className="hover:text-white transition-colors">Visa Assistance</li>
                <li className="hover:text-white transition-colors">Wholesale Ticketing</li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-serif font-bold text-xl mb-6 text-white">Contact Us</h3>
              <ul className="space-y-5 text-slate-400 text-sm">
                <li className="flex gap-4 items-start group">
                  <MapPin className="text-ite-gold shrink-0 mt-1 group-hover:animate-bounce" size={18} />
                  <span className="group-hover:text-white transition-colors">60 Liberation Road, Airport<br/>Greater Accra Region, Ghana</span>
                </li>
                <li className="flex gap-4 items-start group">
                  <Phone className="text-ite-gold shrink-0 mt-1" size={18} />
                  <div className="flex flex-col group-hover:text-white transition-colors">
                    <span>054 685 5120</span>
                    <span>030 282 3536</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-slate-500">
            <p>&copy; {new Date().getFullYear()} International Travel Exchange. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <span className="flex items-center gap-2 text-slate-400"><ShieldCheck size={14} className="text-ite-gold" /> ARC Licensed</span>
              <span className="flex items-center gap-2 text-slate-400"><ShieldCheck size={14} className="text-ite-gold" /> BBB Accredited</span>
              <span className="flex items-center gap-2 text-slate-400"><ShieldCheck size={14} className="text-ite-gold" /> ASTA Member</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;