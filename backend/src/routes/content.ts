import { Router, Request, Response } from "express";
import Anthropic from "@anthropic-ai/sdk";

const router = Router();
const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

interface ContentRequest {
  businessName: string;
  businessType: string;
}

interface InstagramPost {
  day: number;
  date: string;
  type: "promotional" | "educational" | "engagement" | "behind_scenes" | "seasonal";
  caption: string;
  hashtags: string[];
  emoji: string;
  bestTime: string;
}

router.post("/generate", async (req: Request, res: Response) => {
  const { businessName, businessType } = req.body as ContentRequest;

  if (!businessName || !businessType) {
    res.status(400).json({ error: "businessName and businessType are required" });
    return;
  }

  try {
    const prompt = `Tu es un expert en social media pour les commerces locaux à Agadir, Maroc.
Génère exactement 30 posts Instagram pour ce commerce :

Commerce : "${businessName}"
Type : ${businessType}
Ville : Agadir, Maroc

RÈGLES IMPÉRATIVES :
1. Mélange Darija marocaine et français naturellement (ex: "Aji chouf" / "Venez découvrir")
2. Référence des lieux d'Agadir : Souk El Had, Plage d'Agadir, Marina Agadir, Talborjt, Hay Mohammadi, Avenue Hassan II, Secteur Touristique
3. 5 types de posts à varier : promotional, educational, engagement, behind_scenes, seasonal
4. Hashtags mix : locaux (#Agadir #CommerceAgadir #AAgadir) + sectoriels + tendances
5. Tonalité chaleureuse et authentique, proche des habitants d'Agadir
6. Emojis adaptés à chaque post

Exemples de style Darija souhaité :
- "Aji t'chouf les nouveautés! 🔥 Fi ${businessName}, kayna dima chi jdid li ghadi yjib lik l'smile!"
- "Weekend f Agadir = tajine + shopping! Hna ntsantaw bik 💫"
- "Promotion spéciale pour les habitants d'Agadir 🏖️ N'oublie pas de passer!"

Retourne un JSON avec exactement ce format :
{
  "posts": [
    {
      "day": 1,
      "date": "Lundi",
      "type": "promotional",
      "caption": "texte du post en Darija/Français",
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
    if (content.type !== "text") {
      throw new Error("Unexpected response type");
    }

    const jsonText = content.text.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
    const posts: { posts: InstagramPost[] } = JSON.parse(jsonText);
    res.json({ success: true, data: posts.posts });
  } catch (error) {
    console.error("Content generation error:", error);
    res.status(500).json({ error: "Erreur lors de la génération du contenu." });
  }
});

export default router;
