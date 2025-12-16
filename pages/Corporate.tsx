import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { CheckCircle, Building2, TrendingDown, Landmark, GraduationCap, Heart, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';

const data = [
  { name: 'Flight Costs', unmanaged: 100, managed: 85 },
  { name: 'Hotel Rates', unmanaged: 100, managed: 80 },
  { name: 'Hidden Fees', unmanaged: 100, managed: 40 },
  { name: 'Admin Time', unmanaged: 100, managed: 30 },
];

const Corporate = () => {
  return (
    <div className="pb-20">
      <div className="relative h-[60vh] min-h-[500px] flex items-center bg-ite-darkBlue text-white overflow-hidden">
        <div className="absolute inset-0">
             <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1920" alt="Modern corporate skyscrapers" className="w-full h-full object-cover opacity-40 mix-blend-overlay" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
           <span className="text-ite-gold font-bold uppercase tracking-[0.3em] text-sm mb-6 block">For Business & Government</span>
           <h1 className="text-5xl md:text-7xl font-serif font-bold mb-8 max-w-4xl">Corporate & Institutional Travel</h1>
           <p className="text-xl md:text-2xl text-slate-300 max-w-2xl font-light leading-relaxed">
             We provide reliable, cost-effective travel management solutions for organizations that demand excellence and accountability.
           </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-24">
        
        {/* Industries We Serve */}
        <div className="mb-32">
          <div className="text-center mb-16">
             <h2 className="text-4xl font-serif font-bold text-ite-blue mb-6">Sectors We Serve</h2>
             <p className="text-slate-600 text-lg max-w-2xl mx-auto">Tailored expertise for every type of organization.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: Landmark, title: "Government", text: "Diplomatic missions, official delegations, and state visits requiring high security and protocol." },
              { icon: Building2, title: "Corporations", text: "Multinational companies needing cost optimization, policy compliance, and streamlined booking." },
              { icon: GraduationCap, title: "Education", text: "Study abroad programs, faculty conferences, and student group travel logistics." },
              { icon: Heart, title: "Non-Profits", text: "Missionary trips, NGO deployments, and humanitarian aid travel with budget sensitivity." }
            ].map((sector, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl shadow-soft border border-slate-100 hover:border-ite-gold transition-all duration-300 hover:-translate-y-2 group">
                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-ite-blue group-hover:text-white transition-colors">
                  <sector.icon size={32} className="text-ite-blue group-hover:text-white" />
                </div>
                <h3 className="font-bold text-xl mb-4 text-center text-ite-blue">{sector.title}</h3>
                <p className="text-sm text-slate-600 text-center leading-relaxed">{sector.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-20 mb-32">
          {/* Main Content */}
          <div className="lg:w-1/2">
            <h2 className="text-4xl font-serif font-bold text-ite-blue mb-8">Why Partner with ITE?</h2>
            <p className="text-slate-600 text-lg mb-10 leading-relaxed">
              Managing travel for an organization is complex. ITE simplifies the process, offering a single point of contact for all logistics, reporting, and emergency support. We have extensive experience working with government bodies, educational institutions, and multinational corporations.
            </p>
            
            <div className="space-y-6 mb-12">
              {[
                "Dedicated account management",
                "Negotiated corporate fares",
                "24/7 Global support",
                "Comprehensive reporting",
                "Policy compliance enforcement",
                "Group travel logistics"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 bg-slate-50 p-4 rounded-xl">
                  <CheckCircle className="text-ite-gold shrink-0" size={24} />
                  <span className="font-medium text-slate-800 text-lg">{item}</span>
                </div>
              ))}
            </div>

            <Link to="/contact" className="bg-ite-blue text-white px-10 py-4 rounded-full font-bold shadow-lg hover:bg-slate-800 transition-colors inline-block">
              Request a Corporate Proposal
            </Link>
          </div>

          {/* Visualization Side */}
          <div className="lg:w-1/2 bg-white p-10 rounded-[2.5rem] shadow-xl border border-slate-100">
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-green-100 p-3 rounded-full text-green-700">
                  <TrendingDown size={28} />
              </div>
              <h3 className="text-2xl font-bold text-slate-800">Potential Savings</h3>
            </div>
            <p className="text-slate-500 mb-8 text-lg">
              Comparison of travel expenses: Unmanaged Booking vs. ITE Managed Travel (Indexed at 100)
            </p>
            
            <div className="h-[400px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 5 }} barGap={0} barCategoryGap="20%">
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="name" tick={{fontSize: 12, fill: '#64748b'}} axisLine={false} tickLine={false} />
                  <YAxis hide />
                  <Tooltip 
                    cursor={{fill: 'transparent'}}
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                  />
                  <Bar dataKey="unmanaged" fill="#cbd5e1" name="Self-Booking" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="managed" fill="#d97706" name="With ITE" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-8 flex justify-center gap-8 text-sm">
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 bg-slate-300 rounded-md"></div>
                <span className="text-slate-600">Standard Market Rate</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 bg-ite-gold rounded-md"></div>
                <span className="font-bold text-ite-blue">ITE Corporate Rate</span>
              </div>
            </div>
          </div>
        </div>

        {/* Workflow */}
        <div className="bg-gradient-to-r from-ite-darkBlue to-ite-blue rounded-[3rem] p-12 md:p-20 text-white shadow-2xl">
          <div className="flex items-center gap-6 mb-12">
            <div className="bg-white/10 p-4 rounded-2xl">
              <Briefcase size={40} className="text-ite-gold" />
            </div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold">The Management Workflow</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-10 text-center md:text-left">
            {[
              { step: "1", title: "Request", text: "Employee or admin submits travel request via our portal or dedicated email." },
              { step: "2", title: "Approval & Booking", text: "ITE verifies against policy, secures best rates, and issues tickets upon approval." },
              { step: "3", title: "Reporting", text: "Monthly reports provided on spend, savings, and traveler tracking." }
            ].map((item, i) => (
              <div key={i} className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors">
                <span className="text-ite-gold font-bold text-5xl opacity-50 mb-4 block">{item.step}</span>
                <h3 className="font-bold text-xl mb-4 text-white">{item.title}</h3>
                <p className="text-slate-300 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Corporate;