import { MapPin, Zap } from "lucide-react";
import type { AppPage } from "../types";

interface NavbarProps {
  page: AppPage;
  navigate: (p: AppPage) => void;
}

export default function Navbar({ page, navigate }: NavbarProps) {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <button
          onClick={() => navigate("landing")}
          className="flex items-center gap-2 font-black text-xl tracking-tight"
        >
          <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
            <MapPin size={16} className="text-white" strokeWidth={3} />
          </div>
          <span className="gradient-text">SEOMAP</span>
          <span className="text-gray-400 font-normal text-sm ml-1">Agadir</span>
        </button>

        <div className="hidden sm:flex items-center gap-1">
          {[
            { label: "Audit", p: "audit" as AppPage },
            { label: "Contenu", p: "content" as AppPage },
            { label: "Tarifs", p: "pricing" as AppPage },
          ].map(({ label, p }) => (
            <button
              key={p}
              onClick={() => navigate(p)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                page === p
                  ? "bg-primary-50 text-primary-600"
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <button
          onClick={() => navigate("pricing")}
          className="flex items-center gap-1.5 bg-primary-500 hover:bg-primary-600 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-all shadow-sm hover:shadow active:scale-95"
        >
          <Zap size={14} />
          S'abonner
        </button>
      </div>
    </nav>
  );
}
