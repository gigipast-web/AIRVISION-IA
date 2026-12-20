import React from "react";
import { TabType } from "../types";
import { Home, Sparkles, Wand2, MapPin, User, LayoutDashboard, PlaySquare } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

interface BottomNavProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  isProMode: boolean;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  setActiveTab,
  isProMode
}) => {
  const { isLightMode } = useTheme();

  const tabs = [
    { id: "home" as TabType, label: "Accueil", icon: Home },
    { id: "tryon" as TabType, label: "Essayer", icon: Wand2 },
    { id: "advisor" as TabType, label: "IA Conseiller", icon: Sparkles, badge: "AI" },
    { id: "tutorials" as TabType, label: "Tutos", icon: PlaySquare },
    { id: "salons" as TabType, label: "Salons", icon: MapPin },
    { id: isProMode ? ("pro_dashboard" as TabType) : ("profile" as TabType), label: isProMode ? "Espace Pro" : "Profil", icon: isProMode ? LayoutDashboard : User },
  ];

  return (
    <nav className={`fixed bottom-0 left-0 right-0 z-40 ${isLightMode ? "bg-white/95 border-t border-zinc-200/90 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]" : "bg-[#050505]/95 border-t border-[#D4AF37]/20"} backdrop-blur-xl py-2 px-2 transition-colors duration-200`}>
      <div className="max-w-md mx-auto flex items-center justify-around gap-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              id={`tab-btn-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex-1 flex flex-col items-center gap-1 py-1.5 px-1 rounded-xl border-2 transition-all duration-200 ${
                isActive
                  ? isLightMode
                    ? "border-[#6E4900] bg-[#D4AF37]/25 text-[#6E4900] font-bold shadow-sm shadow-[#6E4900]/25"
                    : "border-[#F5D061] bg-[#D4AF37]/20 text-[#F5D061] font-medium shadow-sm shadow-[#D4AF37]/40"
                  : isLightMode
                    ? "border-[#9E7000] text-zinc-700 hover:border-[#6E4900] hover:text-zinc-950"
                    : "border-[#D4AF37] text-zinc-200 hover:border-[#F5D061] hover:text-white"
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 transition-transform ${isActive ? "stroke-[2.5]" : "stroke-[1.75]"}`} />
                {tab.badge && (
                  <span className="absolute -top-1.5 -right-3 text-[8px] font-bold bg-[#D4AF37] text-zinc-950 px-1 py-0.2 rounded-full leading-none">
                    {tab.badge}
                  </span>
                )}
              </div>
              <span className="text-[10px] tracking-tight">{tab.label}</span>

              {/* Active Indicator Glow */}
              {isActive && (
                <div className={`absolute -bottom-2 w-5 h-1 ${isLightMode ? "bg-[#a17300] shadow-[0_0_8px_rgba(161,115,0,0.5)]" : "bg-[#D4AF37] shadow-[0_0_10px_rgba(212,175,55,0.9)]"} rounded-full`} />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};

