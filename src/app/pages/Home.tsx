"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Coffee, Croissant, Star, Calendar, Camera, Sparkles, Ticket } from "lucide-react";
import { foodImage1, foodImage2, logoImage } from "../data/siteAssets";

const heroBg = "https://images.unsplash.com/photo-1745611274458-bd697adb07c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080";

const eventImage = 
  "https://scontent.ftnr4-2.fna.fbcdn.net/v/t51.82787-15/587506496_17985963128875537_4723475055238090720_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeGh4NgJ4yEtIbF1B9YYk3T4ro6XJfwTHomujpcl_BMeieohBjUD92pmigtg0jPrhV0f67FVx1GBw4JdnUDAUcjK&_nc_ohc=np8p2AJsWNEQ7kNvwFI_dgi&_nc_oc=AdqXZnRvD17wXX0sF1KeRWmuNUS3ovEJ2v7H3I30X6Z2Dt8_J0TjGONUtWBfIBrqoMg&_nc_zt=23&_nc_ht=scontent.ftnr4-2.fna&_nc_gid=rLqfffRMRtdyH9kOf1AfFQ&_nc_ss=7a32e&oh=00_Afx9B12FrU3G795_fKkm4fVdbB5q2Y6ZSvOCGZ5BDYADIg&oe=69C763A2";
const galleryImages = [
  "https://scontent.ftnr4-2.fna.fbcdn.net/v/t39.30808-6/485731744_631567529762997_1917980869413181910_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeE2HYegkRWU17CfHn2Uagwz65M0RHHLUhXrkzREcctSFR2pmIW7GwzM3CRHdkgXPciNhmWY0bK7YZD8dIkzrkqh&_nc_ohc=cxL5Oz1puToQ7kNvwG-aZFU&_nc_oc=Ado9IQzrcr3tNR4FK-iUtZ-7nS0oLfWa1WGXLP1vcKDs05P0J66ZwbYx04zYfNnGZGY&_nc_zt=23&_nc_ht=scontent.ftnr4-2.fna&_nc_gid=La7WBJEj8yCTZpeTilDEcw&_nc_ss=7a32e&oh=00_AfyxdLZspYYdKh6zT6A86GTI5hK8ulVaxW6lfElN7__Wwg&oe=69C769A9",
  "https://scontent.ftnr4-2.fna.fbcdn.net/v/t51.82787-15/632631291_17995024460875537_7674896268396295528_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeGyAlj9x5Ge_5c25EEs2voAaRenUJDjYLdpF6dQkONgt2LWBpk-MlhUZfn9QtU0RxiashTPk6wmVR3j7lYJDTWQ&_nc_ohc=WsbsDuhMUP0Q7kNvwH4Df8E&_nc_oc=AdrRbZ-nDcTXufftCABGGgp694L1L2jGTqpbSNICwNfMbQnKzldklWzjY28lcIg7xsA&_nc_zt=23&_nc_ht=scontent.ftnr4-2.fna&_nc_gid=FhTuUhiRb6TAhM3uKPKVMg&_nc_ss=7a32e&oh=00_AfwhGS4DnkA8k8hRjZ4V6fkLZPPMkpRe5ybDFmqEmyFGCw&oe=69C75011",
  "https://scontent.ftnr4-2.fna.fbcdn.net/v/t51.82787-15/587531809_17988420725875537_5236350370747176415_n.jpg?stp=dst-jpegr_tt6&_nc_cat=105&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeG8WgP2QAKUvsGVDGeZSo7APkJiCmufBlA-QmIKa58GUK839pu6zqxF0o_P39tZiz9Fu9qP_h8FnHb0Nbn1ZXxH&_nc_ohc=Q8P-QJqokMoQ7kNvwGEf7HU&_nc_oc=AdpgToOHgICuSWucKG37B5kTFBpUAAk5bP4GBDvatNQc7bnTq2tOGKcgXx1i-eUrS6g&_nc_zt=23&se=-1&_nc_ht=scontent.ftnr4-2.fna&_nc_gid=h3jk4s7_Nd1hgweh1GXkdg&_nc_ss=7a32e&oh=00_Afwn2G44TsGduoxpg_Oey9wyp-c7Q40JviRJWE5mAsw9bQ&oe=69C734F5",
];

