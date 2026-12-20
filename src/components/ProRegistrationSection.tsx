import React, { useState } from "react";
import { ProSubscription, ProSubscriptionPlan } from "../types";
import { MOCK_PRO_PLANS } from "../data/mockData";
import hairVisionLogo from "../assets/images/hairvision_luxury_logo_1797774772585.jpg";
import { 
  Scissors, 
  Building2, 
  Sparkles, 
  Gift, 
  CheckCircle2, 
  ShieldCheck, 
  QrCode, 
  Copy, 
  Check, 
  ArrowRight, 
  Calendar, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Award,
  ChevronRight,
  UserCheck
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";

interface ProRegistrationSectionProps {
  subscription: ProSubscription;
  onRegisterSuccess: (newSub: ProSubscription) => void;
  onOpenProDashboard: () => void;
  onOpenTryOn: () => void;
}

export const ProRegistrationSection: React.FC<ProRegistrationSectionProps> = ({
  subscription,
  onRegisterSuccess,
  onOpenProDashboard,
  onOpenTryOn
}) => {
  const { isLightMode } = useTheme();

  // All input fields start STRICTLY EMPTY so hairdressers fill them in themselves
  const [salonName, setSalonName] = useState("");
  const [stylistName, setStylistName] = useState("");
  const [siret, setSiret] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [inviteCode, setInviteCode] = useState("");
  const [selectedPlanId, setSelectedPlanId] = useState<"starter" | "premium" | "prestige">("premium");

  // UI state
  const [isSubmitted, setIsSubmitted] = useState(subscription.isSubscribed && Boolean(subscription.salonName));
  const [copiedCode, setCopiedCode] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  // Auto-generate invite code based on salon name
  const handleGenerateCode = () => {
    if (!salonName.trim()) {
      setFormError("Veuillez d'abord renseigner le nom de votre salon pour générer un code.");
      return;
    }
    const cleanName = salonName
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, "")
      .slice(0, 10);
    const randomDigits = Math.floor(10 + Math.random() * 90);
    setInviteCode(`${cleanName}-${randomDigits}`);
    setFormError(null);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!salonName.trim()) {
      setFormError("Veuillez renseigner le nom de votre salon ou studio.");
      return;
    }
    if (!stylistName.trim()) {
      setFormError("Veuillez renseigner votre prénom et nom.");
      return;
    }
    if (!phone.trim()) {
      setFormError("Veuillez renseigner votre numéro de téléphone professionnel.");
      return;
    }

    // Selected plan details
    const plan = MOCK_PRO_PLANS.find((p) => p.id === selectedPlanId) || MOCK_PRO_PLANS[1];

    // Compute trial expiration date (30 days from now)
    const today = new Date();
    const expirationDate = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000);
    const months = [
      "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
      "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"
    ];
    const renewalFormatted = `${expirationDate.getDate()} ${months[expirationDate.getMonth()]} ${expirationDate.getFullYear()}`;

    // Final invite code
    const finalCode = inviteCode.trim()
      ? inviteCode.toUpperCase().replace(/\s+/g, "-")
      : `${salonName.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 8)}-${Math.floor(10 + Math.random() * 90)}`;

    const newSub: ProSubscription = {
      isSubscribed: true,
      planId: plan.id,
      planName: `${plan.name} (Essai 1 Mois Gratuit)`,
      priceMonthly: plan.priceMonthly,
      renewalDate: renewalFormatted,
      salonName: salonName.trim(),
      siret: siret.trim() || "En cours d'attribution",
      inviteCode: finalCode,
      stylistName: stylistName.trim(),
      city: city.trim() || "Ville non renseignée",
      specialty: specialty.trim() || "Coiffure & Visagisme",
      phone: phone.trim(),
      totalRevenueMonth: 0,
      totalAppointmentsMonth: 0
    };

    onRegisterSuccess(newSub);
    setIsSubmitted(true);
    setIsEditing(false);
    setFormError(null);
  };

  const handleCopyCode = (codeToCopy: string) => {
    navigator.clipboard.writeText(codeToCopy);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  // If already registered and not editing, show the active salon badge & trial status
  if (isSubmitted && !isEditing && subscription.salonName) {
    return (
      <div className={`rounded-3xl p-5 md:p-6 border transition-all shadow-xl ${
        isLightMode 
          ? "bg-gradient-to-br from-amber-50/90 via-white to-amber-100/40 border-amber-300/80 shadow-amber-950/5" 
          : "bg-gradient-to-br from-zinc-900 via-zinc-900 to-[#1c170d] border-[#D4AF37]/50 shadow-[#D4AF37]/10"
      }`}>
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-500 flex-shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[10px] bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  1 Mois d'Essai Actif
                </span>
                <span className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">
                  30 Jours Offerts
                </span>
              </div>
              <h3 className="font-serif font-bold text-lg md:text-xl text-zinc-900 dark:text-white mt-1">
                {subscription.salonName}
              </h3>
            </div>
          </div>

          <button
            onClick={() => setIsEditing(true)}
            className="text-[11px] font-medium text-amber-700 dark:text-amber-400 hover:underline px-2 py-1 rounded-lg border border-amber-500/20"
          >
            Modifier fiche
          </button>
        </div>

        {/* Trial Status details */}
        <div className={`p-4 rounded-2xl border mb-4 ${
          isLightMode ? "bg-white/90 border-amber-200" : "bg-zinc-950 border-zinc-800"
        }`}>
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" /> Période d'essai gratuit :
            </span>
            <span className="font-bold text-amber-700 dark:text-amber-300">
              0 € jusqu'au {subscription.renewalDate || "30 jours"}
            </span>
          </div>
          <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
            Votre salon bénéficie de toutes les fonctionnalités : IA visagiste au fauteuil, fiches techniques couleur et affiliation clients.
          </p>
        </div>

        {/* Salon Invitation Code & QR Box */}
        <div className={`p-4 rounded-2xl border mb-4 space-y-2.5 ${
          isLightMode ? "bg-amber-100/40 border-amber-300/60" : "bg-zinc-950/80 border-amber-500/30"
        }`}>
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
              Code Client Salon Unique
            </span>
            <span className="text-[10px] text-zinc-500">À donner à vos clients</span>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={subscription.inviteCode}
              className={`flex-1 font-mono font-bold text-center text-sm py-2 rounded-xl border ${
                isLightMode 
                  ? "bg-white border-amber-300 text-amber-900" 
                  : "bg-zinc-900 border-zinc-800 text-amber-300"
              }`}
            />
            <button
              onClick={() => handleCopyCode(subscription.inviteCode)}
              className="bg-[#D4AF37] hover:bg-amber-400 text-zinc-950 font-bold px-3 py-2 rounded-xl text-xs flex items-center gap-1.5 shadow-sm transition-all"
            >
              {copiedCode ? <Check className="w-4 h-4 text-emerald-950" /> : <Copy className="w-4 h-4" />}
              {copiedCode ? "Copié !" : "Copier"}
            </button>
          </div>
        </div>

        {/* Quick Action Buttons for the Hairdresser */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            onClick={onOpenProDashboard}
            className="flex items-center justify-center gap-2 bg-[#D4AF37] hover:bg-amber-400 text-zinc-950 font-bold py-3 px-4 rounded-2xl text-xs shadow-md transition-all"
          >
            <Scissors className="w-4 h-4" />
            <span>Ouvrir l'Espace Coiffeur Pro</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={onOpenTryOn}
            className={`flex items-center justify-center gap-2 font-bold py-3 px-4 rounded-2xl text-xs border transition-all ${
              isLightMode
                ? "bg-white hover:bg-zinc-50 text-zinc-900 border-zinc-300 shadow-xs"
                : "bg-zinc-900 hover:bg-zinc-800 text-white border-zinc-800"
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>Essai Virtuel IA pour un Client</span>
          </button>
        </div>
      </div>
    );
  }

  // REGISTRATION FORM: Strictly empty input fields ready for hairdressers to fill
  return (
    <div className={`rounded-3xl p-5 md:p-6 border transition-all shadow-xl relative overflow-hidden ${
      isLightMode 
        ? "bg-white border-amber-300/80 shadow-amber-950/5" 
        : "bg-zinc-900/90 border-[#D4AF37]/40 shadow-2xl shadow-[#D4AF37]/5"
    }`}>
      {/* Decorative ambient glow */}
      <div className="absolute top-0 right-0 w-44 h-44 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header Banner */}
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-1.5 bg-amber-500/20 text-amber-800 dark:text-amber-300 border border-amber-500/40 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
            <Gift className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            <span>1 Mois d'Essai Offert pour Coiffeurs & Coiffeuses</span>
          </div>
          <h2 className="text-xl md:text-2xl font-serif font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <span>Inscription Coiffeur & Salon Pro</span>
            <Scissors className="w-5 h-5 text-amber-600 dark:text-[#D4AF37] flex-shrink-0" />
          </h2>
          <p className="text-xs text-zinc-600 dark:text-zinc-300 mt-1 max-w-md">
            Cette application est conçue pour votre salon. Remplissez les champs ci-dessous pour activer immédiatement vos <strong>30 jours d'essai 100% gratuit</strong>, sans engagement.
          </p>
        </div>
        <div className={`w-14 h-14 rounded-full overflow-hidden bg-[#09090B] flex items-center justify-center flex-shrink-0 border-2 shadow-lg ${
          isLightMode
            ? "border-[#9E7000] shadow-amber-900/20"
            : "border-[#D4AF37] shadow-[0_0_16px_rgba(212,175,55,0.3)]"
        }`}>
          <img
            src={hairVisionLogo}
            alt="Emblème HairVision IA"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover scale-[1.68]"
          />
        </div>
      </div>

      {/* 3 Key Guarantees */}
      <div className={`grid grid-cols-3 gap-2 p-3 rounded-2xl border mb-5 text-center ${
        isLightMode ? "bg-amber-50/60 border-amber-200" : "bg-zinc-950 border-zinc-800"
      }`}>
        <div>
          <span className="text-xs md:text-sm font-bold text-amber-600 dark:text-amber-400 block">30 Jours</span>
          <span className="text-[10px] text-zinc-500 dark:text-zinc-400">100% Gratuit</span>
        </div>
        <div className="border-x border-zinc-200 dark:border-zinc-800">
          <span className="text-xs md:text-sm font-bold text-zinc-900 dark:text-white block">0 €</span>
          <span className="text-[10px] text-zinc-500 dark:text-zinc-400">Sans Carte Requise</span>
        </div>
        <div>
          <span className="text-xs md:text-sm font-bold text-emerald-600 dark:text-emerald-400 block">Accès Immédiat</span>
          <span className="text-[10px] text-zinc-500 dark:text-zinc-400">IA & Fiches Clients</span>
        </div>
      </div>

      {formError && (
        <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-400 text-xs font-semibold">
          {formError}
        </div>
      )}

      {/* THE FORM: With empty fields as requested */}
      <form onSubmit={handleRegister} className="space-y-3.5 text-xs">
        {/* Salon Name */}
        <div>
          <label className="block text-zinc-700 dark:text-zinc-200 font-semibold mb-1">
            Nom du Salon ou Studio de Coiffure <span className="text-amber-600">*</span>
          </label>
          <div className="relative">
            <Building2 className="w-4 h-4 text-zinc-400 absolute left-3 top-3" />
            <input
              type="text"
              required
              value={salonName}
              onChange={(e) => setSalonName(e.target.value)}
              placeholder="ex: Salon Élégance, Studio Visagiste, Atelier Coiffure..."
              className={`w-full rounded-xl pl-9 pr-3 py-2.5 border outline-none transition-all ${
                isLightMode 
                  ? "bg-white border-zinc-300 focus:border-amber-600 text-zinc-900 placeholder:text-zinc-400" 
                  : "bg-zinc-950 border-zinc-800 focus:border-[#D4AF37] text-white placeholder:text-zinc-600"
              }`}
            />
          </div>
        </div>

        {/* Stylist Name & SIRET */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-zinc-700 dark:text-zinc-200 font-semibold mb-1">
              Prénom & Nom du Coiffeur / Coiffeuse <span className="text-amber-600">*</span>
            </label>
            <div className="relative">
              <UserCheck className="w-4 h-4 text-zinc-400 absolute left-3 top-3" />
              <input
                type="text"
                required
                value={stylistName}
                onChange={(e) => setStylistName(e.target.value)}
                placeholder="ex: Julien Moreau"
                className={`w-full rounded-xl pl-9 pr-3 py-2.5 border outline-none transition-all ${
                  isLightMode 
                    ? "bg-white border-zinc-300 focus:border-amber-600 text-zinc-900 placeholder:text-zinc-400" 
                    : "bg-zinc-950 border-zinc-800 focus:border-[#D4AF37] text-white placeholder:text-zinc-600"
                }`}
              />
            </div>
          </div>

          <div>
            <label className="block text-zinc-700 dark:text-zinc-200 font-semibold mb-1">
              Numéro SIRET ou Immatriculation
            </label>
            <input
              type="text"
              value={siret}
              onChange={(e) => setSiret(e.target.value)}
              placeholder="ex: 849 201 938 00012"
              className={`w-full rounded-xl px-3 py-2.5 border outline-none transition-all font-mono ${
                isLightMode 
                  ? "bg-white border-zinc-300 focus:border-amber-600 text-zinc-900 placeholder:text-zinc-400" 
                  : "bg-zinc-950 border-zinc-800 focus:border-[#D4AF37] text-white placeholder:text-zinc-600"
              }`}
            />
          </div>
        </div>

        {/* Phone & Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-zinc-700 dark:text-zinc-200 font-semibold mb-1">
              Téléphone Pro <span className="text-amber-600">*</span>
            </label>
            <div className="relative">
              <Phone className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-3" />
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="ex: 06 12 34 56 78"
                className={`w-full rounded-xl pl-8 pr-3 py-2.5 border outline-none transition-all ${
                  isLightMode 
                    ? "bg-white border-zinc-300 focus:border-amber-600 text-zinc-900 placeholder:text-zinc-400" 
                    : "bg-zinc-950 border-zinc-800 focus:border-[#D4AF37] text-white placeholder:text-zinc-600"
                }`}
              />
            </div>
          </div>

          <div>
            <label className="block text-zinc-700 dark:text-zinc-200 font-semibold mb-1">
              Email Professionnel
            </label>
            <div className="relative">
              <Mail className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-3" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ex: contact@monsalon.fr"
                className={`w-full rounded-xl pl-8 pr-3 py-2.5 border outline-none transition-all ${
                  isLightMode 
                    ? "bg-white border-zinc-300 focus:border-amber-600 text-zinc-900 placeholder:text-zinc-400" 
                    : "bg-zinc-950 border-zinc-800 focus:border-[#D4AF37] text-white placeholder:text-zinc-600"
                }`}
              />
            </div>
          </div>
        </div>

        {/* City & Specialty */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-zinc-700 dark:text-zinc-200 font-semibold mb-1">
              Ville ou Quartier
            </label>
            <div className="relative">
              <MapPin className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-3" />
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="ex: Paris 8ème, Lyon, Bordeaux..."
                className={`w-full rounded-xl pl-8 pr-3 py-2.5 border outline-none transition-all ${
                  isLightMode 
                    ? "bg-white border-zinc-300 focus:border-amber-600 text-zinc-900 placeholder:text-zinc-400" 
                    : "bg-zinc-950 border-zinc-800 focus:border-[#D4AF37] text-white placeholder:text-zinc-600"
                }`}
              />
            </div>
          </div>

          <div>
            <label className="block text-zinc-700 dark:text-zinc-200 font-semibold mb-1">
              Spécialité Principale
            </label>
            <select
              value={specialty}
              onChange={(e) => setSpecialty(e.target.value)}
              className={`w-full rounded-xl px-3 py-2.5 border outline-none transition-all ${
                isLightMode 
                  ? "bg-white border-zinc-300 focus:border-amber-600 text-zinc-900" 
                  : "bg-zinc-950 border-zinc-800 focus:border-[#D4AF37] text-white"
              }`}
            >
              <option value="">Sélectionnez votre spécialité</option>
              <option value="Visagiste & Morpho-coiffure">Visagiste & Morpho-coiffure</option>
              <option value="Coloriste & Balayage Sur-Mesure">Coloriste & Balayage Sur-Mesure</option>
              <option value="Coupes Mixtes & Brushing Studio">Coupes Mixtes & Brushing Studio</option>
              <option value="Barbier & Soins Homme">Barbier & Soins Homme</option>
              <option value="Cheveux Texturés, Bouclés & Frisés">Cheveux Texturés, Bouclés & Frisés</option>
              <option value="Soins Réparateurs & Botox Capillaire">Soins Réparateurs & Botox Capillaire</option>
            </select>
          </div>
        </div>

        {/* Custom Invite Code Generator */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="block text-zinc-700 dark:text-zinc-200 font-semibold">
              Code d'Invitation Unique pour vos Clients
            </label>
            <button
              type="button"
              onClick={handleGenerateCode}
              className="text-[10px] text-amber-700 dark:text-amber-400 hover:underline font-semibold"
            >
              Générer automatiquement
            </button>
          </div>
          <div className="relative">
            <input
              type="text"
              value={inviteCode}
              onChange={(e) => setInviteCode(e.target.value.toUpperCase())}
              placeholder="ex: MONSALON-8 (ou cliquez sur Générer)"
              className={`w-full rounded-xl px-3 py-2.5 border outline-none font-mono uppercase tracking-wider font-bold transition-all ${
                isLightMode 
                  ? "bg-white border-amber-300/80 focus:border-amber-600 text-amber-900 placeholder:text-zinc-400" 
                  : "bg-zinc-950 border-amber-500/40 focus:border-[#D4AF37] text-amber-300 placeholder:text-zinc-600"
              }`}
            />
          </div>
          <p className="text-[10px] text-zinc-500 dark:text-zinc-400 mt-1">
            Vos clients entreront ce code dans l'application pour rejoindre automatiquement votre salon et enregistrer leurs fiches de coupe.
          </p>
        </div>

        {/* Plan selection with 1 month trial highlighted */}
        <div className="pt-2">
          <label className="block text-zinc-700 dark:text-zinc-200 font-semibold mb-2">
            Formule Professionnelle (1er Mois Gratuit) :
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {MOCK_PRO_PLANS.map((plan) => {
              const isSelected = selectedPlanId === plan.id;
              return (
                <div
                  key={plan.id}
                  onClick={() => setSelectedPlanId(plan.id)}
                  className={`cursor-pointer p-3 rounded-2xl border text-center transition-all ${
                    isSelected
                      ? isLightMode
                        ? "bg-amber-100/60 border-amber-400 shadow-md ring-1 ring-amber-400"
                        : "bg-zinc-950 border-[#D4AF37] shadow-lg shadow-[#D4AF37]/10 ring-1 ring-[#D4AF37]"
                      : isLightMode
                        ? "bg-zinc-50 border-zinc-200 hover:border-zinc-300"
                        : "bg-zinc-950/60 border-zinc-800 hover:border-zinc-700"
                  }`}
                >
                  <span className="font-bold text-xs text-zinc-900 dark:text-white block">
                    {plan.name}
                  </span>
                  <div className="mt-1">
                    <span className="text-sm font-extrabold text-amber-700 dark:text-[#D4AF37]">
                      0 €
                    </span>
                    <span className="text-[10px] text-zinc-500 block">
                      1er mois offert
                    </span>
                    <span className="text-[9px] text-zinc-400 block mt-0.5">
                      puis {plan.priceMonthly}€/m HT
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            className="w-full bg-[#D4AF37] hover:bg-amber-400 text-zinc-950 font-bold py-3.5 px-4 rounded-2xl text-sm shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center gap-2 group"
          >
            <Gift className="w-4 h-4 group-hover:rotate-12 transition-transform" />
            <span>Activer mes 30 Jours d'Essai Gratuit (0€)</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <div className="flex items-center justify-center gap-3 mt-2 text-[10px] text-zinc-500 dark:text-zinc-400">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> Sans engagement
            </span>
            <span>•</span>
            <span>Résiliation libre en 1 clic</span>
            <span>•</span>
            <span>Accès immédiat</span>
          </div>
        </div>
      </form>
    </div>
  );
};
