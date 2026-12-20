import React, { useState } from "react";
import { TabType, HairStyle, HairColor, HairDiagnostic, Appointment, ProSubscription, Salon } from "./types";
import { MOCK_HAIRSTYLES, MOCK_COLORS, INITIAL_DIAGNOSTIC, INITIAL_PRO_SUBSCRIPTION } from "./data/mockData";
import { Navbar } from "./components/Navbar";
import { BottomNav } from "./components/BottomNav";
import { HomeTab } from "./components/HomeTab";
import { TryOnTab } from "./components/TryOnTab";
import { AdvisorTab } from "./components/AdvisorTab";
import { SalonsTab } from "./components/SalonsTab";
import { ProfileTab } from "./components/ProfileTab";
import { TutorialsTab } from "./components/TutorialsTab";
import { UserGuideModal } from "./components/UserGuideModal";
import { useTheme } from "./context/ThemeContext";

export default function App() {
  const { isLightMode, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState<TabType>("home");
  const [isProMode, setIsProMode] = useState<boolean>(false);
  const [isPremium, setIsPremium] = useState<boolean>(true);
  const [isGuideOpen, setIsGuideOpen] = useState<boolean>(false);
  const [subscription, setSubscription] = useState<ProSubscription>(INITIAL_PRO_SUBSCRIPTION);

  // Active Selections
  const [selectedStyle, setSelectedStyle] = useState<HairStyle>(MOCK_HAIRSTYLES[0]);
  const [selectedColor, setSelectedColor] = useState<HairColor>(MOCK_COLORS[1]);
  const [diagnostic, setDiagnostic] = useState<HairDiagnostic>(INITIAL_DIAGNOSTIC);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [salons, setSalons] = useState<Salon[]>([]);

  const handleUpdateSubscription = (newSub: ProSubscription) => {
    setSubscription(newSub);
    if (newSub.isSubscribed && newSub.salonName.trim()) {
      const salonId = `salon_${newSub.inviteCode || "pro"}`;
      const registeredSalon: Salon = {
        id: salonId,
        name: newSub.salonName.trim(),
        rating: 5.0,
        reviewCount: 0,
        distanceKm: 0,
        address: newSub.phone ? `Tél : ${newSub.phone}` : "Sur rendez-vous",
        city: newSub.city || "France",
        imageUrl: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&auto=format&fit=crop&q=80",
        availableToday: true,
        specialties: [newSub.specialty || "Coiffure & Visagisme", "Diagnostic IA"],
        priceRange: "€€",
        workingHours: "Sur rendez-vous",
        inviteCode: newSub.inviteCode,
        stylistName: newSub.stylistName || newSub.salonName.trim(),
        services: [
          { id: `${salonId}_s1`, name: "Coupe + Brushing + Diagnostic IA", price: 58, durationMin: 45 },
          { id: `${salonId}_s2`, name: "Coloration / Balayage + Coupe", price: 120, durationMin: 120 }
        ]
      };
      setSalons((prev) => {
        const exists = prev.some((s) => s.id === salonId);
        return exists ? prev.map((s) => (s.id === salonId ? registeredSalon : s)) : [registeredSalon, ...prev];
      });
    }
  };

  // Quick action handlers
  const handleSelectStyle = (style: HairStyle) => {
    setSelectedStyle(style);
  };

  const handleBookStyle = (style: HairStyle, color: HairColor) => {
    setSelectedStyle(style);
    setSelectedColor(color);
    setActiveTab("salons");
  };

  const handleConfirmBooking = (newApt: Appointment) => {
    setAppointments((prev) => [newApt, ...prev]);
  };

  const handleQuickUploadPhoto = (_file: File) => {
    setActiveTab("advisor");
  };

  return (
    <div className={`min-h-screen ${isLightMode ? "theme-light bg-[#f8f9fa] text-zinc-900" : "theme-dark bg-[#050505] text-zinc-100"} font-sans selection:bg-[#D4AF37] selection:text-zinc-950 relative overflow-x-hidden transition-colors duration-200`}>
      {/* Background Ambient Glows for Immersive Theme */}
      <div className={`fixed top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] ${isLightMode ? "bg-amber-300/15" : "bg-[#D4AF37]/5"} blur-[140px] rounded-full pointer-events-none z-0`} />
      <div className={`fixed bottom-0 right-0 w-[400px] h-[400px] ${isLightMode ? "bg-amber-200/25" : "bg-white/5"} blur-[120px] rounded-full pointer-events-none z-0`} />

      {/* Top Fixed Header */}
      <Navbar
        isProMode={isProMode}
        setIsProMode={setIsProMode}
        isPremium={isPremium}
        setIsPremium={setIsPremium}
        onOpenGuide={() => setIsGuideOpen(true)}
        isLightMode={isLightMode}
        toggleTheme={toggleTheme}
      />

      {/* Main Responsive Mobile/Tablet Shell Container */}
      <main className="max-w-md mx-auto px-4 pt-4 min-h-[calc(100vh-120px)] relative z-10">
        {activeTab === "home" && (
          <HomeTab
            diagnostic={diagnostic}
            setActiveTab={setActiveTab}
            onSelectStyle={handleSelectStyle}
            trendingStyles={MOCK_HAIRSTYLES}
            upcomingAppointment={appointments[0]}
            onQuickUploadPhoto={handleQuickUploadPhoto}
            subscription={subscription}
            onUpdateSubscription={handleUpdateSubscription}
            setIsProMode={setIsProMode}
          />
        )}

        {activeTab === "tryon" && (
          <TryOnTab
            selectedStyle={selectedStyle}
            setSelectedStyle={setSelectedStyle}
            selectedColor={selectedColor}
            setSelectedColor={setSelectedColor}
            onBookStyle={handleBookStyle}
          />
        )}

        {activeTab === "advisor" && (
          <AdvisorTab diagnostic={diagnostic} />
        )}

        {activeTab === "tutorials" && (
          <TutorialsTab />
        )}

        {activeTab === "salons" && (
          <SalonsTab
            salons={salons}
            onConfirmBooking={handleConfirmBooking}
            presetStyle={selectedStyle}
            presetColor={selectedColor}
            onGoRegister={() => setActiveTab("home")}
          />
        )}

        {(activeTab === "profile" || activeTab === "pro_dashboard") && (
          <ProfileTab
            diagnostic={diagnostic}
            isPremium={isPremium}
            setIsPremium={setIsPremium}
            isProMode={isProMode}
            setIsProMode={setIsProMode}
            appointments={appointments}
            setActiveTab={setActiveTab}
            subscription={subscription}
            onUpdateSubscription={handleUpdateSubscription}
            salons={salons}
          />
        )}
      </main>

      {/* Fixed Navigation Bar */}
      <BottomNav
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isProMode={isProMode}
      />

      {/* User Guide Modal */}
      <UserGuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
        onOpenProSub={() => {
          setIsProMode(true);
          setActiveTab("pro_dashboard");
        }}
        onOpenClientReg={() => {
          setIsProMode(false);
          setActiveTab("profile");
        }}
      />
    </div>
  );
}
