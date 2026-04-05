import { useState } from "react";
import {
  TrendingUp, MapPin, Instagram, Search, AlertCircle,
  CheckCircle, ChevronDown, ChevronUp, Copy, Check,
  ArrowRight, Zap, Star
} from "lucide-react";
import type { AppPage, AuditData, BusinessForm } from "../types";

interface ScoreRingProps {
  score: number;
  size?: number;
  label: string;
  color: string;
}

function ScoreRing({ score, size = 100, label, color }: ScoreRingProps) {
  const radius = (size - 16) / 2;
  const circumference = 2 * Math.PI * radius;
  const dash = (score / 100) * circumference;

  const getColor = () => {
    if (score >= 70) return "#22c55e";
    if (score >= 40) return "#f59e0b";
    return "#ef4444";
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#e5e7eb" strokeWidth={8} />
          <circle
            cx={size / 2} cy={size / 2} r={radius}
            fill="none"
            stroke={getColor()}
            strokeWidth={8}
            strokeDasharray={`${dash} ${circumference}`}
            strokeLinecap="round"
            className="transition-all duration-1000"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xl font-black" style={{ color: getColor() }}>{score}</span>
        </div>
      </div>
      <span className="text-xs text-gray-500 font-medium text-center">{label}</span>
    </div>
  );
}

interface AuditResultsProps {
  business: BusinessForm;
  auditData: AuditData;
  navigate: (p: AppPage) => void;
}

