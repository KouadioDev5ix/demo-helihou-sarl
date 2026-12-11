// Configuration centrale du site HELIHOU SARL.
// Modifiez ici le numéro WhatsApp, l'adresse, les services et les témoignages.

export const site = {
  name: "HELIHOU SARL",
  slogan: "Des solutions solides pour un avenir durable",
  tagline: "Votre partenaire pour vos projets de construction",
  // Numéro au format international, sans + ni espaces (utilisé par wa.me)
  whatsapp: "2250799993030",
  phoneDisplay: "+225 07 99 99 30 30",
  email: "contact@helihou-sarl.ci",
  city: "Yamoussoukro",
  address: "Yamoussoukro, entre la Basilique Notre-Dame de la Paix et l'hôtel Onyx",
  hours: "Lun – Sam : 7h30 – 18h00",
  mapEmbed:
    "https://www.google.com/maps?q=Basilique+Notre-Dame+de+la+Paix+Yamoussoukro&z=14&output=embed",
};

export function waLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const navLinks = [
  { href: "#accueil", label: "Accueil" },
  { href: "#apropos", label: "À propos" },
  { href: "#services", label: "Services" },
  { href: "#realisations", label: "Réalisations" },
  { href: "#temoignages", label: "Témoignages" },
  { href: "#devis", label: "Devis" },
];

export type ServiceIcon = "road" | "pole" | "brick" | "drain" | "earth" | "helmet";

export const services: {
  icon: ServiceIcon;
  title: string;
  text: string;
  points: string[];
}[] = [
  {
    icon: "road",
    title: "Construction routière",
    text: "Ouverture, aménagement et revêtement de voies urbaines et rurales, pistes et voiries de lotissement.",
    points: ["Terrassement & couche de forme", "Bitumage & revêtement", "Entretien et réhabilitation"],
  },
  {
    icon: "pole",
    title: "Poteaux en béton",
    text: "Fabrication et implantation de poteaux en béton armé pour réseaux électriques et télécoms.",
    points: ["Différentes dimensions", "Fabrication selon les normes", "Pose et implantation sur site"],
  },
  {
    icon: "brick",
    title: "Briques & parpaings",
    text: "Production de briques et agglos de qualité, vibrés et séchés, livrés directement sur vos chantiers.",
    points: ["Agglos de 10, 15 et 20", "Grande capacité de production", "Livraison sur chantier"],
  },
  {
    icon: "drain",
    title: "Assainissement & ouvrages",
    text: "Caniveaux, dalots, buses et ouvrages de franchissement pour un drainage durable des eaux pluviales.",
    points: ["Caniveaux maçonnés et préfabriqués", "Dalots et buses", "Bordures & trottoirs"],
  },
  {
    icon: "earth",
    title: "Terrassement & VRD",
    text: "Préparation de terrains, voiries et réseaux divers pour vos lotissements, sites industriels et bâtiments.",
    points: ["Décapage & nivellement", "Compactage", "Réseaux divers"],
  },
  {
    icon: "helmet",
    title: "Accompagnement & conseil",
    text: "Étude de vos besoins, estimation chiffrée et suivi rigoureux de vos travaux jusqu'à la réception.",
    points: ["Visite & métré", "Devis détaillé", "Suivi de chantier"],
  },
];

export const values = [
  { title: "Qualité", text: "Des matériaux contrôlés et des ouvrages conformes aux normes." },
  { title: "Fiabilité", text: "Des délais tenus et des engagements respectés." },
  { title: "Expertise", text: "Des équipes qualifiées et un savoir-faire terrain." },
  { title: "Accompagnement", text: "Un interlocuteur dédié du devis à la réception." },
];

export const stats = [
  { value: 2020, suffix: "", label: "Année de création" },
  { value: 100, suffix: "%", label: "Fabrication locale" },
  { value: 6, suffix: "", label: "Métiers maîtrisés" },
  { value: 24, suffix: "h", label: "Délai de réponse devis" },
];

export const gallery = [
  { src: "/images/poteaux.webp", title: "Poteaux en béton armé", tag: "Fabrication" },
  { src: "/images/parpaings.webp", title: "Production de parpaings", tag: "Briqueterie" },
  { src: "/images/briques.webp", title: "Stock prêt à livrer", tag: "Livraison" },
];

// ⚠️ Témoignages d'exemple : à remplacer par de vrais avis clients.
export const testimonials = [
  {
    name: "K. Yao",
    role: "Promoteur immobilier, Yamoussoukro",
    text: "Des parpaings solides et livrés à temps sur notre lotissement. Une équipe sérieuse et à l'écoute.",
    rating: 5,
  },
  {
    name: "A. Koné",
    role: "Entrepreneur BTP",
    text: "Les poteaux béton sont conformes et bien finis. La pose a été réalisée proprement et rapidement.",
    rating: 5,
  },
  {
    name: "M. Traoré",
    role: "Particulier, Attiégouakro",
    text: "Devis reçu le jour même sur WhatsApp. Prix correct et travail de qualité pour l'accès à ma parcelle.",
    rating: 5,
  },
  {
    name: "S. N'Guessan",
    role: "Responsable de chantier",
    text: "Un partenaire fiable pour nos travaux de voirie et d'assainissement. Je recommande Helihou.",
    rating: 4,
  },
];

export const steps = [
  { title: "Demande", text: "Vous décrivez votre projet via le formulaire ou WhatsApp." },
  { title: "Étude & devis", text: "Visite si nécessaire, métré et devis détaillé sous 24 à 48h." },
  { title: "Réalisation", text: "Fabrication, livraison et exécution des travaux par nos équipes." },
  { title: "Réception", text: "Contrôle final et remise de l'ouvrage, avec suivi après-livraison." },
];
