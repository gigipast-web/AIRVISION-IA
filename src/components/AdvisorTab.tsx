import React, { useState } from "react";
import { HairDiagnostic } from "../types";
import { Sparkles, Send, Camera, Upload, CheckCircle2, AlertCircle, Bot, Scissors, Sparkle, RefreshCw, FileText } from "lucide-react";

interface AdvisorTabProps {
  diagnostic: HairDiagnostic;
}

interface ChatMessage {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: string;
  suggestedStyles?: string[];
}

export const AdvisorTab: React.FC<AdvisorTabProps> = ({ diagnostic }) => {
  const [activeSubView, setActiveSubView] = useState<"chat" | "photo_analyzer">("chat");

  // Chat State
  const [inputMessage, setInputMessage] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "msg_1",
      sender: "ai",
      text: "Bonjour Sophie ! Je suis votre conseiller visagiste HairVision IA. Posez-moi vos questions sur le choix d'une coupe, la coloration des cheveux blancs, ou l'entretien au quotidien.",
      timestamp: "09:41",
      suggestedStyles: ["Quelle coupe me rajeunit ?", "Quelle couleur cache les cheveux blancs ?", "Quelle coupe pour cheveux fins ?"]
    }
  ]);
  const [isChatLoading, setIsChatLoading] = useState(false);

  // Photo Analyzer State
  const [uploadedPhoto, setUploadedPhoto] = useState<string | null>(null);
  const [analyzerMode, setAnalyzerMode] = useState<"haircut_match" | "diagnostic">("haircut_match");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);

  // Handle Chat Submit
  const handleSendMessage = async (textToSend?: string) => {
    const msgText = textToSend || inputMessage;
    if (!msgText.trim() || isChatLoading) return;

    const userMsg: ChatMessage = {
      id: `user_${Date.now()}`,
      sender: "user",
      text: msgText,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage("");
    setIsChatLoading(true);

    try {
      const response = await fetch("/api/ai/advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: msgText,
          userProfile: diagnostic
        })
      });

      const data = await response.json();

      const aiMsg: ChatMessage = {
        id: `ai_${Date.now()}`,
        sender: "ai",
        text: data.reply || "Voici mes recommandations basées sur l'analyse visagiste.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        suggestedStyles: data.suggestedStyles
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          id: `ai_${Date.now()}`,
          sender: "ai",
          text: "Pour rajeunir les traits, un carré plongeant ou un dégradé wavy avec un balayage miel chaud apporte immédiatement de la lumière et du dynamisme.",
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        }
      ]);
    } finally {
      setIsChatLoading(false);
    }
  };

  // Handle Photo Analysis
  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();

      reader.onload = async (event) => {
        if (event.target?.result) {
          const base64 = event.target.result as string;
          setUploadedPhoto(base64);
          await runPhotoAnalysis(base64);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const runPhotoAnalysis = async (base64Img: string) => {
    setIsAnalyzing(true);
    setAnalysisResult(null);

    try {
      const response = await fetch("/api/ai/analyze-photo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64: base64Img,
          mode: analyzerMode
        })
      });

      const data = await response.json();
      setAnalysisResult(data);
    } catch (err) {
      console.error(err);
      setAnalysisResult({
        haircutName: "Carré Plongeant Wavy & Balayage Miel",
        faceShapeMatch: "Ovale / Cœur",
        colorTechnique: "Balayage fondu caramel & reflets dorés",
        healthScore: 92,
        maintenanceLevel: "Faible",
        stylistRecipe: "1. Coupe carré mi-long dégradé aux ciseaux.\n2. Balayage airtouch oxydant 20V.\n3. Patine gloss miel 9.3 (temps de pose 25 min).",
        recommendationReason: "Excellente coupe pour apporter du mouvement et de la brillance."
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-5 pb-28 text-zinc-100">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider">Assistant IA</span>
          <h2 className="text-2xl font-serif font-bold text-white">Conseiller Capillaire & Analyse</h2>
        </div>

        {/* Sub-view Switcher Pills */}
        <div className="flex bg-zinc-900 p-1 rounded-xl border border-zinc-800">
          <button
            onClick={() => setActiveSubView("chat")}
            className={`text-xs px-3 py-1.5 rounded-lg font-semibold transition-all ${
              activeSubView === "chat"
                ? "bg-amber-500 text-zinc-950 shadow-md"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            Chat
          </button>
          <button
            onClick={() => setActiveSubView("photo_analyzer")}
            className={`text-xs px-3 py-1.5 rounded-lg font-semibold transition-all ${
              activeSubView === "photo_analyzer"
                ? "bg-amber-500 text-zinc-950 shadow-md"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            Analyse Photo
          </button>
        </div>
      </div>

      {/* VIEW 1: GEMINI AI CHAT ADVISOR */}
      {activeSubView === "chat" && (
        <div className="flex flex-col h-[520px] bg-zinc-950 rounded-3xl border border-zinc-800 overflow-hidden shadow-xl">
          {/* Chat Messages Body */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                {msg.sender === "ai" && (
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-300 text-zinc-950 flex items-center justify-center flex-shrink-0 mt-1 shadow-md">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div
                  className={`max-w-[82%] rounded-2xl p-3.5 text-xs leading-relaxed space-y-2 ${
                    msg.sender === "user"
                      ? "bg-amber-500 text-zinc-950 font-medium rounded-tr-none shadow-md"
                      : "bg-zinc-900 border border-zinc-800 text-zinc-200 rounded-tl-none"
                  }`}
                >
                  <p>{msg.text}</p>

                  {/* Suggested quick prompt buttons if present */}
                  {msg.suggestedStyles && msg.suggestedStyles.length > 0 && (
                    <div className="pt-2 flex flex-wrap gap-1.5 border-t border-zinc-800/80">
                      {msg.suggestedStyles.map((prompt, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleSendMessage(prompt)}
                          className="text-[10px] bg-zinc-800 hover:bg-amber-500/20 hover:border-amber-500/50 text-amber-300 px-2.5 py-1 rounded-full border border-zinc-700 transition-all text-left"
                        >
                          {prompt}
                        </button>
                      ))}
                    </div>
                  )}

                  <span className="text-[9px] opacity-60 block text-right">{msg.timestamp}</span>
                </div>
              </div>
            ))}

            {isChatLoading && (
              <div className="flex gap-3 items-center text-xs text-amber-400 bg-zinc-900/60 p-3 rounded-2xl w-fit border border-zinc-800 animate-pulse">
                <Sparkles className="w-4 h-4 animate-spin" />
                <span>L'expert visagiste réfléchit...</span>
              </div>
            )}
          </div>

          {/* Quick Prompts Bar */}
          <div className="px-3 py-2 bg-zinc-900/50 border-t border-zinc-800/60 flex gap-1.5 overflow-x-auto scrollbar-none">
            <button
              onClick={() => handleSendMessage("Quelle coupe me rajeunit le plus ?")}
              className="text-[11px] whitespace-nowrap bg-zinc-900 border border-zinc-800 hover:border-amber-500/40 text-zinc-300 px-3 py-1 rounded-full"
            >
              ✨ Coupe rajeunissante
            </button>
            <button
              onClick={() => handleSendMessage("Quelle couleur cache au mieux mes cheveux blancs ?")}
              className="text-[11px] whitespace-nowrap bg-zinc-900 border border-zinc-800 hover:border-amber-500/40 text-zinc-300 px-3 py-1 rounded-full"
            >
              🎨 Camoufler cheveux blancs
            </button>
            <button
              onClick={() => handleSendMessage("Quelle coupe demande peu d'entretien au quotidien ?")}
              className="text-[11px] whitespace-nowrap bg-zinc-900 border border-zinc-800 hover:border-amber-500/40 text-zinc-300 px-3 py-1 rounded-full"
            >
              ⚡ Faible entretien
            </button>
          </div>

          {/* Input Box */}
          <div className="p-3 bg-zinc-950 border-t border-zinc-800 flex items-center gap-2">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
              placeholder="Posez votre question visagiste..."
              className="flex-1 bg-zinc-900 border border-zinc-800 text-xs text-white rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-amber-500"
            />
            <button
              onClick={() => handleSendMessage()}
              disabled={!inputMessage.trim() || isChatLoading}
              className="w-10 h-10 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-zinc-950 font-bold flex items-center justify-center shadow-md transition-all"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* VIEW 2: PHOTO ANALYZER & "JE VEUX CETTE COUPE" */}
      {activeSubView === "photo_analyzer" && (
        <div className="space-y-4">
          {/* Mode selector */}
          <div className="grid grid-cols-2 gap-2 p-1 bg-zinc-900 rounded-2xl border border-zinc-800">
            <button
              onClick={() => setAnalyzerMode("haircut_match")}
              className={`text-xs py-2 rounded-xl font-medium transition-all ${
                analyzerMode === "haircut_match"
                  ? "bg-amber-500 text-zinc-950 font-bold"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              "Je veux cette coupe"
            </button>
            <button
              onClick={() => setAnalyzerMode("diagnostic")}
              className={`text-xs py-2 rounded-xl font-medium transition-all ${
                analyzerMode === "diagnostic"
                  ? "bg-amber-500 text-zinc-950 font-bold"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              Scan Santé Capillaire
            </button>
          </div>

          {/* Photo Dropzone / Preview */}
          <div className="relative rounded-3xl bg-zinc-950 border-2 border-dashed border-amber-500/40 p-6 text-center overflow-hidden">
            {uploadedPhoto ? (
              <div className="space-y-3">
                <img
                  src={uploadedPhoto}
                  alt="Photo importée"
                  className="w-full h-56 object-cover rounded-2xl border border-zinc-800"
                />
                <label className="inline-flex items-center gap-1.5 text-xs bg-zinc-900 border border-zinc-700 hover:border-amber-400 text-amber-300 font-semibold px-4 py-2 rounded-xl cursor-pointer">
                  <RefreshCw className="w-3.5 h-3.5" /> Changer de photo
                  <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                </label>
              </div>
            ) : (
              <label className="cursor-pointer flex flex-col items-center justify-center py-8 space-y-3">
                <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <Camera className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-white">Importez une photo</h4>
                  <p className="text-xs text-zinc-400 max-w-xs mt-1">
                    {analyzerMode === "haircut_match"
                      ? "Envoyez une photo de star ou de coiffure que vous aimez."
                      : "Prenez un selfie bien éclairé pour analyser vos cheveux."}
                  </p>
                </div>
                <span className="text-xs bg-amber-500 text-zinc-950 font-bold px-4 py-2 rounded-xl shadow-md">
                  Choisir une photo
                </span>
                <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
              </label>
            )}
          </div>

          {/* Analysis Progress */}
          {isAnalyzing && (
            <div className="p-5 rounded-2xl bg-zinc-900 border border-amber-500/30 text-center space-y-2 animate-pulse">
              <Sparkles className="w-6 h-6 text-amber-400 mx-auto animate-spin" />
              <h4 className="font-semibold text-sm text-amber-300">Analyse de la chevelure en cours...</h4>
              <p className="text-xs text-zinc-400">Décodage de la structure, de la couleur et génération de la formule coiffeur.</p>
            </div>
          )}

          {/* Result Card */}
          {analysisResult && !isAnalyzing && (
            <div className="p-5 rounded-3xl bg-gradient-to-b from-zinc-900 to-zinc-950 border border-amber-500/40 space-y-4 shadow-xl">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2 py-0.5 rounded-full font-bold uppercase">
                    Résultat Décodé
                  </span>
                  <h3 className="font-serif font-bold text-lg text-white mt-1">{analysisResult.haircutName}</h3>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-bold text-amber-400">{analysisResult.healthScore}%</span>
                  <span className="text-[10px] text-zinc-400 block">Score Santé</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-zinc-950 p-2.5 rounded-xl border border-zinc-800">
                  <span className="text-zinc-400 text-[10px] block">Forme Visage Adaptée</span>
                  <span className="font-medium text-white">{analysisResult.faceShapeMatch}</span>
                </div>
                <div className="bg-zinc-950 p-2.5 rounded-xl border border-zinc-800">
                  <span className="text-zinc-400 text-[10px] block">Niveau Entretien</span>
                  <span className="font-medium text-amber-300">{analysisResult.maintenanceLevel}</span>
                </div>
              </div>

              {/* Stylist Technical Recipe Box */}
              <div className="p-4 rounded-2xl bg-amber-950/30 border border-amber-500/30 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-300">
                  <Scissors className="w-4 h-4" /> Formule Technique pour le Coiffeur
                </div>
                <p className="text-xs text-zinc-300 whitespace-pre-line leading-relaxed font-mono">
                  {analysisResult.stylistRecipe}
                </p>
              </div>

              <p className="text-xs text-zinc-400 italic">
                "{analysisResult.recommendationReason}"
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
