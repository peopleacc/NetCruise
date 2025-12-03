"use client";

import React from 'react';
import { MapPin, Phone, Mail, Globe } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-heading font-bold text-brand-dark mb-6">Get In Touch</h2>
            <p className="text-gray-600 mb-8">Ready to plan your dream vacation? Contact us today for a consultation or quote.</p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-brand-orange rounded-full flex items-center justify-center flex-shrink-0 text-white">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-brand-dark">Visit Us</h4>
                  <p className="text-gray-600">Menara Karya Building, 28th Floor<br/>Jl. HR. Rasuna Said Blok X-5 Kav 1-2<br/>Jakarta Selatan 12950</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-brand-orange rounded-full flex items-center justify-center flex-shrink-0 text-white">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-brand-dark">Call Us</h4>
                  <p className="text-gray-600 font-mono text-lg">+62 821 2025 9002</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-brand-orange rounded-full flex items-center justify-center flex-shrink-0 text-white">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-brand-dark">Email</h4>
                  <p className="text-gray-600">contact@netcruisetravelservice.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-brand-orange rounded-full flex items-center justify-center flex-shrink-0 text-white">
                  <Globe size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-brand-dark">Website</h4>
                  <p className="text-gray-600">www.netcruisetravelservice.com</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-brand-orange">
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none transition-all" placeholder="Your Full Name" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input type="email" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none transition-all" placeholder="you@example.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none transition-all" placeholder="Tell us about your dream trip..."></textarea>
              </div>
              <button className="w-full bg-brand-dark text-white font-bold py-3 rounded-lg hover:bg-gray-800 transition-colors">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
