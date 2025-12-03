"use client";

import React from 'react';
import { Star, Compass, Globe } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: <Star size={40} />,
      title: "Disney Cruise Specialist",
      desc: "Expert planning for Disney Cruise Line vacations. Meet characters, enjoy Broadway-style shows, and explore exclusive islands.",
      img: "https://picsum.photos/400/300?random=10"
    },
    {
      icon: <Compass size={40} />,
      title: "International Voyages",
      desc: "From the Mediterranean to the Caribbean, we book premium cruise lines ensuring the best cabins and itineraries.",
      img: "https://picsum.photos/400/300?random=11"
    },
    {
      icon: <Globe size={40} />,
      title: "Corporate & Group Travel",
      desc: "Full-service management for corporate retreats at sea or large family group bookings with special amenities.",
      img: "https://picsum.photos/400/300?random=12"
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-brand-dark mb-4">Our Services</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">Experience the world with our premium travel packages designed for comfort, adventure, and magic.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div key={idx} className="group bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-2xl transition-all duration-300">
              <div className="h-48 overflow-hidden">
                <img src={service.img} alt={service.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