export default function AuditResults({ business, auditData, navigate }: AuditResultsProps) {
  const [expandedIssue, setExpandedIssue] = useState<number | null>(null);
  const [copiedGmb, setCopiedGmb] = useState(false);

  const copyGmb = () => {
    navigator.clipboard.writeText(auditData.gmbOptimization.description);
    setCopiedGmb(true);
    setTimeout(() => setCopiedGmb(false), 2000);
  };

  const overallColor = auditData.overallScore >= 70 ? "text-green-600" : auditData.overallScore >= 40 ? "text-amber-500" : "text-red-500";
  const overallBg = auditData.overallScore >= 70 ? "bg-green-50 border-green-200" : auditData.overallScore >= 40 ? "bg-amber-50 border-amber-200" : "bg-red-50 border-red-200";

  return (
    <div className="min-h-screen bg-gray-50 pb-16">
      {/* Header */}
      <div className="bg-gradient-to-r from-ocean-700 to-ocean-500 text-white py-10">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-black mb-1">{business.businessName}</h1>
              <p className="text-white/70 text-sm">{business.businessType} · {business.address || "Agadir, Maroc"}</p>
            </div>
            <div className={`flex items-center gap-3 px-5 py-3 rounded-2xl border ${overallBg} backdrop-blur-sm`}>
              <div className="text-3xl font-black text-gray-900">{auditData.overallScore}</div>
              <div>
                <div className="text-xs font-semibold text-gray-700">Score Global</div>
                <div className={`text-xs font-bold ${overallColor}`}>
                  {auditData.overallScore >= 70 ? "Bon" : auditData.overallScore >= 40 ? "Moyen" : "Faible"}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 -mt-4">
        {/* Score cards */}
        <div className="card mb-6 grid grid-cols-3 gap-4">
          <div className="flex flex-col items-center gap-1 text-center">
            <MapPin size={18} className="text-primary-500" />
            <ScoreRing score={auditData.gmbScore} size={80} label="Google My Business" color="primary" />
          </div>
          <div className="flex flex-col items-center gap-1 text-center">
            <Instagram size={18} className="text-purple-500" />
            <ScoreRing score={auditData.socialScore} size={80} label="Réseaux sociaux" color="purple" />
          </div>
          <div className="flex flex-col items-center gap-1 text-center">
            <Search size={18} className="text-blue-500" />
            <ScoreRing score={auditData.seoScore} size={80} label="SEO Local" color="blue" />
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Issues */}
            <div className="card">
              <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
                <AlertCircle size={18} className="text-amber-500" />
                Problèmes détectés ({auditData.issues.length})
              </h2>
              <div className="space-y-3">
                {auditData.issues.map((issue, i) => (
                  <div key={i} className="border border-gray-100 rounded-xl overflow-hidden">
                    <button
                      onClick={() => setExpandedIssue(expandedIssue === i ? null : i)}
                      className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <span className={`badge-${issue.severity}`}>
                          {issue.severity === "high" ? "Critique" : issue.severity === "medium" ? "Moyen" : "Faible"}
                        </span>
                        <span className="font-medium text-sm text-left">{issue.title}</span>
                      </div>
                      {expandedIssue === i ? <ChevronUp size={16} className="text-gray-400 flex-shrink-0" /> : <ChevronDown size={16} className="text-gray-400 flex-shrink-0" />}
                    </button>
                    {expandedIssue === i && (
                      <div className="px-4 pb-4 border-t border-gray-100">
                        <p className="text-gray-600 text-sm mt-3 mb-3">{issue.description}</p>
                        <div className="flex items-start gap-2 bg-primary-50 rounded-lg p-3">
                          <ArrowRight size={14} className="text-primary-500 mt-0.5 flex-shrink-0" />
                          <p className="text-primary-700 text-xs font-medium">{issue.action}</p>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* GMB Optimization */}
            <div className="card">
              <h2 className="font-bold text-lg mb-1 flex items-center gap-2">
                <MapPin size={18} className="text-primary-500" />
                Description Google My Business optimisée
              </h2>
              <p className="text-gray-400 text-xs mb-4">Copiez et collez dans votre fiche Google</p>

              <div className="bg-gray-50 rounded-xl p-4 mb-4">
                <p className="text-gray-800 text-sm leading-relaxed whitespace-pre-wrap">
                  {auditData.gmbOptimization.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {auditData.gmbOptimization.keywords.map((kw) => (
                  <span key={kw} className="bg-blue-50 text-blue-700 text-xs px-2.5 py-1 rounded-full font-medium">
                    {kw}
                  </span>
                ))}
              </div>

              <button
                onClick={copyGmb}
                className={`flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg transition-all ${
                  copiedGmb ? "bg-green-100 text-green-700" : "bg-primary-50 text-primary-600 hover:bg-primary-100"
                }`}
              >
                {copiedGmb ? <Check size={14} /> : <Copy size={14} />}
                {copiedGmb ? "Copié!" : "Copier la description"}
              </button>
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-6">
            {/* Quick wins */}
            <div className="card">
              <h2 className="font-bold text-base mb-4 flex items-center gap-2">
                <Zap size={16} className="text-amber-500" />
                Actions rapides
              </h2>
              <ul className="space-y-2">
                {auditData.quickWins.map((win, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <span className="w-5 h-5 bg-amber-100 text-amber-700 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span className="text-gray-700">{win}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Strengths */}
            {auditData.strengths.length > 0 && (
              <div className="card">
                <h2 className="font-bold text-base mb-4 flex items-center gap-2">
                  <Star size={16} className="text-green-500" />
                  Points forts
                </h2>
                <ul className="space-y-2">
                  {auditData.strengths.map((s, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                      <CheckCircle size={14} className="text-green-500 flex-shrink-0 mt-0.5" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* CTA */}
            <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl p-5 text-white text-center">
              <Instagram size={28} className="mx-auto mb-2 opacity-80" />
              <h3 className="font-bold mb-1">Vos 30 posts Instagram</h3>
              <p className="text-white/70 text-xs mb-4">En Darija/Français, prêts à publier</p>
              <button
                onClick={() => navigate("content")}
                className="w-full bg-white text-primary-600 font-semibold text-sm py-2.5 rounded-xl hover:bg-gray-50 transition-colors flex items-center justify-center gap-1.5"
              >
                Voir le calendrier
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
