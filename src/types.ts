export type TabType = "home" | "tryon" | "advisor" | "tutorials" | "salons" | "profile" | "pro_dashboard";

export interface TutorialQA {
  id: string;
  user: string;
  userAvatar?: string;
  question: string;
  timestamp: string;
  answer?: string;
  answerBy?: string;
  answerTimestamp?: string;
  likes: number;
}

export interface TutorialChapter {
  timeSec: number;
  title: string;
}

export interface HairTutorial {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  thumbnailUrl: string;
  durationMin: number;
  durationSecTotal: number;
  difficulty: "Débutant" | "Intermédiaire" | "Avancé";
  hairTypeFilter: "Tous" | "Lisses" | "Ondulés" | "Bouclés" | "Crépus";
  styleFilter: "Coiffure Express" | "Soins & Masques" | "Tresses & Chignons" | "Brushing & Wavy";
  instructorName: string;
  instructorAvatar: string;
  instructorTitle: string;
  steps: string[];
  chapters: TutorialChapter[];
  productsUsed: string[];
  qaList: TutorialQA[];
}

export type HairCategory = "Court" | "Carré" | "Dégradé" | "Frange" | "Long" | "Bouclé" | "Mariage" | "Homme" | "Enfant";

export interface HairStyle {
  id: string;
  name: string;
  category: HairCategory;
  description: string;
  imageUrl: string;
  overlaySvg?: string;
  faceShapes: string[];
  maintenance: "Faible" | "Moyen" | "Élevé";
  recommendedFor: string;
  gender: "femme" | "homme" | "enfant" | "mixte";
  hasBeardOption?: boolean;
}

export interface HairColor {
  id: string;
  name: string;
  colorCode: string;
  secondaryCode?: string;
  type: "uniforme" | "balayage" | "meches" | "fantaisie";
  description: string;
}

export interface HairDiagnostic {
  date: string;
  healthScore: number;
  faceShape: "Ovale" | "Carré" | "Rond" | "Cœur" | "Allongé";
  hairThickness: "Fins" | "Moyens" | "Épais";
  volume: "Léger" | "Moyen" | "Important";
  splitEnds: "Abonde" | "Légères" | "Saines";
  scalpState: "Normal" | "Sec" | "Gras" | "Pellicules";
  length: "Courts" | "Mi-longs" | "Longs";
  moisturePercent: number;
  densityPercent: number;
}

export interface HairTwinLog {
  id: string;
  month: string;
  score: number;
  lengthCm: number;
  densityScore: number;
  photoUrl: string;
  notes: string;
}

export interface Salon {
  id: string;
  name: string;
  rating: number;
  reviewCount: number;
  distanceKm: number;
  address: string;
  city: string;
  imageUrl: string;
  availableToday: boolean;
  specialties: string[];
  priceRange: "€" | "€€" | "€€€";
  services: { id: string; name: string; price: number; durationMin: number }[];
  workingHours: string;
  inviteCode?: string;
  stylistName?: string;
}

export interface Appointment {
  id: string;
  salonId: string;
  salonName: string;
  serviceName: string;
  price: number;
  date: string;
  time: string;
  status: "confirmé" | "passé" | "annulé";
  stylistName: string;
  recipeFormula?: string;
  beforePhoto?: string;
  afterPhoto?: string;
}

export interface HairProduct {
  id: string;
  name: string;
  brand: string;
  category: "Shampooing" | "Masque" | "Sérum" | "Huile" | "Brosse" | "Matériel";
  price: number;
  imageUrl: string;
  rating: number;
  aiReason: string;
  suitableFor: string[];
}

export interface ProSubscriptionPlan {
  id: "starter" | "premium" | "prestige";
  name: string;
  priceMonthly: number;
  maxClients: number | "Illimité";
  features: string[];
  popular?: boolean;
}

export interface ClientProfile {
  id: string;
  name: string;
  phone: string;
  email: string;
  linkedSalonId?: string;
  linkedSalonName?: string;
  linkedStylistName?: string;
  hairType: string;
  hairGoals: string[];
  loyaltyPoints: number;
  registrationDate: string;
}

export interface ProSubscription {
  isSubscribed: boolean;
  planId: "starter" | "premium" | "prestige";
  planName: string;
  priceMonthly: number;
  renewalDate: string;
  salonName: string;
  siret: string;
  inviteCode: string;
  stylistName?: string;
  city?: string;
  specialty?: string;
  phone?: string;
  totalRevenueMonth: number;
  totalAppointmentsMonth: number;
}

export interface ProClientRecord {
  id: string;
  clientName: string;
  clientPhone: string;
  avatarUrl: string;
  lastVisit: string;
  haircut: string;
  colorFormula: string;
  poseTimeMin: number;
  productsUsed: string[];
  beforePhoto: string;
  afterPhoto: string;
  notes: string;
  loyaltyPoints: number;
}
