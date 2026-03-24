"use client";

import { motion } from "motion/react";
import { logoImage } from "../data/siteAssets";

const menuData = [
  {
    category: "Entrées",
    items: [
      { name: "Camembert pané", price: "20k", desc: "Camembert entier pané dans une chapelure assaisonnée servi avec une salade de laitue, tomate et oignon.", tags: ["Végétarien"] },
      { name: "Tomato Soup & Grilled Cheese Sandwich", price: "20k", desc: "Soupe à la tomate servie avec un filet d'huile d'olive et de lait de coco accompagnée d'un sandwich au fromage grillé.", tags: ["Végétarien"] },
      { name: "Latkes et son yaourt aux fines herbes", price: "20k", desc: "Galettes croustillantes de pomme de terre et d'oignons grillés avec une sauce au yaourt fines herbes.", tags: ["Végétarien"] },
      { name: "Plateau de mezzés", price: "30k", desc: "Plateau de hummus, caviar d'aubergines, salsa et tzatziki accompagnées de pain pita, falafels et fingers de légumes.", tags: ["Végétarien"] },
      { name: "Pink Hummus", price: "25k", desc: "Bol de hummus maison à la betterave garni de tomates confites, d'oeufs pochés, de chermoula et pain pita.", tags: ["Végétarien"] },
      { name: "Hummus & Kefta", price: "25k", desc: "Bol de hummus maison garni de viande hachée façon kefta, pois chiches grillés, de chermoula et pain pita." },
      { name: "Carpaccio de Zébu", price: "20k", desc: "Accompagné d'une sauce pesto, de câpres, de quartiers de citron vert, rondelles d'oignons et d'un filet d'huile d'olive." },
      { name: "Salade César", price: "20k", desc: "Laitue, tomates, oignons, câpres, fromage, oeuf dur, croutons à l'ail et poulet grillé, servi avec une sauce césar." },
      { name: "Poké Bowl Poulet / Avocat Crevettes +5k", price: "20k", desc: "Base de taboulé accompagné de courgettes sautées aux oignons, de maïs doux, de tomates et concombre en cube. Mozza et Poulet pané / Base de tofu sauté aux sésames, tempura de crevettes, avocats en lamelle, ananas et concombre en dés, maïs doux, fromage en cube, œuf dur." },
    ]
  },
  {
    category: "Plats",
    items: [
      { name: "Magret de Canard", price: "45k", desc: "Magret de canard grillé (cuisson conseillée : Rosée) et accompagnée d'une sauce rouille à la graisse de canard." },
      { name: "Cuisse de Canard Confite", price: "35k", desc: "Cuisse de Canard confite au oignons fondants parfumé à l'ail et au romarin, accompagnement au choix." },
      { name: "Ribs Caramelisés", price: "30k", desc: "Travers de porc caramélisés aux cinq épices dans une sauce soja au miel et parsemé de grains de sésame." },
      { name: "Papillote de Capitaine", price: "35k", desc: "Filet de capitaine façon papillote infusé aux herbes de Provence, à l'huile d'olive, au citron et tomates." },
      { name: "Calamar / Crevettes Scampi", price: "35k", desc: "Calamar ou crevettes sautés au beurre persillé à l'ail et sa sauce tomate à la provençale." },
      { name: "Zébu Stroganoff / Bourguignon", price: "28k", desc: "Ragoût de zébu mariné dans une sauce à la crème et aux champignons / Ragoût de zébu mariné dans une sauce à base de vin rouge, de champignons et de carottes." },
      { name: "Poulet Mijoté au choix (Yassa, Colombo, À L'Ethiopienne)", price: "25k", desc: "Yassa: Poulet cuit à la sénégalaise, aux oignons blancs fondants et à la moutarde. / Colombo: Poulet mijoté dans une sauce tomate crémeuse aux épices Colombo des Antilles. / À L'Ethiopienne: Poulet et oeufs durs mijotés dans une sauce tomate à l'éthiopienne citronnée et épicée." },
      { name: "Curry de poireaux au lait de coco", price: "20k", desc: "Poireaux, carottes et pommes de terre mijotés dans un curry crémeux au lait de coco garni d'oignons frits.", tags: ["Végétarien"] },
      { name: "Poutine Végétarienne", price: "20k", desc: "Gratin de frites rustiques dans une sauce béchamel maison aux champignons à la Québécoise garni de mozzarella et d'oignons frits.", tags: ["Végétarien"] },
      { name: "Pasta Alla Norma", price: "20k", desc: "Pâtes accompagnées d'une sauce tomate sicilienne, d'aubergines fondantes, de fromage et de basilic frais.", tags: ["Végétarien"] },
      { name: "Pasta Alla Nerano", price: "20k", desc: "Pâtes enrobées d'une sauce crémeuse à base de courgettes sautées, de fromage et de basilic frais.", tags: ["Végétarien"] },
      { name: "Cheese Burger", price: "20k", desc: "Pain burger, steak haché, fromage gouda, fromage cheddar, tomates, laitue, oignons caramélisés, mayonnaise revisitée fait maison et frites." },
      { name: "Chicken Burger", price: "20k", desc: "Pain burger, poulet pané, fromage cheddar, tomates, laitue, oignons caramélisés, mayonnaise revisitée fait maison, frites." },
      { name: "Poulet Paprika", price: "20k", desc: "Poulet mariné au paprika, grillé et accompagné de ses petits oignons caramélisés, accompagnement au choix." },
      { name: "Hot Wings / Buffalo Wings", price: "25k", desc: "Ailes de poulet pané enrobées d'une sauce pimentée au miel / sauce BBQ à l'americaine, accompagnement au choix." },
      { name: "Pad Thai aux crevettes", price: "30k", desc: "Pâtes de riz sautées aux légumes et aux crevettes parsemées de cacahuètes et de champignons noirs, garni d'un filet d'huile de sésame et d'une sauce soja sucrée." },
    ]
  },
  {
    category: "Signature",
    items: [
      { name: "Tajine de Poulet / d'Agneau aux olives", price: "30k", desc: "Ragoût de poulet / d'agneau cuit à la maghrébine, pommes de terre et carottes mijotés aux olives, accompagné de pains pita." },
      { name: "Agneau Miel Moutarde / Tikka Massala", price: "25k", desc: "Agneau mijoté aux oignons dans une sauce miel et moutarde / Agneau mijoté à l'indienne dans sa sauce tomate au garam masala, lait de coco et coriandre fraîche." },
      { name: "Couscous Royal", price: "40k", desc: "Lit de semoule de blé, légumes mijotés, poulet, agneau au cumin et merguez, accompagné de son bouillon de légumes." },
      { name: "Casserole de Kefta", price: "25k", desc: "Casserole de boulettes de zébu façon kefta baignées dans une sauce tomate légèrement relevée, accompagné de pains pita." },
      { name: "Mafé de Poulet / Zébu", price: "25k", desc: "Poulet / Zébu mijoté dans une sauce crémeuse à la pâte d'arachide, tomates et épices sénégalaises." },
      { name: "Supplément d'Accompagnement", price: "5k", desc: "Au choix : Riz Blanc, Riz Safrané, Semoule, Frites, Pommes Sautées, Pommes Sarladaises, Légumes Vapeur, Légumes Sautés, Spaghetti Sautés." },
    ]
  },
  {
    category: "Desserts & Gourmandises",
    items: [
      { name: "Tiramisu", price: "18k", desc: "Boudoirs imbibés au café de sélection, Mascarpone, Crème fouettée vanillée et recouvert de poudre de cacao." },
      { name: "Verrine de Cheesecake", price: "18k", desc: "Verrine de Cheesecake sans cuisson à la saveur gourmande ou fruitée du jour." },
      { name: "Fondant au chocolat et sa boule de glace", price: "18k", desc: "Fondant au chocolat au coeur coulant accompagné d'une boule de glace au choix." },
      { name: "Custard Pudding au fruit", price: "15k", desc: "Couches successives de cuillers pâtissiers, de crème diplomate à la vanille et morceaux de fruits de saison." },
      { name: "Tarte du jour", price: "10k", desc: "Sablé au beurre, crème diplomate à la saveur du jour." },
      { name: "Panna Cotta Vanille", price: "10k", desc: "Dessert italien crémeux et fondant à la vanille, accompagné d'un coulis de fruits frais ou d'un coulis gourmand." },
      { name: "Assiette de Fruits", price: "6k", desc: "Gourmandise" },
      { name: "Boule de Glace", price: "6k", desc: "Gourmandise" },
      { name: "Cake Banane Choco", price: "6k", desc: "Gourmandise" },
      { name: "Cookie au Choco", price: "6k", desc: "Gourmandise" },
      { name: "Brownie", price: "6k", desc: "Gourmandise" },
      { name: "Mokary Géant", price: "6k", desc: "Gourmandise" },
      { name: "Yaourt Fait Maison", price: "4k", desc: "Gourmandise" },
      { name: "Pain au Chocolat", price: "4k", desc: "Gourmandise" },
      { name: "Croissant", price: "4k", desc: "Gourmandise" },
    ]
  }
];

