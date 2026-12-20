import React from "react";
import { Sparkles, Crown, Bell, Scissors, UserCheck, BookOpen, Sun, Moon } from "lucide-react";
import hairVisionLogo from "../assets/images/hairvision_luxury_logo_1797774772585.jpg";

interface NavbarProps {
  isProMode: boolean;
  setIsProMode: (val: boolean) => void;
  isPremium: boolean;
  setIsPremium: (val: boolean) => void;
  onOpenGuide?: () => void;
  isLightMode: boolean;
  toggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  isProMode,
  setIsProMode,
  isPremium,
  setIsPremium,
  onOpenGuide,
  isLightMode,
  toggleTheme
}) => {
  return (
    <header className={`sticky top-0 z-40 ${isLightMode ? "bg-white/95 border-b border-zinc-200 text-zinc-900 shadow-xs" : "bg-[#050505]/95 border-b border-white/10 text-white"} backdrop-blur-md px-4 py-3 transition-colors duration-200`}>
      <div className="max-w-md mx-auto flex items-center justify-between">
        {/* Brand Logo & Name */}
        <div className="flex items-center gap-2.5">
          <div className={`w-10 h-10 rounded-full overflow-hidden bg-[#09090B] flex items-center justify-center flex-shrink-0 border shadow-md ${
            isLightMode
              ? "border-[#9E7000] shadow-amber-900/20"
              : "border-[#D4AF37]/80 shadow-[0_0_12px_rgba(212,175,55,0.3)]"
          }`}>
            <img
              src={hairVisionLogo}
              alt="Logo HairVision IA"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover scale-[1.68]"
            />
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-1.5">
              <h1 className={`font-serif font-bold text-lg tracking-widest uppercase leading-none ${isLightMode ? "text-zinc-950" : "text-white"}`}>
                HairVision <span className={isLightMode ? "text-[#6E4900]" : "text-[#F5D061]"}>IA</span>
              </h1>
            </div>
            <p className={`font-signature text-[17px] leading-tight tracking-wide mt-0.5 inline-block ${isLightMode ? "signature-glow-light" : "signature-glow-dark"}`}>
              Audrey Pasquelin
            </p>
          </div>
        </div>

        {/* Status Badges, Guide & Mode Switcher */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Light / Dark Mode Toggle */}
          <button
            id="nav-theme-toggle"
            onClick={toggleTheme}
            className={`flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full border transition-all shadow-xs ${
              isLightMode
                ? "bg-amber-50 hover:bg-amber-100/80 border-amber-300/80 text-amber-900"
                : "bg-zinc-900 hover:bg-zinc-800 border-zinc-800 text-zinc-300"
            }`}
            title={isLightMode ? "Passer au thème sombre" : "Passer au thème clair"}
          >
            {isLightMode ? (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-600 fill-amber-500/20" />
                <span className="hidden xs:inline">Clair</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-zinc-400" />
                <span className="hidden xs:inline">Sombre</span>
              </>
            )}
          </button>

          {/* Guide Button */}
          {onOpenGuide && (
            <button
              onClick={onOpenGuide}
              className={`flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full border transition-all shadow-sm ${
                isLightMode
                  ? "bg-white hover:bg-zinc-50 border-zinc-200 text-[#a17300]"
                  : "bg-zinc-900 hover:bg-zinc-800 border-[#D4AF37]/40 text-[#D4AF37]"
              }`}
              title="Guide d'utilisation HairVision IA"
            >
              <BookOpen className={`w-3.5 h-3.5 ${isLightMode ? "text-[#a17300]" : "text-[#D4AF37]"}`} />
              <span className="hidden xs:inline">Guide</span>
            </button>
          )}

          {/* Pro Mode Badge / Toggle */}
          <button
            id="nav-pro-mode-toggle"
            onClick={() => setIsProMode(!isProMode)}
            className={`flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full border transition-all ${
              isProMode
                ? "bg-[#D4AF37] text-zinc-950 border-[#D4AF37] font-bold shadow-md shadow-[#D4AF37]/20"
                : isLightMode
                  ? "bg-zinc-100 hover:bg-zinc-200/80 text-zinc-700 border-zinc-200"
                  : "bg-zinc-900/80 text-zinc-300 border-zinc-800 hover:border-amber-500/40"
            }`}
            title="Basculez entre le mode Particulier et l'Espace Coiffeur Pro"
          >
            {isProMode ? (
              <>
                <Scissors className="w-3.5 h-3.5" />
                <span>Pro</span>
              </>
            ) : (
              <>
                <UserCheck className={`w-3.5 h-3.5 ${isLightMode ? "text-[#a17300]" : "text-amber-400"}`} />
                <span>Client</span>
              </>
            )}
          </button>

          {/* Premium Status Pill */}
          {!isProMode && (
            <button
              id="nav-premium-badge"
              onClick={() => setIsPremium(!isPremium)}
              className={`flex items-center gap-1 text-[11px] px-2 py-1 rounded-full border transition-all ${
                isPremium
                  ? isLightMode
                    ? "bg-amber-100/70 border-amber-300 text-amber-800"
                    : "bg-amber-950/60 border-amber-500/50 text-amber-300"
                  : isLightMode
                    ? "bg-zinc-100 border-zinc-200 text-zinc-500"
                    : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-amber-300"
              }`}
            >
              <Crown className={`w-3.5 h-3.5 ${isPremium ? (isLightMode ? "text-amber-600 fill-amber-500/30" : "text-amber-400 fill-amber-400/30") : ""}`} />
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
