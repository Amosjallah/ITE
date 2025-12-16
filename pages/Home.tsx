import React from 'react';
import { Link } from 'react-router-dom';
import { Plane, Globe, Briefcase, Map, ArrowRight, Phone, Star, Quote, ChevronRight } from 'lucide-react';
import TrustBadges from '../components/TrustBadges';

const Home = () => {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section - Redesigned */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=1920" 
            alt="Breathtaking mountain lake landscape" 
            className="w-full h-full object-cover transform scale-105 motion-safe:animate-[pulse_10s_ease-in-out_infinite_alternate]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-ite-blue/20 to-ite-blue/90"></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center">
          <div className="glass-panel p-1 rounded-full px-4 py-2 mb-8 animate-[fadeInDown_1s_ease-out]">
            <span className="text-ite-blue font-bold text-sm tracking-wide uppercase flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-ite-gold animate-pulse"></span>
              Serving Global Travelers Since 1992
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-8 leading-tight drop-shadow-lg max-w-5xl">
            Experience the World <br/>
            <span className="text-ite-lightGold italic">Without Limits</span>
          </h1>
          
          <p className="text-lg md:text-2xl text-slate-100 mb-10 leading-relaxed max-w-2xl font-light drop-shadow-md">
            From corporate delegations to dream vacations, we handle the details so you can enjoy the journey.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-5 w-full justify-center">
            <Link to="/contact" className="bg-ite-gold hover:bg-amber-600 text-white px-10 py-4 rounded-full font-bold text-lg transition-all shadow-glow hover:scale-105">
              Plan Your Trip
            </Link>
            <Link to="/services" className="glass-panel hover:bg-white/20 text-white border border-white/30 px-10 py-4 rounded-full font-bold text-lg transition-all hover:scale-105">
              Explore Services
            </Link>
          </div>
        </div>
        
        {/* Floating Trust Strip */}
        <div className="absolute bottom-0 w-full bg-white/95 backdrop-blur-md border-t border-white/20 py-6 hidden md:block">
           <div className="container mx-auto px-6">
              <TrustBadges />
           </div>
        </div>
      </section>

      {/* Mobile Trust Badges */}
      <div className="md:hidden py-10 bg-white">
        <TrustBadges />
      </div>

      {/* Core Services Preview */}
      <section className="py-24 bg-slate-50 relative">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-ite-blue mb-6">World-Class Travel Solutions</h2>
            <p className="text-slate-600 text-lg">Whether you are an individual explorer, a corporate team, or a wholesale partner, we have the expertise to manage your travel needs.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Card 1 */}
            <div className="bg-white rounded-3xl shadow-soft hover:shadow-2xl transition-all duration-500 p-10 group border border-slate-100 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                <Plane size={100} />
              </div>
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-ite-blue transition-colors duration-300">
                <Plane className="text-ite-blue group-hover:text-white" size={32} strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-bold text-ite-blue mb-4">Flight Booking</h3>
              <p className="text-slate-600 mb-8 leading-relaxed">
                Competitive and affordable fares for both domestic and international flights. We find the best routes for your budget.
              </p>
              <Link to="/services" className="inline-flex items-center text-ite-gold font-bold group-hover:gap-3 transition-all">
                Learn more <ChevronRight size={16} className="ml-1" />
              </Link>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-3xl shadow-soft hover:shadow-2xl transition-all duration-500 p-10 group border border-slate-100 hover:-translate-y-2 relative overflow-hidden">
               <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                <Map size={100} />
              </div>
              <div className="w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-ite-gold transition-colors duration-300">
                <Map className="text-ite-gold group-hover:text-white" size={32} strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-bold text-ite-blue mb-4">Safari & Specialty</h3>
              <p className="text-slate-600 mb-8 leading-relaxed">
                Unique African safari experiences and customized travel itineraries designed to create unforgettable memories.
              </p>
              <Link to="/services" className="inline-flex items-center text-ite-gold font-bold group-hover:gap-3 transition-all">
                Explore packages <ChevronRight size={16} className="ml-1" />
              </Link>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-3xl shadow-soft hover:shadow-2xl transition-all duration-500 p-10 group border border-slate-100 hover:-translate-y-2 relative overflow-hidden">
               <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                <Briefcase size={100} />
              </div>
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-ite-blue transition-colors duration-300">
                <Briefcase className="text-ite-blue group-hover:text-white" size={32} strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-bold text-ite-blue mb-4">Corporate Travel</h3>
              <p className="text-slate-600 mb-8 leading-relaxed">
                End-to-end management for governments, schools, and corporations. We handle the logistics so you handle the business.
              </p>
              <Link to="/corporate" className="inline-flex items-center text-ite-gold font-bold group-hover:gap-3 transition-all">
                For Business <ChevronRight size={16} className="ml-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Destinations Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div className="max-w-2xl">
              <span className="text-ite-gold font-bold uppercase tracking-widest text-sm mb-4 block">Top Destinations</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-ite-blue">Popular Travel Routes</h2>
            </div>
            <Link to="/services" className="hidden md:inline-flex items-center px-6 py-3 rounded-full border border-slate-200 text-ite-blue font-semibold hover:bg-ite-blue hover:text-white transition-all mt-4 md:mt-0">
              View all destinations <ArrowRight size={16} className="ml-2" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 h-[600px] md:h-[500px]">
            <div className="col-span-2 md:col-span-2 relative rounded-3xl overflow-hidden group shadow-lg cursor-pointer">
              <img src="https://images.unsplash.com/photo-1616191225573-0498a4115147?auto=format&fit=crop&q=80&w=800" alt="Accra, Ghana Independence Arch" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-8">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="text-ite-gold text-sm font-bold uppercase mb-2 block">Ghana</span>
                  <h3 className="text-white font-serif text-3xl font-bold">Accra</h3>
                  <p className="text-slate-300 text-sm mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">The gateway to West Africa.</p>
                </div>
              </div>
            </div>
            <div className="col-span-1 md:col-span-1 relative rounded-3xl overflow-hidden group shadow-lg cursor-pointer mt-0 md:mt-12">
              <img src="https://images.unsplash.com/photo-1496442226666-8d4a0e29f122?auto=format&fit=crop&q=80&w=800" alt="New York Skyline" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-8">
                 <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="text-ite-gold text-xs font-bold uppercase mb-1 block">USA</span>
                  <h3 className="text-white font-serif text-2xl font-bold">New York</h3>
                </div>
              </div>
            </div>
            <div className="col-span-1 md:col-span-1 relative rounded-3xl overflow-hidden group shadow-lg cursor-pointer mb-0 md:mb-12">
              <img src="https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&q=80&w=800" alt="London Big Ben" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-8">
                 <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="text-ite-gold text-xs font-bold uppercase mb-1 block">UK</span>
                  <h3 className="text-white font-serif text-2xl font-bold">London</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Intro to About */}
      <section className="py-24 bg-ite-darkBlue text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-2/3 h-full opacity-5 pointer-events-none">
           <Globe size={800} strokeWidth={0.5} />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 relative group">
               <div className="absolute -inset-4 bg-gradient-to-r from-ite-gold to-amber-600 rounded-3xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity"></div>
               <img 
                 src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800" 
                 alt="Professional Corporate Team" 
                 className="relative rounded-2xl shadow-2xl border border-white/10"
               />
            </div>
            <div className="lg:w-1/2 space-y-8">
              <h2 className="text-4xl md:text-5xl font-serif font-bold leading-tight">Bridging Continents <br/> Since 1992</h2>
              <p className="text-slate-300 text-lg leading-relaxed font-light">
                With operational offices in New York and Accra, ITE serves a diverse clientele ranging from government institutions to families on vacation. Our mission is simple: 
                <span className="text-ite-gold block mt-4 text-2xl font-serif italic">"To inspire you to travel the world worry-free."</span>
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/5">
                  <div className="h-2 w-2 bg-ite-gold rounded-full shadow-[0_0_10px_#d97706]"></div>
                  <span className="font-medium">Member of ASTA & ARC Licensed</span>
                </li>
                <li className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/5">
                  <div className="h-2 w-2 bg-ite-gold rounded-full shadow-[0_0_10px_#d97706]"></div>
                  <span className="font-medium">Financial failure protection for investments</span>
                </li>
                <li className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/5">
                  <div className="h-2 w-2 bg-ite-gold rounded-full shadow-[0_0_10px_#d97706]"></div>
                  <span className="font-medium">Retail & Wholesale ticketing solutions</span>
                </li>
              </ul>
              <Link to="/about" className="inline-block mt-6 bg-white text-ite-blue px-8 py-4 rounded-full font-bold hover:bg-slate-100 transition-colors shadow-lg">
                Read Our Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-ite-blue mb-6">Client Testimonials</h2>
            <p className="text-slate-600 text-lg">See what our partners and travelers have to say about their experience with ITE.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { text: "ITE managed our entire corporate delegation to the UN Assembly. The attention to detail and logistics support was flawless.", name: "Kwame A.", role: "Government Official" },
              { text: "Planning a family safari seemed overwhelming until we contacted ITE. They handled flights, hotels, and tours perfectly.", name: "Sarah Jenkins", role: "Leisure Traveler" },
              { text: "As a missionary group, budget is key. ITE found us incredible fares that allowed us to bring more volunteers.", name: "Rev. David O.", role: "Mission Team Leader" }
            ].map((t, i) => (
              <div key={i} className="bg-white p-10 rounded-3xl shadow-soft border border-slate-50 hover:shadow-xl transition-all hover:-translate-y-1">
                <div className="flex gap-1 text-ite-gold mb-6">
                  {[1,2,3,4,5].map(i => <Star key={i} size={18} fill="currentColor" />)}
                </div>
                <p className="text-slate-600 mb-8 italic leading-relaxed text-lg">"{t.text}"</p>
                <div className="flex items-center gap-4 border-t border-slate-100 pt-6">
                  <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
                    <Quote size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-ite-blue">{t.name}</h4>
                    <p className="text-sm text-ite-gold font-medium">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-ite-blue/5 skew-y-3 transform origin-bottom-right"></div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-ite-blue mb-8">Ready to Start Your Journey?</h2>
          <p className="text-slate-600 mb-12 max-w-2xl mx-auto text-xl font-light">
            Contact our expert agents today for a quote. Whether it's a complex multi-city itinerary or a simple weekend getaway, we're here to help.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
             <Link to="/contact" className="bg-gradient-to-r from-ite-gold to-amber-600 hover:to-amber-700 text-white px-10 py-5 rounded-full font-bold text-lg transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1">
                Get a Quote
              </Link>
              <a href="tel:+233546855120" className="flex items-center justify-center gap-3 text-ite-blue bg-white border-2 border-slate-200 hover:border-ite-blue hover:text-white hover:bg-ite-blue px-10 py-5 rounded-full font-bold text-lg transition-all">
                <Phone size={22} /> Call Now
              </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;