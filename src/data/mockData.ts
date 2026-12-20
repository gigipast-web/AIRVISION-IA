import { HairStyle, HairColor, HairDiagnostic, HairTwinLog, Salon, Appointment, HairProduct, ProClientRecord, HairTutorial, ProSubscriptionPlan, ProSubscription, ClientProfile } from "../types";
import coupeCarreWavyImg from "../assets/images/coupe_carre_wavy_1797623603792.jpg";
import coupeCourteChicImg from "../assets/images/coupe_courte_chic_1797623605013.jpg";
import coupeFrangeRideauImg from "../assets/images/coupe_frange_rideau_1797623605266.jpg";
import coupeBoucleeVolumeImg from "../assets/images/coupe_bouclee_volume_1797623605163.jpg";
import coupeMariageChignonImg from "../assets/images/coupe_mariage_chignon_1797623605445.jpg";
import coupeEnfantMignonneImg from "../assets/images/coupe_enfant_mignonne_1797623606910.jpg";

export const MOCK_PRO_PLANS: ProSubscriptionPlan[] = [
  {
    id: "starter",
    name: "Débutant Pro",
    priceMonthly: 29,
    maxClients: 100,
    features: [
      "1er mois offert (30 jours d'essai gratuit)",
      "Fiches techniques & formules couleur (100 clients)",
      "QR Code d'inscription direct pour vos clients",
      "Recevez les diagnostics & recettes IA des clients",
      "Agenda de rendez-vous basique",
      "Support par email"
    ]
  },
  {
    id: "premium",
    name: "Salon Premium",
    priceMonthly: 59,
    maxClients: "Illimité",
    popular: true,
    features: [
      "1er mois offert (30 jours d'essai gratuit)",
      "Fiches clients & formules couleur illimitées",
      "Suivi photos Avant/Après & historiques couleur",
      "QR Code + Code unique d'affiliation client",
      "Envoi automatique de SMS de rappel de RDV",
      "Boutique partenaire (commissions sur produits conseillés)",
      "Gestion multi-fauteuils (jusqu'à 3 coiffeurs)"
    ]
  },
  {
    id: "prestige",
    name: "Franchise & Prestige",
    priceMonthly: 99,
    maxClients: "Illimité",
    features: [
      "1er mois offert (30 jours d'essai gratuit)",
      "Multi-salons & gestion multi-équipes illimitée",
      "API d'intégration de caisse & logiciel de gestion",
      "Analyse prédictive de ré-achat couleur par IA",
      "Garantie de remplissage des créneaux creux par IA",
      "Ligne dédiée support VIP 7j/7"
    ]
  }
];

export const INITIAL_PRO_SUBSCRIPTION: ProSubscription = {
  isSubscribed: false,
  planId: "premium",
  planName: "Salon Premium (1 Mois d'Essai Offert)",
  priceMonthly: 59,
  renewalDate: "",
  salonName: "",
  siret: "",
  inviteCode: "",
  totalRevenueMonth: 0,
  totalAppointmentsMonth: 0
};

export const INITIAL_CLIENT_PROFILE: ClientProfile = {
  id: "cli_user_1",
  name: "Sophie Martin",
  phone: "+33 6 12 34 56 78",
  email: "sophie.martin@example.com",
  hairType: "Ondulés / Mi-longs",
  hairGoals: ["Volume en racines", "Protection de la couleur", "Hydratation des pointes"],
  loyaltyPoints: 0,
  registrationDate: "12 Janvier 2026"
};

