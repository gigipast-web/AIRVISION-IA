import React, { useState } from "react";
import { ProSubscriptionPlan, ProSubscription } from "../types";
import { MOCK_PRO_PLANS } from "../data/mockData";
import { X, CheckCircle2, ShieldCheck, Sparkles, CreditCard, QrCode, Copy, Check, Scissors, Building2, Phone, Award } from "lucide-react";

interface ProSubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  subscription: ProSubscription;
  onUpdateSubscription: (newSub: ProSubscription) => void;
}

export const ProSubscriptionModal: React.FC<ProSubscriptionModalProps> = ({
  isOpen,
  onClose,
  subscription,
  onUpdateSubscription
}) => {
  const [step, setStep] = useState<"plans" | "form" | "payment" | "success">("plans");
  const [selectedPlan, setSelectedPlan] = useState<ProSubscriptionPlan>(MOCK_PRO_PLANS[1]);
  const [copiedCode, setCopiedCode] = useState(false);

  // Form states - strictly empty by default so hairdressers can fill them
  const [salonName, setSalonName] = useState(subscription.salonName || "");
  const [siret, setSiret] = useState(subscription.siret || "");
  const [inviteCodeInput, setInviteCodeInput] = useState(subscription.inviteCode || "");
  const [stylistName, setStylistName] = useState("");
  const [city, setCity] = useState("");
  const [phone, setPhone] = useState("");

  if (!isOpen) return null;

  const handleCopyInviteCode = () => {
    navigator.clipboard.writeText(inviteCodeInput);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleCompleteSubscription = () => {
    const today = new Date();
    const expiration = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000);
    const months = [
      "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
      "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"
    ];
    const renewalFormatted = `${expiration.getDate()} ${months[expiration.getMonth()]} ${expiration.getFullYear()}`;

    const generatedCode = inviteCodeInput.trim()
      ? inviteCodeInput.toUpperCase().replace(/\s+/g, "-")
      : `SALON-${Math.floor(100 + Math.random() * 900)}`;

    setInviteCodeInput(generatedCode);

    const updatedSub: ProSubscription = {
      isSubscribed: true,
      planId: selectedPlan.id,
      planName: `${selectedPlan.name} (Essai 1 Mois Gratuit)`,
      priceMonthly: selectedPlan.priceMonthly,
      renewalDate: renewalFormatted,
      salonName: salonName.trim() || "Mon Salon Coiffure Pro",
      siret: siret.trim() || "En cours d'attribution",
      inviteCode: generatedCode,
      stylistName: stylistName.trim() || undefined,
      city: city.trim() || undefined,
      phone: phone.trim() || undefined,
      totalRevenueMonth: subscription.totalRevenueMonth || 0,
      totalAppointmentsMonth: subscription.totalAppointmentsMonth || 0
    };
    onUpdateSubscription(updatedSub);
    setStep("success");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-lg bg-[#0a0a0a] border border-[#D4AF37]/30 rounded-3xl p-6 text-zinc-100 max-h-[90vh] overflow-y-auto scrollbar-none shadow-2xl">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800 transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-2xl bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37]">
            <Scissors className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-[#D4AF37] font-bold uppercase tracking-wider">Abonnement Coiffeur Pro</span>
            <h2 className="text-xl font-serif font-bold text-white">Espace Professionnel Salon</h2>
          </div>
        </div>

        {/* STEP 1: PLAN SELECTION */}
        {step === "plans" && (
          <div className="space-y-5">
            <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-[#D4AF37]/30 text-amber-300 text-xs flex items-center gap-2">
              <Sparkles className="w-4 h-4 flex-shrink-0 text-[#D4AF37]" />
              <span>
                <strong>1 Mois d'Essai Offert (30 jours) :</strong> 0€ le premier mois, sans engagement et sans carte bancaire obligatoire pour tester !
              </span>
            </div>

            <p className="text-xs text-zinc-300">
              Inscrivez votre salon pour offrir à vos clients des fiches techniques IA, des formules couleur sauvegardées et un code d'accès dédié.
            </p>

            {/* Plan Cards */}
            <div className="space-y-3">
              {MOCK_PRO_PLANS.map((plan) => {
                const isSelected = selectedPlan.id === plan.id;
                return (
                  <div
                    key={plan.id}
                    onClick={() => setSelectedPlan(plan)}
                    className={`relative cursor-pointer p-4 rounded-2xl border transition-all ${
                      isSelected
                        ? "bg-zinc-900 border-[#D4AF37] shadow-lg shadow-[#D4AF37]/10"
                        : "bg-zinc-950 border-zinc-800 hover:border-zinc-700"
                    }`}
                  >
                    {plan.popular && (
                      <span className="absolute -top-2.5 right-4 bg-[#D4AF37] text-zinc-950 font-bold text-[9px] px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                        Recommandé Salons
                      </span>
                    )}

                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <h3 className="font-serif font-bold text-base text-white">{plan.name}</h3>
                        <span className="text-[11px] text-zinc-400">
                          {plan.maxClients === "Illimité" ? "Clients illimités" : `Jusqu'à ${plan.maxClients} clients`}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-xl font-serif font-bold text-[#D4AF37]">{plan.priceMonthly} €</span>
                        <span className="text-[10px] text-zinc-400 block">/ mois HT</span>
                      </div>
                    </div>

                    <ul className="space-y-1 pt-2 border-t border-zinc-800/80 text-xs text-zinc-300">
                      {plan.features.map((feat, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] flex-shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>

            <button
              onClick={() => setStep("form")}
              className="w-full bg-[#D4AF37] hover:bg-amber-400 text-zinc-950 font-bold py-3.5 rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2 text-sm"
            >
              <span>Continuer avec {selectedPlan.name} ({selectedPlan.priceMonthly} €/m)</span>
            </button>
          </div>
        )}

        {/* STEP 2: SALON DETAILS FORM */}
        {step === "form" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-zinc-400 mb-2">
              <span>Étape 2 sur 3 : Renseignements du Salon</span>
              <button onClick={() => setStep("plans")} className="text-[#D4AF37] hover:underline font-semibold">
                Retour
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-zinc-300 font-semibold mb-1">Nom du Salon / Coiffeur Studio *</label>
                <div className="relative">
                  <Building2 className="w-4 h-4 text-zinc-500 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={salonName}
                    onChange={(e) => setSalonName(e.target.value)}
                    placeholder="Ex: Mon Salon de Coiffure"
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-[#D4AF37] rounded-xl pl-9 pr-3 py-2.5 text-white outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-zinc-300 font-semibold mb-1">SIRET / Immatriculation *</label>
                  <input
                    type="text"
                    value={siret}
                    onChange={(e) => setSiret(e.target.value)}
                    placeholder="849 201 938 00012"
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-[#D4AF37] rounded-xl px-3 py-2.5 text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block text-zinc-300 font-semibold mb-1">Téléphone Pro *</label>
                  <div className="relative">
                    <Phone className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-3" />
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+33 1 42 68 55 00"
                      className="w-full bg-zinc-950 border border-zinc-800 focus:border-[#D4AF37] rounded-xl pl-8 pr-3 py-2.5 text-white outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-zinc-300 font-semibold mb-1">Ville / Quartier *</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Paris 8ème"
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-[#D4AF37] rounded-xl px-3 py-2.5 text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block text-zinc-300 font-semibold mb-1">Nom du Coiffeur Référent</label>
                  <input
                    type="text"
                    value={stylistName}
                    onChange={(e) => setStylistName(e.target.value)}
                    placeholder="Prénom & Nom"
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-[#D4AF37] rounded-xl px-3 py-2.5 text-white outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-zinc-300 font-semibold mb-1">Code d'Invitation Unique pour vos Clients</label>
                <div className="relative">
                  <input
                    type="text"
                    value={inviteCodeInput}
                    onChange={(e) => setInviteCodeInput(e.target.value)}
                    placeholder="MON-SALON-2025"
                    className="w-full bg-zinc-950 border border-[#D4AF37]/50 focus:border-[#D4AF37] uppercase font-mono font-bold tracking-wider text-[#D4AF37] rounded-xl px-3 py-2.5 outline-none"
                  />
                </div>
                <p className="text-[10px] text-zinc-400 mt-1">
                  Ce code sera saisi par vos clients lors de leur inscription sur l'application pour rejoindre automatiquement votre fichier client.
                </p>
              </div>
            </div>

            <button
              onClick={() => setStep("payment")}
              className="w-full bg-[#D4AF37] hover:bg-amber-400 text-zinc-950 font-bold py-3.5 rounded-2xl shadow-lg transition-all text-sm mt-2"
            >
              Procéder au Règlement sécurisé
            </button>
          </div>
        )}

        {/* STEP 3: SIMULATED PAYMENT */}
        {step === "payment" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-zinc-400 mb-2">
              <span>Étape 3 sur 3 : Paiement Sécurisé</span>
              <button onClick={() => setStep("form")} className="text-[#D4AF37] hover:underline font-semibold">
                Retour
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-zinc-400">Offre choisie :</span>
                <span className="font-bold text-white">{selectedPlan.name}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-zinc-400">Montant mensuel :</span>
                <span className="font-bold text-[#D4AF37]">{selectedPlan.priceMonthly} € / mois</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-zinc-400">Rétablissement SIRET :</span>
                <span className="font-mono text-zinc-300">{siret}</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-white">
                <CreditCard className="w-4 h-4 text-[#D4AF37]" /> Carte Bancaire Pro (Simulation de Test)
              </div>
              <input
                type="text"
                readOnly
                value="4532 •••• •••• 8821"
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-400 font-mono"
              />
              <div className="grid grid-cols-2 gap-2 text-xs">
                <input
                  type="text"
                  readOnly
                  value="12/28"
                  className="bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-zinc-400 font-mono"
                />
                <input
                  type="text"
                  readOnly
                  value="CVC 492"
                  className="bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-zinc-400 font-mono"
                />
              </div>
            </div>

            <button
              onClick={handleCompleteSubscription}
              className="w-full bg-[#D4AF37] hover:bg-amber-400 text-zinc-950 font-bold py-3.5 rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2 text-sm"
            >
              <ShieldCheck className="w-4 h-4" /> Activer mon Abonnement Pro ({selectedPlan.priceMonthly} €)
            </button>
          </div>
        )}

        {/* STEP 4: SUCCESS CONFIRMATION & QR CODE / INVITE CODE */}
        {step === "success" && (
          <div className="space-y-5 text-center py-2">
            <div className="w-16 h-16 rounded-full bg-[#D4AF37]/20 border-2 border-[#D4AF37] flex items-center justify-center text-[#D4AF37] mx-auto animate-bounce">
              <Award className="w-8 h-8" />
            </div>

            <div>
              <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">Abonnement Actif</span>
              <h3 className="text-2xl font-serif font-bold text-white mt-1">Félicitations, {salonName} !</h3>
              <p className="text-xs text-zinc-400 mt-1">
                Votre salon est officiellement abonné à l'offre <span className="text-white font-semibold">{selectedPlan.name}</span>.
              </p>
            </div>

            {/* Unique Invite Code & QR Section */}
            <div className="p-4 rounded-2xl bg-zinc-900 border border-[#D4AF37]/40 space-y-3 text-left">
              <span className="text-[10px] text-[#D4AF37] font-bold uppercase block">Partagez votre Code avec vos Clients</span>

              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={inviteCodeInput}
                  className="flex-1 bg-zinc-950 border border-zinc-800 font-mono font-bold text-center text-amber-300 text-sm py-2 rounded-xl"
                />
                <button
                  onClick={handleCopyInviteCode}
                  className="bg-[#D4AF37] text-zinc-950 px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1 hover:bg-amber-400"
                >
                  {copiedCode ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copiedCode ? "Copié" : "Copier"}
                </button>
              </div>

              <div className="flex items-center gap-3 pt-2 border-t border-zinc-800">
                <div className="w-16 h-16 bg-white rounded-xl p-1.5 flex items-center justify-center flex-shrink-0">
                  <QrCode className="w-full h-full text-zinc-950" />
                </div>
                <div className="text-[11px] text-zinc-300">
                  <p className="font-semibold text-white">QR Code d'Inscription Directe</p>
                  <p className="text-zinc-400">Affichez ce QR code sur votre comptoir pour que vos clients s'inscrivent directement chez vous.</p>
                </div>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-full bg-zinc-800 hover:bg-zinc-700 text-white font-bold py-3 rounded-2xl text-xs transition-all"
            >
              Accéder à mon Tableau de Bord Coiffeur Pro
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
