"use client";

import React from 'react';
import { Phone, MapPin } from 'lucide-react';

export default function AboutBusinessCard() {
  return (
    <section id="about" className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-brand-dark mb-4">About The Leadership</h2>
          <div className="w-24 h-1 bg-brand-orange mx-auto"></div>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-12">
          <div className="w-full max-w-md bg-brand-dark text-white rounded-xl overflow-hidden shadow-2xl transform hover:rotate-1 transition-transform duration-500 relative aspect-[1.586/1]">
            <div className="absolute top-0 right-0 w-32 h-full bg-brand-orange/10 skew-x-12 transform translate-x-16"></div>

            <div className="flex justify-between items-start">
              <img src="image/logo.png" alt="" />
            </div>

          </div>

          <div className="max-w-xl text-gray-700 space-y-6">
            <p className="text-lg leading-relaxed">
              Welcome to <span className="font-bold text-brand-orange">Netcruise Travel Service</span>.
              Led by R. Syamsuara Kartasasmita, we are a premier travel agency dedicated to crafting unforgettable maritime journeys.
            </p>
            <p className="text-lg leading-relaxed">
              As a designated <span className="font-bold text-brand-dark">Disney Cruise Specialist</span>,
              we possess the unique expertise to guide you through the magical world of Disney at sea.
            </p>
            <div className="flex items-center gap-4 pt-4">
              <div className="flex -space-x-2">
                {[1, 2, 3].map(i => (
                  <img key={i} className="w-10 h-10 rounded-full border-2 border-white" src={`https://picsum.photos/50/50?random=${i}`} alt="Agent" />
                ))}
              </div>
              <p className="text-sm font-semibold text-gray-600">Trust our expert team</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
