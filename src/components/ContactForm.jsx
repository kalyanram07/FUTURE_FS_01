import React, { useState } from 'react';
import AntiGravityWrapper from './AntiGravityWrapper';

const ContactForm = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate an API submission check
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      
      // Reset success message after 5 seconds
      setTimeout(() => setSubmitted(false), 5000);
    }, 1500);
  };

  return (
    <AntiGravityWrapper floatSpeed={5} floatIntensity={10} className="w-full">
      <div className="relative backdrop-blur-md bg-white/10 border border-white/20 p-8 rounded-2xl shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] text-slate-100">
        
        {/* Subtle decorative glowing spot behind form */}
        <div className="absolute -top-10 -left-10 w-32 h-32 bg-purple-500/30 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-pink-500/30 rounded-full blur-2xl pointer-events-none" />

        {submitted ? (
          <div className="text-center py-8 animate-fade-in">
            <div className="text-4xl mb-4">✨</div>
            <h3 className="text-xl font-semibold text-green-400">Message Floating Away!</h3>
            <p className="text-slate-300 text-sm mt-2">
              Thank you! Your message has been sent successfully into the cloud.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-purple-300 mb-2">
                Your Name
              </label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-slate-950/40 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-purple-400 transition-colors"
                placeholder="How should I call you?"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-purple-300 mb-2">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-slate-950/40 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-purple-400 transition-colors"
                placeholder="yourname@example.com"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-purple-300 mb-2">
                Message
              </label>
              <textarea
                name="message"
                required
                rows="4"
                value={formData.message}
                onChange={handleChange}
                className="w-full bg-slate-950/40 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-purple-400 transition-colors resize-none"
                placeholder="Leave your project ideas here..."
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-medium py-3 px-4 rounded-lg text-sm transition-all shadow-lg active:scale-[0.98] disabled:opacity-50"
            >
              {isSubmitting ? 'Sending Through Space...' : 'Send Message ✨'}
            </button>
          </form>
        )}
      </div>
    </AntiGravityWrapper>
  );
};

export default ContactForm;