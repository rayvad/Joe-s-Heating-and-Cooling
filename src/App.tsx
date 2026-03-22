import React, { useState } from 'react';
import { Phone, Wrench, Wind, Thermometer, Star, ShieldCheck, Clock, MapPin, Facebook, Twitter, Instagram, Menu, X } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-body text-gray-800">
      {/* Sticky Navigation */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="sticky top-0 z-50 bg-white shadow-md"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex-shrink-0 flex flex-col justify-center">
              <div className="flex items-center">
                <Thermometer className="h-6 w-6 md:h-8 md:w-8 text-hvac-blue mr-2" />
                <span className="font-sans font-bold text-xl md:text-2xl text-hvac-blue tracking-tight">
                  Joe's <span className="text-gray-900">Heating and Cooling</span>
                </span>
              </div>
              <span className="text-[10px] md:text-xs text-gray-500 font-medium ml-8 md:ml-10 uppercase tracking-wider">
                Heating and Cooling Services
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#services" className="text-gray-600 hover:text-hvac-blue font-medium transition-colors">Services</a>
              <a href="#testimonials" className="text-gray-600 hover:text-hvac-blue font-medium transition-colors">Reviews</a>
              <div className="flex items-center text-hvac-blue font-bold text-lg">
                <Phone className="h-5 w-5 mr-2" />
                (555) 123-4567
              </div>
              <a 
                href="#contact" 
                className="bg-service-yellow hover:bg-service-yellow-hover text-hvac-blue font-bold py-3 px-6 rounded-md shadow-sm transition-all transform hover:-translate-y-0.5"
              >
                CONTACT US NOW!
              </a>
            </div>

            {/* Mobile Navigation Controls */}
            <div className="flex md:hidden items-center space-x-3">
              {/* Mobile "Call Now" - Prominent as requested */}
              <a 
                href="#contact" 
                className="flex items-center justify-center bg-service-yellow text-hvac-blue font-bold py-2 px-3 text-sm rounded-md shadow-sm"
              >
                CONTACT US NOW!
              </a>
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-gray-600 hover:text-hvac-blue focus:outline-none"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-4 pt-2 pb-4 space-y-1 shadow-lg">
            <a href="#services" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-hvac-blue hover:bg-gray-50" onClick={() => setIsMobileMenuOpen(false)}>Services</a>
            <a href="#testimonials" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-hvac-blue hover:bg-gray-50" onClick={() => setIsMobileMenuOpen(false)}>Reviews</a>
            <a href="#contact" className="block w-full text-center mt-4 bg-hvac-blue text-white font-bold py-3 px-4 rounded-md" onClick={() => setIsMobileMenuOpen(false)}>
              CONTACT US NOW!
            </a>
          </div>
        )}
      </motion.nav>

      {/* Hero Section */}
      <section className="relative bg-hvac-blue text-white overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=2069&auto=format&fit=crop" 
            alt="A professional technician in a blue uniform with yellow accents repairing a residential AC unit in a sunny backyard. High-end, cinematic lighting." 
            className="w-full h-full object-cover opacity-30"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-hvac-blue-dark/90 to-hvac-blue/70 mix-blend-multiply"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Hero Copy */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="text-center lg:text-left order-2 lg:order-1"
            >
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-service-yellow/20 text-service-yellow font-semibold text-sm mb-6 border border-service-yellow/30">
                <Clock className="w-4 h-4 mr-2" /> 24/7 Emergency Response
              </div>
              <h1 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight mb-6">
                Reliable HVAC Solutions in Alabama
              </h1>
              <p className="text-lg sm:text-xl text-gray-200 mb-8 max-w-2xl mx-auto lg:mx-0">
                Trusted by the Hoover and Birmingham area for over 15 years. Licensed, insured, and ready 24/7 to restore your comfort.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <img key={i} className="inline-block h-10 w-10 rounded-full ring-2 ring-hvac-blue" src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="Customer" />
                  ))}
                </div>
                <div className="text-sm text-gray-300">
                  <div className="flex items-center text-service-yellow">
                    <Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" />
                  </div>
                  <span className="font-medium text-white">500+</span> 5-Star Reviews
                </div>
              </div>
            </motion.div>

            {/* Lead Form - Appears above the fold on mobile via flex-col-reverse or just natural stacking */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-xl shadow-2xl p-6 sm:p-8 w-full max-w-md mx-auto lg:ml-auto border-t-4 border-service-yellow order-1 lg:order-2"
            >
              <h2 className="font-sans text-2xl font-bold text-hvac-blue mb-2 text-center">Get Your Free Quote</h2>
              <p className="text-gray-500 text-center text-sm mb-6">Fast, upfront pricing. No hidden fees.</p>
              
              {isSubmitted ? (
                <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center animate-in fade-in duration-500">
                  <ShieldCheck className="w-12 h-12 text-green-500 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-green-800 mb-2">Success!</h3>
                  <p className="text-green-700 font-medium">Your request has been received! Joe's team will contact you shortly.</p>
                </div>
              ) : (
                <form className="space-y-4" onSubmit={handleSubmit}>
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input type="text" id="name" className="w-full px-4 py-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-hvac-blue focus:border-hvac-blue transition-colors bg-gray-50 text-gray-900" placeholder="John Doe" required />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                    <input type="email" id="email" className="w-full px-4 py-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-hvac-blue focus:border-hvac-blue transition-colors bg-gray-50 text-gray-900" placeholder="john@example.com" required />
                  </div>
                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-1">Service Needed</label>
                    <select id="service" className="w-full px-4 py-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-hvac-blue focus:border-hvac-blue transition-colors bg-gray-50 text-gray-900" required>
                      <option value="">Select a service...</option>
                      <option value="ac">AC</option>
                      <option value="heating">Heating</option>
                      <option value="maintenance">Maintenance</option>
                    </select>
                  </div>
                  <button type="submit" className="w-full bg-service-yellow hover:bg-service-yellow-hover text-hvac-blue font-bold text-lg py-4 px-6 rounded-md shadow-md transition-all transform hover:-translate-y-0.5 mt-2">
                    Submit Request
                  </button>
                  <p className="text-xs text-center text-gray-400 mt-4 flex items-center justify-center">
                    <ShieldCheck className="w-4 h-4 mr-1" /> Your information is secure.
                  </p>
                </form>
              )}
            </motion.div>

          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-white border-b border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-semibold text-gray-400 uppercase tracking-wider mb-6">Certified & Trusted By</p>
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.8 }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.2 }
              }
            }}
            className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500"
          >
            {/* Simulated Logos */}
            <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="flex items-center font-bold text-xl text-gray-800">
              <span className="bg-blue-900 text-white px-2 py-1 rounded mr-2 text-sm">BBB</span> Accredited Business
            </motion.div>
            <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="flex items-center font-bold text-xl text-gray-800">
              <ShieldCheck className="w-8 h-8 mr-2 text-red-600" /> NATE Certified
            </motion.div>
            <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="flex items-center font-bold text-xl text-gray-800">
              <img src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg" alt="Google" className="w-8 h-8 mr-2" />
              <div className="flex text-yellow-400"><Star className="w-5 h-5 fill-current"/><Star className="w-5 h-5 fill-current"/><Star className="w-5 h-5 fill-current"/><Star className="w-5 h-5 fill-current"/><Star className="w-5 h-5 fill-current"/></div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Service Grid */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="font-sans text-3xl md:text-4xl font-bold text-hvac-blue mb-4">Expert HVAC Services</h2>
            <p className="text-lg text-gray-600">From emergency repairs to complete system replacements, our certified technicians handle it all with precision and care.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Service 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden group hover:border-service-yellow hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="h-48 overflow-hidden relative">
                <img 
                  src="https://images.unsplash.com/photo-1581094288338-2314dddb7ece?q=80&w=2070&auto=format&fit=crop" 
                  alt="AC Repair" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-hvac-blue/20 group-hover:bg-transparent transition-colors duration-300"></div>
              </div>
              <div className="p-8">
                <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mb-6 group-hover:bg-service-yellow/20 transition-colors">
                  <Wind className="w-6 h-6 text-hvac-blue" />
                </div>
                <h3 className="font-sans text-xl font-bold text-gray-900 mb-3">AC Repair & Install</h3>
                <p className="text-gray-600 mb-6">Fast, reliable air conditioning repair to keep your home cool during the hottest summer days. We service all major brands.</p>
                <a href="#" className="inline-flex items-center font-semibold text-hvac-blue group-hover:text-hvac-blue-dark">
                  Learn more <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                </a>
              </div>
            </motion.div>

            {/* Service 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden group hover:border-service-yellow hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="h-48 overflow-hidden relative">
                <img 
                  src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=2070&auto=format&fit=crop" 
                  alt="A close-up of a technician's hands (blue gloves/sleeves) working on a modern furnace with yellow specialized tools." 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-hvac-blue/20 group-hover:bg-transparent transition-colors duration-300"></div>
              </div>
              <div className="p-8">
                <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mb-6 group-hover:bg-service-yellow/20 transition-colors">
                  <Thermometer className="w-6 h-6 text-hvac-blue" />
                </div>
                <h3 className="font-sans text-xl font-bold text-gray-900 mb-3">Furnace Maintenance</h3>
                <p className="text-gray-600 mb-6">Ensure your heating system is ready for winter. We provide comprehensive tune-ups, repairs, and energy-efficient installations.</p>
                <a href="#" className="inline-flex items-center font-semibold text-hvac-blue group-hover:text-hvac-blue-dark">
                  Learn more <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                </a>
              </div>
            </motion.div>

            {/* Service 3 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden group hover:border-service-yellow hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="h-48 overflow-hidden relative">
                <img 
                  src="https://images.unsplash.com/photo-1605810230434-7631ac76ec81?q=80&w=2070&auto=format&fit=crop" 
                  alt="Indoor Air Quality" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-hvac-blue/20 group-hover:bg-transparent transition-colors duration-300"></div>
              </div>
              <div className="p-8">
                <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mb-6 group-hover:bg-service-yellow/20 transition-colors">
                  <Wrench className="w-6 h-6 text-hvac-blue" />
                </div>
                <h3 className="font-sans text-xl font-bold text-gray-900 mb-3">Indoor Air Quality</h3>
                <p className="text-gray-600 mb-6">Breathe easier with our air purification, humidification, and duct cleaning services designed to remove allergens and pollutants.</p>
                <a href="#" className="inline-flex items-center font-semibold text-hvac-blue group-hover:text-hvac-blue-dark">
                  Learn more <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Social Proof / Testimonials */}
      <section id="testimonials" className="py-20 bg-hvac-blue text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="font-sans text-3xl md:text-4xl font-bold mb-4">Don't Just Take Our Word For It</h2>
            <p className="text-lg text-blue-200">See what your neighbors are saying about our 5-star service.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Sarah Jenkins", location: "Local Resident", text: "My AC died on the hottest day of July. Joe's team was here within 2 hours and had it running perfectly. The technician was polite, clean, and explained everything clearly. Highly recommend!" },
              { name: "Michael T.", location: "Homeowner", text: "We've used Joe's Heating and Cooling for our annual maintenance for 5 years. They are always on time, honest about what needs fixing, and their prices are very fair. Great local business." },
              { name: "David & Lisa", location: "New Homeowners", text: "Replaced our entire 20-year-old HVAC system. The crew was incredibly professional, laid down drop cloths everywhere, and finished the job in one day. Our energy bills have dropped significantly!" }
            ].map((testimonial, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.2 }}
                className="bg-hvac-blue-dark rounded-xl p-8 border border-white/10 relative"
              >
                <div className="absolute top-0 right-0 -mt-4 mr-8 bg-service-yellow text-hvac-blue-dark p-2 rounded-full">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" /></svg>
                </div>
                <div className="flex text-service-yellow mb-4">
                  <Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" />
                </div>
                <p className="text-gray-300 mb-6 italic">"{testimonial.text}"</p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-blue-800 rounded-full flex items-center justify-center font-bold text-white mr-3">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-white">{testimonial.name}</h4>
                    <p className="text-sm text-blue-300">{testimonial.location}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-service-yellow">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        >
          <h2 className="font-sans text-3xl md:text-4xl font-bold text-hvac-blue-dark mb-6">Need Service Right Now?</h2>
          <p className="text-xl text-hvac-blue-dark/80 mb-8 font-medium">Our dispatchers are standing by 24/7 to send a certified technician to your door.</p>
          <a 
            href="tel:5551234567" 
            className="inline-flex items-center justify-center bg-hvac-blue hover:bg-hvac-blue-dark text-white font-bold text-xl py-4 px-8 rounded-md shadow-lg transition-all transform hover:scale-105"
          >
            <Phone className="w-6 h-6 mr-3" />
            Call (555) 123-4567
          </a>
        </motion.div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-gray-900 text-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12"
          >
            
            {/* Brand */}
            <div>
              <div className="flex items-center mb-6">
                <Thermometer className="h-8 w-8 text-service-yellow mr-2" />
                <span className="font-sans font-bold text-2xl text-white tracking-tight">
                  Joe's <span className="text-service-yellow">Heating and Cooling</span>
                </span>
              </div>
              <p className="text-gray-400 mb-6">Providing top-tier heating and cooling services to the Hoover and Birmingham area for over 15 years. Your comfort is our business.</p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-service-yellow transition-colors"><Facebook className="w-6 h-6" /></a>
                <a href="#" className="text-gray-400 hover:text-service-yellow transition-colors"><Twitter className="w-6 h-6" /></a>
                <a href="#" className="text-gray-400 hover:text-service-yellow transition-colors"><Instagram className="w-6 h-6" /></a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-sans font-bold text-lg mb-6 border-b border-gray-800 pb-2">Quick Links</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-400 hover:text-service-yellow transition-colors">Home</a></li>
                <li><a href="#services" className="text-gray-400 hover:text-service-yellow transition-colors">Our Services</a></li>
                <li><a href="#testimonials" className="text-gray-400 hover:text-service-yellow transition-colors">Customer Reviews</a></li>
                <li><a href="#contact" className="text-gray-400 hover:text-service-yellow transition-colors">Contact</a></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="font-sans font-bold text-lg mb-6 border-b border-gray-800 pb-2">Our Location & Get In Touch</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <MapPin className="w-5 h-5 text-service-yellow mr-3 mt-1 flex-shrink-0" />
                  <span className="text-gray-400">123 Service Blvd<br />Hoover, AL 35244<br />(Birmingham Area)</span>
                </li>
                <li className="flex items-center">
                  <Phone className="w-5 h-5 text-service-yellow mr-3 flex-shrink-0" />
                  <a href="tel:5551234567" className="text-gray-400 font-bold hover:text-service-yellow transition-colors">(555) 123-4567</a>
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-service-yellow mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                  <a href="mailto:service@joesheatingandcooling.com" className="text-gray-400 hover:text-service-yellow transition-colors">service@joesheatingandcooling.com</a>
                </li>
              </ul>
            </div>

            {/* Hours */}
            <div>
              <h3 className="font-sans font-bold text-lg mb-6 border-b border-gray-800 pb-2">Hours of Operation</h3>
              <ul className="space-y-3 text-gray-400">
                <li className="flex justify-between"><span>Monday - Friday:</span> <span>8:00 AM - 6:00 PM</span></li>
                <li className="flex justify-between"><span>Saturday:</span> <span>9:00 AM - 4:00 PM</span></li>
                <li className="flex justify-between"><span>Sunday:</span> <span>Closed</span></li>
                <li className="mt-4 pt-4 border-t border-gray-800 text-service-yellow font-bold flex items-center">
                  <Clock className="w-4 h-4 mr-2" /> Open 24/7 for Emergencies
                </li>
              </ul>
            </div>

          </motion.div>
          
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm mb-4 md:mb-0">© {new Date().getFullYear()} Joe's Heating and Cooling. All rights reserved.</p>
            <div className="flex space-x-4 text-sm text-gray-500">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
