import React from 'react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';

export default function Contact() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: Integrate with actual form submission (e.g., Formspree, EmailJS, or backend API)
    alert('Thank you for your message! We\'ll get back to you soon.');
    e.currentTarget.reset();
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 lg:py-20">
      <div className="text-center mb-16">
        <h1 className="text-4xl lg:text-5xl font-bold mb-4">Contact Us</h1>
        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
          Have questions, suggestions, or just want to say hello? We'd love to hear from you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        {/* Contact Form */}
        <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
          <h2 className="text-2xl font-semibold mb-6">Send us a Message</h2>
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                Your Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-electric-purple focus:border-transparent transition"
                required
                placeholder="John Doe"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-electric-purple focus:border-transparent transition"
                required
                placeholder="john@example.com"
              />
            </div>

            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-electric-purple focus:border-transparent transition"
                required
                placeholder="What's this about?"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={6}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-electric-purple focus:border-transparent transition resize-none"
                required
                placeholder="Write your message here..."
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-electric-purple text-white px-6 py-4 rounded-lg font-medium hover:bg-electric-purple/90 transition flex items-center justify-center gap-2 group"
            >
              Send Message
              <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </div>

        {/* Contact Information */}
        <div className="space-y-8">
          <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
            <h2 className="text-2xl font-semibold mb-6">Get in Touch</h2>
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="bg-electric-purple/10 p-3 rounded-lg">
                  <Mail className="w-6 h-6 text-electric-purple" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Email</h3>
                  <a href="mailto:hello@vibecheck.in" className="text-gray-600 hover:text-electric-purple transition">
                    hello@vibecheck.in
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-electric-purple/10 p-3 rounded-lg">
                  <Phone className="w-6 h-6 text-electric-purple" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Phone</h3>
                  <a href="tel:+1234567890" className="text-gray-600 hover:text-electric-purple transition">
                    +1 (234) 567-890
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-electric-purple/10 p-3 rounded-lg">
                  <MapPin className="w-6 h-6 text-electric-purple" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Office</h3>
                  <p className="text-gray-600 leading-relaxed">
                    123 Digital Street<br />
                    Tech City, TC 12345<br />
                    United States
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
            <h2 className="text-2xl font-semibold mb-6">Follow Us</h2>
            <div className="flex flex-wrap gap-6">
              <a
                href="https://x.com/vibecheck_in" // Updated to match brand
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-700 hover:text-electric-purple font-medium transition flex items-center gap-2"
              >
                <span className="text-xl">𝕏</span> Twitter / X
              </a>
              <a
                href="https://whatsapp.com/channel/0029VbAFleF84OmGwXijc91T"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-700 hover:text-electric-purple font-medium transition flex items-center gap-2"
              >
                <span className="text-xl">💬</span> WhatsApp Channel
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}