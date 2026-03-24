"use client";

import { motion } from "motion/react";
import { Camera } from "lucide-react";
import { galleryData } from "../data/galleryData";

export function Gallery() {
  return (
    <div className="flex flex-col w-full min-h-screen pt-24 pb-32 bg-brand-cream">
      {/* Header */}
      <div className="container mx-auto px-6 md:px-12 mb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center gap-6"
        >
          <div className="flex items-center gap-4 text-brand-orange">
            <Camera size={20} />
            <span className="font-medium tracking-widest uppercase text-sm">Notre Univers</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-brand-dark tracking-tight leading-tight">
            La Galerie <span className="text-brand-orange italic">Dune</span>
          </h1>
          <p className="text-lg text-brand-dark/70 font-light leading-relaxed max-w-2xl mx-auto">
            Un aperçu de nos moments préférés. Du calme de l'aube à l'effervescence de la nuit, voici l'essence de notre café.
          </p>
        </motion.div>
      </div>

      {/* Gallery Grid */}
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[250px]">
          {galleryData.map((img, i) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative overflow-hidden rounded-xl group ${img.className}`}
            >
              <div className="block w-full h-full">
                <img 
                  src={img.src} 
                  alt={img.alt} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                {/* Clean Hover Details */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                  <span className="text-white font-serif font-bold text-xl translate-y-2 group-hover:translate-y-0 transition-transform duration-500">{img.title}</span>
                  <span className="text-brand-orange text-sm font-medium tracking-wider uppercase translate-y-2 group-hover:translate-y-0 transition-transform duration-500 delay-75">{img.category}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Instagram CTA */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="container mx-auto px-6 md:px-12 mt-24 text-center flex flex-col items-center gap-6"
      >
        <h3 className="text-2xl font-serif font-bold text-brand-dark">Partagez vos moments</h3>
        <p className="text-brand-dark/70 font-light max-w-md mx-auto">
          Identifiez <span className="font-medium text-brand-orange">@dune.coffeeshop</span> sur Instagram pour avoir la chance d'apparaître dans notre galerie.
        </p>
        <a 
          href="https://instagram.com/dune.coffeeshop" 
          target="_blank" 
          rel="noreferrer"
          className="mt-4 px-8 py-3 border-2 border-brand-dark text-brand-dark rounded-lg font-medium uppercase tracking-wider hover:bg-brand-dark hover:text-white transition-colors"
        >
          Suivez-nous sur Instagram
        </a>
      </motion.div>

    </div>
  );
}
