"use client";

import React from 'react';

export default function MerchandisePreview() {
  return (
    <section className="py-20 bg-brand-dark text-white overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full opacity-10">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-brand-orange blur-[100px]"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-blue-500 blur-[100px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 text-center md:text-left">
            <span className="text-brand-orange font-bold tracking-widest uppercase mb-2 block">Official Merch</span>
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">Travel in Style</h2>
            <p className="text-gray-300 text-lg mb-8 max-w-lg">
              Get our exclusive Netcruise Travel Service apparel. High-quality polo shirts featuring our signature branding, perfect for your next voyage.
            </p>
            <button className="bg-brand-orange text-white px-8 py-3 rounded-full font-bold hover:bg-orange-600 transition-colors">
              Inquire Now
            </button>
          </div>
          <div className="flex-1 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-brand-orange rounded-full blur-3xl opacity-20 animate-pulse"></div>
              <img
                src="/image/baju-shio.jpg"
                alt="Netcruise Orange Polo Shirt"
                className="relative z-10 rounded-2xl shadow-2xl border-4 border-gray-700 w-full max-w-sm mx-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
