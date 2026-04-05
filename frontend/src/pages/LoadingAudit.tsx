import { useEffect, useState } from "react";
import { runAudit, generateContent } from "../lib/api";
import type { AppPage, AuditData, BusinessForm, InstagramPost } from "../types";

const STEPS = [
  { label: "Recherche du commerce sur Google...", duration: 1500 },
  { label: "Analyse de la fiche Google My Business...", duration: 2000 },
  { label: "Vérification des réseaux sociaux...", duration: 1500 },
  { label: "Calcul du score SEO local...", duration: 1500 },
  { label: "Génération des recommandations IA...", duration: 2000 },
  { label: "Préparation du rapport final...", duration: 1000 },
];

interface LoadingAuditProps {
  business: BusinessForm;
  setAuditData: (d: AuditData) => void;
  setPosts: (p: InstagramPost[]) => void;
  navigate: (p: AppPage) => void;
}

export default function LoadingAudit({ business, setAuditData, setPosts, navigate }: LoadingAuditProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    let stepIndex = 0;
    const totalDuration = STEPS.reduce((sum, s) => sum + s.duration, 0);
    let elapsed = 0;

    const interval = setInterval(() => {
      elapsed += 100;
      setProgress(Math.min((elapsed / totalDuration) * 100, 95));

      let acc = 0;
      for (let i = 0; i < STEPS.length; i++) {
        acc += STEPS[i].duration;
        if (elapsed <= acc) {
          if (i !== stepIndex) {
            stepIndex = i;
            setCurrentStep(i);
          }
          break;
        }
      }
    }, 100);

    // Run both API calls in parallel
    Promise.all([
      runAudit(business.businessName, business.businessType, business.address),
      generateContent(business.businessName, business.businessType),
    ])
      .then(([audit, posts]) => {
        clearInterval(interval);
        setProgress(100);
        setCurrentStep(STEPS.length - 1);
        setAuditData(audit);
        setPosts(posts);
        setDone(true);
        setTimeout(() => navigate("audit"), 600);
      })
      .catch((err) => {
        clearInterval(interval);
        setError(err?.response?.data?.error || err.message || "Une erreur est survenue");
      });

    return () => clearInterval(interval);
  }, []);

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="max-w-md w-full text-center">
          <div className="text-5xl mb-4">⚠️</div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Erreur d'analyse</h2>
          <p className="text-gray-500 text-sm mb-6">{error}</p>
          <p className="text-xs text-gray-400 mb-6 bg-gray-50 rounded-lg p-3">
            Vérifiez que votre clé API Anthropic est bien configurée dans{" "}
            <code className="text-primary-500">frontend/.env</code>
          </p>
          <button
            onClick={() => navigate("landing")}
            className="btn-primary"
          >
            Retour à l'accueil
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-ocean-700 via-ocean-500 to-primary-500 p-4">
      <div className="max-w-md w-full text-center text-white">
        {/* Animated logo */}
        <div className="relative w-24 h-24 mx-auto mb-8">
          <div className="absolute inset-0 rounded-full border-4 border-white/20" />
          <div
            className="absolute inset-0 rounded-full border-4 border-transparent border-t-white transition-all duration-300"
            style={{ transform: `rotate(${(progress / 100) * 360}deg)` }}
          />
          <div className="absolute inset-3 bg-white/10 rounded-full flex items-center justify-center">
            <span className="text-2xl font-black">{Math.round(progress)}%</span>
          </div>
        </div>

        {/* Wave bars */}
        <div className="flex items-center justify-center gap-1 mb-8">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="wave-bar w-1.5 h-6 bg-white/60 rounded-full"
              style={{ animationDelay: `${i * 0.1}s` }}
            />
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-2">
          {done ? "Analyse terminée! 🎉" : "Analyse en cours..."}
        </h2>
        <p className="text-white/70 text-sm mb-8">
          {business.businessName} · {business.businessType}
        </p>

        {/* Steps */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-left space-y-2">
          {STEPS.map((step, i) => (
            <div key={i} className={`flex items-center gap-3 transition-all duration-300 ${
              i < currentStep ? "opacity-40" : i === currentStep ? "opacity-100" : "opacity-20"
            }`}>
              <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 text-xs ${
                i < currentStep
                  ? "bg-green-400 text-white"
                  : i === currentStep
                  ? "bg-white text-primary-500 animate-pulse"
                  : "bg-white/20"
              }`}>
                {i < currentStep ? "✓" : i === currentStep ? "→" : ""}
              </div>
              <span className="text-sm">{step.label}</span>
            </div>
          ))}
        </div>

        {/* Progress bar */}
        <div className="mt-6 bg-white/20 rounded-full h-2 overflow-hidden">
          <div
            className="h-full bg-white rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
