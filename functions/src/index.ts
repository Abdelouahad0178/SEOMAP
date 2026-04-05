import * as functions from "firebase-functions";
import express, { Request, Response } from "express";
import cors from "cors";
import Anthropic from "@anthropic-ai/sdk";

const app = express();
app.use(cors({ origin: true }));
app.use(express.json());

function getClient() {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    throw new Error("ANTHROPIC_API_KEY non configurée — ajoutez-la dans functions/.env");
  }
  return new Anthropic({ apiKey });
}

// ── POST /api/audit ──────────────────────────────────────────────────────────
app.post("/api/audit", async (req: Request, res: Response) => {
  const { businessName, businessType, address } = req.body as {
    businessName: string;
    businessType: string;
    address?: string;
  };

  if (!businessName || !businessType) {
    res.status(400).json({ error: "businessName et businessType sont requis" });
    return;
  }

  try {
    const client = getClient();
    const prompt = `Tu es un expert en SEO local et marketing digital pour les commerces à Agadir, Maroc.
Analyse le commerce suivant et génère un rapport d'audit complet :

Commerce : ${businessName}
Type : ${businessType}
Adresse : ${address || "Agadir, Maroc"}

Génère un rapport JSON structuré avec exactement ce format (scores entre 0-100) :
{
  "overallScore": number,
  "gmbScore": number,
  "socialScore": number,
  "seoScore": number,
  "issues": [
    { "severity": "high"|"medium"|"low", "title": string, "description": string, "action": string }
  ],
  "strengths": [string],
  "gmbOptimization": {
    "title": string,
    "description": string,
    "categories": [string],
    "keywords": [string],
    "attributes": [string]
  },
  "quickWins": [string]
}

Les issues doivent être réalistes pour un commerce à Agadir (fiche Google Maps incomplète, absence sur réseaux sociaux, etc.)
La description GMB doit être professionnelle et optimisée en français pour Google My Business.
Retourne UNIQUEMENT le JSON, sans markdown ni explication.`;

    const message = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 2000,
      messages: [{ role: "user", content: prompt }],
    });

    const content = message.content[0];
    if (content.type !== "text") throw new Error("Type de réponse inattendu");

    const auditData = JSON.parse(content.text);
    res.json({ success: true, data: auditData });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Erreur inconnue";
    console.error("Audit error:", msg);
    res.status(500).json({ error: msg });
  }
});

// ── POST /api/content/generate ───────────────────────────────────────────────
app.post("/api/content/generate", async (req: Request, res: Response) => {
  const { businessName, businessType } = req.body as {
    businessName: string;
    businessType: string;
  };

  if (!businessName || !businessType) {
    res.status(400).json({ error: "businessName et businessType sont requis" });
    return;
  }

  try {
    const client = getClient();
    const prompt = `Tu es un expert en social media pour les commerces locaux à Agadir, Maroc.
Génère exactement 30 posts Instagram pour ce commerce :

Commerce : "${businessName}"
Type : ${businessType}
Ville : Agadir, Maroc

RÈGLES IMPÉRATIVES :
1. Mélange Darija marocaine et français naturellement (ex: "Aji chouf" / "Venez découvrir")
2. Référence des lieux d'Agadir : Souk El Had, Plage d'Agadir, Marina Agadir, Talborjt, Hay Mohammadi, Avenue Hassan II
3. 5 types de posts à varier : promotional, educational, engagement, behind_scenes, seasonal
4. Hashtags mix : locaux (#Agadir #CommerceAgadir) + sectoriels + tendances
5. Tonalité chaleureuse et authentique
6. Emojis adaptés

Retourne un JSON avec exactement ce format :
{
  "posts": [
    {
      "day": 1,
      "date": "Lundi",
      "type": "promotional",
      "caption": "texte du post",
      "hashtags": ["#Agadir", "#tag2", "#tag3", "#tag4", "#tag5"],
      "emoji": "🌟",
      "bestTime": "18:00"
    }
  ]
}

Génère les 30 posts. Retourne UNIQUEMENT le JSON.`;

    const message = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 8000,
      messages: [{ role: "user", content: prompt }],
    });

    const content = message.content[0];
    if (content.type !== "text") throw new Error("Type de réponse inattendu");

    const jsonText = content.text.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
    const result = JSON.parse(jsonText);
    res.json({ success: true, data: result.posts });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Erreur inconnue";
    console.error("Content error:", msg);
    res.status(500).json({ error: msg });
  }
});

app.get("/api/health", (_req: Request, res: Response) => {
  res.json({ status: "ok", version: "1.0.0" });
});

export const api = functions.https.onRequest(app);
