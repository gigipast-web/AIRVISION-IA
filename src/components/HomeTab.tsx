import React, { useState } from "react";
import { HairDiagnostic, TabType, HairStyle, Appointment, ProSubscription } from "../types";
import { Sparkles, Camera, Wand2, Palette, MessageSquareText, Calendar, ArrowRight, ShieldCheck, Heart, ChevronRight, Upload, Scissors } from "lucide-react";
import { ProRegistrationSection } from "./ProRegistrationSection";
import { useTheme } from "../context/ThemeContext";

interface HomeTabProps {
  diagnostic: HairDiagnostic;
  setActiveTab: (tab: TabType) => void;
  onSelectStyle: (style: HairStyle) => void;
  trendingStyles: HairStyle[];
  upcomingAppointment?: Appointment;
  onQuickUploadPhoto: (file: File) => void;
  subscription: ProSubscription;
  onUpdateSubscription: (newSub: ProSubscription) => void;
  setIsProMode: (val: boolean) => void;
}

export const HomeTab: React.FC<HomeTabProps> = ({
  diagnostic,
  setActiveTab,
  onSelectStyle,
  trendingStyles,
  upcomingAppointment,
  onQuickUploadPhoto,
  subscription,
  onUpdateSubscription,
  setIsProMode
}) => {
  const { isLightMode } = useTheme();
  const [selectedFamilyMember, setSelectedFamilyMember] = useState("Sophie (Moi)");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onQuickUploadPhoto(e.target.files[0]);
    }
  };

  const handleRegisterSuccess = (newSub: ProSubscription) => {
    onUpdateSubscription(newSub);
    setIsProMode(true);
  };

  return (
    <div className="space-y-6 pb-24 text-zinc-100">
      {/* 1. TOP HERO: PRO REGISTRATION FOR HAIRDRESSERS WITH 1 MONTH FREE TRIAL */}
      <ProRegistrationSection
        subscription={subscription}
        onRegisterSuccess={handleRegisterSuccess}
        onOpenProDashboard={() => {
          setIsProMode(true);
          setActiveTab("profile");
        }}
        onOpenTryOn={() => setActiveTab("tryon")}
      />

      {/* Salon Pro Quick Access Banner if Registered */}
      {subscription.isSubscribed && subscription.salonName && (
        <div className={`p-4 rounded-2xl border flex items-center justify-between shadow-md ${
          isLightMode ? "bg-amber-100/70 border-amber-300 text-amber-900" : "bg-zinc-900 border-[#D4AF37]/40 text-white"
        }`}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-600 dark:text-amber-400">
              <Scissors className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                Salon Connecté : {subscription.salonName}
              </span>
              <p className="text-xs text-zinc-700 dark:text-zinc-300">
                Gérez vos clients, formules couleur et code d'affiliation.
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              setIsProMode(true);
              setActiveTab("profile");
            }}
            className="text-xs bg-[#D4AF37] hover:bg-amber-400 text-zinc-950 font-bold px-3 py-2 rounded-xl transition-all shadow-sm flex items-center gap-1"
          >
            <span>Espace Pro</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Welcome Header & Family Switcher */}
      <div className="flex items-center justify-between pt-1">
        <div>
          <span className="text-xs font-semibold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
            Espace Visagiste & Diagnostic
          </span>
          <h2 className="text-xl md:text-2xl font-serif font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <span>Diagnostic & Recommandations IA</span>
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Conseil de coupe et morphologie adapté au visage et à la santé du cheveu.
          </p>
        </div>

        {/* Client / Model Switcher */}
        <select
          id="family-member-select"
          value={selectedFamilyMember}
          onChange={(e) => setSelectedFamilyMember(e.target.value)}
          className={`border text-xs rounded-xl px-2.5 py-1.5 focus:outline-none ${
            isLightMode 
              ? "bg-white border-zinc-300 text-zinc-800 focus:border-amber-600" 
              : "bg-zinc-900 border-zinc-800 text-amber-300 focus:border-amber-500"
          }`}
        >
          <option value="Sophie (Moi)">Profil Client 1 (Sophie)</option>
          <option value="Alexandre (Conjoint)">Profil Client 2 (Alexandre)</option>
          <option value="Léa (Enfant)">Profil Client 3 (Léa)</option>
        </select>
      </div>

      {/* Vos Cheveux Aujourd'hui - Health Card */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-zinc-900/90 to-zinc-950 border border-amber-500/30 p-5 shadow-xl shadow-amber-500/5">
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs uppercase font-semibold text-zinc-400 tracking-wider">État capillaire</span>
              <span className="text-[10px] bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2 py-0.5 rounded-full font-medium">
                Soin à jour
              </span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-serif font-bold text-amber-400">{diagnostic.healthScore}%</span>
              <div className="flex text-amber-400 text-xs">★★★★★</div>
              <span className="text-xs text-zinc-400">Santé Globale</span>
            </div>
          </div>

          <button
            id="home-btn-run-scan"
            onClick={() => setActiveTab("advisor")}
            className="flex items-center gap-1.5 text-xs bg-gradient-to-r from-amber-500 to-amber-400 text-zinc-950 font-bold px-3 py-2 rounded-xl shadow-md hover:brightness-110 transition-all"
          >
            <Camera className="w-3.5 h-3.5" />
            Scanner
          </button>
        </div>

        {/* Diagnostic Metrics Grid */}
        <div className="grid grid-cols-3 gap-2 pt-3 border-t border-zinc-800/80 text-center">
          <div className="bg-zinc-900/60 p-2.5 rounded-xl border border-zinc-800/50">
            <span className="text-[10px] text-zinc-400 block">Longueur</span>
            <span className="text-xs font-semibold text-white">{diagnostic.length}</span>
          </div>
          <div className="bg-zinc-900/60 p-2.5 rounded-xl border border-zinc-800/50">
            <span className="text-[10px] text-zinc-400 block">Couleur</span>
            <span className="text-xs font-semibold text-amber-200">Châtain Miel</span>
          </div>
          <div className="bg-zinc-900/60 p-2.5 rounded-xl border border-zinc-800/50">
            <span className="text-[10px] text-zinc-400 block">Forme Visage</span>
            <span className="text-xs font-semibold text-white">{diagnostic.faceShape}</span>
          </div>
        </div>
      </div>

      {/* Quick Core Actions 2x2 */}
      <div>
        <h3 className="text-xs uppercase font-semibold text-zinc-400 tracking-wider mb-3">Fonctionnalités Clés</h3>
        <div className="grid grid-cols-2 gap-3">
          <button
            id="quick-action-scan"
            onClick={() => setActiveTab("advisor")}
            className="group flex flex-col items-start p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800 hover:border-amber-500/50 transition-all text-left relative overflow-hidden"
          >
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-3 group-hover:scale-110 transition-transform">
              <Sparkles className="w-5 h-5" />
            </div>
            <span className="font-semibold text-sm text-white group-hover:text-amber-300">Analyse IA</span>
            <p className="text-[11px] text-zinc-400 mt-1">Diagnostic cheveux & visage en 5 sec</p>
          </button>

          <button
            id="quick-action-tryon"
            onClick={() => setActiveTab("tryon")}
            className="group flex flex-col items-start p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800 hover:border-amber-500/50 transition-all text-left relative overflow-hidden"
          >
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mb-3 group-hover:scale-110 transition-transform">
              <Wand2 className="w-5 h-5" />
            </div>
            <span className="font-semibold text-sm text-white group-hover:text-amber-300">Essai Virtuel</span>
            <p className="text-[11px] text-zinc-400 mt-1">Testez +100 coupes sur votre photo</p>
          </button>

          <button
            id="quick-action-color"
            onClick={() => setActiveTab("tryon")}
            className="group flex flex-col items-start p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800 hover:border-amber-500/50 transition-all text-left relative overflow-hidden"
          >
            <div className="w-10 h-10 rounded-xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-400 mb-3 group-hover:scale-110 transition-transform">
              <Palette className="w-5 h-5" />
            </div>
            <span className="font-semibold text-sm text-white group-hover:text-amber-300">Simulation Couleur</span>
            <p className="text-[11px] text-zinc-400 mt-1">Blond, balayage, rousse, pastel...</p>
          </button>

          <button
            id="quick-action-advisor"
            onClick={() => setActiveTab("advisor")}
            className="group flex flex-col items-start p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800 hover:border-amber-500/50 transition-all text-left relative overflow-hidden"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-3 group-hover:scale-110 transition-transform">
              <MessageSquareText className="w-5 h-5" />
            </div>
            <span className="font-semibold text-sm text-white group-hover:text-amber-300">Conseils IA</span>
            <p className="text-[11px] text-zinc-400 mt-1">« Quelle coupe me rajeunit ? »</p>
          </button>
        </div>
      </div>

      {/* NEW ACADEMIE TUTORIELS BANNER */}
      <div
        onClick={() => setActiveTab("tutorials")}
        className="group cursor-pointer p-4 rounded-2xl bg-gradient-to-r from-zinc-900 via-zinc-900 to-amber-950/50 border border-[#D4AF37]/30 hover:border-[#D4AF37] transition-all flex items-center justify-between shadow-lg"
      >
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] group-hover:scale-105 transition-transform">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-wider">Nouveau</span>
              <span className="text-xs font-serif font-bold text-white group-hover:text-[#D4AF37]">Tutoriels Vidéos Interactifs</span>
            </div>
            <p className="text-[11px] text-zinc-400">Contrôle de vitesse (ralenti), pas-à-pas & Q&A avec les coiffeurs.</p>
          </div>
        </div>
        <ChevronRight className="w-5 h-5 text-[#D4AF37] group-hover:translate-x-1 transition-transform flex-shrink-0" />
      </div>

      {/* Feature Révolutionnaire: "Je veux exactement cette coupe" Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-amber-950/80 via-zinc-900 to-amber-900/60 border border-amber-400/40 p-5 shadow-xl">
        <div className="flex items-start justify-between">
          <div className="max-w-[70%]">
            <div className="inline-flex items-center gap-1.5 bg-amber-400/20 text-amber-300 border border-amber-400/30 text-[10px] font-bold px-2.5 py-0.5 rounded-full mb-2">
              <Sparkles className="w-3 h-3" /> Fonction Révolutionnaire
            </div>
            <h3 className="font-serif font-bold text-lg text-amber-100">"Je veux exactement cette coupe"</h3>
            <p className="text-xs text-zinc-300 mt-1">
              Importez une photo Pinterest ou star. L'IA décode la coupe, la couleur et génère la formule exacte pour votre coiffeur !
            </p>
          </div>

          <label className="cursor-pointer bg-amber-400 hover:bg-amber-300 text-zinc-950 font-bold p-3 rounded-2xl shadow-lg transition-transform active:scale-95 flex flex-col items-center justify-center">
            <Upload className="w-6 h-6 mb-1" />
            <span className="text-[10px] uppercase tracking-wider">Photo</span>
            <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
          </label>
        </div>
      </div>

      {/* Prochain Rendez-vous ou Réservation Rapide */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs uppercase font-semibold text-zinc-400 tracking-wider">Mon Prochain Rendez-vous</h3>
          <button
            onClick={() => setActiveTab("salons")}
            className="text-xs text-amber-400 hover:underline flex items-center gap-1 font-medium"
          >
            Trouver un salon <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {upcomingAppointment ? (
          <div className="p-4 rounded-2xl bg-zinc-900 border border-amber-500/30 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex flex-col items-center justify-center text-amber-400">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-sm text-white">{upcomingAppointment.salonName}</h4>
                <p className="text-xs text-zinc-400">{upcomingAppointment.serviceName}</p>
                <span className="text-[11px] text-amber-400 font-medium">{upcomingAppointment.date}</span>
              </div>
            </div>
            <button
              onClick={() => setActiveTab("salons")}
              className="text-xs bg-zinc-800 hover:bg-zinc-700 text-white px-3 py-1.5 rounded-lg border border-zinc-700"
            >
              Gérer
            </button>
          </div>
        ) : (
          <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 text-center space-y-2">
            <p className="text-xs text-zinc-400">Aucun rendez-vous à venir. Prenez soin de vos cheveux !</p>
            <button
              onClick={() => setActiveTab("salons")}
              className="text-xs bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold px-4 py-2 rounded-xl inline-flex items-center gap-1.5"
            >
              Réserver chez un coiffeur partenaire
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Tendances Coiffures du Moment */}
      <div className="w-full min-w-0">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs uppercase font-semibold text-zinc-400 tracking-wider">Tendances Recommandées pour vous</h3>
          <button onClick={() => setActiveTab("tryon")} className="text-xs font-semibold text-amber-400 hover:underline flex-shrink-0">
            Voir tout
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 w-full">
          {trendingStyles.map((style) => (
            <div
              key={style.id}
              onClick={() => {
                onSelectStyle(style);
                setActiveTab("tryon");
              }}
              className={`group w-full min-w-0 rounded-2xl border-2 overflow-hidden cursor-pointer transition-all shadow-sm ${
                isLightMode
                  ? "bg-white border-[#9E7000]/45 hover:border-[#6E4900]"
                  : "bg-zinc-900 border-zinc-800 hover:border-[#D4AF37]"
              }`}
            >
              <div className="relative w-full aspect-[4/5] overflow-hidden bg-[#18181B]">
                <img
                  src={style.imageUrl}
                  alt={style.name}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 block w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-2 left-2 bg-[#09090B]/85 backdrop-blur-md text-[#F5D061] text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-[#D4AF37]/60">
                  {style.category}
                </span>
              </div>
              <div className="p-2.5 min-w-0">
                <h4 className={`font-semibold text-xs truncate ${
                  isLightMode ? "text-zinc-900 group-hover:text-[#6E4900]" : "text-white group-hover:text-[#F5D061]"
                }`}>
                  {style.name}
                </h4>
                <p className={`text-[10px] line-clamp-1 mt-0.5 ${
                  isLightMode ? "text-zinc-600" : "text-zinc-400"
                }`}>
                  {style.recommendedFor}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
