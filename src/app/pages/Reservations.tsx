"use client";

import { motion } from "motion/react";
import { useState, type FormEvent } from "react";
import { MessageCircle, CheckCircle2, User, Users, CalendarDays, Clock, MapPin } from "lucide-react";
import { toast } from "sonner";

export function Reservations() {
  const [formData, setFormData] = useState({
    name: "",
    people: "2",
    date: "",
    time: "",
    type: "brunch",
    specialRequests: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Frontend-only submission simulation
    toast.success("Demande de réservation envoyée !");
    setSubmitted(true);
  };

  const handleWhatsApp = () => {
    const text = `Bonjour Dune ! Je souhaite réserver une table pour ${formData.people} personnes le ${formData.date} à ${formData.time}. Nom: ${formData.name}`;
    window.open(`https://wa.me/261385015697?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <div className="flex flex-col w-full min-h-screen pt-24 pb-32 bg-brand-cream">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          
          {/* Left Info Column */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-5/12 flex flex-col gap-10"
          >
            <div>
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark mb-6 leading-tight">
                Réservez Votre <span className="text-brand-orange italic">Moment</span>
              </h1>
              <p className="text-brand-dark/70 text-lg font-light leading-relaxed mb-6">
                Que ce soit pour un brunch intime le week-end, ou une place privilégiée lors de nos soirées spéciales, assurez-vous d'avoir la meilleure table.
              </p>
              
              <div className="flex flex-col gap-4 bg-white p-6 rounded-xl border border-brand-orange/20 shadow-sm mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-brand-orange/10 flex items-center justify-center text-brand-orange shrink-0">
                     <Clock size={20} />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-brand-dark">Important</h4>
                    <p className="text-sm text-brand-dark/70 mt-1">Les places sont limitées. La réservation est obligatoire pour les brunchs du week-end et les événements spéciaux en soirée.</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4 text-brand-dark/80 text-sm">
                 <div className="flex items-center gap-3">
                   <MapPin size={18} className="text-brand-orange" />
                   <span>Lot II W 1 Ambodiraotra, Antananarivo, 101</span>
                 </div>
              </div>
            </div>
            
            <div className="hidden lg:block relative aspect-square rounded-2xl overflow-hidden shadow-xl">
               <img src="https://images.unsplash.com/photo-1772471586672-bae98014f325?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080" alt="Dune Brunch Setup" className="w-full h-full object-cover" />
            </div>
          </motion.div>

          {/* Right Form Column */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full lg:w-7/12"
          >
            <div className="bg-white p-8 md:p-12 rounded-2xl shadow-xl border border-brand-dark/5">
              
              {submitted ? (
                <div className="flex flex-col items-center justify-center text-center py-12 gap-6">
                  <motion.div 
                    initial={{ scale: 0 }} 
                    animate={{ scale: 1 }} 
                    transition={{ type: "spring", bounce: 0.5 }}
                    className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mb-2"
                  >
                    <CheckCircle2 size={40} />
                  </motion.div>
                  <h3 className="text-3xl font-serif font-bold text-brand-dark">Demande Reçue !</h3>
                  <p className="text-brand-dark/70 max-w-md">
                    Merci pour votre réservation. Notre équipe vous confirmera votre table par e-mail ou téléphone sous peu.
                  </p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="mt-6 text-brand-orange hover:underline font-medium"
                  >
                    Faire une autre réservation
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  <h3 className="text-2xl font-serif font-bold text-brand-dark border-b border-brand-dark/10 pb-4 mb-2">
                    Détails de la réservation
                  </h3>
                  
                  {/* Type of booking */}
                  <div className="grid grid-cols-2 gap-4 mb-2">
                    <label className={`cursor-pointer border rounded-xl p-4 flex flex-col items-center gap-2 transition-all ${formData.type === 'brunch' ? 'border-brand-orange bg-brand-orange/5 text-brand-orange' : 'border-gray-200 hover:border-brand-orange/50 text-brand-dark/60'}`}>
                      <input type="radio" name="type" value="brunch" checked={formData.type === 'brunch'} onChange={(e) => setFormData({...formData, type: e.target.value})} className="sr-only" />
                      <span className="font-serif font-bold">Table Brunch</span>
                    </label>
                    <label className={`cursor-pointer border rounded-xl p-4 flex flex-col items-center gap-2 transition-all ${formData.type === 'event' ? 'border-brand-orange bg-brand-orange/5 text-brand-orange' : 'border-gray-200 hover:border-brand-orange/50 text-brand-dark/60'}`}>
                      <input type="radio" name="type" value="event" checked={formData.type === 'event'} onChange={(e) => setFormData({...formData, type: e.target.value})} className="sr-only" />
                      <span className="font-serif font-bold">Événement</span>
                    </label>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-brand-dark/80 flex items-center gap-2"><User size={16} /> Nom Complet</label>
                      <input required type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange bg-brand-cream/30" placeholder="Jean Dupont" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-brand-dark/80 flex items-center gap-2"><Users size={16} /> Personnes</label>
                      <select value={formData.people} onChange={(e) => setFormData({...formData, people: e.target.value})} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange bg-brand-cream/30">
                        {[1,2,3,4,5,6,7,8,"9+"].map(num => (
                          <option key={num} value={num}>{num} {num === 1 ? 'personne' : 'personnes'}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-brand-dark/80 flex items-center gap-2"><CalendarDays size={16} /> Date</label>
                      <input required type="date" value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange bg-brand-cream/30" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-brand-dark/80 flex items-center gap-2"><Clock size={16} /> Heure</label>
                      <input required type="time" value={formData.time} onChange={(e) => setFormData({...formData, time: e.target.value})} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange bg-brand-cream/30" />
                    </div>
                  </div>

                  <button type="submit" className="w-full py-4 mt-4 bg-brand-dark text-white rounded-lg font-medium tracking-wide uppercase hover:bg-brand-orange transition-colors">
                    Demander une réservation
                  </button>

                  <div className="relative flex items-center py-2">
                    <div className="flex-grow border-t border-gray-200"></div>
                    <span className="flex-shrink-0 mx-4 text-gray-400 text-sm font-medium uppercase">Ou réservez vite via</span>
                    <div className="flex-grow border-t border-gray-200"></div>
                  </div>

                  <button 
                    type="button" 
                    onClick={handleWhatsApp}
                    className="w-full py-4 flex items-center justify-center gap-3 bg-[#25D366] text-white rounded-lg font-medium tracking-wide hover:bg-[#20bd5a] transition-colors shadow-md shadow-[#25D366]/20"
                  >
                    <MessageCircle size={20} />
                    WhatsApp
                  </button>
                </form>
              )}
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
