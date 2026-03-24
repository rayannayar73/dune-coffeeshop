"use client";

import { motion } from "motion/react";
import { Calendar, Clock, MapPin, ArrowRight } from "lucide-react";
import Link from "next/link";

const eventsData = [
  {
    id: 1,
    title: "Brunch Exclusif du Week-end",
    date: "Tous les Samedis & Dimanches",
    time: "10:00 - 14:00",
    description: "Rejoignez-nous pour une expérience de brunch premium avec des plats exclusifs, des mimosas à volonté et une ambiance musicale décontractée.",
    price: "Sur réservation",
    image: "https://images.unsplash.com/photo-1623120893483-0e9d83ebbfe1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    limited: true
  },
  {
    id: 2,
    title: "Pitch-a-Friend Night",
    date: "Vendredi 12 Avril",
    time: "19:00 - 22:00",
    description: "Une soirée sociale unique ! Venez présenter votre ami(e) célibataire autour de jeux brise-glace amusants et de nos cocktails signature.",
    price: "Accès libre",
    image: "https://images.unsplash.com/photo-1699997148329-a84531b7e369?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    limited: false
  },
  {
    id: 3,
    title: "DJ Night & Late Coffee Sessions",
    date: "Samedi 20 Avril",
    time: "22:00 - 03:00",
    description: "Dune se transforme. L'espresso rencontre les platines. Profitez d'une ambiance nocturne vibrante avec un DJ set en direct et des martinis espresso.",
    price: "Places limitées",
    image: "https://images.unsplash.com/photo-1625152818246-ff0bffa7f463?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    limited: true
  },
  {
    id: 4,
    title: "Festival Pop-up & Collaborations",
    date: "Weekend du 27-28 Avril",
    time: "Toute la journée",
    description: "Nous accueillons des artisans locaux pour un marché éphémère. Dégustations de nouveaux grains de café, pâtisseries inédites et artisanat malgache.",
    price: "Ouvert à tous",
    image: "https://images.unsplash.com/photo-1760346212530-ca616e9fde1b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    limited: false
  }
];

export function Events() {
  return (
    <div className="flex flex-col w-full min-h-screen pt-24 pb-32 bg-brand-cream">
      {/* Header */}
      <div className="container mx-auto px-6 md:px-12 mb-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center gap-6"
        >
          <div className="flex items-center gap-4 text-brand-orange">
            <Calendar size={20} />
            <span className="font-medium tracking-widest uppercase text-sm">Vivez l'Instant</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-brand-dark tracking-tight leading-tight">
            Nos <span className="text-brand-orange italic">Événements</span>
          </h1>
          <p className="text-lg text-brand-dark/70 font-light leading-relaxed max-w-2xl mx-auto">
            Plus qu'un café, Dune est un lieu de rassemblement. Découvrez nos expériences uniques, de nos brunchs intimistes aux soirées vibrantes.
          </p>
        </motion.div>
      </div>

      {/* Events Grid */}
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          {eventsData.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex flex-col group bg-white rounded-2xl overflow-hidden shadow-lg border border-brand-dark/5 hover:shadow-xl transition-all duration-300"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src={event.image} alt={event.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                {event.limited && (
                  <div className="absolute top-4 right-4 bg-brand-orange text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-md">
                    Accès Limité
                  </div>
                )}
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg flex items-center gap-2 text-brand-dark font-medium text-sm">
                  <span className="text-brand-orange font-bold">{event.price}</span>
                </div>
              </div>
              
              <div className="flex flex-col flex-grow p-8 gap-6">
                <div className="flex flex-col gap-3">
                  <h3 className="text-2xl font-serif font-bold text-brand-dark leading-tight group-hover:text-brand-orange transition-colors">
                    {event.title}
                  </h3>
                  <div className="flex flex-col gap-2 text-brand-dark/60 text-sm font-medium">
                    <span className="flex items-center gap-2"><Calendar size={16} className="text-brand-orange" /> {event.date}</span>
                    <span className="flex items-center gap-2"><Clock size={16} className="text-brand-orange" /> {event.time}</span>
                  </div>
                </div>
                
                <p className="text-brand-dark/70 text-base leading-relaxed flex-grow font-light">
                  {event.description}
                </p>
                
                <Link href="/reservations" className="inline-flex items-center gap-2 text-brand-orange font-medium text-sm hover:gap-3 transition-all uppercase tracking-wide border-b border-transparent hover:border-brand-orange w-max pb-1">
                  Réserver votre place <ArrowRight size={16} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Past Events Section */}
      <div className="container mx-auto px-6 md:px-12 mt-32 text-center">
        <h2 className="text-3xl font-serif font-bold text-brand-dark mb-12 relative inline-block">
          Souvenirs de nos Événements
          <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-16 h-1 bg-brand-orange"></span>
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6 mt-12">
          {[
            "https://images.unsplash.com/photo-1754279492133-cf233a306082?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
            "https://images.unsplash.com/photo-1642229398672-77ae42e62ee6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
            "https://images.unsplash.com/photo-1760555960723-8d966f25e845?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
            "https://images.unsplash.com/photo-1772471586672-bae98014f325?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
          ].map((img, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`rounded-xl overflow-hidden shadow-md ${i === 0 || i === 3 ? 'md:col-span-2 aspect-[16/9]' : 'aspect-square'}`}
            >
              <img src={img} alt="Past event at Dune" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500 grayscale hover:grayscale-0" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
