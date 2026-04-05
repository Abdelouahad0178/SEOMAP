import Anthropic from "@anthropic-ai/sdk";
import type { AuditData, InstagramPost } from "../types";

function getClient() {
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;
  if (!apiKey) throw new Error("Clé API Anthropic manquante");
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
      content: `Tu es un expert en SEO local et marketing digital pour les commerces à Agadir, Maroc.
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

Les issues doivent être réalistes pour un commerce à Agadir.
La description GMB doit être professionnelle et optimisée en français.
Retourne UNIQUEMENT le JSON, sans markdown ni explication.`
    }],
  });

  const content = message.content[0];
  if (content.type !== "text") throw new Error("Réponse inattendue");
  return JSON.parse(content.text) as AuditData;
}

export async function generateContent(
  businessName: string,
  businessType: string
): Promise<InstagramPost[]> {
  const client = getClient();

  const message = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 8000,
    messages: [{
      role: "user",
      content: `Tu es un expert en social media pour les commerces locaux à Agadir, Maroc.
Génère exactement 30 posts Instagram pour ce commerce :

Commerce : "${businessName}"
Type : ${businessType}
Ville : Agadir, Maroc

RÈGLES IMPÉRATIVES :
1. Mélange Darija marocaine et français naturellement
2. Référence des lieux d'Agadir : Souk El Had, Plage d'Agadir, Marina Agadir, Talborjt, Hay Mohammadi
3. 5 types : promotional, educational, engagement, behind_scenes, seasonal
4. Hashtags mix : #Agadir #CommerceAgadir + sectoriels
5. Tonalité chaleureuse et authentique
6. Emojis adaptés

Retourne un JSON :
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

Génère les 30 posts. Retourne UNIQUEMENT le JSON.`
    }],
  });

  const content = message.content[0];
  if (content.type !== "text") throw new Error("Réponse inattendue");
  const jsonText = content.text.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
  return JSON.parse(jsonText).posts as InstagramPost[];
}
