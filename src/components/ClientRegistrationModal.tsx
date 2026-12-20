import React, { useState, useEffect } from "react";
import { ClientProfile, Salon } from "../types";
import { X, CheckCircle2, Scissors, Search, QrCode, AlertCircle } from "lucide-react";

interface ClientRegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  clientProfile: ClientProfile;
  onUpdateClientProfile: (newProfile: ClientProfile) => void;
  salons: Salon[];
}

export const ClientRegistrationModal: React.FC<ClientRegistrationModalProps> = ({
  isOpen,
  onClose,
  clientProfile,
  onUpdateClientProfile,
  salons
}) => {
  const [method, setMethod] = useState<"code" | "list">("code");
  const [inviteCode, setInviteCode] = useState("");
  const [selectedSalon, setSelectedSalon] = useState<Salon | null>(salons[0] || null);
  const [clientName, setClientName] = useState(clientProfile.name || "");
  const [clientPhone, setClientPhone] = useState(clientProfile.phone || "");
  const [hairType, setHairType] = useState(clientProfile.hairType || "");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setErrorMsg(null);
      setIsSuccess(false);
      setSelectedSalon((prev) => {
        if (prev && salons.some((s) => s.id === prev.id)) return prev;
        return salons[0] || null;
      });
    }
  }, [isOpen, salons]);

  if (!isOpen) return null;

  const handleRegisterWithSalon = () => {
    setErrorMsg(null);
    let targetSalon: Salon | undefined;

    if (method === "code") {
      const normalized = inviteCode.trim().toUpperCase();
      if (!normalized) {
        setErrorMsg("Veuillez saisir le code invitation fourni par votre coiffeur.");
        return;
      }
      targetSalon = salons.find(
        (s) => s.inviteCode && s.inviteCode.trim().toUpperCase() === normalized
      );
      if (!targetSalon) {
        setErrorMsg("Aucun salon inscrit ne correspond à ce code d'invitation.");
        return;
      }
    } else {
      targetSalon = selectedSalon || undefined;
      if (!targetSalon) {
        setErrorMsg("Aucun coiffeur inscrit n'est disponible pour le moment.");
        return;
      }
    }

    const updatedProfile: ClientProfile = {
      ...clientProfile,
      name: clientName,
      phone: clientPhone,
      hairType: hairType,
      linkedSalonId: targetSalon.id,
      linkedSalonName: targetSalon.name,
      linkedStylistName: targetSalon.stylistName || targetSalon.name,
      registrationDate: "Aujourd'hui"
    };

    onUpdateClientProfile(updatedProfile);
    setIsSuccess(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-lg bg-[#0a0a0a] border border-[#D4AF37]/30 rounded-3xl p-6 text-zinc-100 max-h-[90vh] overflow-y-auto scrollbar-none shadow-2xl">
        {/* Close Button */}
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
            <span className="text-[10px] text-[#D4AF37] font-bold uppercase tracking-wider">Inscription Client</span>
            <h2 className="text-xl font-serif font-bold text-white">M'inscrire chez mon Coiffeur</h2>
          </div>
        </div>

        {!isSuccess ? (
          <div className="space-y-5">
            {/* Method Tabs */}
            <div className="flex bg-zinc-950 p-1 rounded-2xl border border-zinc-800 text-xs">
              <button
                onClick={() => setMethod("code")}
                className={`flex-1 py-2 px-3 rounded-xl font-bold transition-all flex items-center justify-center gap-1.5 ${
                  method === "code"
                    ? "bg-[#D4AF37] text-zinc-950 shadow-md"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                <QrCode className="w-3.5 h-3.5" /> Avec Code Coiffeur
              </button>
              <button
                onClick={() => setMethod("list")}
                className={`flex-1 py-2 px-3 rounded-xl font-bold transition-all flex items-center justify-center gap-1.5 ${
                  method === "list"
                    ? "bg-[#D4AF37] text-zinc-950 shadow-md"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                <Search className="w-3.5 h-3.5" /> Choisir dans la Liste
              </button>
            </div>

            {/* METHOD 1: CODE SALON */}
            {method === "code" ? (
              <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-3">
                <label className="block text-xs font-semibold text-zinc-300">
                  Entrez le Code Invitation fourni par votre Coiffeur
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={inviteCode}
                    onChange={(e) => {
                      setInviteCode(e.target.value);
                      setErrorMsg(null);
                    }}
                    placeholder="Saisissez le code"
                    className="w-full bg-zinc-950 border border-[#D4AF37]/50 font-mono font-bold text-center text-amber-300 tracking-wider text-base py-3 rounded-xl uppercase outline-none focus:border-[#D4AF37]"
                  />
                </div>
                <p className="text-[11px] text-zinc-400 italic">
                  💡 Votre coiffeur vous transmet son code lors de son inscription Pro ou via son QR Code en salon.
                </p>
              </div>
            ) : (
              /* METHOD 2: LIST OF SALONS */
              <div className="space-y-3">
                <label className="block text-xs font-semibold text-zinc-300">
                  Sélectionnez votre salon de coiffure habituel :
                </label>
                {salons.length === 0 ? (
                  <div className="p-4 rounded-2xl bg-zinc-900 border border-dashed border-zinc-700 text-center text-xs text-zinc-400">
                    Aucun salon n'est encore inscrit. Invitez votre coiffeur à s'inscrire depuis l'onglet Accueil.
                  </div>
                ) : (
                  <div className="space-y-2 max-h-48 overflow-y-auto pr-1 scrollbar-none">
                    {salons.map((sal) => {
                      const isSel = selectedSalon?.id === sal.id;
                      return (
                        <div
                          key={sal.id}
                          onClick={() => {
                            setSelectedSalon(sal);
                            setErrorMsg(null);
                          }}
                          className={`cursor-pointer p-3 rounded-2xl border transition-all flex items-center justify-between text-xs ${
                            isSel
                              ? "bg-zinc-900 border-[#D4AF37] text-white font-bold"
                              : "bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-white"
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <img src={sal.imageUrl} alt={sal.name} referrerPolicy="no-referrer" className="w-10 h-10 rounded-xl object-cover" />
                            <div>
                              <h4 className="font-serif text-sm text-white">{sal.name}</h4>
                              <span className="text-[10px] text-zinc-400">{sal.address}, {sal.city}</span>
                            </div>
                          </div>
                          {isSel && <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* CLIENT PROFILE DETAILS */}
            <div className="space-y-3 pt-2 border-t border-zinc-800 text-xs">
              <span className="font-bold text-[#D4AF37] uppercase tracking-wider block text-[10px]">Vos Informations Personnelles</span>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-zinc-300 font-semibold mb-1">Prénom & Nom *</label>
                  <input
                    type="text"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white outline-none focus:border-[#D4AF37]"
                  />
                </div>
                <div>
                  <label className="block text-zinc-300 font-semibold mb-1">Téléphone *</label>
                  <input
                    type="text"
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-zinc-300 font-semibold mb-1">Nature de vos Cheveux</label>
                <select
                  value={hairType}
                  onChange={(e) => setHairType(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white outline-none focus:border-[#D4AF37]"
                >
                  <option value="Lisses">Lisses</option>
                  <option value="Ondulés / Mi-longs">Ondulés / Mi-longs</option>
                  <option value="Bouclés / Épais">Bouclés / Épais</option>
                  <option value="Crépus / Texturés">Crépus / Texturés</option>
                </select>
              </div>
            </div>

            {errorMsg && (
              <div className="p-3 rounded-xl bg-red-950/50 border border-red-500/40 text-red-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              onClick={handleRegisterWithSalon}
              className="w-full bg-[#D4AF37] hover:bg-amber-400 text-zinc-950 font-bold py-3.5 rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2 text-sm mt-2"
            >
              <Scissors className="w-4 h-4" /> Valider mon Inscription chez ce Coiffeur
            </button>
          </div>
        ) : (
          /* SUCCESS VIEW */
          <div className="space-y-5 text-center py-4">
            <div className="w-16 h-16 rounded-full bg-[#D4AF37]/20 border-2 border-[#D4AF37] flex items-center justify-center text-[#D4AF37] mx-auto animate-pulse">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div>
              <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">Inscription Réussie !</span>
              <h3 className="text-2xl font-serif font-bold text-white mt-1">
                Bienvenue chez {clientProfile.linkedSalonName || "votre coiffeur"} !
              </h3>
              <p className="text-xs text-zinc-300 mt-2">
                Votre fiche client est désormais directement liée à votre coiffeur <span className="text-white font-bold">{clientProfile.linkedStylistName}</span>.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-2 text-left text-xs">
              <div className="flex items-center justify-between">
                <span className="text-zinc-400">Coiffeur Attitré :</span>
                <span className="font-bold text-white">{clientProfile.linkedSalonName}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-zinc-400">Visagiste Référent :</span>
                <span className="font-bold text-[#D4AF37]">{clientProfile.linkedStylistName}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-zinc-400">Avantages activés :</span>
                <span className="text-emerald-400 font-semibold">Formules Couleur IA + RDV Privilège</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-full bg-[#D4AF37] hover:bg-amber-400 text-zinc-950 font-bold py-3 rounded-2xl text-xs transition-all"
            >
              Consulter Ma Carte Coiffeur Attitré
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
