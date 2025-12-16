import React from 'react';
import { Plane, Map, Building, Briefcase, Ticket, Users, Globe, HelpCircle, ShieldAlert, FileCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const ServiceCard = ({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) => (
  <div className="bg-white p-10 rounded-3xl shadow-soft hover:shadow-2xl transition-all duration-300 border border-slate-100 group hover:-translate-y-2">
    <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-ite-blue transition-colors">
      <Icon size={32} className="text-ite-blue group-hover:text-white transition-colors" />
    </div>
    <h3 className="text-2xl font-bold text-ite-blue mb-4">{title}</h3>
    <p className="text-slate-600 leading-relaxed text-lg">{desc}</p>
  </div>
);

const Services = () => {
  return (
    <div className="pb-20">
      {/* Hero */}
      <div className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden bg-ite-darkBlue">
        <img 
          src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=1920" 
          alt="Adventurous travel moment" 
          className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-overlay"
        />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <span className="text-ite-gold font-bold uppercase tracking-[0.3em] text-sm mb-6 block">What We Do</span>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-8">Our Services</h1>
          <p className="text-slate-300 text-xl max-w-3xl mx-auto font-light leading-relaxed">
            Comprehensive travel solutions tailored to meet the diverse needs of individuals, corporations, and institutions worldwide.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
          <ServiceCard 
            icon={Plane}
            title="Domestic Flight Booking"
            desc="Affordable and convenient domestic airfare booking within Ghana and the USA. We ensure you get the best connection times and prices."
          />
          <ServiceCard 
            icon={Globe}
            title="International Flights"
            desc="Competitive global airfare pricing to any destination. Leveraging our wholesale status to get you fares not found online."
          />
          <ServiceCard 
            icon={Ticket}
            title="Wholesale Services"
            desc="Support for other travel agencies with bulk and negotiated fare services. We empower smaller agencies to compete globally."
          />
          <ServiceCard 
            icon={Map}
            title="African Safari & Specialty"
            desc="Curated safari tours and unique destination experiences tailored to your interests. Experience the beauty of Africa with ITE."
          />
          <ServiceCard 
            icon={Building}
            title="Corporate Travel"
            desc="Travel management for governments, corporations, and NGOs. We optimize your travel budget and handle all logistics."
          />
           <ServiceCard 
            icon={Users}
            title="Group & Institutional"
            desc="Specialized solutions for schools, missionaries, and large groups. We handle the complexity of moving people together."
          />
        </div>

        {/* How It Works */}
        <div className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-ite-blue mb-6">How We Work</h2>
            <p className="text-slate-600 text-lg">A seamless process from inquiry to takeoff.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-12 relative">
            <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-slate-100 -z-10"></div>
            {[
              { num: "01", title: "Consultation", text: "Contact us via phone or form. We discuss your preferences, budget, and travel dates.", color: "bg-ite-blue" },
              { num: "02", title: "Itinerary Design", text: "Our experts build a custom itinerary or find the best flight options and present them to you.", color: "bg-ite-gold" },
              { num: "03", title: "Booking & Support", text: "We finalize the booking, issue tickets, and provide 24/7 support throughout your journey.", color: "bg-ite-blue" }
            ].map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center bg-white p-6 rounded-3xl">
                <div className={`w-20 h-20 ${step.color} text-white rounded-2xl flex items-center justify-center font-bold text-3xl mb-8 shadow-lg transform rotate-3`}>
                  {step.num}
                </div>
                <h3 className="font-bold text-2xl mb-4 text-ite-blue">{step.title}</h3>
                <p className="text-slate-600 leading-relaxed px-4">{step.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Info Section */}
        <div className="grid md:grid-cols-2 gap-10 mb-32">
          <div className="bg-slate-50 p-12 rounded-[2rem] border border-slate-200">
            <div className="flex items-center gap-6 mb-8">
              <div className="bg-white p-4 rounded-xl shadow-sm">
                 <FileCheck className="text-ite-blue" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-ite-blue">Document Assistance</h3>
            </div>
            <p className="text-slate-600 mb-6 text-lg">
              Travel requires more than just a ticket. We assist with:
            </p>
            <ul className="space-y-4 text-slate-700 mb-4">
              <li className="flex items-center gap-4 bg-white p-4 rounded-xl"><div className="w-2 h-2 bg-ite-gold rounded-full"></div> Visa application guidance</li>
              <li className="flex items-center gap-4 bg-white p-4 rounded-xl"><div className="w-2 h-2 bg-ite-gold rounded-full"></div> Passport renewal information</li>
              <li className="flex items-center gap-4 bg-white p-4 rounded-xl"><div className="w-2 h-2 bg-ite-gold rounded-full"></div> Health and vaccination requirements</li>
            </ul>
          </div>
          <div className="bg-slate-50 p-12 rounded-[2rem] border border-slate-200">
            <div className="flex items-center gap-6 mb-8">
              <div className="bg-white p-4 rounded-xl shadow-sm">
                 <ShieldAlert className="text-ite-gold" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-ite-blue">Travel Insurance</h3>
            </div>
            <p className="text-slate-600 mb-6 text-lg">
              Travel worry-free knowing your investment is protected. We offer comprehensive travel insurance packages covering:
            </p>
            <ul className="space-y-4 text-slate-700 mb-4">
              <li className="flex items-center gap-4 bg-white p-4 rounded-xl"><div className="w-2 h-2 bg-ite-blue rounded-full"></div> Trip cancellation and interruption</li>
              <li className="flex items-center gap-4 bg-white p-4 rounded-xl"><div className="w-2 h-2 bg-ite-blue rounded-full"></div> Emergency medical evacuation</li>
              <li className="flex items-center gap-4 bg-white p-4 rounded-xl"><div className="w-2 h-2 bg-ite-blue rounded-full"></div> Lost or delayed baggage</li>
            </ul>
          </div>
        </div>

        {/* Highlight Section */}
        <div className="bg-ite-blue rounded-[3rem] p-10 md:p-16 flex flex-col md:flex-row items-center gap-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-ite-gold/10 skew-x-12"></div>
          <div className="md:w-1/2 relative z-10">
             <div className="relative">
                 <div className="absolute inset-0 bg-ite-gold rounded-[2rem] transform rotate-3 translate-x-4 translate-y-4"></div>
                 <img src="https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=800" alt="Safari Experience" className="rounded-[2rem] shadow-2xl relative z-10" />
             </div>
          </div>
          <div className="md:w-1/2 relative z-10 text-white">
             <h2 className="text-4xl font-serif font-bold mb-6">Experience the Extraordinary</h2>
             <p className="text-slate-300 mb-10 text-xl font-light leading-relaxed">
               Our specialty travel division focuses on creating customized itineraries. Whether it's a honeymoon in Zanzibar, a business delegation to London, or a school trip to Washington D.C., we handle the details.
             </p>
             <Link to="/contact" className="inline-block bg-white text-ite-blue px-10 py-4 rounded-full font-bold hover:bg-ite-gold hover:text-white transition-colors shadow-lg">
               Start Planning Today
             </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;