export const MOCK_HAIRSTYLES: HairStyle[] = [
  {
    id: "style_1",
    name: "Carré Plongeant Wavy",
    category: "Carré",
    description: "Un carré classique revisité avec des ondulations légères et du volume naturel.",
    imageUrl: coupeCarreWavyImg,
    faceShapes: ["Ovale", "Cœur", "Allongé"],
    maintenance: "Faible",
    recommendedFor: "Parfait pour rajouter du dynamisme et rajeunir les traits.",
    gender: "femme"
  },
  {
    id: "style_2",
    name: "Dégradé Effilé & Balayage Miel",
    category: "Dégradé",
    description: "Dégradé aérien structurant les longueurs avec des reflets miels très lumineux.",
    imageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&auto=format&fit=crop&q=80",
    faceShapes: ["Ovale", "Rond", "Carré"],
    maintenance: "Moyen",
    recommendedFor: "Adoucit la ligne de la mâchoire et illumine le teint.",
    gender: "femme"
  },
  {
    id: "style_3",
    name: "Coupe Courte Structurée Chic",
    category: "Court",
    description: "Coupe courte effilée ultra-élégante avec volume souple sur le dessus et nuque dégagée.",
    imageUrl: coupeCourteChicImg,
    faceShapes: ["Ovale", "Cœur"],
    maintenance: "Moyen",
    recommendedFor: "Donne instantanément une allure moderne, chic et rajeunissante.",
    gender: "femme"
  },
  {
    id: "style_10",
    name: "Frange Rideau & Longueurs Caramel",
    category: "Frange",
    description: "Frange rideau ouverte au centre qui encadre délicatement les pommettes.",
    imageUrl: coupeFrangeRideauImg,
    faceShapes: ["Ovale", "Carré", "Allongé"],
    maintenance: "Moyen",
    recommendedFor: "Met en valeur le regard et adoucit les fronts hauts.",
    gender: "femme"
  },
  {
    id: "style_4",
    name: "Boucles Naturelles Volume Luxe",
    category: "Bouclé",
    description: "Boucles rebondies, définies et gorgées d'hydratation.",
    imageUrl: coupeBoucleeVolumeImg,
    faceShapes: ["Rond", "Ovale", "Allongé"],
    maintenance: "Faible",
    recommendedFor: "Met en valeur la texture naturelle sans l'alourdir.",
    gender: "femme"
  },
  {
    id: "style_5",
    name: "Chignon Mariage Bohème",
    category: "Mariage",
    description: "Chignon bas flou tressé avec mèches torsadées et perles délicates.",
    imageUrl: coupeMariageChignonImg,
    faceShapes: ["Ovale", "Carré", "Cœur", "Rond"],
    maintenance: "Élevé",
    recommendedFor: "Sublime les mariées et soirées de gala.",
    gender: "femme"
  },
  {
    id: "style_6",
    name: "Undercut & Crop Texturé",
    category: "Homme",
    description: "Côtés fondus à blanc et dessus texturé avec mouvement naturel.",
    imageUrl: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=800&auto=format&fit=crop&q=80",
    faceShapes: ["Ovale", "Carré", "Rond"],
    maintenance: "Faible",
    recommendedFor: "Style masculin moderne, propre et très facile à coiffer.",
    gender: "homme",
    hasBeardOption: true
  },
  {
    id: "style_7",
    name: "Pompadour Moderne & Barbe Sculptée",
    category: "Homme",
    description: "Volume sur le dessus vers l'arrière combiné avec une barbe taillée au millimètre.",
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop&q=80",
    faceShapes: ["Ovale", "Allongé"],
    maintenance: "Moyen",
    recommendedFor: "Look distingué et viril.",
    gender: "homme",
    hasBeardOption: true
  },
  {
    id: "style_8",
    name: "Coupe Fillette Ondulée & Nœud",
    category: "Enfant",
    description: "Coupe enfant souple mi-longue avec ondulations naturelles, facile à entretenir.",
    imageUrl: coupeEnfantMignonneImg,
    faceShapes: ["Tous"],
    maintenance: "Faible",
    recommendedFor: "Cheveux des plus petits sans nœuds et plein de douceur.",
    gender: "enfant"
  },
  {
    id: "style_9",
    name: "Long Dégradé Cascade",
    category: "Long",
    description: "Longueurs fluides avec dégradé subtil apportant légèreté et mouvement.",
    imageUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&auto=format&fit=crop&q=80",
    faceShapes: ["Ovale", "Carré"],
    maintenance: "Moyen",
    recommendedFor: "Conserve la longueur tout en supprimant la masse lourde.",
    gender: "femme"
  }
];

