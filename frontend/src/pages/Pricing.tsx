import { Check, Zap, Crown, Sparkles, ArrowRight } from "lucide-react";
import type { AppPage } from "../types";

const PLANS = [
  {
    name: "Gratuit",
    price: "0",
    period: "pour toujours",
    description: "Découvrez la puissance de l'IA",
    icon: <Sparkles size={22} className="text-gray-500" />,
    color: "border-gray-200",
    buttonClass: "btn-secondary",
    buttonText: "Commencer gratuitement",
    features: [
      { text: "1 audit SEO par mois", included: true },
      { text: "Score SEO + GMB", included: true },
      { text: "3 posts Instagram générés", included: true },
      { text: "Recommandations de base", included: true },
      { text: "30 posts/mois", included: false },
      { text: "Export des posts", included: false },
      { text: "Optimisation GMB complète", included: false },
      { text: "Support prioritaire", included: false },
    ],
  },
  {
    name: "Pro",
    price: "199",
    period: "MAD / mois",
    description: "Pour le commerçant sérieux",
    icon: <Zap size={22} className="text-primary-500" />,
    color: "border-primary-400 ring-2 ring-primary-400",
    badge: "Le plus populaire",
    buttonClass: "btn-primary",
    buttonText: "Démarrer Pro",
    features: [
      { text: "Audits illimités", included: true },
      { text: "Score SEO + GMB détaillé", included: true },
      { text: "30 posts Instagram/mois", included: true },
      { text: "Posts en Darija/Français", included: true },
      { text: "Export .txt de tous les posts", included: true },
      { text: "Optimisation GMB complète", included: true },
      { text: "Calendrier de publication", included: true },
      { text: "Support prioritaire", included: false },
    ],
  },
  {
    name: "Business",
    price: "399",
    period: "MAD / mois",
    description: "Multi-commerces & agences",
    icon: <Crown size={22} className="text-amber-500" />,
    color: "border-amber-300",
    buttonClass: "bg-amber-500 hover:bg-amber-600 text-white font-semibold px-6 py-3 rounded-xl transition-all shadow-md hover:shadow-lg active:scale-95",
    buttonText: "Démarrer Business",
    features: [
      { text: "Audits illimités", included: true },
      { text: "Score SEO + GMB détaillé", included: true },
      { text: "60 posts Instagram/mois", included: true },
      { text: "Posts en Darija/Français/Anglais", included: true },
      { text: "Export multi-formats", included: true },
      { text: "Optimisation GMB complète", included: true },
      { text: "3 commerces inclus", included: true },
      { text: "Support WhatsApp prioritaire", included: true },
    ],
  },
];

const FAQ = [
  {
    q: "Est-ce que ça fonctionne pour tous types de commerces?",
    a: "Oui! SEOMAP est optimisé pour tous les commerces locaux d'Agadir: restaurants, boutiques, salons, pharmacies, garages, et bien plus.",
  },
  {
    q: "Les posts sont-ils vraiment en Darija?",
    a: "Absolument! Notre IA génère des posts qui mélangent naturellement le Darija marocain et le français, avec des références culturelles locales à Agadir.",
  },
  {
    q: "Comment annuler mon abonnement?",
    a: "Vous pouvez annuler à tout moment depuis votre espace client, sans frais cachés. L'accès reste actif jusqu'à la fin de la période payée.",
  },
  {
    q: "Puis-je tester avant de m'abonner?",
    a: "Oui! Le plan gratuit vous permet de faire 1 audit complet et de voir 3 posts générés. Aucune carte bancaire requise.",
  },
];

interface PricingProps {
  navigate: (p: AppPage) => void;
}

export default function Pricing({ navigate }: PricingProps) {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-ocean-700 to-ocean-500 text-white py-16 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h1 className="text-3xl font-black mb-3">Tarifs simples et transparents</h1>
          <p className="text-white/70">
            Investissez dans votre visibilité locale. Résultats garantis ou remboursé.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 -mt-6">
        {/* Plans */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`bg-white rounded-2xl border-2 ${plan.color} p-6 flex flex-col relative shadow-sm hover:shadow-md transition-shadow`}
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-primary-500 text-white text-xs font-bold px-4 py-1 rounded-full whitespace-nowrap">
                    {plan.badge}
                  </span>
                </div>
              )}

              <div className="flex items-center gap-2 mb-4 mt-2">
                <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center">
                  {plan.icon}
                </div>
                <div>
                  <div className="font-bold text-gray-900">{plan.name}</div>
                  <div className="text-xs text-gray-400">{plan.description}</div>
                </div>
              </div>

              <div className="mb-6">
                <span className="text-4xl font-black text-gray-900">{plan.price}</span>
                <span className="text-gray-500 text-sm ml-1">{plan.period}</span>
              </div>

              <ul className="space-y-2.5 flex-1 mb-6">
                {plan.features.map((f, i) => (
                  <li key={i} className={`flex items-center gap-2 text-sm ${f.included ? "text-gray-700" : "text-gray-300 line-through"}`}>
                    <Check size={14} className={f.included ? "text-green-500 flex-shrink-0" : "text-gray-200 flex-shrink-0"} />
                    {f.text}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => navigate("landing")}
                className={`w-full ${plan.buttonClass} flex items-center justify-center gap-2`}
              >
                {plan.buttonText}
                <ArrowRight size={14} />
              </button>
            </div>
          ))}
        </div>

        {/* Trust badges */}
        <div className="card mb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { emoji: "🔒", label: "Paiement sécurisé", sub: "SSL + CMI" },
              { emoji: "↩️", label: "Satisfait ou remboursé", sub: "30 jours" },
              { emoji: "🇲🇦", label: "Fait pour le Maroc", sub: "Darija inclus" },
              { emoji: "⚡", label: "Résultats immédiats", sub: "Moins de 60 sec" },
            ].map(({ emoji, label, sub }) => (
              <div key={label}>
                <div className="text-3xl mb-1">{emoji}</div>
                <div className="text-sm font-semibold text-gray-800">{label}</div>
                <div className="text-xs text-gray-400">{sub}</div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-black text-center mb-8">Questions fréquentes</h2>
          <div className="space-y-4">
            {FAQ.map(({ q, a }) => (
              <div key={q} className="card">
                <h3 className="font-semibold text-sm mb-2">{q}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