export function Home() {
  return (
    <div className="flex flex-col w-full min-h-screen pt-20 lg:pt-24">
      {/* Hero Section */}
      <section className="relative w-full h-[85vh] lg:h-[90vh] overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBg} alt="Dune Coffee Shop Interior" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-brand-dark/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-transparent to-brand-dark/30" />
        </div>

        <div className="relative h-full container mx-auto px-6 md:px-12 flex flex-col justify-center items-center text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-8 w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden shadow-2xl border-4 border-brand-cream/20"
          >
            <img src={logoImage} alt="Dune Coffee Shop Logo" className="w-full h-full object-cover" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-brand-cream tracking-tight mb-6 drop-shadow-lg leading-tight"
          >
            L'Art de Vivre <br className="md:hidden" /> <span className="text-brand-orange italic">Dune</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="text-lg md:text-xl text-brand-cream/90 max-w-2xl font-light mb-10 drop-shadow-md"
          >
            Où chaque tasse raconte une histoire et chaque moment devient un souvenir. Brunchs vibrants, soirées animées et café d'exception.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link href="/reservations" className="px-8 py-4 bg-brand-orange text-white text-sm font-semibold tracking-wider uppercase rounded hover:bg-white hover:text-brand-orange transition-all duration-300 shadow-xl border border-brand-orange flex items-center justify-center gap-2">
              <Ticket size={18} /> Réserver une Table
            </Link>
            <Link href="/menu" className="px-8 py-4 bg-transparent text-white border border-white/50 text-sm font-semibold tracking-wider uppercase rounded hover:bg-white hover:text-brand-dark transition-all duration-300 shadow-xl flex items-center justify-center gap-2 backdrop-blur-sm">
              Voir le Menu
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Philosophy / Experiences Teaser */}
      <section className="py-24 lg:py-32 bg-brand-cream relative">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
            
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="w-full lg:w-1/2 flex flex-col gap-8"
            >
              <div className="flex items-center gap-4">
                <span className="w-12 h-px bg-brand-orange block"></span>
                <span className="text-brand-orange font-medium tracking-widest uppercase text-sm">Nos Expériences</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark leading-tight">
                Une Oasis pour les Sens
              </h2>
              
              <div className="space-y-6 text-brand-dark/70 text-lg leading-relaxed font-light">
                <p>
                  Chez Dune Coffee Shop, nous croyons au luxe simple de prendre un moment pour soi ou de le partager. Entouré de tons chauds de terre cuite et du riche arôme des grains fraîchement moulus, chaque visite est une évasion.
                </p>
                <p>
                  De nos sessions de travail calmes en journée à nos brunchs vibrants du week-end, nous créons l'atmosphère parfaite pour votre rythme de vie.
                </p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="w-full lg:w-1/2 relative"
            >
              <div className="relative aspect-[3/4] md:aspect-[4/5] lg:aspect-auto lg:h-[600px] w-full max-w-lg mx-auto overflow-hidden rounded-2xl shadow-2xl">
                <img src={foodImage1} alt="Brunch at Dune" className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Events / Nightlife Teaser */}
      <section className="py-24 lg:py-32 bg-white relative overflow-hidden">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col-reverse lg:flex-row-reverse items-center gap-16 lg:gap-24">
            
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="w-full lg:w-1/2 flex flex-col gap-8 z-10"
            >
              <div className="flex items-center gap-4">
                <Calendar className="text-brand-orange" size={24} />
                <span className="text-brand-orange font-medium tracking-widest uppercase text-sm">Vibrez avec nous</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-tight text-brand-dark">
                Quand la Nuit <br className="hidden md:block"/> <span className="text-brand-orange italic">Tombe</span>
              </h2>
              
              <p className="text-brand-dark/70 text-lg leading-relaxed font-light">
                Dune ne dort jamais vraiment. Rejoignez-nous pour nos événements exclusifs : soirées DJ vibrantes, sessions Pitch-a-Friend, et marchés pop-up. L'espresso rencontre les platines dans une ambiance électrisante.
              </p>

              <div className="mt-8">
                <Link href="/events" className="px-8 py-4 bg-brand-dark text-white text-sm font-semibold tracking-wider uppercase rounded hover:bg-brand-orange transition-all duration-300 shadow-xl inline-flex items-center gap-2">
                  Voir l'Agenda <ArrowRight size={18} />
                </Link>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: -50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="w-full lg:w-1/2 relative"
            >
              <div className="relative aspect-square w-full rounded-2xl overflow-hidden shadow-2xl shadow-brand-dark/10 border-8 border-brand-cream">
                <img src={eventImage} alt="Night events at Dune" className="w-full h-full object-cover transition-transform duration-1000 hover:scale-110" />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur text-brand-dark px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 shadow-lg">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                  Places Limitées
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Menu Highlight Teaser */}
      <section className="py-24 lg:py-32 bg-brand-dark text-brand-cream relative overflow-hidden">
        <div className="absolute -top-64 -right-64 w-[600px] h-[600px] bg-brand-orange/5 rounded-full blur-[100px]" />
        
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
            
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="w-full lg:w-1/2 relative"
            >
              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-2xl shadow-brand-orange/10 border border-white/10">
                <img src={foodImage2} alt="Extravagant coffee and food menu at Dune" className="w-full h-full object-cover transition-transform duration-1000 hover:scale-110" />
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="w-full lg:w-1/2 flex flex-col gap-8 z-10"
            >
              <h2 className="text-4xl md:text-5xl font-serif font-bold leading-tight text-white">
                Un Menu Pensé <br className="hidden md:block"/> <span className="text-brand-orange italic">avec Passion</span>
              </h2>
              
              <div className="grid grid-cols-2 gap-6 pt-4">
                <div className="flex flex-col gap-2">
                  <div className="w-10 h-10 rounded-full bg-brand-orange/20 flex items-center justify-center text-brand-orange mb-2">
                    <Coffee size={20} />
                  </div>
                  <h4 className="font-serif font-bold text-lg text-white">Café Signature</h4>
                  <p className="text-sm text-brand-cream/60">Des grains torréfiés avec précision.</p>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="w-10 h-10 rounded-full bg-brand-orange/20 flex items-center justify-center text-brand-orange mb-2">
                    <Croissant size={20} />
                  </div>
                  <h4 className="font-serif font-bold text-lg text-white">Brunch & Plats</h4>
                  <p className="text-sm text-brand-cream/60">Gourmandise et créativité dans l'assiette.</p>
                </div>
              </div>

              <div className="mt-4">
                <Link href="/menu" className="group inline-flex items-center gap-3 text-brand-orange hover:text-white transition-colors text-lg font-serif font-medium">
                  <span className="relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-px after:bg-brand-orange after:transition-all group-hover:after:bg-white group-hover:after:w-full">Explorer Notre Sélection</span>
                  <ArrowRight size={20} className="transition-transform group-hover:translate-x-2" />
                </Link>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Gallery Snippet */}
      <section className="py-24 bg-brand-cream">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center gap-4 mb-12"
          >
            <Camera className="text-brand-orange" size={24} />
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-dark">L'Univers en Images</h2>
            <p className="text-brand-dark/70 max-w-lg mx-auto">Rejoignez notre communauté en ligne et partagez vos meilleurs moments passés chez nous.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {galleryImages.map((img, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative aspect-square rounded-xl overflow-hidden group cursor-pointer"
              >
                <img src={img} alt="Gallery snippet" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-brand-dark/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            ))}
          </div>

          <Link href="/gallery" className="inline-block mt-10 px-8 py-3 border-2 border-brand-dark text-brand-dark rounded-lg font-medium tracking-wide uppercase hover:bg-brand-dark hover:text-white transition-colors">
            Voir la Galerie
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-brand-orange text-white text-center">
        <div className="container mx-auto px-6 md:px-12 max-w-3xl flex flex-col items-center gap-8">
          <h2 className="text-4xl md:text-5xl font-serif font-bold">Prêt pour l'expérience ?</h2>
          <p className="text-white/90 text-lg font-light max-w-xl">
            Réservez une table pour votre prochain brunch, assurez votre place pour notre prochain événement, ou passez simplement prendre un café.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-4">
             <Link href="/reservations" className="px-8 py-4 bg-white text-brand-orange text-sm font-semibold tracking-wider uppercase rounded hover:bg-brand-dark hover:text-white transition-all duration-300 shadow-xl">
              Faire une Réservation
            </Link>
          </div>
        </div>
      </section>

      {/* Custom Keyframes for Marquee */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
      `}</style>
    </div>
  );
}
