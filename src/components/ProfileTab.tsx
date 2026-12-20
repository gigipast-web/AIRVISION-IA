import React, { useState } from "react";
import { HairDiagnostic, HairTwinLog, Appointment, ProClientRecord, TabType, ProSubscription, ClientProfile, Salon } from "../types";
import { MOCK_TWIN_LOGS, MOCK_PRODUCTS, MOCK_PRO_CLIENTS, INITIAL_PRO_SUBSCRIPTION, INITIAL_CLIENT_PROFILE } from "../data/mockData";
import { ProSubscriptionModal } from "./ProSubscriptionModal";
import { ClientRegistrationModal } from "./ClientRegistrationModal";
import { Sparkles, Crown, Users, TrendingUp, ShoppingBag, History, Scissors, Camera, ChevronRight, Plus, Star, Shield, Smartphone, DollarSign, Calendar, Eye, Phone, QrCode, Copy, Check, Award, Building2, UserCheck, MessageCircle } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

interface ProfileTabProps {
  diagnostic: HairDiagnostic;
  isPremium: boolean;
  setIsPremium: (val: boolean) => void;
  isProMode: boolean;
  setIsProMode: (val: boolean) => void;
  appointments: Appointment[];
  setActiveTab: (tab: TabType) => void;
  subscription?: ProSubscription;
  onUpdateSubscription?: (newSub: ProSubscription) => void;
  salons?: Salon[];
}

