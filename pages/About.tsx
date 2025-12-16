import React from 'react';
import { Target, Heart, Shield, Globe, Users, Award, Briefcase, Leaf } from 'lucide-react';

const About = () => {
  return (
    <div className="pb-20">
      {/* Header - Redesigned */}
      <div className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
             <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=1920" alt="Collaborative team working together" className="w-full h-full object-cover" />
             <div className="absolute inset-0 bg-ite-darkBlue/80 backdrop-blur-sm"></div>
        </div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <span className="text-ite-gold font-bold uppercase tracking-[0.3em] text-sm mb-6 block animate-[fadeIn_1s_ease-out]">Our Story</span>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-8 animate-[fadeInUp_1s_ease-out]">About ITE</h1>
          <p className="text-slate-300 max-w-3xl mx-auto text-xl font-light leading-relaxed animate-[fadeInUp_1.2s_ease-out]">
            Building bridges between cultures and continents through travel excellence for over three decades.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 -mt-20 relative z-20">
        
        {/* Stats Section - Floating */}
        <div className="bg-white rounded-3xl shadow-xl p-10 grid grid-cols-2 md:grid-cols-4 gap-8 mb-24 border border-slate-100">
          <div className="text-center p-4 border-r border-slate-100 last:border-0">
            <div className="text-5xl md:text-6xl font-serif font-bold text-ite-gold mb-2">1992</div>
            <div className="text-xs uppercase tracking-widest text-slate-500 font-bold">Established</div>
          </div>
          <div className="text-center p-4 border-r border-slate-100 last:border-0">
            <div className="text-5xl md:text-6xl font-serif font-bold text-ite-gold mb-2">50k+</div>
            <div className="text-xs uppercase tracking-widest text-slate-500 font-bold">Travelers Served</div>
          </div>
          <div className="text-center p-4 border-r border-slate-100 last:border-0">
            <div className="text-5xl md:text-6xl font-serif font-bold text-ite-gold mb-2">2</div>
            <div className="text-xs uppercase tracking-widest text-slate-500 font-bold">Continents</div>
          </div>
          <div className="text-center p-4">
            <div className="text-5xl md:text-6xl font-serif font-bold text-ite-gold mb-2">A+</div>
            <div className="text-xs uppercase tracking-widest text-slate-500 font-bold">BBB Rating</div>
          </div>
        </div>

        {/* Story Section */}
        <div className="flex flex-col lg:flex-row gap-20 mb-32 items-center">
          <div className="lg:w-1/2 space-y-8">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-ite-blue leading-tight">Founded on Integrity, <br/> Growing through Trust.</h2>
            <div className="w-20 h-1.5 bg-ite-gold rounded-full"></div>
            <p className="text-slate-600 leading-relaxed text-lg">
              International Travel Exchange (ITE) was founded in 1992. Over the past 30+ years, we have grown from a local operation into a reputable global travel management company with offices in New York, USA, and Accra, Ghana.
            </p>
            <p className="text-slate-600 leading-relaxed text-lg">
              Our unique position as both a retail and wholesale agency allows us to offer unmatched pricing and flexibility. We have served a diverse clientele including government institutions, corporations, schools, missionaries, and thousands of individual travelers.
            </p>
          </div>
          <div className="lg:w-1/2 grid grid-cols-2 gap-6">
            <div className="relative group mt-12">
                <img src="https://images.unsplash.com/photo-1499092346589-b9b6be3e94b2?auto=format&fit=crop&q=80&w=800" alt="New York Office Context" className="rounded-2xl shadow-2xl w-full h-80 object-cover" />
                <div className="absolute -bottom-6 -left-6 bg-ite-blue text-white px-6 py-3 rounded-xl shadow-lg font-bold">USA Presence</div>
            </div>
            <div className="relative group">
                <img src="https://images.unsplash.com/photo-1599933758226-628b0ce20853?q=80&w=800&auto=format&fit=crop" alt="Ghana Office Context" className="rounded-2xl shadow-2xl w-full h-80 object-cover" />
                <div className="absolute -top-6 -right-6 bg-ite-gold text-white px-6 py-3 rounded-xl shadow-lg font-bold">Ghana Presence</div>
            </div>
          </div>
        </div>

        {/* Mission & Values */}
        <div className="grid md:grid-cols-3 gap-10 mb-32">
          {[
            { icon: Target, title: "Our Mission", text: "To inspire you to travel the world worry-free, with a commitment to making your travel priorities ours." },
            { icon: Heart, title: "Our Core Values", text: "We serve every client with Integrity, Trust, and Excellence. These are the pillars of our business." },
            { icon: Globe, title: "Global Reach", text: "With licenses from ARC and membership in ASTA, we operate to the highest international standards." }
          ].map((item, i) => (
             <div key={i} className="bg-white p-10 rounded-3xl shadow-soft border border-slate-50 hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
               <div className="w-20 h-20 bg-ite-light/50 rounded-2xl flex items-center justify-center mb-8 mx-auto group-hover:bg-ite-blue transition-colors">
                 <item.icon size={40} className="text-ite-gold" />
               </div>
               <h3 className="text-2xl font-bold text-ite-blue mb-4 text-center">{item.title}</h3>
               <p className="text-slate-600 text-center leading-relaxed text-lg">
                 {item.text}
               </p>
            </div>
          ))}
        </div>

        {/* Global Partners */}
        <div className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-ite-blue mb-6">Global Airline Partners</h2>
            <p className="text-slate-600 max-w-2xl mx-auto text-lg">
              As a licensed wholesale agency, we maintain direct relationships with leading international carriers, ensuring competitive fares and priority handling for our clients.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {['Delta Airlines', 'British Airways', 'Emirates', 'KLM', 'Lufthansa', 'Ethiopian Airlines'].map((airline) => (
              <div key={airline} className="bg-white border border-slate-100 p-8 rounded-2xl shadow-sm flex items-center justify-center text-center font-bold text-slate-400 hover:text-ite-blue hover:border-ite-blue hover:shadow-md transition-all cursor-default h-32">
                {airline}
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-ite-blue mb-6">Dedicated to Excellence</h2>
            <p className="text-slate-600 max-w-2xl mx-auto text-lg">
              Our team consists of certified travel consultants, logistics experts, and customer support specialists working around the clock in two time zones.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              { title: "Executive Leadership", sub: "Strategy & Operations", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800" },
              { title: "Corporate Travel Team", sub: "B2B Solutions", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800" },
              { title: "Travel Consultants", sub: "Customer Experience", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=800" }
            ].map((team, i) => (
              <div key={i} className="group text-center">
                <div className="w-full h-80 bg-slate-200 rounded-2xl overflow-hidden mb-8 relative shadow-lg">
                   <div className="absolute inset-0 bg-ite-blue/20 group-hover:bg-transparent transition-colors z-10"></div>
                   <img src={team.img} alt={team.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-110" />
                </div>
                <h3 className="text-2xl font-bold text-ite-blue mb-1">{team.title}</h3>
                <p className="text-ite-gold font-medium uppercase tracking-wider text-sm">{team.sub}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Sustainability */}
        <div className="mb-32 bg-gradient-to-br from-green-50 to-emerald-50 rounded-[3rem] p-10 md:p-16 flex flex-col md:flex-row items-center gap-16 border border-green-100">
          <div className="md:w-1/2">
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-green-100 p-3 rounded-full text-green-700">
                <Leaf size={28} />
              </div>
              <span className="font-bold text-green-800 uppercase tracking-widest text-sm">Responsibility</span>
            </div>
            <h2 className="text-4xl font-serif font-bold text-ite-blue mb-6">Beyond Just Travel</h2>
            <p className="text-slate-700 leading-relaxed mb-6 text-lg">
              At ITE, we believe in the power of travel to broaden minds, but we also recognize our responsibility to the planet and communities we connect. 
            </p>
            <p className="text-slate-700 leading-relaxed text-lg">
              We actively support local educational initiatives in Ghana and advocate for sustainable tourism practices that preserve cultural heritage and wildlife for future generations.
            </p>
          </div>
          <div className="md:w-1/2 relative">
            <div className="absolute -inset-4 bg-green-200 rounded-[2rem] transform rotate-3"></div>
            <img 
              src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800" 
              alt="Sustainable Travel" 
              className="rounded-[2rem] shadow-2xl w-full h-96 object-cover relative z-10 transform -rotate-2 hover:rotate-0 transition-transform duration-500"
            />
          </div>
        </div>

        {/* Why Choose Us List */}
        <div className="bg-white rounded-[3rem] p-10 md:p-20 shadow-soft border border-slate-100">
          <h2 className="text-4xl font-serif font-bold text-ite-blue text-center mb-16">Why Clients Choose ITE</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
             {[
               "Over 30 years of global experience",
               "Offices in USA and Ghana",
               "Competitive worldwide pricing",
               "Retail and wholesale solutions",
               "Trusted by governments & corporations",
               "Financial protection & licensing",
               "A+ Rating with BBB (New York)",
               "Member of ASTA",
               "24/7 Support for emergencies"
             ].map((item, idx) => (
               <div key={idx} className="flex items-center gap-4 bg-slate-50 p-6 rounded-2xl transition-colors hover:bg-ite-blue group">
                 <Shield className="text-ite-gold shrink-0 group-hover:text-white" size={24} />
                 <span className="text-slate-700 font-medium group-hover:text-white text-lg">{item}</span>
               </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;