import { useState } from "react";
import { Search, Star, TrendingUp, Instagram, MapPin, CheckCircle, ArrowRight, Sparkles } from "lucide-react";
import type { AppPage, BusinessForm } from "../types";

const BUSINESS_TYPES = [
  "Restaurant / Café",
  "Boutique de vêtements",
  "Salon de coiffure / Beauté",
  "Pharmacie",
  "Épicerie / Superette",
  "Boulangerie / Pâtisserie",
  "Pressing / Laverie",
  "Électronique / Téléphones",
  "Bijouterie",
  "Opticien",
  "Médecin / Clinique",
  "Garage / Auto",
  "Agence immobilière",
  "Autre",
];

const TESTIMONIALS = [
  {
    name: "Hassan B.",
    business: "Restaurant Chez Hassan, Talborjt",
    text: "Ma fiche Google était vide depuis 2 ans. Avec SEOMAP, j'ai eu +40% de clients en 3 semaines!",
    stars: 5,
  },
  {
    name: "Fatima O.",
    business: "Boutique Moda, Secteur Touristique",
    text: "Les posts Instagram en Darija ont vraiment touché mes clients locaux. C'est exactement ce qu'il fallait!",
    stars: 5,
  },
  {
    name: "Youssef A.",
    business: "Café Atlas, Marina Agadir",
    text: "Simple à utiliser. En 10 minutes j'avais mon audit complet et 30 posts prêts à publier.",
    stars: 5,
  },
];

interface LandingProps {
  business: BusinessForm;
  setBusiness: (b: BusinessForm) => void;
  navigate: (p: AppPage) => void;
}

