import React, { useState } from 'react';
import { Phone, MapPin, Mail, Clock, Send, Facebook, AlertCircle, HelpCircle, ChevronDown } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setTimeout(() => {
      setSubmitted(true);
      window.scrollTo(0, 0);
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const faqs = [
    { q: "Do I need to visit the office to book a flight?", a: "No, you can book everything remotely. We accept payments via bank transfer and mobile money for your convenience." },
    { q: "What documents do I need for booking?", a: "For international flights, a valid passport is required. For domestic flights, a valid national ID is sufficient." },
    { q: "Can you help with emergency flight changes?", a: "Yes, our team is available to assist with date changes and rerouting, subject to airline policies." },
    { q: "Do you offer refunds?", a: "Refunds depend on the specific fare rules of the airline ticket purchased. We will advocate on your behalf to process any eligible refunds." }
  ];

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      <div className="relative h-[50vh] min-h-[400px] bg-ite-blue text-white text-center flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-20">
             <img src="https://images.unsplash.com/photo-1516387938699-a93567ec168e?auto=format&fit=crop&q=80&w=1920" alt="Customer support contact center" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
            <span className="text-ite-gold font-bold uppercase tracking-[0.3em] text-sm mb-6 block">We're Here To Help</span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">Contact Us</h1>
            <p className="text-slate-300 text-xl font-light">Start planning your next journey today.</p>
        </div>
      </div>

      <div className="container mx-auto px-6 -mt-24 relative z-20">
        <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden flex flex-col lg:flex-row mb-24 border border-slate-100">
          
          {/* Contact Info Sidebar */}
          <div className="lg:w-1/3 bg-ite-darkBlue text-white p-12 lg:p-16 space-y-12">
            <div>
              <h3 className="text-ite-gold font-bold uppercase tracking-widest text-sm mb-6">Get in Touch</h3>
              <p className="text-slate-400 text-lg font-light leading-relaxed">
                Visit our office or call us directly. Our team is ready to assist you with flight bookings, inquiries, and support.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="bg-white/10 p-3 rounded-full">
                  <MapPin className="text-ite-gold" size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-2">Visit Us</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    60 Liberation Road, Airport<br/>
                    Greater Accra Region, Ghana<br/>
                    (Postal: PMB 3, Kanda, Accra)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="bg-white/10 p-3 rounded-full">
                  <Phone className="text-ite-gold" size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-2">Call Us</h4>
                  <div className="text-slate-400 text-sm flex flex-col space-y-1">
                    <a href="tel:0546855120" className="hover:text-white transition-colors">054 685 5120</a>
                    <a href="tel:0302823536" className="hover:text-white transition-colors">030 282 3536</a>
                    <a href="tel:0302747424" className="hover:text-white transition-colors">030 274 7424</a>
                    <a href="tel:0242254292" className="hover:text-white transition-colors">024 225 4292</a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="bg-white/10 p-3 rounded-full">
                  <Clock className="text-ite-gold" size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-2">Working Hours</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Mon - Fri: 8:00 AM - 5:00 PM<br/>
                    Sat: 9:00 AM - 2:00 PM<br/>
                    Sun: Closed
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="bg-white/10 p-3 rounded-full">
                  <Facebook className="text-ite-gold" size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-2">Social Media</h4>
                  <a href="https://www.facebook.com/profile.php?id=100007716977389" className="text-slate-400 text-sm hover:text-white underline transition-colors">
                    Follow us on Facebook
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Form Section */}
          <div className="lg:w-2/3 p-12 lg:p-20">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <div className="w-24 h-24 bg-green-50 text-green-600 rounded-full flex items-center justify-center mb-8 animate-[bounce_1s]">
                  <Send size={40} />
                </div>
                <h3 className="text-3xl font-serif font-bold text-ite-blue mb-4">Message Sent!</h3>
                <p className="text-slate-600 text-lg mb-8 max-w-md">Thank you for contacting ITE. A member of our team will get back to you shortly.</p>
                <button onClick={() => setSubmitted(false)} className="text-ite-gold font-bold hover:text-amber-700 underline underline-offset-4 transition-colors">Send another message</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h3 className="text-3xl font-serif font-bold text-ite-blue mb-10">Send us a Message</h3>
                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-3 uppercase tracking-wider">Full Name</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      className="w-full px-6 py-4 rounded-xl border-2 border-slate-100 bg-slate-50 focus:border-ite-gold focus:ring-0 focus:bg-white outline-none transition-all font-medium"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-3 uppercase tracking-wider">Email Address</label>
                    <input 
                      type="email" 
                      name="email"
                      required
                      className="w-full px-6 py-4 rounded-xl border-2 border-slate-100 bg-slate-50 focus:border-ite-gold focus:ring-0 focus:bg-white outline-none transition-all font-medium"
                      placeholder="email@example.com"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-8 mb-8">
                   <div>
                    <label className="block text-sm font-bold text-slate-700 mb-3 uppercase tracking-wider">Phone Number</label>
                    <input 
                      type="tel" 
                      name="phone"
                      className="w-full px-6 py-4 rounded-xl border-2 border-slate-100 bg-slate-50 focus:border-ite-gold focus:ring-0 focus:bg-white outline-none transition-all font-medium"
                      placeholder="054 XXX XXXX"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-3 uppercase tracking-wider">Service Interest</label>
                    <div className="relative">
                        <select 
                        name="subject"
                        className="w-full px-6 py-4 rounded-xl border-2 border-slate-100 bg-slate-50 focus:border-ite-gold focus:ring-0 focus:bg-white outline-none transition-all appearance-none font-medium cursor-pointer"
                        value={formData.subject}
                        onChange={handleChange}
                        >
                        <option>Domestic Flight</option>
                        <option>International Flight</option>
                        <option>Corporate Travel</option>
                        <option>Safari Package</option>
                        <option>General Inquiry</option>
                        </select>
                        <ChevronDown className="absolute right-6 top-1/2 transform -translate-y-1/2 text-slate-400 pointer-events-none" size={20} />
                    </div>
                  </div>
                </div>
                <div className="mb-8">
                  <label className="block text-sm font-bold text-slate-700 mb-3 uppercase tracking-wider">Message</label>
                  <textarea 
                    name="message"
                    required
                    rows={5}
                    className="w-full px-6 py-4 rounded-xl border-2 border-slate-100 bg-slate-50 focus:border-ite-gold focus:ring-0 focus:bg-white outline-none transition-all font-medium resize-none"
                    placeholder="Tell us about your travel plans..."
                    value={formData.message}
                    onChange={handleChange}
                  ></textarea>
                </div>
                <button type="submit" className="bg-ite-gold hover:bg-amber-600 text-white px-12 py-5 rounded-full font-bold shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1 w-full md:w-auto text-lg">
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-10 mb-24">
          {/* Emergency Support */}
          <div className="bg-red-50 p-10 rounded-[2rem] border border-red-100 flex items-start gap-6">
             <div className="bg-white p-4 rounded-full shrink-0 shadow-sm">
               <AlertCircle className="text-red-500" size={32} />
             </div>
             <div>
               <h3 className="text-2xl font-bold text-red-900 mb-3">Emergency Support</h3>
               <p className="text-red-800/70 mb-6 text-lg">
                 For urgent issues regarding flights departing within 24 hours, please contact our emergency line.
               </p>
               <a href="tel:0546855120" className="inline-block bg-red-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-red-700 transition-colors shadow-md">Call Emergency Line</a>
             </div>
          </div>

          {/* FAQ */}
          <div className="bg-white p-10 rounded-[2rem] border border-slate-100 shadow-soft">
            <div className="flex items-center gap-4 mb-8">
               <div className="bg-ite-blue/5 p-3 rounded-xl">
                 <HelpCircle className="text-ite-blue" size={24} />
               </div>
               <h3 className="text-2xl font-bold text-ite-blue">Frequently Asked Questions</h3>
            </div>
            <div className="space-y-4">
               {faqs.map((faq, i) => (
                 <div key={i} className="border-b border-slate-100 last:border-0 pb-4 last:pb-0">
                   <button 
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="flex justify-between items-center w-full text-left font-bold text-slate-800 hover:text-ite-gold transition-colors py-2"
                   >
                     {faq.q}
                     <ChevronDown size={20} className={`transform transition-transform duration-300 ${openFaq === i ? 'rotate-180 text-ite-gold' : 'text-slate-300'}`} />
                   </button>
                   <div className={`overflow-hidden transition-all duration-300 ease-in-out ${openFaq === i ? 'max-h-40 opacity-100 mt-2' : 'max-h-0 opacity-0'}`}>
                     <p className="text-slate-500 leading-relaxed">{faq.a}</p>
                   </div>
                 </div>
               ))}
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div className="bg-white p-4 rounded-[2.5rem] shadow-soft border border-slate-100 mb-20">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3970.884570026725!2d-0.1764!3d5.5894!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdf9a5676767677%3A0x123456789abcdef!2s60%20Liberation%20Rd%2C%20Accra%2C%20Ghana!5e0!3m2!1sen!2sus!4v1600000000000!5m2!1sen!2sus" 
            width="100%" 
            height="500" 
            style={{border:0}} 
            allowFullScreen={true} 
            loading="lazy" 
            title="ITE Location"
            className="rounded-[2rem] grayscale hover:grayscale-0 transition-all duration-700"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Contact;