export const MOCK_COLORS: HairColor[] = [
  { id: "c_1", name: "Châtain Naturel", colorCode: "#4A3326", type: "uniforme", description: "Riche, chaud et brillant." },
  { id: "c_2", name: "Balayage Caramel Miel", colorCode: "#C88B4B", secondaryCode: "#5C3E21", type: "balayage", description: "Reflets ensoleillés fondus sur base brune." },
  { id: "c_3", name: "Blond Californien Polaire", colorCode: "#E8D8B8", secondaryCode: "#F5EFE0", type: "balayage", description: "Blond éclatant aux sous-tons froids." },
  { id: "c_4", name: "Roux Cuivré Flamboyant", colorCode: "#B84A22", type: "uniforme", description: "Cuivré vibrant qui rehausse les yeux clairs." },
  { id: "c_5", name: "Brun Profond Chocolat", colorCode: "#281912", type: "uniforme", description: "Brun intense et velouté." },
  { id: "c_6", name: "Rose Poudré Fantaisie", colorCode: "#E498AC", type: "fantaisie", description: "Nuance pastel ultra-tendance." },
  { id: "c_7", name: "Gris Argenté Métallique", colorCode: "#B0B5BA", type: "uniforme", description: "Sublimation élégante des cheveux gris ou argentés." },
  { id: "c_8", name: "Noir Jais Intense", colorCode: "#121214", type: "uniforme", description: "Profondeur maximale et brillance miroir." }
];

export const INITIAL_DIAGNOSTIC: HairDiagnostic = {
  date: "28 Juillet 2026",
  healthScore: 92,
  faceShape: "Ovale",
  hairThickness: "Moyens",
  volume: "Moyen",
  splitEnds: "Légères",
  scalpState: "Normal",
  length: "Mi-longs",
  moisturePercent: 88,
  densityPercent: 94
};

export const MOCK_TWIN_LOGS: HairTwinLog[] = [
  {
    id: "log_1",
    month: "Janvier 2026",
    score: 84,
    lengthCm: 32,
    densityScore: 88,
    photoUrl: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&auto=format&fit=crop&q=80",
    notes: "Légère sécheresse hivernale sur les pointes."
  },
  {
    id: "log_2",
    month: "Mars 2026",
    score: 89,
    lengthCm: 34,
    densityScore: 91,
    photoUrl: "https://images.unsplash.com/photo-1560869713-7d0a29430803?w=400&auto=format&fit=crop&q=80",
    notes: "Excellente réponse au masque nutritif à l'huile d'argan."
  },
  {
    id: "log_3",
    month: "Juin 2026",
    score: 92,
    lengthCm: 37,
    densityScore: 94,
    photoUrl: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400&auto=format&fit=crop&q=80",
    notes: "Pousse de +5cm ! Cuir chevelu très équilibré et brillance maximale."
  }
];

export const MOCK_SALONS: Salon[] = [];

export const MOCK_APPOINTMENTS: Appointment[] = [];

export const MOCK_PRODUCTS: HairProduct[] = [
  {
    id: "prod_1",
    name: "Masque Nutrition Intense Huile de Péqui & Argan",
    brand: "HairVision Lab",
    category: "Masque",
    price: 28.50,
    imageUrl: "https://images.unsplash.com/photo-1608248597263-00079e964313?w=500&auto=format&fit=crop&q=80",
    rating: 4.9,
    aiReason: "Recommandé pour votre score d'hydratation (88%). Répare les légères pointes sèches sans alourdir.",
    suitableFor: ["Pointes abîmées", "Cheveux mi-longs", "Cheveux colorés"]
  },
  {
    id: "prod_2",
    name: "Sérum Brillance & Thermo-Protecteur 230°C",
    brand: "HairVision Lab",
    category: "Sérum",
    price: 24.00,
    imageUrl: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&auto=format&fit=crop&q=80",
    rating: 4.8,
    aiReason: "Indispensable lors de vos brushings wavy pour préserver l'éclat de vos reflets miels.",
    suitableFor: ["Protecteur chaleur", "Brillance", "Anti-frizz"]
  },
  {
    id: "prod_3",
    name: "Shampooing Doux Apaisant Cuir Chevelu",
    brand: "Kérastase Spécifique",
    category: "Shampooing",
    price: 26.00,
    imageUrl: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=500&auto=format&fit=crop&q=80",
    rating: 4.7,
    aiReason: "Maintenant votre cuir chevelu sain et frais avec une formule sans sulfates agressifs.",
    suitableFor: ["Cuir chevelu sensible", "Usage fréquent"]
  },
  {
    id: "prod_4",
    name: "Brosse Démêlante en Poils de Sanglier",
    brand: "Mason Pearson Luxe",
    category: "Brosse",
    price: 49.00,
    imageUrl: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=500&auto=format&fit=crop&q=80",
    rating: 5.0,
    aiReason: "Distribue le sébum naturel des racines jusqu'aux pointes pour une brillance démultipliée.",
    suitableFor: ["Tous types de cheveux", "Lissage doux"]
  }
];

