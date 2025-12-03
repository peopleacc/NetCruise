"use client";

import React from 'react';
import { Ship } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center text-center text-white">
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="/image/kapal-persiar.jpg"
          alt="Luxury Cruise Ship"
          className="w-full h-full object-cover filter brightness-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black/90 to-transparent"></div>
      </div>

      <div className="relative z-10 px-4 max-w-5xl mx-auto">
        <div className="flex justify-center mb-6">
          <div className="bg-brand-orange p-4 rounded-full bg-opacity-90 animate-fade-in-down soft-orange-glow">
            <Ship size={48} className="text-white" />
          </div>
        </div>
        <h1 className="text-4xl md:text-7xl font-heading font-extrabold mb-6 tracking-tight leading-tight">
          <span className="text-brand-orange">NETCRUISE</span> TRAVEL SERVICE
        </h1>
        <p className="text-xl md:text-3xl font-light mb-8 font-heading text-gray-200">
          Your Trusted Disney Cruise Specialist
        </p>
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <a
            href="#contact"
            className="bg-brand-orange text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-600 transition-all transform hover:scale-105 shadow-lg shadow-orange-500/30"
          >
            Plan Your Voyage
          </a>
          <a
            href="#services"
            className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-brand-dark transition-all"
          >
            Explore Services
          </a>
        </div>
      </div>
    </section>
  );
}
