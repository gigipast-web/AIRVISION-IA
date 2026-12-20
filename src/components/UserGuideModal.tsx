import React, { useState } from "react";
import {
  X,
  BookOpen,
  Scissors,
  UserCheck,
  Video,
  Sparkles,
  QrCode,
  Calendar,
  Award,
  HelpCircle,
  CheckCircle2,
  ChevronRight,
  ShieldCheck,
  Zap,
  CreditCard,
  MessageSquare,
  Gauge,
  Download,
  Image as ImageIcon
} from "lucide-react";

interface UserGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenProSub?: () => void;
  onOpenClientReg?: () => void;
}

export const UserGuideModal: React.FC<UserGuideModalProps> = ({
  isOpen,
  onClose,
  onOpenProSub,
  onOpenClientReg
}) => {
  const [activeTab, setActiveTab] = useState<"client" | "pro" | "tutorials" | "faq" | "logos">("client");

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-2xl bg-[#0a0a0a] border border-[#D4AF37]/40 rounded-3xl p-5 sm:p-6 text-zinc-100 max-h-[92vh] overflow-y-auto scrollbar-none shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-800 pb-4 mb-4 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37]">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] text-[#D4AF37] font-bold uppercase tracking-widest bg-[#D4AF37]/10 px-2 py-0.5 rounded-full border border-[#D4AF37]/30">
                Documentation Officielle
              </span>
              <h2 className="text-xl font-serif font-bold text-white">Guide d'Utilisation HairVision IA</h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex bg-zinc-950 p-1 rounded-2xl border border-zinc-800 text-xs mb-5 flex-shrink-0 overflow-x-auto scrollbar-none">
          <button
            onClick={() => setActiveTab("client")}
            className={`flex-1 py-2 px-3 rounded-xl font-bold transition-all whitespace-nowrap flex items-center justify-center gap-1.5 ${
              activeTab === "client"
                ? "bg-[#D4AF37] text-zinc-950 shadow-md"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <UserCheck className="w-3.5 h-3.5" /> Guide Client
          </button>
          <button
            onClick={() => setActiveTab("pro")}
            className={`flex-1 py-2 px-3 rounded-xl font-bold transition-all whitespace-nowrap flex items-center justify-center gap-1.5 ${
              activeTab === "pro"
                ? "bg-[#D4AF37] text-zinc-950 shadow-md"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <Scissors className="w-3.5 h-3.5" /> Guide Coiffeur Pro
          </button>
          <button
            onClick={() => setActiveTab("tutorials")}
            className={`flex-1 py-2 px-3 rounded-xl font-bold transition-all whitespace-nowrap flex items-center justify-center gap-1.5 ${
              activeTab === "tutorials"
                ? "bg-[#D4AF37] text-zinc-950 shadow-md"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <Video className="w-3.5 h-3.5" /> Tutoriels Vidéos
          </button>
          <button
            onClick={() => setActiveTab("faq")}
            className={`flex-1 py-2 px-3 rounded-xl font-bold transition-all whitespace-nowrap flex items-center justify-center gap-1.5 ${
              activeTab === "faq"
                ? "bg-[#D4AF37] text-zinc-950 shadow-md"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" /> FAQ
          </button>
          <button
            onClick={() => setActiveTab("logos")}
            className={`flex-1 py-2 px-3 rounded-xl font-bold transition-all whitespace-nowrap flex items-center justify-center gap-1.5 ${
              activeTab === "logos"
                ? "bg-[#D4AF37] text-zinc-950 shadow-md"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5" /> Logos
          </button>
        </div>

        {/* CONTENT SECTIONS */}
        <div className="space-y-5 text-xs text-zinc-300 overflow-y-auto flex-1 pr-1">
          {/* TAB 1: GUIDE CLIENT PARTICULIER */}
          {activeTab === "client" && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-zinc-900/90 border border-zinc-800 space-y-2">
                <h3 className="font-serif font-bold text-sm text-white flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#D4AF37] text-zinc-950 flex items-center justify-center text-xs font-bold">1</span>
                  S'inscrire chez son Coiffeur Attitré
                </h3>
                <p className="text-zinc-400 leading-relaxed">
                  Grâce à votre code d'invitation (ex: <span className="text-[#D4AF37] font-mono font-bold">MON-SALON-2025</span>) transmis par votre salon ou en scannant le QR code au comptoir, liez directement votre profil à votre visagiste référent.
                </p>
                <div className="pt-1">
                  <span className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Synchronisation automatique des fiches techniques & points de fidélité.
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-900/90 border border-zinc-800 space-y-2">
                <h3 className="font-serif font-bold text-sm text-white flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#D4AF37] text-zinc-950 flex items-center justify-center text-xs font-bold">2</span>
                  Essais Virtuels de Coupe & Simulation Couleur IA
                </h3>
                <p className="text-zinc-400 leading-relaxed">
                  Rendez-vous dans l'onglet <strong className="text-white">"Essayer"</strong>. Prenez un selfie ou chargez votre photo pour tester plus de 10 styles (Carré Plongeant, Balayage Miel, Undercut...) en temps réel.
                </p>
                <p className="text-zinc-400">
                  Cliquez sur <strong className="text-[#D4AF37]">"Réserver ce Look"</strong> pour que la recette couleur IA soit envoyée en 1-clic à votre salon.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-900/90 border border-zinc-800 space-y-2">
                <h3 className="font-serif font-bold text-sm text-white flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#D4AF37] text-zinc-950 flex items-center justify-center text-xs font-bold">3</span>
                  Prendre Rendez-vous & Suivre son Jumeau Numérique
                </h3>
                <p className="text-zinc-400 leading-relaxed">
                  Choisissez votre créneau horaire dans l'onglet <strong className="text-white">"Salons"</strong>. Suivez l'évolution mensuelle de votre santé capillaire dans l'onglet <strong className="text-white">"Profil &gt; Jumeau Numérique"</strong>.
                </p>
              </div>

              {onOpenClientReg && (
                <button
                  onClick={() => {
                    onClose();
                    onOpenClientReg();
                  }}
                  className="w-full bg-[#D4AF37] hover:bg-amber-400 text-zinc-950 font-bold py-3 rounded-2xl text-xs transition-all shadow-lg flex items-center justify-center gap-2"
                >
                  <UserCheck className="w-4 h-4" /> Tester l'Inscription Client Maintenant
                </button>
              )}
            </div>
          )}

          {/* TAB 2: GUIDE COIFFEUR PROFESSIONNEL */}
          {activeTab === "pro" && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-zinc-900/90 border border-[#D4AF37]/30 space-y-2">
                <h3 className="font-serif font-bold text-sm text-white flex items-center gap-2">
                  <Award className="w-4 h-4 text-[#D4AF37]" />
                  1. Choix de l'Abonnement Salon (3 Offres)
                </h3>
                <div className="grid grid-cols-3 gap-2 pt-2 text-[11px]">
                  <div className="p-2.5 bg-zinc-950 rounded-xl border border-zinc-800 text-center">
                    <span className="font-bold text-white block">Starter Pro</span>
                    <span className="text-[#D4AF37] font-bold">29 € / mois</span>
                    <span className="text-[10px] text-zinc-400 block mt-1">100 clients max</span>
                  </div>
                  <div className="p-2.5 bg-zinc-950 rounded-xl border border-[#D4AF37] text-center">
                    <span className="font-bold text-white block">Salon Premium</span>
                    <span className="text-[#D4AF37] font-bold">59 € / mois</span>
                    <span className="text-[10px] text-emerald-400 block mt-1">Clients illimités</span>
                  </div>
                  <div className="p-2.5 bg-zinc-950 rounded-xl border border-zinc-800 text-center">
                    <span className="font-bold text-white block">Franchise</span>
                    <span className="text-[#D4AF37] font-bold">99 € / mois</span>
                    <span className="text-[10px] text-zinc-400 block mt-1">Multi-salons</span>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-900/90 border border-zinc-800 space-y-2">
                <h3 className="font-serif font-bold text-sm text-white flex items-center gap-2">
                  <QrCode className="w-4 h-4 text-[#D4AF37]" />
                  2. Génération du Code Salon & QR Code
                </h3>
                <p className="text-zinc-400 leading-relaxed">
                  Dès votre souscription active, un code d'invitation unique vous est attribué (ex: <span className="text-white font-mono font-bold">MON-SALON-2025</span>). Téléchargez votre QR Code pour l'afficher à l'accueil de votre établissement.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-900/90 border border-zinc-800 space-y-2">
                <h3 className="font-serif font-bold text-sm text-white flex items-center gap-2">
                  <Scissors className="w-4 h-4 text-[#D4AF37]" />
                  3. Gestion des Fiches Techniques & Photos Avant/Après
                </h3>
                <p className="text-zinc-400 leading-relaxed">
                  Basculez en <strong className="text-white">"Mode Coiffeur Pro"</strong> (bouton en haut à droite du profil) pour consulter le temps de pose exact, les grammages de nuance de couleur et stocker les photos Avant/Après de vos clients.
                </p>
              </div>

              {onOpenProSub && (
                <button
                  onClick={() => {
                    onClose();
                    onOpenProSub();
                  }}
                  className="w-full bg-[#D4AF37] hover:bg-amber-400 text-zinc-950 font-bold py-3 rounded-2xl text-xs transition-all shadow-lg flex items-center justify-center gap-2"
                >
                  <Scissors className="w-4 h-4" /> Souscrire ou Gérer un Abonnement Coiffeur Pro
                </button>
              )}
            </div>
          )}

          {/* TAB 3: GUIDE TUTORIELS VIDÉOS */}
          {activeTab === "tutorials" && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-zinc-900/90 border border-zinc-800 space-y-2">
                <h3 className="font-serif font-bold text-sm text-white flex items-center gap-2">
                  <Gauge className="w-4 h-4 text-[#D4AF37]" />
                  Lecteur Vidéo Interactif & Ralenti (0.5x - 1.5x)
                </h3>
                <p className="text-zinc-400 leading-relaxed">
                  Dans l'onglet <strong className="text-white">"Tutos"</strong>, cliquez sur n'importe quel cours. Vous pouvez ralentir la vidéo à 0.5x ou 0.75x pour décortiquer précisément la rotation du poignet lors d'un brushing ou la prise d'un brin lors d'un tressage.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-900/90 border border-zinc-800 space-y-2">
                <h3 className="font-serif font-bold text-sm text-white flex items-center gap-2">
                  <Zap className="w-4 h-4 text-[#D4AF37]" />
                  Saut par Chapitres & Pas-à-Pas Cocheable
                </h3>
                <p className="text-zinc-400 leading-relaxed">
                  Accédez directement aux moments clés de la vidéo via les boutons de chapitrage. Suivez la liste d'instructions et cochez les étapes au fur et à mesure de votre réalisation chez vous.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-900/90 border border-zinc-800 space-y-2">
                <h3 className="font-serif font-bold text-sm text-white flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-[#D4AF37]" />
                  Espace Questions-Réponses (Q&A) & Réponse IA Expert
                </h3>
                <p className="text-zinc-400 leading-relaxed">
                  Posez vos questions techniques sur un produit ou une température de fer sous chaque tuto. Un coiffeur visagiste virtuel vous répondra instantanément avec des conseils adaptés à votre nature de cheveux.
                </p>
              </div>
            </div>
          )}

          {/* TAB 4: FAQ & ASSISTANCE */}
          {activeTab === "faq" && (
            <div className="space-y-3">
              <div className="p-3.5 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-1">
                <h4 className="font-bold text-white text-xs">Puis-je changer de coiffeur attitré à tout moment ?</h4>
                <p className="text-zinc-400 text-[11px]">
                  Oui. Rendez-vous dans votre onglet Profil, cliquez sur "S'inscrire / Changer" et renseignez le nouveau code fourni par votre salon.
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-1">
                <h4 className="font-bold text-white text-xs">Comment résilier un abonnement Coiffeur Pro ?</h4>
                <p className="text-zinc-400 text-[11px]">
                  L'abonnement Pro est sans engagement de durée. Vous pouvez le suspendre ou le modifier directement depuis le bouton "Gérer Abonnement" dans votre espace Pro.
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-1">
                <h4 className="font-bold text-white text-xs">Les clients paient-ils pour utiliser l'application ?</h4>
                <p className="text-zinc-400 text-[11px]">
                  L'application de base, la prise de rendez-vous et le lien avec le salon sont 100% gratuits pour les particuliers. Un pass Premium facultatif (5,99 €/m) offre des essais virtuels illimités.
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-1">
                <h4 className="font-bold text-white text-xs">Assistance & Support Client</h4>
                <p className="text-zinc-400 text-[11px]">
                  Une question ? Écrivez-nous directement à <span className="text-[#D4AF37] font-semibold">support@hairvision.ai</span> ou via notre Conseiller IA disponible 24/7.
                </p>
              </div>
            </div>
          )}
          {/* TAB 5: LOGOS & VISUELS STORE */}
          {activeTab === "logos" && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-[#141417] border border-[#D4AF37]/40 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="font-serif font-bold text-sm text-[#FFFFFF]">Bannière Feature Graphic (1024 × 500)</h3>
                    <p className="text-[11px] text-[#F4F4F5]">Format recommandé pour Google Play Store & partage social</p>
                  </div>
                  <a
                    href="/logo-1024x500.png"
                    download="hairvision-logo-1024x500.png"
                    className="inline-flex items-center gap-1.5 bg-[#D4AF37] hover:bg-amber-400 text-[#09090B] font-bold text-xs px-3 py-2 rounded-xl flex-shrink-0 transition-all"
                  >
                    <Download className="w-3.5 h-3.5" /> PNG
                  </a>
                </div>
                <img
                  src="/logo-1024x500.png"
                  alt="Bannière HairVision IA 1024x500"
                  referrerPolicy="no-referrer"
                  className="w-full rounded-xl border border-[#D4AF37]/30 object-cover"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-2xl bg-[#141417] border border-[#27272A] space-y-2.5 text-center">
                  <img
                    src="/logo-512x512.png"
                    alt="Logo HairVision IA 512x512"
                    referrerPolicy="no-referrer"
                    className="w-24 h-24 mx-auto rounded-2xl border border-[#D4AF37]/40 object-cover"
                  />
                  <div>
                    <h4 className="font-bold text-xs text-[#FAFAFA]">Icône Store / PWA</h4>
                    <p className="text-[11px] text-[#D4AF37] font-mono">512 × 512 px</p>
                  </div>
                  <a
                    href="/logo-512x512.png"
                    download="hairvision-logo-512x512.png"
                    className="w-full inline-flex items-center justify-center gap-1.5 bg-[#D4AF37] hover:bg-amber-400 text-[#09090B] font-bold text-xs py-2 rounded-xl transition-all"
                  >
                    <Download className="w-3.5 h-3.5" /> Télécharger
                  </a>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#141417] border border-[#27272A] space-y-2.5 text-center">
                  <img
                    src="/logo-192x192.png"
                    alt="Logo HairVision IA 192x192"
                    referrerPolicy="no-referrer"
                    className="w-24 h-24 mx-auto rounded-2xl border border-[#D4AF37]/40 object-cover"
                  />
                  <div>
                    <h4 className="font-bold text-xs text-[#FAFAFA]">Icône Mobile / Web</h4>
                    <p className="text-[11px] text-[#D4AF37] font-mono">192 × 192 px</p>
                  </div>
                  <a
                    href="/logo-192x192.png"
                    download="hairvision-logo-192x192.png"
                    className="w-full inline-flex items-center justify-center gap-1.5 bg-[#D4AF37] hover:bg-amber-400 text-[#09090B] font-bold text-xs py-2 rounded-xl transition-all"
                  >
                    <Download className="w-3.5 h-3.5" /> Télécharger
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-zinc-800 text-center flex-shrink-0">
          <button
            onClick={onClose}
            className="w-full bg-zinc-800 hover:bg-zinc-700 text-white font-bold py-2.5 rounded-2xl text-xs transition-all"
          >
            Fermer le Guide d'Utilisation
          </button>
        </div>
      </div>
    </div>
  );
};