export const MOCK_PRO_CLIENTS: ProClientRecord[] = [
  {
    id: "cli_1",
    clientName: "Sophie Martin",
    clientPhone: "+33 6 12 34 56 78",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80",
    lastVisit: "28 Juin 2026",
    haircut: "Carré Plongeant Wavy",
    colorFormula: "Base 6.3 Châtain Doré (30g) + Balayage Miel 9.3 (20g) + Oxydant 20V (45g)",
    poseTimeMin: 35,
    productsUsed: ["Masque Nutrition Intense", "Sérum Brillance 230°C"],
    beforePhoto: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&auto=format&fit=crop&q=80",
    afterPhoto: "https://images.unsplash.com/photo-1560869713-7d0a29430803?w=400&auto=format&fit=crop&q=80",
    notes: "Préfère un séchage au diffuseur. Cuir chevelu sensible, éviter l'oxydant 30V.",
    loyaltyPoints: 120
  },
  {
    id: "cli_2",
    clientName: "Lucas Bernard",
    clientPhone: "+33 6 98 76 54 32",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80",
    lastVisit: "14 Juillet 2026",
    haircut: "Undercut & Barbe Sculptée",
    colorFormula: "Pas de couleur (Naturel Poivre & Sel)",
    poseTimeMin: 0,
    productsUsed: ["Huile Barbe Cèdre & Laiton", "Cire Coiffante Mat"],
    beforePhoto: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400&auto=format&fit=crop&q=80",
    afterPhoto: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=400&auto=format&fit=crop&q=80",
    notes: "Contours barbe avec serviette chaude. Vient toutes les 3 semaines.",
    loyaltyPoints: 85
  },
  {
    id: "cli_3",
    clientName: "Emma Dubois",
    clientPhone: "+33 6 45 89 23 11",
    avatarUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&auto=format&fit=crop&q=80",
    lastVisit: "02 Juillet 2026",
    haircut: "Long Dégradé Cascade",
    colorFormula: "Patine Gloss 10.21 (40g) + Révélateur 6V (60g)",
    poseTimeMin: 20,
    productsUsed: ["Shampooing Doux Apaisant", "Plex Bond Builder"],
    beforePhoto: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400&auto=format&fit=crop&q=80",
    afterPhoto: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=400&auto=format&fit=crop&q=80",
    notes: "Prochain RDV : éclaircissement des bordures de visage (face-framing).",
    loyaltyPoints: 210
  }
];