export const ProfileTab: React.FC<ProfileTabProps> = ({
  diagnostic,
  isPremium,
  setIsPremium,
  isProMode,
  setIsProMode,
  appointments,
  setActiveTab,
  subscription: propSubscription,
  onUpdateSubscription: propOnUpdateSubscription,
  salons = []
}) => {
  const { isLightMode } = useTheme();
  const [activeSubTab, setActiveSubTab] = useState<"twin" | "history" | "family" | "boutique">("twin");
  const [selectedProClient, setSelectedProClient] = useState<ProClientRecord | null>(MOCK_PRO_CLIENTS[0]);

  // Subscription & Client profile state
  const [internalSubscription, setInternalSubscription] = useState<ProSubscription>(INITIAL_PRO_SUBSCRIPTION);
  const subscription = propSubscription || internalSubscription;
  const handleUpdateSubscription = (newSub: ProSubscription) => {
    setInternalSubscription(newSub);
    if (propOnUpdateSubscription) {
      propOnUpdateSubscription(newSub);
    }
  };

  const [clientProfile, setClientProfile] = useState<ClientProfile>(INITIAL_CLIENT_PROFILE);

  // Modals state
  const [isProSubModalOpen, setIsProSubModalOpen] = useState(false);
  const [isClientRegModalOpen, setIsClientRegModalOpen] = useState(false);
  const [codeCopied, setCodeCopied] = useState(false);

  const handleCopyCode = () => {
    if (!subscription.inviteCode) return;
    navigator.clipboard.writeText(subscription.inviteCode);
    setCodeCopied(true);
    setTimeout(() => setCodeCopied(false), 2000);
  };

  return (
    <div className="space-y-6 pb-28 text-zinc-100">
      {/* Profile Header */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-semibold text-[#D4AF37] uppercase tracking-wider">
            {isProMode ? "Espace Coiffeur Pro" : "Mon Espace Client & Salon"}
          </span>
          <h2 className="text-2xl font-serif font-bold text-white">
            {isProMode ? (subscription.salonName || "Mon Salon Pro") : clientProfile.name}
          </h2>
        </div>

        {/* Switch Pro / Particulier */}
        <button
          id="profile-mode-toggle-btn"
          onClick={() => setIsProMode(!isProMode)}
          className={`flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-xl border transition-all ${
            isProMode
              ? "bg-[#D4AF37] text-zinc-950 border-[#D4AF37] shadow-md shadow-[#D4AF37]/20"
              : "bg-zinc-900 text-amber-300 border-zinc-800 hover:border-[#D4AF37]/50"
          }`}
        >
          <Scissors className="w-3.5 h-3.5" />
          {isProMode ? "Vue Client" : "Vue Coiffeur Pro"}
        </button>
      </div>

      {/* IF IS PRO MODE -> SALON PRO PORTAL */}
      {isProMode ? (
        <div className="space-y-5">
          {/* PRO SUBSCRIPTION BANNER */}
          <div className="p-5 rounded-3xl bg-gradient-to-r from-zinc-900 via-zinc-900 to-[#1a170f] border border-[#D4AF37]/40 space-y-4 shadow-xl">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37]">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-serif font-bold text-base text-white">{subscription.planName}</h3>
                    <span className="text-[9px] bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-bold px-2 py-0.5 rounded-full uppercase">
                      Abonnement Actif
                    </span>
                  </div>
                  <p className="text-xs text-zinc-400">Renouvellement le {subscription.renewalDate} ({subscription.priceMonthly} € / mois)</p>
                </div>
              </div>

              <button
                onClick={() => setIsProSubModalOpen(true)}
                className="text-xs bg-[#D4AF37] hover:bg-amber-400 text-zinc-950 font-bold px-3 py-1.5 rounded-xl transition-all shadow-md"
              >
                Gérer Abonnement
              </button>
            </div>

            {/* Salon Client Invitation Code Box */}
            <div className="p-3.5 rounded-2xl bg-zinc-950 border border-zinc-800 flex items-center justify-between gap-2">
              <div>
                <span className="text-[10px] text-[#D4AF37] font-bold uppercase block">Code Invitation Clients Salon</span>
                <span className="font-mono font-bold text-white text-sm tracking-widest">
                  {subscription.inviteCode || "Non configuré"}
                </span>
              </div>
              {subscription.inviteCode && (
                <button
                  onClick={handleCopyCode}
                  className="bg-zinc-800 hover:bg-zinc-700 text-zinc-200 px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all"
                >
                  {codeCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-[#D4AF37]" />}
                  {codeCopied ? "Copié" : "Copier Code"}
                </button>
              )}
            </div>
          </div>

          {/* Pro Revenue & Stats Overview */}
          <div className="grid grid-cols-3 gap-2">
            <div className="p-3.5 rounded-2xl bg-zinc-900 border border-zinc-800 text-center">
              <span className="text-[10px] text-zinc-400 block">CA du Mois</span>
              <span className="text-lg font-serif font-bold text-[#D4AF37]">{subscription.totalRevenueMonth} €</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-zinc-900 border border-zinc-800 text-center">
              <span className="text-[10px] text-zinc-400 block">Rendez-vous</span>
              <span className="text-lg font-serif font-bold text-white">{subscription.totalAppointmentsMonth} RDV</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-zinc-900 border border-zinc-800 text-center">
              <span className="text-[10px] text-zinc-400 block">Fiches Clients</span>
              <span className="text-lg font-serif font-bold text-emerald-400">128</span>
            </div>
          </div>

          {/* Feature Spéciale Pro: Recherche Fiche Client & Formule Couleur */}
          <div className="p-5 rounded-3xl bg-zinc-900 border border-[#D4AF37]/30 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <div>
                <span className="text-[10px] bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/30 px-2.5 py-0.5 rounded-full font-bold uppercase">
                  Fiches Techniques IA
                </span>
                <h3 className="font-serif font-bold text-lg text-white mt-1">Historique des Formules & Coupes</h3>
              </div>
              <span className="text-xs text-zinc-400">Formules couleur & temps de pose</span>
            </div>

            {/* Client Record Selector */}
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
              {MOCK_PRO_CLIENTS.map((cli) => (
                <button
                  key={cli.id}
                  onClick={() => setSelectedProClient(cli)}
                  className={`flex items-center gap-2 p-2 rounded-2xl border transition-all whitespace-nowrap text-xs ${
                    selectedProClient?.id === cli.id
                      ? "bg-[#D4AF37]/20 border-[#D4AF37] text-white font-bold"
                      : "bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-white"
                  }`}
                >
                  <img src={cli.avatarUrl} alt={cli.clientName} className="w-6 h-6 rounded-full object-cover" />
                  <span>{cli.clientName}</span>
                </button>
              ))}
            </div>

            {/* Selected Client Record Detail */}
            {selectedProClient && (
              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={selectedProClient.avatarUrl}
                      alt={selectedProClient.clientName}
                      className="w-12 h-12 rounded-2xl object-cover border border-[#D4AF37]/30"
                    />
                    <div>
                      <h4 className="font-serif font-bold text-sm text-white">{selectedProClient.clientName}</h4>
                      <p className="text-xs text-zinc-400 flex items-center gap-1">
                        <Phone className="w-3 h-3 text-[#D4AF37]" />
                        {selectedProClient.clientPhone}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs bg-[#D4AF37]/20 text-amber-300 px-2.5 py-1 rounded-full font-semibold">
                    Passage: {selectedProClient.lastVisit}
                  </span>
                </div>

                {/* Color Formula & Cut */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="p-3 bg-zinc-900 rounded-xl border border-zinc-800">
                    <span className="text-[10px] text-[#D4AF37] font-bold block uppercase mb-1">Dernière Coupe</span>
                    <span className="font-semibold text-white">{selectedProClient.haircut}</span>
                  </div>
                  <div className="p-3 bg-zinc-900 rounded-xl border border-zinc-800">
                    <span className="text-[10px] text-[#D4AF37] font-bold block uppercase mb-1">Formule Coloration Exacte</span>
                    <span className="font-mono text-zinc-200">{selectedProClient.colorFormula}</span>
                    <span className="text-[10px] text-zinc-400 block mt-1">Temps de pose: {selectedProClient.poseTimeMin} min</span>
                  </div>
                </div>

                {/* Before / After Photos */}
                <div className="space-y-1.5 pt-2">
                  <span className="text-[10px] text-zinc-400 font-bold uppercase">Photos Avant / Après</span>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="relative rounded-xl overflow-hidden h-28">
                      <img src={selectedProClient.beforePhoto} alt="Avant" className="w-full h-full object-cover" />
                      <span className="absolute bottom-1 left-1 bg-black/80 text-[10px] text-white px-2 py-0.5 rounded-md">
                        Avant
                      </span>
                    </div>
                    <div className="relative rounded-xl overflow-hidden h-28">
                      <img src={selectedProClient.afterPhoto} alt="Après" className="w-full h-full object-cover" />
                      <span className="absolute bottom-1 right-1 bg-[#D4AF37] text-zinc-950 font-bold text-[10px] px-2 py-0.5 rounded-md">
                        Après (Résultat)
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-2.5 bg-zinc-900/60 rounded-xl text-xs text-zinc-300 italic border border-zinc-800/80">
                  Note Coiffeur : "{selectedProClient.notes}"
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* CLIENT USER PORTAL */
        <div className="space-y-5">
          {/* CLIENT REGISTRATION CARD : MON COIFFEUR ATTITRÉ */}
          <div className={`p-5 rounded-3xl border-2 space-y-4 shadow-xl ${
            isLightMode
              ? "bg-gradient-to-br from-amber-50 via-white to-amber-100/80 border-[#9E7000] shadow-amber-900/10"
              : "bg-gradient-to-br from-amber-900/50 via-zinc-800 to-zinc-800/95 border-[#D4AF37] shadow-[#D4AF37]/10"
          }`}>
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-3">
                <div className={`w-11 h-11 rounded-2xl border flex items-center justify-center flex-shrink-0 ${
                  isLightMode
                    ? "bg-[#D4AF37]/20 border-[#9E7000]/60 text-[#6E4900]"
                    : "bg-[#D4AF37]/25 border-[#F5D061]/60 text-[#F5D061]"
                }`}>
                  <UserCheck className="w-6 h-6" />
                </div>
                <div>
                  <span className={`text-[10px] font-bold uppercase tracking-wider block ${
                    isLightMode ? "text-[#6E4900]" : "text-[#F5D061]"
                  }`}>
                    Mon Coiffeur Attitré
                  </span>
                  <h3 className={`font-serif font-bold text-base ${isLightMode ? "text-zinc-900" : "text-white"}`}>
                    {clientProfile.linkedSalonName || "Aucun salon rattaché"}
                  </h3>
                  <p className={`text-xs ${isLightMode ? "text-zinc-700" : "text-zinc-200"}`}>
                    {clientProfile.linkedStylistName ? (
                      <>
                        Styliste référent :{" "}
                        <span className={`font-semibold ${isLightMode ? "text-zinc-900" : "text-white"}`}>
                          {clientProfile.linkedStylistName}
                        </span>
                      </>
                    ) : (
                      "Liez votre profil à votre coiffeur inscrit"
                    )}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsClientRegModalOpen(true)}
                className={`text-xs bg-[#D4AF37] hover:bg-amber-400 text-zinc-950 font-bold px-3.5 py-2 rounded-xl transition-all shadow-md flex items-center gap-1 border flex-shrink-0 ${
                  isLightMode ? "border-[#6E4900]" : "border-[#F5D061]"
                }`}
              >
                <Scissors className="w-3.5 h-3.5" /> {clientProfile.linkedSalonName ? "Changer" : "Choisir"}
              </button>
            </div>

            {/* Shared Salon Recipe & Loyalty Points */}
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className={`p-3 rounded-2xl border ${
                isLightMode
                  ? "bg-white/90 border-[#9E7000]/35"
                  : "bg-zinc-900/70 border-zinc-700"
              }`}>
                <span className={`text-[10px] uppercase font-bold block mb-1 ${
                  isLightMode ? "text-zinc-600" : "text-zinc-300"
                }`}>
                  Carte Fidélité Salon
                </span>
                <span className={`text-base font-serif font-bold ${
                  isLightMode ? "text-[#6E4900]" : "text-[#F5D061]"
                }`}>
                  {clientProfile.loyaltyPoints} Pts
                </span>
                <span className={`text-[10px] block mt-0.5 font-medium ${
                  isLightMode ? "text-emerald-700" : "text-emerald-400"
                }`}>
                  Coupe offerte à 200 pts
                </span>
              </div>
              <div className={`p-3 rounded-2xl border ${
                isLightMode
                  ? "bg-white/90 border-[#9E7000]/35"
                  : "bg-zinc-900/70 border-zinc-700"
              }`}>
                <span className={`text-[10px] uppercase font-bold block mb-1 ${
                  isLightMode ? "text-zinc-600" : "text-zinc-300"
                }`}>
                  Formule Couleur Sauvegardée
                </span>
                <span className={`text-[11px] font-mono block line-clamp-2 ${
                  isLightMode ? "text-zinc-800" : "text-zinc-100"
                }`}>
                  L'Oréal Majirel 7.31 + Ox. 20V
                </span>
              </div>
            </div>

            <button
              onClick={() => setActiveTab("salons")}
              className={`w-full font-bold py-2.5 rounded-xl text-xs transition-all flex items-center justify-center gap-2 border ${
                isLightMode
                  ? "bg-white hover:bg-amber-50 text-zinc-900 border-[#9E7000]/60 shadow-xs"
                  : "bg-zinc-900/80 hover:bg-zinc-700 text-white border-[#D4AF37]/50"
              }`}
            >
              <Calendar className={`w-3.5 h-3.5 ${isLightMode ? "text-[#9E7000]" : "text-[#F5D061]"}`} />
              {clientProfile.linkedSalonName ? `Prendre RDV avec ${clientProfile.linkedSalonName}` : "Trouver un salon"}
            </button>
          </div>

          {/* Sub Navigation Pills */}
          <div className="flex bg-zinc-900 p-1 rounded-2xl border border-zinc-800 overflow-x-auto scrollbar-none">
            <button
              onClick={() => setActiveSubTab("twin")}
              className={`flex-1 text-xs py-2 px-3 rounded-xl font-semibold transition-all whitespace-nowrap text-center ${
                activeSubTab === "twin"
                  ? "bg-[#D4AF37] text-zinc-950 shadow-md font-bold"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              🌱 Jumeau Numérique
            </button>
            <button
              onClick={() => setActiveSubTab("history")}
              className={`flex-1 text-xs py-2 px-3 rounded-xl font-semibold transition-all whitespace-nowrap text-center ${
                activeSubTab === "history"
                  ? "bg-[#D4AF37] text-zinc-950 shadow-md font-bold"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              📜 Historique & RDV
            </button>
            <button
              onClick={() => setActiveSubTab("family")}
              className={`flex-1 text-xs py-2 px-3 rounded-xl font-semibold transition-all whitespace-nowrap text-center ${
                activeSubTab === "family"
                  ? "bg-[#D4AF37] text-zinc-950 shadow-md font-bold"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              👨‍👩‍👧 Mode Famille
            </button>
            <button
              onClick={() => setActiveSubTab("boutique")}
              className={`flex-1 text-xs py-2 px-3 rounded-xl font-semibold transition-all whitespace-nowrap text-center ${
                activeSubTab === "boutique"
                  ? "bg-[#D4AF37] text-zinc-950 shadow-md font-bold"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              🛍️ Boutique IA
            </button>
          </div>

          {/* SUB-TAB 1: JUMEAU NUMÉRIQUE CAPILLAIRE */}
          {activeSubTab === "twin" && (
            <div className="space-y-5">
              {/* Monthly Evolution Card */}
              <div className="p-5 rounded-3xl bg-zinc-900 border border-[#D4AF37]/30 space-y-4 shadow-xl">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-[#D4AF37] font-bold uppercase tracking-wider">Suivi Mensuel IA</span>
                    <h3 className="font-serif font-bold text-lg text-white">Graphique de Santé Capillaire</h3>
                  </div>
                  <button className="flex items-center gap-1 text-xs bg-[#D4AF37] text-zinc-950 font-bold px-3 py-1.5 rounded-xl">
                    <Camera className="w-3.5 h-3.5" /> Scan du mois
                  </button>
                </div>

                {/* Simulated Chart Bars */}
                <div className="space-y-3 pt-2">
                  {MOCK_TWIN_LOGS.map((log) => (
                    <div key={log.id} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="font-semibold text-white">{log.month}</span>
                        <span className="font-bold text-[#D4AF37]">{log.score}% Score</span>
                      </div>
                      <div className="w-full bg-zinc-950 rounded-full h-3.5 p-0.5 border border-zinc-800">
                        <div
                          className="bg-gradient-to-r from-[#D4AF37] to-amber-300 h-full rounded-full transition-all duration-500 shadow-sm shadow-[#D4AF37]/50"
                          style={{ width: `${log.score}%` }}
                        />
                      </div>
                      <p className="text-[10px] text-zinc-400 italic">{log.notes}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Photos Gallery Jumeau */}
              <div>
                <h4 className="text-xs uppercase font-semibold text-zinc-400 tracking-wider mb-3">
                  Évolution Visuelle en Photos
                </h4>
                <div className="grid grid-cols-3 gap-2">
                  {MOCK_TWIN_LOGS.map((log) => (
                    <div key={log.id} className="relative rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800 h-32">
                      <img src={log.photoUrl} alt={log.month} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                      <span className="absolute bottom-2 left-2 text-[10px] font-bold text-white">
                        {log.month.split(" ")[0]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* SUB-TAB 2: HISTORIQUE & RDV */}
          {activeSubTab === "history" && (
            <div className="space-y-4">
              <h3 className="text-xs uppercase font-semibold text-zinc-400 tracking-wider">Mes Passages en Salon</h3>
              <div className="space-y-3">
                {appointments.length === 0 ? (
                  <div className={`p-5 rounded-2xl border border-dashed text-center text-xs ${
                    isLightMode
                      ? "bg-white/80 border-[#9E7000]/40 text-zinc-600"
                      : "bg-zinc-900/60 border-zinc-800 text-zinc-400"
                  }`}>
                    Aucun rendez-vous enregistré pour le moment.
                  </div>
                ) : (
                  appointments.map((apt) => (
                    <div key={apt.id} className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-2">
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold text-sm text-white">{apt.salonName}</h4>
                        <span className="text-xs font-bold text-[#D4AF37]">{apt.price} €</span>
                      </div>
                      <p className="text-xs text-zinc-400">{apt.serviceName} • {apt.date}</p>
                      {apt.recipeFormula && (
                        <div className="p-2.5 bg-zinc-950 rounded-xl text-[11px] text-amber-300 font-mono border border-zinc-800">
                          {apt.recipeFormula}
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* SUB-TAB 3: MODE FAMILLE */}
          {activeSubTab === "family" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs uppercase font-semibold text-zinc-400 tracking-wider">Membres de la Famille</h3>
                <button className="text-xs bg-[#D4AF37] text-zinc-950 font-bold px-3 py-1.5 rounded-xl flex items-center gap-1">
                  <Plus className="w-3.5 h-3.5" /> Ajouter
                </button>
              </div>

              <div className="space-y-3">
                <div className="p-4 rounded-2xl bg-zinc-900 border border-[#D4AF37]/30 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80"
                      alt="Sophie"
                      className="w-10 h-10 rounded-full object-cover border border-[#D4AF37]"
                    />
                    <div>
                      <h4 className="font-semibold text-sm text-white">{clientProfile.name} (Moi)</h4>
                      <p className="text-xs text-zinc-400">Dernier passage: 28 Juin • Score: 92%</p>
                    </div>
                  </div>
                  <span className="text-xs text-[#D4AF37] font-semibold">Actif</span>
                </div>

                <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80"
                      alt="Alexandre"
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-semibold text-sm text-white">Alexandre (Conjoint)</h4>
                      <p className="text-xs text-zinc-400">Undercut & Barbe • 14 Juillet</p>
                    </div>
                  </div>
                  <button className="text-xs bg-zinc-800 text-zinc-300 px-3 py-1.5 rounded-xl">Basculer</button>
                </div>
              </div>
            </div>
          )}

          {/* SUB-TAB 4: BOUTIQUE PRODUITS PREDITS */}
          {activeSubTab === "boutique" && (
            <div className="space-y-4">
              <div>
                <h3 className="text-xs uppercase font-semibold text-zinc-400 tracking-wider">Produits Recommandés par l'IA</h3>
                <p className="text-xs text-zinc-400">Soins personnalisés selon le diagnostic de votre chevelure.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {MOCK_PRODUCTS.map((prod) => (
                  <div key={prod.id} className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-3">
                    <div className="flex items-center gap-3">
                      <img src={prod.imageUrl} alt={prod.name} className="w-16 h-16 rounded-xl object-cover border border-zinc-800" />
                      <div>
                        <span className="text-[10px] text-[#D4AF37] font-bold uppercase">{prod.brand}</span>
                        <h4 className="font-semibold text-xs text-white line-clamp-1">{prod.name}</h4>
                        <div className="flex items-center gap-1 text-[#D4AF37] text-xs mt-0.5">
                          <Star className="w-3 h-3 fill-[#D4AF37]" /> {prod.rating}
                        </div>
                      </div>
                    </div>

                    <p className="text-[11px] text-zinc-300 bg-zinc-950 p-2.5 rounded-xl border border-zinc-800/80 italic">
                      ✨ AI Reasoning : "{prod.aiReason}"
                    </p>

                    <div className="flex items-center justify-between pt-1">
                      <span className="font-bold text-sm text-[#D4AF37]">{prod.price.toFixed(2)} €</span>
                      <button className="text-xs bg-[#D4AF37] hover:bg-amber-400 text-zinc-950 font-bold px-3 py-1.5 rounded-xl shadow-md">
                        Acheter
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ABONNEMENT PREMIUM PROMOTION */}
          <div className={`p-5 rounded-3xl border-2 space-y-3 shadow-xl ${
            isLightMode
              ? "bg-gradient-to-br from-amber-50 via-white to-amber-100/80 border-[#9E7000] shadow-amber-900/10"
              : "bg-gradient-to-br from-amber-900/55 via-zinc-800 to-zinc-800/95 border-[#D4AF37] shadow-[#D4AF37]/10"
          }`}>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Crown className={`w-5 h-5 ${isLightMode ? "text-[#9E7000]" : "text-[#F5D061]"}`} />
                <h3 className={`font-serif font-bold text-base ${isLightMode ? "text-zinc-900" : "text-white"}`}>
                  HairVision Premium VIP
                </h3>
              </div>
              <span className="text-xs font-bold bg-[#D4AF37] text-zinc-950 px-2.5 py-0.5 rounded-full whitespace-nowrap">
                5,99 € / mois
              </span>
            </div>

            <ul className={`text-xs space-y-1 ${isLightMode ? "text-zinc-700" : "text-zinc-200"}`}>
              <li>✨ Essais virtuels & simulations couleur illimités</li>
              <li>✨ Analyses IA de santé capillaire avancées</li>
              <li>✨ Suivi du jumeau numérique mois par mois</li>
              <li>✨ Remise exclusive de -15% sur les produits</li>
            </ul>

            <button
              id="btn-toggle-premium"
              onClick={() => setIsPremium(!isPremium)}
              className={`w-full bg-[#D4AF37] hover:bg-amber-400 text-zinc-950 font-bold py-2.5 rounded-xl shadow-md text-xs transition-all border ${
                isLightMode ? "border-[#6E4900]" : "border-[#F5D061]"
              }`}
            >
              {isPremium ? "Membre VIP Actif (Gérer)" : "S'abonner pour 5,99 € / mois"}
            </button>
          </div>
        </div>
      )}

      {/* PRO SUBSCRIPTION MODAL */}
      <ProSubscriptionModal
        isOpen={isProSubModalOpen}
        onClose={() => setIsProSubModalOpen(false)}
        subscription={subscription}
        onUpdateSubscription={handleUpdateSubscription}
      />

      {/* CLIENT REGISTRATION MODAL */}
      <ClientRegistrationModal
        isOpen={isClientRegModalOpen}
        onClose={() => setIsClientRegModalOpen(false)}
        clientProfile={clientProfile}
        onUpdateClientProfile={setClientProfile}
        salons={salons}
      />
    </div>
  );
};

