"use client";

import { motion } from "motion/react";
import { Mail, Briefcase, Coffee, MapPin, Send } from "lucide-react";
import { recruitImage } from "../data/siteAssets";

export function Careers() {
  return (
    <div className="flex flex-col w-full min-h-screen pt-24 pb-32 bg-brand-cream">
      {/* Careers Header */}
      <div className="container mx-auto px-6 md:px-12 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-6 max-w-2xl"
        >
          <div className="flex items-center gap-4 text-brand-orange">
            <Briefcase size={20} />
            <span className="font-medium tracking-widest uppercase text-sm">Rejoignez Notre Équipe</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-brand-dark tracking-tight leading-tight">
            Versez votre passion <br /> <span className="text-brand-orange italic">dans chaque tasse.</span>
          </h1>
          <p className="text-lg text-brand-dark/70 font-light leading-relaxed max-w-xl">
            Chez Dune, nous croyons qu'un bon café commence par de bonnes personnes. Nous recherchons des personnes enthousiastes et minutieuses qui aiment créer des expériences mémorables pour nos clients.
          </p>
        </motion.div>
      </div>

      {/* Main Content Area */}
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row-reverse gap-16 lg:gap-24 items-start">
          
          {/* Recruitment Poster Image (Right Side on Desktop) */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-5/12 flex justify-center lg:sticky lg:top-32"
          >
            <div className="relative w-full max-w-md rounded-2xl overflow-hidden shadow-2xl shadow-brand-orange/20 border-8 border-brand-cream ring-1 ring-brand-dark/5">
              <img src={recruitImage} alt="Dune Coffee Shop Recruitment Campaign" className="w-full h-auto object-cover" />
              
              {/* Decorative Overlay Badge */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-brand-orange text-white rounded-full hidden md:flex flex-col items-center justify-center transform rotate-12 shadow-lg z-10 border-4 border-brand-cream">
                <span className="font-serif font-bold text-xs tracking-wider">NOUS</span>
                <span className="font-bold text-lg leading-none tracking-tight">RECRUTONS</span>
              </div>
            </div>
          </motion.div>

          {/* Details & Form (Left Side on Desktop) */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-7/12 flex flex-col gap-12"
          >
            {/* Open Positions */}
            <div className="flex flex-col gap-6">
              <h2 className="text-3xl font-serif font-bold text-brand-dark border-b border-brand-dark/10 pb-4">Postes Ouverts</h2>
              
              <div className="flex flex-col gap-6">
                {/* Job Card 1 */}
                <div className="bg-white p-8 rounded-xl shadow-sm border border-brand-dark/5 hover:border-brand-orange/50 transition-colors group">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-serif font-bold text-brand-dark group-hover:text-brand-orange transition-colors">Barista Principal</h3>
                      <div className="flex gap-4 mt-2 text-sm text-brand-dark/60 font-medium">
                        <span className="flex items-center gap-1"><MapPin size={14} /> Antananarivo</span>
                        <span className="flex items-center gap-1"><Coffee size={14} /> Temps plein</span>
                      </div>
                    </div>
                    <span className="bg-brand-orange/10 text-brand-orange px-3 py-1 rounded text-xs font-bold uppercase tracking-wider">Urgent</span>
                  </div>
                  <p className="text-brand-dark/70 text-sm leading-relaxed mb-6">
                    Nous recherchons un barista expérimenté pour gérer l'affluence du matin. Une connaissance approfondie de l'extraction de l'espresso, du latte art et de la gestion d'équipe est requise. Minimum 2 ans d'expérience exigés.
                  </p>
                  <a href="#apply" className="text-brand-orange font-medium text-sm flex items-center gap-2 hover:underline">
                    Postuler <Send size={14} />
                  </a>
                </div>

                {/* Job Card 2 */}
                <div className="bg-white p-8 rounded-xl shadow-sm border border-brand-dark/5 hover:border-brand-orange/50 transition-colors group">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-serif font-bold text-brand-dark group-hover:text-brand-orange transition-colors">Chef Pâtissier / Boulanger</h3>
                      <div className="flex gap-4 mt-2 text-sm text-brand-dark/60 font-medium">
                        <span className="flex items-center gap-1"><MapPin size={14} /> Antananarivo</span>
                        <span className="flex items-center gap-1"><Coffee size={14} /> Temps partiel / Temps plein</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-brand-dark/70 text-sm leading-relaxed mb-6">
                    Rejoignez notre équipe de cuisine pour confectionner notre sélection quotidienne de croissants, tartes et viennoiseries signature. Disponibilité tôt le matin requise.
                  </p>
                  <a href="#apply" className="text-brand-orange font-medium text-sm flex items-center gap-2 hover:underline">
                    Postuler <Send size={14} />
                  </a>
                </div>
              </div>
            </div>

            {/* Application Section */}
            <div id="apply" className="bg-brand-dark text-brand-cream p-8 md:p-12 rounded-2xl relative overflow-hidden mt-8">
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-orange/20 rounded-full blur-[80px]" />
              
              <div className="relative z-10 flex flex-col gap-8">
                <div className="flex flex-col gap-4">
                  <h2 className="text-3xl font-serif font-bold text-brand-cream">Comment Postuler</h2>
                  <p className="text-brand-cream/80 text-sm leading-relaxed max-w-md">
                    Nous serions ravis de faire votre connaissance. Envoyez-nous votre CV, une brève présentation de vous-même et votre boisson au café préférée.
                  </p>
                </div>

                <div className="bg-brand-cream/10 p-6 rounded-xl border border-brand-cream/20 flex flex-col sm:flex-row items-center justify-between gap-6">
                  <div className="flex flex-col gap-2 w-full sm:w-auto">
                    <span className="text-xs uppercase tracking-widest text-brand-cream/60 font-medium">Envoyez votre candidature à</span>
                    <a href="mailto:dunecoffeeshop@gmail.com" className="text-xl md:text-2xl font-serif font-bold hover:text-brand-orange transition-colors flex items-center gap-3">
                      <Mail className="text-brand-orange" />
                      dunecoffeeshop@gmail.com
                    </a>
                  </div>
                  <a href="mailto:dunecoffeeshop@gmail.com" className="w-full sm:w-auto px-6 py-3 bg-brand-orange text-white text-sm font-semibold tracking-wider uppercase rounded hover:bg-white hover:text-brand-orange transition-all duration-300 shadow-lg text-center whitespace-nowrap">
                    Envoyer un E-mail
                  </a>
                </div>
                
                <p className="text-brand-cream/50 text-xs italic">
                  Remarque : Les candidatures sont examinées au fur et à mesure. Veuillez vous référer à la date limite sur l'affiche de recrutement.
                </p>
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </div>
  );
}
