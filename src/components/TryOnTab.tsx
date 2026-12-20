import React, { useState, useRef, useEffect } from "react";
import { HairCategory, HairStyle, HairColor } from "../types";
import { MOCK_HAIRSTYLES, MOCK_COLORS } from "../data/mockData";
import { Camera, Upload, Sliders, Sparkles, Check, Scissors, Eye, RotateCcw, User, ZoomIn, ArrowUp, ArrowDown, Move, RefreshCw } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

interface TryOnTabProps {
  selectedStyle: HairStyle;
  setSelectedStyle: (style: HairStyle) => void;
  selectedColor: HairColor;
  setSelectedColor: (color: HairColor) => void;
  onBookStyle: (style: HairStyle, color: HairColor) => void;
}

const SAMPLE_MODELS = [
  { id: "mod_1", label: "Modèle 1 (Femme)", url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&auto=format&fit=crop&q=80" },
  { id: "mod_2", label: "Modèle 2 (Blonde)", url: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&auto=format&fit=crop&q=80" },
  { id: "mod_3", label: "Modèle 3 (Homme)", url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop&q=80" },
  { id: "mod_4", label: "Modèle 4 (Brunette)", url: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800&auto=format&fit=crop&q=80" },
];

export const TryOnTab: React.FC<TryOnTabProps> = ({
  selectedStyle,
  setSelectedStyle,
  selectedColor,
  setSelectedColor,
  onBookStyle
}) => {
  const { isLightMode } = useTheme();
  const categories: HairCategory[] = [
    "Carré",
    "Court",
    "Dégradé",
    "Frange",
    "Long",
    "Bouclé",
    "Mariage",
    "Homme",
    "Enfant"
  ];

  const [activeCategory, setActiveCategory] = useState<HairCategory>("Carré");
  const [userPhoto, setUserPhoto] = useState<string>(SAMPLE_MODELS[0].url);
  const [colorIntensity, setColorIntensity] = useState<number>(70);
  const [hairScale, setHairScale] = useState<number>(100); // 80% to 130%
  const [hairOffsetY, setHairOffsetY] = useState<number>(0); // -40px to +40px
  const [hairOffsetX, setHairOffsetX] = useState<number>(0); // -30px to +30px
  const [hairOpacity, setHairOpacity] = useState<number>(85);
  const [showBeard, setShowBeard] = useState<boolean>(false);
  const [isCameraActive, setIsCameraActive] = useState<boolean>(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [showCompare, setShowCompare] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const filteredStyles = MOCK_HAIRSTYLES.filter(
    (s) => s.category === activeCategory
  );

  // Toggle Live Webcam
  useEffect(() => {
    if (isCameraActive) {
      setCameraError(null);
      navigator.mediaDevices
        .getUserMedia({ video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 720 } } })
        .then((stream) => {
          streamRef.current = stream;
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
            videoRef.current.play();
          }
        })
        .catch((err) => {
          console.error("Camera access error:", err);
          setCameraError("Impossible d'accéder à la caméra. Vérifiez les permissions.");
          setIsCameraActive(false);
        });
    } else {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      }
    }

    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, [isCameraActive]);

  // Capture snapshot from video stream
  const handleTakeSnapshot = () => {
    if (videoRef.current) {
      const video = videoRef.current;
      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth || 640;
      canvas.height = video.videoHeight || 480;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL("image/png");
        setUserPhoto(dataUrl);
        setIsCameraActive(false);
      }
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setUserPhoto(event.target.result as string);
          setIsCameraActive(false);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleResetAdjustments = () => {
    setHairScale(100);
    setHairOffsetY(0);
    setHairOffsetX(0);
    setColorIntensity(70);
    setHairOpacity(85);
  };

  return (
    <div className="space-y-5 pb-28 text-zinc-100">
      {/* Top Controls Header */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-semibold text-[#D4AF37] uppercase tracking-wider">Studio IA Visagiste</span>
          <h2 className="text-2xl font-serif font-bold text-white">Essai Virtuel & Coloration</h2>
        </div>

        <div className="flex gap-2">
          <button
            id="tryon-btn-upload"
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-1.5 text-xs bg-zinc-900 border border-zinc-800 hover:border-[#D4AF37]/50 text-zinc-300 font-medium px-3 py-2 rounded-xl transition-all shadow-sm"
          >
            <Upload className="w-3.5 h-3.5 text-[#D4AF37]" />
            Importer Photo
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handlePhotoUpload}
            className="hidden"
          />

          <button
            id="tryon-btn-camera"
            onClick={() => setIsCameraActive(!isCameraActive)}
            className={`flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-xl border transition-all shadow-sm ${
              isCameraActive
                ? "bg-red-500/20 border-red-500 text-red-300 animate-pulse"
                : "bg-zinc-900 border-zinc-800 text-zinc-300 hover:border-[#D4AF37]/50"
            }`}
          >
            <Camera className="w-3.5 h-3.5 text-[#D4AF37]" />
            {isCameraActive ? "Arrêter Cam" : "Webcam Direct"}
          </button>
        </div>
      </div>

      {cameraError && (
        <div className="p-3 bg-red-950/80 border border-red-800 text-red-300 rounded-2xl text-xs flex items-center justify-between">
          <span>{cameraError}</span>
          <button onClick={() => setCameraError(null)} className="font-bold underline">OK</button>
        </div>
      )}

      {/* SAMPLE MODELS PICKER */}
      <div className="flex flex-wrap items-center gap-1.5 text-xs">
        <span className="text-zinc-400 font-semibold text-[11px] whitespace-nowrap mr-1">Modèles de test :</span>
        {SAMPLE_MODELS.map((mod) => (
          <button
            key={mod.id}
            onClick={() => {
              setUserPhoto(mod.url);
              setIsCameraActive(false);
            }}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border-2 transition-all whitespace-nowrap ${
              userPhoto === mod.url && !isCameraActive
                ? isLightMode
                  ? "bg-[#D4AF37] text-zinc-950 border-[#6E4900] font-bold shadow-sm shadow-[#6E4900]/25"
                  : "bg-[#D4AF37] text-zinc-950 border-[#F5D061] font-bold shadow-sm shadow-[#D4AF37]/40"
                : isLightMode
                  ? "bg-zinc-900 border-[#9E7000] text-zinc-800 hover:border-[#6E4900]"
                  : "bg-zinc-900 border-[#D4AF37] text-zinc-200 hover:border-[#F5D061] hover:text-white"
            }`}
          >
            <User className="w-3 h-3" />
            <span>{mod.label}</span>
          </button>
        ))}
      </div>

      {/* Main Interactive Mirror View */}
      <div className="mirror-view-container relative rounded-3xl overflow-hidden bg-zinc-950 border border-[#D4AF37]/30 shadow-2xl shadow-[#D4AF37]/10 min-h-[380px] flex items-center justify-center">
        {/* Mirror Canvas Container */}
        <div className="relative w-full h-[410px] overflow-hidden flex items-center justify-center bg-black">
          {/* Live Video Stream or User Static Image */}
          {isCameraActive ? (
            <video
              ref={videoRef}
              playsInline
              muted
              className="w-full h-full object-cover transform -scale-x-100"
            />
          ) : (
            <img
              src={showCompare ? SAMPLE_MODELS[0].url : userPhoto}
              alt="Visage client"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top transition-opacity duration-300"
            />
          )}

          {/* Virtual Hairstyle Overlay Simulation with Color Blend */}
          {!showCompare && (
            <div
              className="absolute inset-0 pointer-events-none transition-all duration-300"
              style={{
                mixBlendMode: selectedColor.type === "balayage" ? "color-burn" : "overlay",
                opacity: colorIntensity / 100,
                backgroundColor: selectedColor.colorCode
              }}
            />
          )}

          {/* Hairstyle Texture Mask Overlay with Transform Controls */}
          {!showCompare && (
            <div
              className="absolute inset-0 flex items-center justify-center pointer-events-none transition-transform duration-100"
              style={{
                transform: `translate(${hairOffsetX}px, ${hairOffsetY}px) scale(${hairScale / 100})`,
              }}
            >
              <img
                src={selectedStyle.imageUrl}
                alt={selectedStyle.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top mix-blend-soft-light transition-all duration-200"
                style={{ opacity: hairOpacity / 100 }}
              />
            </div>
          )}

          {/* Beard / Moustache Overlay for male haircuts */}
          {!showCompare && showBeard && (
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-36 h-24 bg-amber-950/40 rounded-b-full blur-md mix-blend-multiply border-b-2 border-amber-800/40" />
          )}

          {/* Face Mesh Landmark Overlay FX */}
          <div className="absolute inset-0 border-[2px] border-[#D4AF37]/30 rounded-3xl pointer-events-none" />

          {/* Badge Active Style Name */}
          <div className="absolute top-4 left-4 bg-zinc-950/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-[#D4AF37]/40 flex items-center gap-2 text-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="font-semibold text-amber-200">{selectedStyle.name}</span>
            <span className="text-zinc-400">• {selectedColor.name}</span>
          </div>

          {/* Camera Capture Snapshot Overlay Button */}
          {isCameraActive && (
            <button
              onClick={handleTakeSnapshot}
              className="absolute bottom-16 left-1/2 -translate-x-1/2 bg-[#D4AF37] hover:bg-amber-400 text-zinc-950 font-bold px-4 py-2 rounded-full shadow-2xl flex items-center gap-2 text-xs z-30 animate-bounce"
            >
              <Camera className="w-4 h-4" /> Capturer cette photo
            </button>
          )}

          {/* Toggle Compare Before/After Button */}
          {!isCameraActive && (
            <button
              onMouseDown={() => setShowCompare(true)}
              onMouseUp={() => setShowCompare(false)}
              onTouchStart={() => setShowCompare(true)}
              onTouchEnd={() => setShowCompare(false)}
              className="absolute top-4 right-4 bg-zinc-950/80 backdrop-blur-md p-2 rounded-full border border-zinc-800 text-zinc-300 hover:text-amber-300 transition-all text-xs flex items-center gap-1.5 px-3 select-none"
            >
              <Eye className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Maintenir Avant</span>
            </button>
          )}
        </div>

        {/* Action Bar on Image */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between bg-zinc-950/90 backdrop-blur-md p-2.5 rounded-2xl border border-zinc-800/80">
          <div className="text-xs">
            <span className="text-zinc-400 block text-[10px]">Morpho-Visage adapté :</span>
            <span className="font-semibold text-amber-300">{selectedStyle.faceShapes.join(", ")}</span>
          </div>

          <button
            onClick={() => onBookStyle(selectedStyle, selectedColor)}
            className="flex items-center gap-1.5 text-xs bg-[#D4AF37] hover:bg-amber-400 text-zinc-950 font-bold px-4 py-2 rounded-xl shadow-md transition-all"
          >
            <Scissors className="w-3.5 h-3.5" />
            Réserver ce look
          </button>
        </div>
      </div>

      {/* Category Tabs Grid */}
      <div className="space-y-2">
        <span className="text-xs uppercase font-semibold text-zinc-400 tracking-wider">Catégorie de Coupe</span>
        <div className="grid grid-cols-3 gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                const firstInCat = MOCK_HAIRSTYLES.find((s) => s.category === cat);
                if (firstInCat) {
                  setSelectedStyle(firstInCat);
                }
              }}
              className={`text-xs px-2.5 py-2 rounded-xl border-2 font-semibold transition-all text-center truncate ${
                activeCategory === cat
                  ? isLightMode
                    ? "bg-[#D4AF37] text-zinc-950 border-[#6E4900] font-bold shadow-md shadow-[#6E4900]/25"
                    : "bg-[#D4AF37] text-zinc-950 border-[#F5D061] font-bold shadow-md shadow-[#D4AF37]/40"
                  : isLightMode
                    ? "bg-zinc-900 border-[#9E7000] text-zinc-800 hover:border-[#6E4900]"
                    : "bg-zinc-900 border-[#D4AF37] text-zinc-200 hover:border-[#F5D061] hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Hairstyle Carousel for selected Category */}
      <div className="space-y-2">
        <span className="text-xs uppercase font-semibold text-zinc-400 tracking-wider">
          Coupes Disponibles ({filteredStyles.length})
        </span>
        <div className="flex gap-3 overflow-x-auto py-2 px-1 scrollbar-none">
          {filteredStyles.map((style) => {
            const isSelected = selectedStyle.id === style.id;
            return (
              <div
                key={style.id}
                onClick={() => setSelectedStyle(style)}
                className={`min-w-[130px] max-w-[130px] rounded-2xl bg-zinc-900 border overflow-hidden cursor-pointer transition-all flex-shrink-0 ${
                  isSelected
                    ? "border-[#D4AF37] ring-2 ring-[#D4AF37]/30 scale-105 shadow-lg"
                    : "border-zinc-800 hover:border-zinc-700 opacity-80"
                }`}
              >
                <div className="relative h-28 overflow-hidden">
                  <img
                    src={style.imageUrl}
                    alt={style.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                  {isSelected && (
                    <div className="absolute top-2 right-2 bg-[#D4AF37] text-zinc-950 p-1 rounded-full">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                  )}
                </div>
                <div className="p-2 text-center">
                  <h4 className="font-semibold text-xs text-white truncate">{style.name}</h4>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Color Swatches & Balayages */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs uppercase font-semibold text-zinc-400 tracking-wider">Simulation Nuance & Coloration</span>
          <span className="text-xs text-amber-300 font-medium">{selectedColor.name}</span>
        </div>

        <div className="flex flex-wrap gap-2.5 py-1">
          {MOCK_COLORS.map((color) => {
            const isSelected = selectedColor.id === color.id;
            return (
              <button
                key={color.id}
                onClick={() => setSelectedColor(color)}
                className={`relative flex items-center justify-center w-11 h-11 rounded-full border-2 transition-transform ${
                  isSelected
                    ? "border-[#D4AF37] scale-110 shadow-md shadow-[#D4AF37]/30 ring-2 ring-[#D4AF37]/20"
                    : "border-zinc-800 hover:scale-105"
                }`}
                style={{
                  background: color.secondaryCode
                    ? `linear-gradient(135deg, ${color.colorCode} 50%, ${color.secondaryCode} 50%)`
                    : color.colorCode
                }}
                title={color.name}
              >
                {isSelected && <Check className="w-4 h-4 text-white drop-shadow-md stroke-[3]" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Real-Time Intensity & Fine Tuning Alignment Controls */}
      <div className="p-4 rounded-2xl bg-zinc-900/90 border border-zinc-800/80 space-y-4 shadow-lg">
        <div className="flex items-center justify-between text-xs font-semibold text-amber-300">
          <div className="flex items-center gap-2">
            <Sliders className="w-4 h-4 text-[#D4AF37]" /> Réglages Précis d'Ajustement
          </div>
          <button
            onClick={handleResetAdjustments}
            className="text-[11px] text-zinc-400 hover:text-white flex items-center gap-1"
          >
            <RefreshCw className="w-3 h-3" /> Réinitialiser
          </button>
        </div>

        {/* Alignment Position Y Slider */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs text-zinc-400">
            <span>Ajustement Hauteur (Position Visage)</span>
            <span className="text-white font-medium">{hairOffsetY} px</span>
          </div>
          <input
            type="range"
            min="-40"
            max="40"
            value={hairOffsetY}
            onChange={(e) => setHairOffsetY(Number(e.target.value))}
            className="w-full accent-[#D4AF37] bg-zinc-800 rounded-lg h-1.5 cursor-pointer"
          />
        </div>

        {/* Scale / Zoom Slider */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs text-zinc-400">
            <span>Taille & Zoom de la Coiffure</span>
            <span className="text-white font-medium">{hairScale}%</span>
          </div>
          <input
            type="range"
            min="80"
            max="130"
            value={hairScale}
            onChange={(e) => setHairScale(Number(e.target.value))}
            className="w-full accent-[#D4AF37] bg-zinc-800 rounded-lg h-1.5 cursor-pointer"
          />
        </div>

        {/* Color Opacity / Reflection Slider */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs text-zinc-400">
            <span>Intensité des Reflets Couleur</span>
            <span className="text-white font-medium">{colorIntensity}%</span>
          </div>
          <input
            type="range"
            min="20"
            max="100"
            value={colorIntensity}
            onChange={(e) => setColorIntensity(Number(e.target.value))}
            className="w-full accent-[#D4AF37] bg-zinc-800 rounded-lg h-1.5 cursor-pointer"
          />
        </div>

        {/* Male Beard Option Toggle */}
        {activeCategory === "Homme" && (
          <div className="flex items-center justify-between pt-2 border-t border-zinc-800">
            <span className="text-xs text-zinc-300 font-medium">Ajouter simulation Barbe & Moustache</span>
            <button
              onClick={() => setShowBeard(!showBeard)}
              className={`w-11 h-6 rounded-full transition-colors p-1 flex items-center ${
                showBeard ? "bg-[#D4AF37] justify-end" : "bg-zinc-800 justify-start"
              }`}
            >
              <div className="w-4 h-4 rounded-full bg-zinc-950" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

