import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "25mb" }));

// Helper to get initialized GoogleGenAI client safely
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// API Health Check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "HairVision IA API" });
});

// AI Personal Hair Advisor Endpoint
app.post("/api/ai/advisor", async (req, res) => {
  try {
    const { message, userProfile, history } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      // Fallback structured simulation if API key is missing
      return res.json({
        reply: `Basé sur votre profil (visage ${userProfile?.faceShape || "ovale"}, cheveux ${userProfile?.hairType || "souples"}), voici mon conseil : Un carré plongeant ou un dégradé mi-long apportera du dynamisme tout en adoucissant les traits. Pour illuminer votre teint, un balayage miel chaud sera parfait.`,
        suggestedStyles: ["Carré plongeant texturé", "Balayage Miel Doré", "Frange rideau légère"],
        recommendedProducts: ["Masque Réparateur Intense", "Sérum Brillance Thermo-Protecteur"]
      });
    }

    const systemInstruction = `Tu es l'assistant virtuose et expert visagiste/coloriste HairVision IA.
Ta mission est de conseiller le client avec bienveillance, professionnalisme et expertise technique sur le choix des coupes, colorations, dissimulation des cheveux blancs, entretien, et rajeunissement du look.
Réponds en français, avec un ton élégant, chaleureux et concis.
Profil utilisateur actuel :
- Forme visage : ${userProfile?.faceShape || 'Ovale'}
- Type de cheveux : ${userProfile?.hairType || 'Moyens/Ondulés'}
- Couleur actuelle : ${userProfile?.currentColor || 'Châtain'}
- État des cheveux : ${userProfile?.healthScore || 90}% de santé globale
Propose toujours un conseil personnalisé suivi de 2 à 3 coupes/tendances recommandées.`;

    const prompt = `Question du client : "${message}"`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    res.json({
      reply: response.text || "Désolé, je n'ai pas pu générer une réponse pour le moment.",
    });
  } catch (err: any) {
    console.error("Error in /api/ai/advisor:", err);
    res.status(500).json({
      error: "Erreur lors de la consultation de l'assistant IA.",
      reply: "Je rencontre une petite difficulté technique, mais voici un conseil général : pour adoucir le visage et paraître plus jeune, privilégiez les dégradés légers et les reflets dorés chauds !"
    });
  }
});

// AI Photo Haircut Recognition & Diagnosis ("Je veux cette coupe" & Hair Diagnostic)
app.post("/api/ai/analyze-photo", async (req, res) => {
  try {
    const { imageBase64, mimeType = "image/jpeg", mode = "haircut_match" } = req.body;
    const ai = getGeminiClient();

    if (!imageBase64) {
      return res.status(400).json({ error: "Aucune image fournie." });
    }

    // Clean base64 string
    const cleanBase64 = imageBase64.replace(/^data:image\/\w+;base64,/, "");

    if (!ai) {
      // Mock fallback response if key is missing
      return res.json({
        haircutName: mode === "diagnostic" ? "Analyse Capillaire Complète" : "Carré Plongeant Wavy & Balayage Caramel",
        faceShapeMatch: "Ovale / Cœur",
        hairType: "Ondulés / Épaisseur moyenne",
        colorTechnique: "Balayage Miel & Fond de couleur Châtain clair",
        maintenanceLevel: "Faible à Moyen",
        healthScore: 92,
        healthAnalysis: {
          splitEnds: "Pointes légèrement sèches mais très bien préservées",
          scalp: "Cuir chevelu sain et bien hydraté",
          density: "Bonne densité globale, volume naturel équilibré",
          moisture: "Niveau d'hydratation optimal à 88%"
        },
        stylistRecipe: "1. Dégradé mi-long travaillé aux ciseaux à effiler.\n2. Balayage fondu à l'oxydant 20V avec patine gloss 9.13.\n3. Temps de pose : 35 minutes sous sous-casque chaud.\n4. Séchage au diffuseur avec sérum thermo-protecteur.",
        recommendationReason: "Cette coupe apporte du mouvement autour du visage et met en valeur la ligne des pommettes tout en nécessitant peu d'entretien quotidien."
      });
    }

    const promptText = mode === "diagnostic"
      ? `Analyse la photo de la chevelure et du visage. Évalue la santé des cheveux (score sur 100), les pointes, le cuir chevelu, la densité et l'hydratation.`
      : `Analyse cette photo de coiffure/coupe de cheveux ("Je veux exactement cette coupe"). Identifie la coupe, la technique de couleur, la forme de visage idéale, le niveau d'entretien, et génère la formule/recette technique exacte destinée au coiffeur professionnel.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: {
        parts: [
          {
            inlineData: {
              data: cleanBase64,
              mimeType,
            },
          },
          {
            text: promptText,
          },
        ],
      },
      config: {
        systemInstruction: "Tu es un expert visagiste et maître coiffeur de renommée internationale. Analyse l'image avec précision et réponds au format JSON strict.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            haircutName: { type: Type.STRING, description: "Nom précis de la coupe" },
            faceShapeMatch: { type: Type.STRING, description: "Formes de visage adaptées" },
            hairType: { type: Type.STRING, description: "Type et texture de cheveux détectés" },
            colorTechnique: { type: Type.STRING, description: "Coloration / Balayage / Mèches" },
            maintenanceLevel: { type: Type.STRING, description: "Niveau d'entretien (Faible, Moyen, Élevé)" },
            healthScore: { type: Type.INTEGER, description: "Score global de santé capillaire entre 0 et 100" },
            healthAnalysis: {
              type: Type.OBJECT,
              properties: {
                splitEnds: { type: Type.STRING, description: "État des pointes" },
                scalp: { type: Type.STRING, description: "État du cuir chevelu" },
                density: { type: Type.STRING, description: "Densité et volume" },
                moisture: { type: Type.STRING, description: "Niveau de nutrition" },
              },
            },
            stylistRecipe: { type: Type.STRING, description: "Instructions techniques détaillées pour le coiffeur (technique de coupe, formule coloration, temps de pose)" },
            recommendationReason: { type: Type.STRING, description: "Explication de pourquoi cette coupe/style met en valeur le client" },
          },
          required: ["haircutName", "faceShapeMatch", "colorTechnique", "healthScore", "stylistRecipe", "recommendationReason"],
        },
      },
    });

    const parsedData = JSON.parse(response.text || "{}");
    res.json(parsedData);
  } catch (err: any) {
    console.error("Error in /api/ai/analyze-photo:", err);
    res.status(500).json({
      error: "Erreur lors de l'analyse d'image.",
      haircutName: "Carré Dégradé & Ombré Hair Caramel",
      faceShapeMatch: "Ovale / Carré / Allongé",
      hairType: "Souples / Fins à Moyens",
      colorTechnique: "Balayage fondu Caramel & Miel",
      maintenanceLevel: "Moyen",
      healthScore: 91,
      healthAnalysis: {
        splitEnds: "Bon état général, légère déshydratation sur les pointes",
        scalp: "Sain et équilibré",
        density: "Très bonne densité capillaire",
        moisture: "Souple et brillante"
      },
      stylistRecipe: "1. Base carré long dégradé aux pointes.\n2. Balayage airtouch caramel avec patine 8.23.\n3. Application soin réparateur plex.",
      recommendationReason: "Un style tendance qui encadre le visage avec douceur et apporte de la lumière naturelle."
    });
  }
});

async function startServer() {
  // Vite integration in development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[HairVision IA] Serveur démarré sur http://localhost:${PORT}`);
  });
}

startServer();
