import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1000);
  };

  return (
    <div className="bg-cream min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="font-serif text-4xl md:text-5xl text-charcoal mb-4">Contact Us</h1>
          <p className="text-charcoal-light text-sm max-w-2xl mx-auto">
            We're here to assist you with any inquiries about our products, your orders, or beauty advice.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information & Map */}
          <div className="space-y-10">
            <div className="bg-white p-8 border border-gold/10">
              <h2 className="font-serif text-2xl mb-6">Visit Our Store</h2>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="text-gold mt-1 flex-shrink-0" size={20} />
                  <div>
                    <h3 className="text-sm font-medium uppercase tracking-wider mb-1">Address</h3>
                    <p className="text-sm text-charcoal-light leading-relaxed">
                      123 Luxury Avenue, Block 4, Clifton<br />
                      Karachi, Pakistan
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Phone className="text-gold mt-1 flex-shrink-0" size={20} />
                  <div>
                    <h3 className="text-sm font-medium uppercase tracking-wider mb-1">Phone / WhatsApp</h3>
                    <p className="text-sm text-charcoal-light">+92 300 000 0000</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Mail className="text-gold mt-1 flex-shrink-0" size={20} />
                  <div>
                    <h3 className="text-sm font-medium uppercase tracking-wider mb-1">Email</h3>
                    <p className="text-sm text-charcoal-light">info@hinascosmetics.pk</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Clock className="text-gold mt-1 flex-shrink-0" size={20} />
                  <div>
                    <h3 className="text-sm font-medium uppercase tracking-wider mb-1">Store Hours</h3>
                    <p className="text-sm text-charcoal-light">
                      Monday - Saturday: 11:00 AM - 9:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="h-[300px] bg-gray-200 border border-gold/10 overflow-hidden relative">
              {/* Using a static map image or iframe for demonstration */}
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14483.585721867168!2d67.0188989!3d24.8332715!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33dc1b5161475%3A0x1531e28f3c706c9a!2sClifton%2C%20Karachi%2C%20Karachi%20City%2C%20Sindh%2C%20Pakistan!5e0!3m2!1sen!2s!4v1650000000000!5m2!1sen!2s" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Hina's Cosmetics Location"
                className="absolute inset-0 grayscale contrast-125 opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
              ></iframe>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 md:p-12 border border-gold/10">
            <h2 className="font-serif text-2xl mb-2">Send an Inquiry</h2>
            <p className="text-sm text-charcoal-light mb-8">Fill out the form below and our team will get back to you shortly.</p>
            
            {isSubmitted ? (
              <div className="bg-green-50 border border-green-200 text-green-800 p-6 text-center">
                <h3 className="font-serif text-xl mb-2">Thank You!</h3>
                <p className="text-sm">Your message has been sent successfully. We will contact you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-xs font-medium uppercase tracking-wider text-charcoal mb-2">Full Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-cream border border-charcoal/10 py-3 px-4 text-sm focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-xs font-medium uppercase tracking-wider text-charcoal mb-2">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-cream border border-charcoal/10 py-3 px-4 text-sm focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
                
                <div>
                  <label htmlFor="subject" className="block text-xs font-medium uppercase tracking-wider text-charcoal mb-2">Subject</label>
                  <select 
                    id="subject" 
                    name="subject" 
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full bg-cream border border-charcoal/10 py-3 px-4 text-sm focus:outline-none focus:border-gold transition-colors appearance-none"
                  >
                    <option value="" disabled>Select a subject</option>
                    <option value="Product Inquiry">Product Inquiry</option>
                    <option value="Order Status">Order Status</option>
                    <option value="Wholesale">Wholesale</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-xs font-medium uppercase tracking-wider text-charcoal mb-2">Message</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    rows={5} 
                    required
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full bg-cream border border-charcoal/10 py-3 px-4 text-sm focus:outline-none focus:border-gold transition-colors resize-none"
                  ></textarea>
                </div>
                
                <button 
                  type="submit" 
                  className="w-full bg-charcoal text-white py-4 px-6 text-sm font-medium uppercase tracking-widest hover:bg-gold transition-colors flex items-center justify-center gap-2"
                >
                  <Send size={16} />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