export function Menu() {
  return (
    <div className="flex flex-col w-full min-h-screen pt-24 pb-32 bg-brand-cream">
      {/* Menu Header */}
      <div className="container mx-auto px-6 md:px-12 text-center mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center gap-6"
        >
          <div className="w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden shadow-lg border border-brand-orange/20 mb-4">
            <img src={logoImage} alt="Dune Coffee Shop Logo" className="w-full h-full object-cover" />
          </div>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-brand-dark tracking-tight">
            Notre Menu
          </h1>
          <p className="text-lg text-brand-dark/70 max-w-xl mx-auto font-light leading-relaxed">
            Des ingrédients soigneusement sélectionnés, préparés avec expertise. De votre espresso matinal à un brunch prolongé le week-end.
            <br/><span className="text-brand-orange font-medium mt-2 block">* Prix en millier d'ariary</span>
          </p>
          <div className="w-24 h-px bg-brand-orange mt-4"></div>
        </motion.div>
      </div>

      {/* Menu Sections */}
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 xl:gap-x-32 gap-y-24">
          {menuData.map((section, index) => (
            <motion.div
              key={section.category}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              className="flex flex-col gap-10"
            >
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-orange border-b border-brand-dark/10 pb-4">
                {section.category}
              </h2>
              
              <ul className="flex flex-col gap-8">
                {section.items.map((item) => (
                  <li key={item.name} className="flex flex-col gap-2">
                    <div className="flex items-start md:items-baseline justify-between gap-4">
                      <div className="flex flex-wrap items-center gap-2 md:gap-3">
                        <h3 className="text-xl font-serif font-semibold text-brand-dark">
                          {item.name}
                        </h3>
                        {item.tags && item.tags.map(tag => (
                           <span key={tag} className="text-[10px] font-bold tracking-widest uppercase px-2 py-1 rounded-sm bg-brand-orange/10 text-brand-orange border border-brand-orange/20">
                             {tag}
                           </span>
                        ))}
                      </div>
                      {/* Dotted line leader */}
                      <div className="hidden md:block flex-grow border-b-2 border-dotted border-brand-dark/20 relative top-[-6px]"></div>
                      <span className="text-lg font-serif font-bold text-brand-orange whitespace-nowrap mt-1 md:mt-0">
                        {item.price}
                      </span>
                    </div>
                    {item.desc && (
                      <p className="text-brand-dark/60 text-sm font-light leading-relaxed pr-8">
                        {item.desc}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Dietary Note */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="container mx-auto px-6 mt-32 text-center text-brand-dark/50 text-sm font-light border-t border-brand-dark/10 pt-12 max-w-2xl"
      >
        <p>Veuillez informer notre personnel de toute allergie ou exigence alimentaire avant de commander.</p>
      </motion.div>
    </div>
  );
}
