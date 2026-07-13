export const home = {
  hero: {
    headline: 'était destiné à être découvert',
    subhead: 'Voyages sur mesure à travers les médinas ancestrales, les cols de l\'Atlas et la quiétude saharienne — guidés par ceux qui connaissent chaque artisan par son nom.',
    cta: 'Commencez votre voyage',
    ctaSecondary: 'Explorer les destinations',
    trustLine: 'Opérateur marocain agréé · 200+ voyageurs satisfaits',
  },
  proofBar: {
    items: [
      { number: '7', label: 'Circuits exclusifs' },
      { number: '200+', label: 'Voyageurs satisfaits' },
      { number: '98%', label: 'Avis 5 étoiles' },
      { number: '24/7', label: 'Support WhatsApp' },
    ],
  },
  destinations: {
    title: 'Nos circuits signature',
    items: [
      { id: 'morocco-grand-tour', name: 'Grand Maroc', region: 'Circuit 9 jours', tagline: 'Un voyage complet à travers les villes impériales, le désert et les montagnes.', gradient: 'linear-gradient(165deg, #8C3E1E 0%, #5a2810 100%)', mark: 'Ⅰ', isBlue: false },
      { id: 'sahara-3-days', name: 'Sahara', region: '3 Jours', tagline: 'Dunes de l\'Erg Chebbi, lever de soleil en caravane et nuit sous les étoiles.', gradient: 'linear-gradient(155deg, #7a5e28 0%, #A8843D 100%)', mark: 'Ⅱ', isBlue: false },
      { id: 'imperial-cities', name: 'Villes Impériales', region: '4 Jours', tagline: 'Fès, Meknès, Rabat — médinas historiques et palais cachés.', gradient: 'linear-gradient(165deg, #0d2d38 0%, #1F4D5C 100%)', mark: 'Ⅲ', isBlue: false },
      { id: 'chefchaouen-blue-pearl', name: 'Chefchaouen', region: '3 Jours', tagline: 'La perle bleue du Rif — ruelles peintes, cascades et couchers de soleil.', gradient: 'linear-gradient(155deg, #1a3a5c 0%, #2B6CB0 100%)', mark: 'Ⅳ', isBlue: true },
      { id: 'atlas-escape', name: 'Atlas', region: '3 Jours', tagline: 'Sommets enneigés, vallées verdoyantes et villages berbères authentiques.', gradient: 'linear-gradient(155deg, #1a1210 0%, #2B2622 100%)', mark: 'Ⅴ', isBlue: false },
      { id: 'akchour-waterfalls', name: 'Akchour', region: '2 Jours', tagline: 'Cascades turquoise, pont de Dieu et forêts de cèdres du Rif.', gradient: 'linear-gradient(155deg, #0d4d3e 0%, #1a7a5a 100%)', mark: 'Ⅵ', isBlue: false },
      { id: 'marrakech-agafay', name: 'Marrakech & Agafay', region: '3 Jours', tagline: 'Montgolfière au lever du soleil, dîner dans le désert et palais de Marrakech.', gradient: 'linear-gradient(155deg, #7a3e28 0%, #C96A3D 100%)', mark: 'Ⅶ', isBlue: false },
    ],
  },
  itineraries: {
    title: 'Chaque voyage est une histoire',
    items: [
      { id: 'morocco-grand-tour', title: 'Grand Maroc', duration: '9 Jours', price_from: 2500, highlights: ['Montgolfière au lever du soleil', 'Chefchaouen, la perle bleue', 'Dîner dans le désert d\'Agafay'] },
      { id: 'sahara-3-days', title: 'Sahara', duration: '3 Jours', price_from: 450, highlights: ['Caravane de chameaux au coucher du soleil', 'Camp de luxe dans le désert', 'Traversée de l\'Atlas'] },
      { id: 'imperial-cities', title: 'Villes Impériales', duration: '4 Jours', price_from: 600, highlights: ['Médina de Fès', 'Ruines romaines de Volubilis', 'Mosquée Hassan II'] },
      { id: 'atlas-escape', title: 'Atlas', duration: '3 Jours', price_from: 350, highlights: ['Villages berbères', 'Randonnées guidées', 'Panoramas sur les sommets'] },
      { id: 'chefchaouen-blue-pearl', title: 'Chefchaouen', duration: '3 Jours', price_from: 260, highlights: ['Médina bleue', 'Cascade de Ras El Ma', 'Coucher de soleil à la Mosquée Espagnole'] },
      { id: 'akchour-waterfalls', title: 'Akchour', duration: '2 Jours', price_from: 180, highlights: ['Cascades d\'Akchour', 'Pont de Dieu', 'Forêt de cèdres'] },
      { id: 'marrakech-agafay', title: 'Marrakech & Agafay', duration: '3 Jours', price_from: 390, highlights: ['Montgolfière au lever du soleil', 'Dîner dans le désert d\'Agafay', 'Palais Bahia'] },
    ],
  },
  values: {
    title: 'Pourquoi voyager avec nous',
    subtitle: 'Des expériences authentiques, approuvées par les voyageurs du monde entier.',
    items: [
      { title: 'Opérateur local agréé', description: 'Entièrement enregistré, assuré et certifié par les autorités touristiques marocaines.' },
      { title: 'Itinéraires personnalisés', description: 'Chaque voyage est adapté à vos intérêts, votre rythme et votre style de voyage.' },
      { title: 'Service 5 étoiles', description: 'Plus de 200 voyageurs nous ont attribué 5 étoiles sur Google et TripAdvisor.' },
    ],
  },
  founder: {
    title: 'Rencontrez Youssef — votre expert local du monde caché de Chefchaouen',
    description: 'Né et élevé dans la légendaire Ville Bleue du Maroc, Youssef guide les voyageurs à travers l\'ancienne médina de Chefchaouen depuis 2016. Avec près d\'une décennie d\'expérience, il offre ce qu\'aucune application ni guide ne peut offrir : un accès privilégié aux ruelles secrètes, à la vie locale authentique et aux histoires derrière les murs bleus.',
    secondParagraph: 'Que vous soyez ici pour la photographie, l\'immersion culturelle ou simplement pour vous perdre magnifiquement — Youssef rendra votre expérience inoubliable.',
    badges: ['Opérateur Agréé', 'Avis 5 Étoiles', 'Réservation Sécurisée'],
  },
  gallery: {
    title: 'Galerie des voyageurs',
    subtitle: 'Des moments capturés par nos voyageurs.',
    images: [
      '/images/gallery/1.jpg',
      '/images/gallery/2.jpg',
      '/images/gallery/3.jpg',
    ],
  },
  footer: {
    about: 'À propos',
    privacy: 'Confidentialité',
    contact: 'Contact',
    copyright: '© Y&ZLand Tours. Tous droits réservés.',
  },
};
