import React, { useState } from "react";
import { Salon, Appointment, HairStyle, HairColor } from "../types";
import { MapPin, Star, Calendar, Clock, Check, Scissors, Search, Sparkles, ChevronRight, X, Phone, ShieldCheck, Store } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

interface SalonsTabProps {
  salons: Salon[];
  onConfirmBooking: (appointment: Appointment) => void;
  presetStyle?: HairStyle;
  presetColor?: HairColor;
  onGoRegister?: () => void;
}

export const SalonsTab: React.FC<SalonsTabProps> = ({
  salons,
  onConfirmBooking,
  presetStyle,
  presetColor,
  onGoRegister
}) => {
  const { isLightMode } = useTheme();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSalon, setSelectedSalon] = useState<Salon | null>(null);
  const [selectedService, setSelectedService] = useState<any | null>(null);
  const [selectedDate, setSelectedDate] = useState("Aujourd'hui");
  const [selectedTime, setSelectedTime] = useState("15:30");
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

  const filteredSalons = salons.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.specialties.some((spec) => spec.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleOpenBooking = (salon: Salon, service?: any) => {
    setSelectedSalon(salon);
    setSelectedService(service || salon.services[0]);
    setIsBookingModalOpen(true);
  };

  const handleCompleteBooking = () => {
    if (!selectedSalon || !selectedService) return;

    const newAppointment: Appointment = {
      id: `apt_${Date.now()}`,
      salonId: selectedSalon.id,
      salonName: selectedSalon.name,
      serviceName: selectedService.name,
      price: selectedService.price,
      date: `${selectedDate}, ${selectedTime}`,
      time: selectedTime,
      status: "confirmé",
      stylistName: selectedSalon.stylistName || selectedSalon.name,
      recipeFormula: presetStyle
        ? `Recette IA HairVision : ${presetStyle.name} + Nuance ${presetColor?.name || "Châtain"}`
        : "Diagnostic IA & Coupe sur-mesure"
    };

    onConfirmBooking(newAppointment);
    setIsBookingModalOpen(false);
    setIsSuccessModalOpen(true);
  };

  return (
    <div className="space-y-5 pb-28 text-zinc-100">
      {/* Header */}
      <div>
        <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider">Coiffeurs Partenaires</span>
        <h2 className="text-2xl font-serif font-bold text-white">Salons & Prise de Rendez-vous</h2>
        <p className="text-xs text-zinc-400">Réservez chez les meilleurs visagistes et transmettez votre fiche IA.</p>
      </div>

      {/* Search Bar & Filters */}
      <div className="relative">
        <Search className="absolute left-3.5 top-3 w-4 h-4 text-zinc-500" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Rechercher un salon, une ville (Paris 8), un style (Balayage)..."
          className="w-full bg-zinc-900 border border-zinc-800 text-xs text-white rounded-2xl pl-10 pr-4 py-3 focus:outline-none focus:border-amber-500"
        />
      </div>

      {/* Preset Alert Banner if user clicked "Réserver ce look" from TryOn */}
      {presetStyle && (
        <div className={`p-3.5 rounded-2xl border-2 flex items-center justify-between gap-3 text-xs shadow-sm ${
          isLightMode
            ? "bg-gradient-to-r from-amber-50 via-white to-amber-100/80 border-[#9E7000] text-zinc-900"
            : "bg-gradient-to-r from-amber-900/55 via-zinc-800 to-zinc-800 border-[#D4AF37] text-zinc-100"
        }`}>
          <div className="flex items-center gap-2">
            <Sparkles className={`w-4 h-4 flex-shrink-0 ${isLightMode ? "text-[#9E7000]" : "text-[#F5D061]"}`} />
            <div>
              <span className={`font-bold ${isLightMode ? "text-[#6E4900]" : "text-[#F5D061]"}`}>Style sélectionné :</span>{" "}
              <span className={`font-semibold ${isLightMode ? "text-zinc-900" : "text-white"}`}>{presetStyle.name}</span>
              {presetColor && (
                <span className={isLightMode ? "text-zinc-700" : "text-zinc-200"}> ({presetColor.name})</span>
              )}
            </div>
          </div>
          <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold whitespace-nowrap border ${
            isLightMode
              ? "bg-[#D4AF37]/25 text-[#6E4900] border-[#9E7000]/60"
              : "bg-[#D4AF37]/25 text-[#F5D061] border-[#F5D061]/50"
          }`}>
            Recette prête
          </span>
        </div>
      )}

      {/* Salons List */}
      <div className="space-y-4">
        {salons.length === 0 ? (
          <div className={`p-6 rounded-3xl border-2 border-dashed text-center space-y-3 ${
            isLightMode
              ? "bg-amber-50/70 border-[#9E7000]/50 text-zinc-800"
              : "bg-zinc-900/70 border-[#D4AF37]/40 text-zinc-200"
          }`}>
            <div className={`w-12 h-12 rounded-2xl mx-auto flex items-center justify-center border ${
              isLightMode
                ? "bg-[#D4AF37]/20 border-[#9E7000]/50 text-[#6E4900]"
                : "bg-[#D4AF37]/20 border-[#D4AF37]/40 text-[#F5D061]"
            }`}>
              <Store className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className={`font-serif font-bold text-base ${isLightMode ? "text-zinc-900" : "text-white"}`}>
                Aucun coiffeur inscrit pour le moment
              </h3>
              <p className={`text-xs max-w-xs mx-auto ${isLightMode ? "text-zinc-600" : "text-zinc-400"}`}>
                Les salons inscrits depuis l'espace d'inscription Pro apparaîtront automatiquement ici pour la prise de rendez-vous.
              </p>
            </div>
            {onGoRegister && (
              <button
                onClick={onGoRegister}
                className={`inline-flex items-center gap-2 text-xs font-bold px-4 py-2.5 rounded-xl bg-[#D4AF37] hover:bg-amber-400 text-zinc-950 transition-all shadow-md border ${
                  isLightMode ? "border-[#6E4900]" : "border-[#F5D061]"
                }`}
              >
                <Scissors className="w-3.5 h-3.5" />
                Inscrire un salon
              </button>
            )}
          </div>
        ) : filteredSalons.length === 0 ? (
          <div className={`p-5 rounded-2xl border text-center text-xs ${
            isLightMode
              ? "bg-white border-zinc-300 text-zinc-600"
              : "bg-zinc-900 border-zinc-800 text-zinc-400"
          }`}>
            Aucun salon ne correspond à « {searchQuery} ».
          </div>
        ) : (
        filteredSalons.map((salon) => (
          <div
            key={salon.id}
            className="rounded-3xl bg-zinc-900 border border-zinc-800 hover:border-amber-500/40 overflow-hidden transition-all shadow-lg"
          >
            {/* Image Header */}
            <div className="relative h-44 overflow-hidden">
              <img src={salon.imageUrl} alt={salon.name} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />

              <span className="absolute top-3 left-3 bg-zinc-950/80 backdrop-blur-md text-amber-300 text-xs font-bold px-2.5 py-1 rounded-full border border-amber-500/30 flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                {salon.rating} ({salon.reviewCount})
              </span>

              {salon.availableToday && (
                <span className="absolute top-3 right-3 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-semibold px-2.5 py-0.5 rounded-full backdrop-blur-md">
                  Disponible aujourd'hui
                </span>
              )}

              <div className="absolute bottom-3 left-3 right-3">
                <h3 className="font-serif font-bold text-lg text-white">{salon.name}</h3>
                <p className="text-xs text-zinc-300 flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-amber-400" />
                  {salon.address}, {salon.city} ({salon.distanceKm} km)
                </p>
              </div>
            </div>

            {/* Content & Specialties */}
            <div className="p-4 space-y-3">
              <div className="flex flex-wrap gap-1.5">
                {salon.specialties.map((spec, i) => (
                  <span key={i} className="text-[10px] bg-zinc-800 text-zinc-300 px-2.5 py-1 rounded-full border border-zinc-700">
                    {spec}
                  </span>
                ))}
              </div>

              {/* Service List Preview */}
              <div className="space-y-2 pt-2 border-t border-zinc-800">
                {salon.services.slice(0, 2).map((srv) => (
                  <div key={srv.id} className="flex items-center justify-between text-xs py-1">
                    <div>
                      <span className="font-medium text-white">{srv.name}</span>
                      <span className="text-[10px] text-zinc-400 block">{srv.durationMin} min</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-amber-400">{srv.price} €</span>
                      <button
                        id={`btn-book-${salon.id}-${srv.id}`}
                        onClick={() => handleOpenBooking(salon, srv)}
                        className="text-[11px] bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold px-3 py-1 rounded-xl shadow-md transition-all"
                      >
                        Réserver
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))
        )}
      </div>

      {/* BOOKING MODAL */}
      {isBookingModalOpen && selectedSalon && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="w-full max-w-md bg-zinc-950 border border-amber-500/40 rounded-t-3xl sm:rounded-3xl p-5 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <div>
                <span className="text-[10px] font-bold text-amber-400 uppercase">Prise de Rendez-vous</span>
                <h3 className="font-serif font-bold text-lg text-white">{selectedSalon.name}</h3>
              </div>
              <button
                onClick={() => setIsBookingModalOpen(false)}
                className="w-8 h-8 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Service Selection */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-zinc-400">Service Choisis</label>
              <select
                value={selectedService?.id}
                onChange={(e) => {
                  const s = selectedSalon.services.find((srv) => srv.id === e.target.value);
                  setSelectedService(s);
                }}
                className="w-full bg-zinc-900 border border-zinc-800 text-xs text-amber-300 rounded-xl p-3 focus:outline-none focus:border-amber-500"
              >
                {selectedSalon.services.map((srv) => (
                  <option key={srv.id} value={srv.id}>
                    {srv.name} — {srv.price} € ({srv.durationMin} min)
                  </option>
                ))}
              </select>
            </div>

            {/* Date Slot */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-zinc-400">Date souhaitée</label>
              <div className="grid grid-cols-3 gap-2">
                {["Aujourd'hui", "Demain", "Samedi"].map((d) => (
                  <button
                    key={d}
                    onClick={() => setSelectedDate(d)}
                    className={`text-xs py-2 rounded-xl border font-medium transition-all ${
                      selectedDate === d
                        ? "bg-amber-500 text-zinc-950 font-bold border-amber-400"
                        : "bg-zinc-900 text-zinc-400 border-zinc-800"
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            {/* Time Slot */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-zinc-400">Créneau horaire</label>
              <div className="grid grid-cols-4 gap-2">
                {["10:00", "11:30", "15:30", "17:00"].map((t) => (
                  <button
                    key={t}
                    onClick={() => setSelectedTime(t)}
                    className={`text-xs py-2 rounded-xl border font-medium transition-all ${
                      selectedTime === t
                        ? "bg-amber-500 text-zinc-950 font-bold border-amber-400"
                        : "bg-zinc-900 text-zinc-400 border-zinc-800"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Transmit IA Recipe Toggle */}
            <div className="p-3.5 rounded-2xl bg-amber-950/30 border border-amber-500/30 flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-amber-400 flex-shrink-0" />
              <div className="text-xs">
                <span className="font-semibold text-amber-200 block">Fiche Technique IA incluse</span>
                <p className="text-[11px] text-zinc-400">Le coiffeur recevra vos préférences de coupe et votre historique couleur.</p>
              </div>
            </div>

            {/* Total & Submit */}
            <div className="pt-3 border-t border-zinc-800 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-zinc-400 block">Total à payer sur place</span>
                <span className="text-xl font-bold text-amber-400">{selectedService?.price} €</span>
              </div>
              <button
                id="btn-confirm-appointment"
                onClick={handleCompleteBooking}
                className="bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold px-6 py-3 rounded-2xl shadow-lg transition-all text-xs"
              >
                Confirmer la Réservation
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SUCCESS CONFIRMATION MODAL */}
      {isSuccessModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-zinc-950 border border-emerald-500/50 rounded-3xl p-6 text-center space-y-4 shadow-2xl">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
              <Check className="w-8 h-8 stroke-[3]" />
            </div>
            <h3 className="font-serif font-bold text-xl text-white">Rendez-vous Confirmé !</h3>
            <p className="text-xs text-zinc-300">
              Votre réservation chez <span className="font-semibold text-amber-300">{selectedSalon?.name}</span> a bien été enregistrée pour {selectedDate} à {selectedTime}.
            </p>
            <div className="p-3 bg-zinc-900 rounded-2xl text-xs text-amber-300 border border-zinc-800">
              Votre fiche IA et votre formule de couleur ont été transmises directement au salon.
            </div>
            <button
              onClick={() => setIsSuccessModalOpen(false)}
              className="w-full bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold py-3 rounded-2xl shadow-lg text-xs"
            >
              Fermer
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
