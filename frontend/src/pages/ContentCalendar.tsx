import { useState } from "react";
import { Copy, Check, Download, Instagram, Clock, Hash, Filter } from "lucide-react";
import type { AppPage, BusinessForm, InstagramPost } from "../types";

const TYPE_CONFIG = {
  promotional: { label: "Promo", color: "bg-orange-100 text-orange-700", emoji: "🔥" },
  educational: { label: "Conseil", color: "bg-blue-100 text-blue-700", emoji: "💡" },
  engagement: { label: "Engagement", color: "bg-purple-100 text-purple-700", emoji: "💬" },
  behind_scenes: { label: "Coulisses", color: "bg-green-100 text-green-700", emoji: "🎬" },
  seasonal: { label: "Saisonnier", color: "bg-amber-100 text-amber-700", emoji: "🌟" },
};

interface PostCardProps {
  post: InstagramPost;
}

function PostCard({ post }: PostCardProps) {
  const [copied, setCopied] = useState(false);

  const copyPost = () => {
    const fullText = `${post.caption}\n\n${post.hashtags.join(" ")}`;
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const config = TYPE_CONFIG[post.type];

  return (
    <div className="card hover:shadow-md transition-all duration-200 group flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="w-7 h-7 bg-gray-100 rounded-lg flex items-center justify-center text-sm font-bold text-gray-600">
            {post.day}
          </span>
          <span className="text-xs text-gray-400">{post.date}</span>
        </div>
        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${config.color}`}>
          {config.emoji} {config.label}
        </span>
      </div>

      {/* Caption */}
      <p className="text-sm text-gray-700 leading-relaxed flex-1 mb-3 line-clamp-4">
        {post.caption}
      </p>

      {/* Hashtags */}
      <div className="flex flex-wrap gap-1 mb-3">
        {post.hashtags.slice(0, 3).map((tag) => (
          <span key={tag} className="text-xs text-primary-500 font-medium">
            {tag}
          </span>
        ))}
        {post.hashtags.length > 3 && (
          <span className="text-xs text-gray-400">+{post.hashtags.length - 3}</span>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-gray-50">
        <div className="flex items-center gap-1 text-xs text-gray-400">
          <Clock size={11} />
          <span>Publier à {post.bestTime}</span>
        </div>
        <button
          onClick={copyPost}
          className={`flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg transition-all ${
            copied ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600 hover:bg-primary-50 hover:text-primary-600"
          }`}
        >
          {copied ? <Check size={11} /> : <Copy size={11} />}
          {copied ? "Copié!" : "Copier"}
        </button>
      </div>
    </div>
  );
}

interface ContentCalendarProps {
  business: BusinessForm;
  posts: InstagramPost[];
  navigate: (p: AppPage) => void;
}

export default function ContentCalendar({ business, posts, navigate }: ContentCalendarProps) {
  const [filter, setFilter] = useState<string>("all");
  const [expandedPost, setExpandedPost] = useState<number | null>(null);

  const filtered = filter === "all" ? posts : posts.filter((p) => p.type === filter);

  const downloadAll = () => {
    const content = posts
      .map(
        (p) =>
          `--- Jour ${p.day} (${p.date}) · ${TYPE_CONFIG[p.type].label} · ${p.bestTime} ---\n${p.caption}\n\n${p.hashtags.join(" ")}\n`
      )
      .join("\n");

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${business.businessName}_30jours_instagram.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (posts.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 text-center">
        <div>
          <div className="text-5xl mb-4">📭</div>
          <h2 className="text-xl font-bold mb-2">Aucun contenu disponible</h2>
          <p className="text-gray-500 text-sm mb-6">Lancez d'abord un audit pour générer votre contenu.</p>
          <button onClick={() => navigate("landing")} className="btn-primary">
            Commencer l'audit
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-16">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-primary-500 text-white py-10">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Instagram size={20} />
                <h1 className="text-2xl font-black">Calendrier 30 jours</h1>
              </div>
              <p className="text-white/70 text-sm">
                {business.businessName} · Posts en Darija/Français pour Agadir
              </p>
            </div>
            <button
              onClick={downloadAll}
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-all"
            >
              <Download size={16} />
              Télécharger tout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 mt-6">
        {/* Stats bar */}
        <div className="card mb-6 flex flex-wrap gap-4 items-center justify-between">
          <div className="flex gap-6">
            <div className="text-center">
              <div className="text-2xl font-black text-primary-500">{posts.length}</div>
              <div className="text-xs text-gray-400">Posts générés</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-black text-purple-500">30</div>
              <div className="text-xs text-gray-400">Jours couverts</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-black text-green-500">
                {posts.reduce((sum, p) => sum + p.hashtags.length, 0)}
              </div>
              <div className="text-xs text-gray-400">Hashtags total</div>
            </div>
          </div>

          {/* Filter */}
          <div className="flex items-center gap-2">
            <Filter size={14} className="text-gray-400" />
            <div className="flex gap-1 flex-wrap">
              <button
                onClick={() => setFilter("all")}
                className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-colors ${
                  filter === "all" ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                Tous
              </button>
              {Object.entries(TYPE_CONFIG).map(([key, cfg]) => (
                <button
                  key={key}
                  onClick={() => setFilter(key)}
                  className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-colors ${
                    filter === key ? cfg.color + " ring-2 ring-offset-1" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {cfg.emoji} {cfg.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Expanded view for selected post */}
        {expandedPost !== null && posts[expandedPost - 1] && (
          <div className="card mb-6 border-l-4 border-primary-400">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-sm">Post complet — Jour {expandedPost}</h3>
              <button
                onClick={() => setExpandedPost(null)}
                className="text-gray-400 hover:text-gray-600 text-xs"
              >
                Fermer ✕
              </button>
            </div>
            <p className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed mb-3">
              {posts[expandedPost - 1].caption}
            </p>
            <div className="flex flex-wrap gap-1">
              {posts[expandedPost - 1].hashtags.map((tag) => (
                <span key={tag} className="text-xs text-primary-500 font-medium bg-primary-50 px-2 py-0.5 rounded">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((post) => (
            <div key={post.day} onClick={() => setExpandedPost(expandedPost === post.day ? null : post.day)} className="cursor-pointer">
              <PostCard post={post} />
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-gray-400">
            <Hash size={32} className="mx-auto mb-3 opacity-30" />
            <p>Aucun post de ce type</p>
          </div>
        )}
      </div>
    </div>
  );
}
