import Anthropic from "@anthropic-ai/sdk";
import type { AuditData, InstagramPost } from "../types";

const DAYS_FR = ["Lundi","Mardi","Mercredi","Jeudi","Vendredi","Samedi","Dimanche"];

function getClient() {
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;
  if (!apiKey) throw new Error("Clé API Anthropic manquante dans frontend/.env");
  return new Anthropic({ apiKey, dangerouslyAllowBrowser: true });
}

export async function runAudit(
  businessName: string,
  businessType: string,
  address?: string
): Promise<AuditData> {
  const client = getClient();

  const message = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 2000,
    messages: [{
      role: "user",
      content: `Tu es un expert en SEO local pour les commerces à Agadir, Maroc.
Analyse ce commerce et génère un rapport d'audit :

Commerce : ${businessName}
Type : ${businessType}
Adresse : ${address || "Agadir, Maroc"}

Retourne UNIQUEMENT ce JSON (scores 0-100) :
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
}`,
    }],
  });

  const content = message.content[0];
  if (content.type !== "text") throw new Error("Réponse inattendue");
  const clean = content.text.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
  return JSON.parse(clean) as AuditData;
}

async function generateBatch(
  client: Anthropic,
  businessName: string,
  businessType: string,
  startDay: number,
  endDay: number
): Promise<InstagramPost[]> {
  const message = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 8000,
    messages: [{
      role: "user",
      content: `Expert social media pour commerces à Agadir, Maroc.
Génère exactement ${endDay - startDay + 1} posts Instagram (jours ${startDay} à ${endDay}) pour :

Commerce : "${businessName}" — ${businessType} — Agadir

RÈGLES :
- Mélange Darija et français naturellement
- Référence lieux Agadir (Souk El Had, Plage d'Agadir, Marina, Talborjt...)
- Types variés : promotional, educational, engagement, behind_scenes, seasonal
- Hashtags : #Agadir #CommerceAgadir + sectoriels (5 hashtags max par post)
- Emojis, tonalité chaleureuse

JSON uniquement :
{
  "posts": [
    {
      "day": ${startDay},
      "date": "${DAYS_FR[(startDay - 1) % 7]}",
      "type": "promotional",
      "caption": "texte court du post (max 3 lignes)",
      "hashtags": ["#Agadir","#tag2","#tag3","#tag4","#tag5"],
      "emoji": "🌟",
      "bestTime": "18:00"
    }
  ]
}`,
    }],
  });

  const content = message.content[0];
  if (content.type !== "text") throw new Error("Réponse inattendue");
  const clean = content.text.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
  return JSON.parse(clean).posts as InstagramPost[];
}

export async function generateContent(
  businessName: string,
  businessType: string
): Promise<InstagramPost[]> {
  const client = getClient();

  // Deux lots séquentiels pour éviter la troncature JSON
  const [batch1, batch2] = await Promise.all([
    generateBatch(client, businessName, businessType, 1, 15),
    generateBatch(client, businessName, businessType, 16, 30),
  ]);

  return [...batch1, ...batch2];
}
