import { Router, Request, Response } from "express";
import Anthropic from "@anthropic-ai/sdk";

const router = Router();
const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

interface AuditRequest {
  businessName: string;
  businessType: string;
  address?: string;
}

router.post("/", async (req: Request, res: Response) => {
  const { businessName, businessType, address } = req.body as AuditRequest;

  if (!businessName || !businessType) {
    res.status(400).json({ error: "businessName and businessType are required" });
    return;
  }

  try {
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

Les issues doivent être réalistes pour un commerce à Agadir (fiche Google Maps incomplète, absence sur les réseaux sociaux, etc.)
Le gmbOptimization doit être une description optimisée professionnelle en français pour Google My Business.
Retourne UNIQUEMENT le JSON, sans markdown ni explication.`;

    const message = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 2000,
      messages: [{ role: "user", content: prompt }],
    });

    const content = message.content[0];
    if (content.type !== "text") {
      throw new Error("Unexpected response type");
    }

    const auditData = JSON.parse(content.text);
    res.json({ success: true, data: auditData });
  } catch (error) {
    console.error("Audit error:", error);
    res.status(500).json({ error: "Erreur lors de l'analyse. Vérifiez votre clé API." });
  }
});

export default router;