export default function Landing({ business, setBusiness, navigate }: LandingProps) {
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!business.businessName.trim()) {
      setError("Entrez le nom de votre commerce");
      return;
    }
    if (!business.businessType) {
      setError("Sélectionnez le type de commerce");
      return;
    }
    setError("");
    navigate("loading");
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-ocean-700 via-ocean-500 to-primary-500 text-white">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }} />
        </div>

        {/* Floating decorations */}
        <div className="absolute top-20 right-10 w-64 h-64 bg-primary-500/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-10 left-10 w-48 h-48 bg-sand-300/20 rounded-full blur-2xl animate-pulse-slow" />

        <div className="relative max-w-6xl mx-auto px-4 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Text */}
            <div>
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 text-sm mb-6">
                <Sparkles size={14} className="text-sand-300" />
                <span>Propulsé par Intelligence Artificielle</span>
              </div>

              <h1 className="text-4xl lg:text-5xl font-black leading-tight mb-4">
                Boostez votre
                <br />
                <span className="text-sand-300">visibilité à Agadir</span>
                <br />
                avec l'IA
              </h1>

              <p className="text-lg text-white/80 mb-8 leading-relaxed">
                Audit SEO instantané, optimisation Google My Business et{" "}
                <strong className="text-white">30 jours de posts Instagram</strong> en
                Darija/Français — personnalisés pour votre commerce.
              </p>

              <div className="flex flex-wrap gap-3 mb-8">
                {[
                  "Audit en 60 secondes",
                  "Posts en Darija",
                  "GMB optimisé",
                ].map((f) => (
                  <div key={f} className="flex items-center gap-1.5 text-sm text-white/90">
                    <CheckCircle size={14} className="text-sand-300 flex-shrink-0" />
                    {f}
                  </div>
                ))}
              </div>

              {/* Stats */}
              <div className="flex gap-8">
                {[
                  { value: "+500", label: "Commerces audités" },
                  { value: "30j", label: "Contenu généré" },
                  { value: "4.9★", label: "Note moyenne" },
                ].map(({ value, label }) => (
                  <div key={label}>
                    <div className="text-2xl font-black text-sand-300">{value}</div>
                    <div className="text-xs text-white/60">{label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Form */}
            <div className="bg-white rounded-3xl p-8 shadow-2xl text-gray-900">
              <h2 className="text-xl font-bold mb-1">Analyser mon commerce</h2>
              <p className="text-gray-500 text-sm mb-6">Résultat en moins de 60 secondes</p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Nom du commerce *
                  </label>
                  <div className="relative">
                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Ex: Restaurant Chez Ahmed"
                      value={business.businessName}
                      onChange={(e) => setBusiness({ ...business, businessName: e.target.value })}
                      className="w-full pl-9 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Type de commerce *
                  </label>
                  <select
                    value={business.businessType}
                    onChange={(e) => setBusiness({ ...business, businessType: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent text-sm bg-white"
                  >
                    <option value="">Sélectionner le type...</option>
                    {BUSINESS_TYPES.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Adresse (optionnel)
                  </label>
                  <div className="relative">
                    <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Ex: Souk El Had, Agadir"
                      value={business.address}
                      onChange={(e) => setBusiness({ ...business, address: e.target.value })}
                      className="w-full pl-9 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent text-sm"
                    />
                  </div>
                </div>

                {error && (
                  <p className="text-red-500 text-sm flex items-center gap-1">
                    <span>⚠️</span> {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full btn-primary flex items-center justify-center gap-2 text-base py-4"
                >
                  <Search size={18} />
                  Lancer l'audit gratuit
                  <ArrowRight size={16} />
                </button>

                <p className="text-center text-xs text-gray-400">
                  Gratuit • Aucune carte requise • Résultat immédiat
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-black mb-3">Comment ça marche?</h2>
            <p className="text-gray-500">3 étapes pour dominer votre quartier sur Google</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Search size={28} className="text-primary-500" />,
                step: "01",
                title: "Audit instantané",
                desc: "Notre IA analyse votre présence en ligne: fiche Google, réseaux sociaux, avis clients et positionnement local.",
                color: "bg-primary-50",
              },
              {
                icon: <TrendingUp size={28} className="text-ocean-500" />,
                step: "02",
                title: "Recommandations SEO",
                desc: "Recevez un plan d'action priorisé pour améliorer votre score Google My Business et remonter dans les recherches locales.",
                color: "bg-blue-50",
              },
              {
                icon: <Instagram size={28} className="text-purple-500" />,
                step: "03",
                title: "Contenu 30 jours",
                desc: "30 posts Instagram en Darija/Français générés automatiquement, avec hashtags Agadir et horaires optimaux.",
                color: "bg-purple-50",
              },
            ].map(({ icon, step, title, desc, color }) => (
              <div key={step} className="relative group">
                <div className={`${color} rounded-2xl p-6 h-full hover:shadow-lg transition-shadow`}>
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                      {icon}
                    </div>
                    <span className="text-4xl font-black text-gray-100">{step}</span>
                  </div>
                  <h3 className="font-bold text-lg mb-2">{title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-black mb-3">Ils ont boosté leur commerce</h2>
            <p className="text-gray-500">Des commerçants d'Agadir nous font confiance</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="card hover:shadow-md transition-shadow">
                <div className="flex mb-3">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <Star key={i} size={14} className="text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-gray-700 text-sm leading-relaxed mb-4">"{t.text}"</p>
                <div>
                  <div className="font-semibold text-sm">{t.name}</div>
                  <div className="text-gray-400 text-xs">{t.business}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-primary-500 to-primary-600 text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-3xl font-black mb-4">Prêt à dominer Agadir?</h2>
          <p className="text-white/80 mb-8">Rejoignez 500+ commerçants qui ont boosté leur visibilité</p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="btn-secondary bg-white text-primary-500 border-white hover:bg-gray-50"
          >
            Commencer l'audit gratuit
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-10">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="w-6 h-6 bg-primary-500 rounded flex items-center justify-center">
              <MapPin size={12} className="text-white" strokeWidth={3} />
            </div>
            <span className="font-bold text-white">SEOMAP Agadir</span>
          </div>
          <p className="text-sm">© 2025 SEOMAP · Conçu pour les commerçants d'Agadir 🇲🇦</p>
        </div>
      </footer>
    </div>
  );
}