export const MOCK_TUTORIALS: HairTutorial[] = [
  {
    id: "tut_1",
    title: "Brushing Wavy Glamour en 10 minutes",
    description: "Apprenez la technique des coiffeurs studio pour réaliser des ondulations souples et durables avec un lisseur ou un fer à boucler sans abîmer vos pointes.",
    videoUrl: "https://www.youtube-nocookie.com/embed/Qi8f6hCquoQ",
    thumbnailUrl: coupeCarreWavyImg,
    durationMin: 10,
    durationSecTotal: 600,
    difficulty: "Débutant",
    hairTypeFilter: "Ondulés",
    styleFilter: "Brushing & Wavy",
    instructorName: "Elena Rostova",
    instructorAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80",
    instructorTitle: "Master Styliste Visagiste Paris",
    steps: [
      "Appliquer un sérum thermo-protecteur sur l'ensemble de la chevelure encore humide.",
      "Sécher les cheveux à 90% la tête en bas pour décoller les racines.",
      "Séparer en 4 sections principales à l'aide de pinces séparatrices.",
      "Enrouler chaque mèche vers l'extérieur en inclinant le fer à 45°.",
      "Laisser refroidir 2 minutes puis brosser délicatement avec un peigne à dents larges.",
      "Fixer avec un voile de laque brillance et une goutte d'huile sèche sur les pointes."
    ],
    chapters: [
      { timeSec: 0, title: "00:00 - Préparation & Thermo-protection" },
      { timeSec: 90, title: "01:30 - Séchage & Volume en Racines" },
      { timeSec: 240, title: "04:00 - Technique de Bouclage au Fer" },
      { timeSec: 480, title: "08:00 - Détente des Boucles & Finitions" }
    ],
    productsUsed: [
      "Sérum Thermo-Protecteur 230°C",
      "Peigne Démêlant Dents Larges",
      "Huile Sèche de Péqui"
    ],
    qaList: [
      {
        id: "qa_1",
        user: "Sophie B.",
        userAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=80",
        question: "Est-ce qu'on peut faire ce tuto sur des cheveux fins sans perdre le volume au bout d'une heure ?",
        timestamp: "Hier à 14:20",
        answer: "Oui ! Le secret pour les cheveux fins est d'appliquer une mousse volumatrice en racines avant le séchage et de vaporiser un spray texturisant salé avant d'enrouler la mèche.",
        answerBy: "Elena Rostova (Formateur)",
        answerTimestamp: "Hier à 15:05",
        likes: 12
      },
      {
        id: "qa_2",
        user: "Marc D.",
        question: "À quelle température régler le fer ?",
        timestamp: "Il y a 3 jours",
        answer: "Sur cheveux fins ou sensibilisés : 160°C max. Sur cheveux épais ou drus : 180°C à 190°C. Ne dépassez jamais 200°C pour préserver la kératine !",
        answerBy: "Elena Rostova (Formateur)",
        answerTimestamp: "Il y a 3 jours",
        likes: 8
      }
    ]
  },
  {
    id: "tut_2",
    title: "Routine Définition Boucles & Hydratation Profonde",
    description: "Méthode 'Scrunch & Plopping' pour révéler le rebond naturel de vos boucles et éliminer 100% des frisottis.",
    videoUrl: "https://www.youtube-nocookie.com/embed/AKXVtdnYf6E",
    thumbnailUrl: coupeBoucleeVolumeImg,
    durationMin: 12,
    durationSecTotal: 720,
    difficulty: "Intermédiaire",
    hairTypeFilter: "Bouclés",
    styleFilter: "Soins & Masques",
    instructorName: "Amara Diop",
    instructorAvatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&auto=format&fit=crop&q=80",
    instructorTitle: "Spécialiste Cheveux Texturés & Bouclés",
    steps: [
      "Appliquer le leave-in hydratant sur cheveux détrempés.",
      "Démêler aux doigts ou avec une brosse souple en commençant par les pointes.",
      "Appliquer la gelée de définition avec la technique des 'Praying Hands'.",
      "Effectuer le 'Scrunching' de bas en haut pour former les ressorts.",
      "Sécher au diffuseur à température tiède et vitesse lente.",
      "Casser l'effet cartonné avec 2 gouttes d'huile végétale."
    ],
    chapters: [
      { timeSec: 0, title: "00:00 - Hydratation sur cheveux trempés" },
      { timeSec: 180, title: "03:00 - Application de la Gelée & Scrunch" },
      { timeSec: 420, title: "07:00 - Séchage Diffuseur" },
      { timeSec: 600, title: "10:00 - Libération des Boucles" }
    ],
    productsUsed: [
      "Leave-in Cream Coco & Karité",
      "Gelée de Définition Aloe Vera",
      "Embout Diffuseur Universel"
    ],
    qaList: [
      {
        id: "qa_3",
        user: "Camille M.",
        question: "Mon cuir chevelu démange si je laisse trop de gelée, que faire ?",
        timestamp: "Il y a 1 jour",
        answer: "Évitez d'appliquer la gelée à moins de 3 cm des racines ! Concentrez-vous uniquement sur les longueurs et pointes.",
        answerBy: "Amara Diop",
        answerTimestamp: "Il y a 18 heures",
        likes: 5
      }
    ]
  },
  {
    id: "tut_3",
    title: "Chignon Bas Tressé Chic pour Mariage ou Soirée",
    description: "Réalisez un chignon romantique et élaboré en moins de 15 minutes avec la technique des tresses inversées.",
    videoUrl: "https://www.youtube-nocookie.com/embed/exe4LFaSyQw",
    thumbnailUrl: coupeMariageChignonImg,
    durationMin: 15,
    durationSecTotal: 900,
    difficulty: "Avancé",
    hairTypeFilter: "Tous",
    styleFilter: "Tresses & Chignons",
    instructorName: "Jean-Baptiste Luxe",
    instructorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80",
    instructorTitle: "Coiffeur Créateur Événementiel",
    steps: [
      "Texturer l'ensemble de la chevelure avec une poudre volumatrice.",
      "Isoler deux mèches à l'avant pour encadrer le visage.",
      "Réaliser deux tresses égyptiennes souples à l'arrière.",
      "Fixer et croiser les tresses en boucle basse à l'aide d'épingles invisibles.",
      "Tirer doucement sur les brins de tresse pour apporter du relief et du flou.",
      "Vaporiser la laque tenue forte à 30 cm."
    ],
    chapters: [
      { timeSec: 0, title: "00:00 - Poudre Texturisante & Séparation" },
      { timeSec: 240, title: "04:00 - Réalisation des Tresses" },
      { timeSec: 600, title: "10:00 - Montage du Chignon" },
      { timeSec: 780, title: "13:00 - Finitions & Épingles" }
    ],
    productsUsed: [
      "Poudre Volumatisante Mat",
      "Épingles Neige Invisibles",
      "Laque Fixation Longue Durée"
    ],
    qaList: [
      {
        id: "qa_4",
        user: "Claire D.",
        question: "Faut-il laver les cheveux le jour même ?",
        timestamp: "Il y a 5 jours",
        answer: "Surtout pas ! Les cheveux lavés la veille tiennent 10 fois mieux les chignons. S'ils sont trop propres, vaporisez du shampooing sec au préalable.",
        answerBy: "Jean-Baptiste Luxe",
        answerTimestamp: "Il y a 5 jours",
        likes: 19
      }
    ]
  },
  {
    id: "tut_4",
    title: "Coiffure Express 3 Minutes : Queue de Cheval Élevée & Volume",
    description: "L'astuce de la double attache pour transformer une pony tail banale en queue de cheval digne des tapis rouges.",
    videoUrl: "https://www.youtube-nocookie.com/embed/g0g2xCK8VFc",
    thumbnailUrl: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=800&auto=format&fit=crop&q=80",
    durationMin: 5,
    durationSecTotal: 300,
    difficulty: "Débutant",
    hairTypeFilter: "Lisses",
    styleFilter: "Coiffure Express",
    instructorName: "Elena Rostova",
    instructorAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80",
    instructorTitle: "Master Styliste Visagiste Paris",
    steps: [
      "Séparer les cheveux horizontalement d'oreille à oreille.",
      "Attacher la partie inférieure en demi queue de cheval bien serrée.",
      "Ramener la partie supérieure par-dessus et l'attacher juste 2cm au-dessus.",
      "Enrouler une fine mèche autour de l'élastique pour le dissimuler.",
      "Creper légèrement la base pour doubler visuellement la masse."
    ],
    chapters: [
      { timeSec: 0, title: "00:00 - Technique de la Double Attache" },
      { timeSec: 120, title: "02:00 - Masquage de l'élastique" },
      { timeSec: 210, title: "03:30 - Crêpage express" }
    ],
    productsUsed: [
      "Élastiques Transparents Silicone",
      "Brosse à Crêper",
      "Spray Fixant Brillance"
    ],
    qaList: []
  },
  {
    id: "tut_5",
    title: "Soin Profond Protéiné & Bain d'Huiles pour Cheveux Crépus",
    description: "Nourrir et renforcer la fibre des cheveux crépus 4B/4C pour prévenir la casse lors du coiffage.",
    videoUrl: "https://www.youtube-nocookie.com/embed/_0F1IfhXgqQ",
    thumbnailUrl: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&auto=format&fit=crop&q=80",
    durationMin: 14,
    durationSecTotal: 840,
    difficulty: "Intermédiaire",
    hairTypeFilter: "Crépus",
    styleFilter: "Soins & Masques",
    instructorName: "Amara Diop",
    instructorAvatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&auto=format&fit=crop&q=80",
    instructorTitle: "Spécialiste Cheveux Texturés & Bouclés",
    steps: [
      "Faire un bain d'huile tiède (Ricin & Avocat) en pré-poo sous charlotte chauffante.",
      "Laver avec un shampooing doux hydratant sans sulfates.",
      "Appliquer le masque protéiné mèche par mèche sous casque à vapeur ou serviette chaude.",
      "Rincer à l'eau tiède/froide pour refermer les écailles.",
      "Sceller l'hydratation avec la méthode LOC (Liquid, Oil, Cream)."
    ],
    chapters: [
      { timeSec: 0, title: "00:00 - Pré-poo & Huiles tièdes" },
      { timeSec: 300, title: "05:00 - Application Masque Protéiné" },
      { timeSec: 600, title: "10:00 - Méthode LOC" }
    ],
    productsUsed: [
      "Huile de Ricin Pure",
      "Masque Réparateur Kératine Végétale",
      "Charlotte Chauffante"
    ],
    qaList: []
  }
];
