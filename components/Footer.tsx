"use client";

import React from 'react';
import { Anchor, Globe, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-black text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Contact Section */}
        <div className="mb-12 pb-12 border-b border-gray-800">
          <h3 className="text-2xl font-heading font-bold text-white mb-8">Get In Touch</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-brand-orange rounded-full flex items-center justify-center flex-shrink-0 text-white">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-white">Visit Us</h4>
                  <p className="text-gray-400">Menara Karya Building, 28th Floor<br/>Jl. HR. Rasuna Said Blok X-5 Kav 1-2<br/>Jakarta Selatan 12950</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-brand-orange rounded-full flex items-center justify-center flex-shrink-0 text-white">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-white">Call Us</h4>
                  <p className="text-gray-400 font-mono text-lg">+62 821 2025 9002</p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-brand-orange rounded-full flex items-center justify-center flex-shrink-0 text-white">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-white">Email</h4>
                  <p className="text-gray-400">contact@netcruisetravelservice.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-brand-orange rounded-full flex items-center justify-center flex-shrink-0 text-white">
                  <Globe size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-white">Website</h4>
                  <p className="text-gray-400">www.netcruisetravelservice.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <Anchor size={24} className="text-brand-orange" />
            <span className="font-heading font-bold text-xl text-white tracking-wider">NETCRUISE</span>
          </div>
          <div className="text-center md:text-right text-sm">
            <p>&copy; {new Date().getFullYear()} Netcruise Travel Service. All rights reserved.</p>
            <p className="mt-2">Disney Cruise Specialist. Specialized in premium maritime experiences.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
