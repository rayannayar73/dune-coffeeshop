import Link from "next/link";
import { AtSign, Globe, MapPin, Phone, Mail } from "lucide-react";
import { logoImage } from "../data/siteAssets";

export function Footer() {
  return (
    <footer className="bg-brand-dark text-brand-cream py-16 px-6 md:px-12 border-t border-brand-orange/20">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-16">
        <div className="flex flex-col gap-6 col-span-1 md:col-span-1">
          <Link href="/" className="flex items-center gap-4 group w-max">
            <div className="w-12 h-12 md:w-16 md:h-16 rounded-full overflow-hidden shadow-md">
              <img src={logoImage} alt="Dune Coffee Shop Logo" className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500" />
            </div>
            <span className="font-serif text-2xl font-bold tracking-tight text-brand-cream">
              DUNE
            </span>
          </Link>
          <p className="text-brand-cream/70 text-sm leading-relaxed max-w-xs">
            Un sanctuaire pour les amateurs de café. Des grains torréfiés, des pâtisseries fraîches et une atmosphère chaleureuse.
          </p>
          <div className="flex gap-4">
            <a href="https://instagram.com/dune.coffeeshop" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-brand-cream/10 flex items-center justify-center text-brand-cream/80 hover:bg-brand-orange hover:text-white transition-colors">
              <AtSign size={20} />
            </a>
            <a href="https://web.facebook.com/dunecoffeeshop" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-brand-cream/10 flex items-center justify-center text-brand-cream/80 hover:bg-brand-orange hover:text-white transition-colors">
              <Globe size={20} />
            </a>
            <a href="mailto:dunecoffeeshop@gmail.com" className="w-10 h-10 rounded-full bg-brand-cream/10 flex items-center justify-center text-brand-cream/80 hover:bg-brand-orange hover:text-white transition-colors">
              <Mail size={20} />
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <h4 className="font-serif text-lg font-semibold tracking-wide text-brand-orange uppercase">Explorer</h4>
          <nav className="flex flex-col gap-3">
            <Link href="/" className="text-brand-cream/80 hover:text-brand-orange transition-colors w-max relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-brand-orange after:transition-all hover:after:w-full">Accueil</Link>
            <Link href="/menu" className="text-brand-cream/80 hover:text-brand-orange transition-colors w-max relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-brand-orange after:transition-all hover:after:w-full">Notre Menu</Link>
            <Link href="/events" className="text-brand-cream/80 hover:text-brand-orange transition-colors w-max relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-brand-orange after:transition-all hover:after:w-full">Événements</Link>
            <Link href="/gallery" className="text-brand-cream/80 hover:text-brand-orange transition-colors w-max relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-brand-orange after:transition-all hover:after:w-full">Galerie</Link>
            <Link href="/careers" className="text-brand-cream/80 hover:text-brand-orange transition-colors w-max relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-brand-orange after:transition-all hover:after:w-full">Rejoignez-nous</Link>
          </nav>
        </div>

        <div className="flex flex-col gap-5">
          <h4 className="font-serif text-lg font-semibold tracking-wide text-brand-orange uppercase">Contact</h4>
          <ul className="flex flex-col gap-4 text-brand-cream/80 text-sm">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-brand-orange shrink-0 mt-0.5" />
              <span>Lot II W 1 Ambodiraotra<br/>Antananarivo, Madagascar, 101</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-brand-orange shrink-0" />
              <span>038 50 156 97</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-brand-orange shrink-0" />
              <a href="mailto:dunecoffeeshop@gmail.com" className="hover:text-brand-orange transition-colors">dunecoffeeshop@gmail.com</a>
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-5">
          <h4 className="font-serif text-lg font-semibold tracking-wide text-brand-orange uppercase">Horaires</h4>
          <ul className="flex flex-col gap-3 text-brand-cream/80 text-sm">
            <li className="flex justify-between border-b border-brand-cream/10 pb-2">
              <span>Lundi - Vendredi</span>
              <span className="font-medium">7h - 17h</span>
            </li>
            <li className="flex justify-between border-b border-brand-cream/10 pb-2">
              <span>Samedi</span>
              <span className="font-medium">8h - 18h</span>
            </li>
            <li className="flex justify-between border-b border-brand-cream/10 pb-2">
              <span>Dimanche</span>
              <span className="font-medium">8h - 16h</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="container mx-auto mt-16 pt-8 border-t border-brand-cream/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-brand-cream/50">
        <p>&copy; {new Date().getFullYear()} Dune Coffee Shop. Tous droits réservés.</p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-brand-orange transition-colors">Politique de confidentialité</a>
          <a href="#" className="hover:text-brand-orange transition-colors">Conditions d'utilisation</a>
        </div>
      </div>
    </footer>
  );
}
