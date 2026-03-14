import { useState } from "react";
import { Menu, Home, Grid3X3, Play, LogIn, Flame, X } from "lucide-react";

const TELEGRAM_GROUP = "https://t.me/+RTwu4aZKv61hYjU5";
const BOT_LINK = "https://t.me/CentralDoProibidao_bot";

const categories = [
  {
    id: 1,
    name: "Coroas",
    link: "https://t.me/CoroasIncestBot",
    gradient: "linear-gradient(135deg, #1a0020 0%, #3d0030 50%, #6b0040 100%)",
    emoji: "👑",
    color: "#ff006e",
  },
  {
    id: 2,
    name: "Incest +18",
    link: "https://t.me/CoroasIncestBot",
    gradient: "linear-gradient(135deg, #1a0010 0%, #4d0020 50%, #800033 100%)",
    emoji: "🔥",
    color: "#ff2244",
  },
  {
    id: 3,
    name: "Cornos",
    link: BOT_LINK,
    gradient: "linear-gradient(135deg, #0d0020 0%, #2d0050 50%, #5500aa 100%)",
    emoji: "🎭",
    color: "#cc00ff",
  },
  {
    id: 4,
    name: "Novinhas +18",
    link: BOT_LINK,
    gradient: "linear-gradient(135deg, #200010 0%, #500030 50%, #880055 100%)",
    emoji: "💋",
    color: "#ff0066",
  },
  {
    id: 5,
    name: "Amadoras",
    link: BOT_LINK,
    gradient: "linear-gradient(135deg, #1a0015 0%, #3d0035 50%, #6b0060 100%)",
    emoji: "📸",
    color: "#ff44aa",
  },
  {
    id: 6,
    name: "Flagras",
    link: BOT_LINK,
    gradient: "linear-gradient(135deg, #200005 0%, #550015 50%, #990025 100%)",
    emoji: "👁️",
    color: "#ff1133",
  },
  {
    id: 7,
    name: "Casadas",
    link: BOT_LINK,
    gradient: "linear-gradient(135deg, #100020 0%, #300055 50%, #6000aa 100%)",
    emoji: "💍",
    color: "#aa00ff",
  },
];

const previews = [
  { id: 1, emoji: "🎬", label: "Pack Exclusivo", sub: "Vazado hoje" },
  { id: 2, emoji: "🔥", label: "Flagra Quente", sub: "Novo agora" },
  { id: 3, emoji: "💋", label: "Amateur Real", sub: "Imperdível" },
  { id: 4, emoji: "📹", label: "Série Especial", sub: "Só aqui" },
  { id: 5, emoji: "⚡", label: "Conteúdo VIP", sub: "Grátis hoje" },
  { id: 6, emoji: "🌙", label: "Noturno Quente", sub: "Recente" },
];

type Tab = "home" | "categorias" | "previas" | "entrar";

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<Tab>("home");
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleTabClick = (tab: Tab) => {
    if (tab === "entrar") {
      window.open(BOT_LINK, "_blank");
      return;
    }
    setActiveTab(tab);
    if (tab === "home") scrollToSection("top");
    if (tab === "categorias") scrollToSection("categorias");
    if (tab === "previas") scrollToSection("previas");
  };

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "#0f0f0f", color: "#f5f5f5" }}
    >
      {/* Header */}
      <header
        className="fixed top-0 left-0 right-0 z-50 flex items-center px-4 py-3"
        style={{
          backgroundColor: "rgba(15, 15, 15, 0.95)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(255, 0, 110, 0.15)",
        }}
      >
        <button
          onClick={() => setMenuOpen(true)}
          className="p-2 rounded-xl transition-all active:scale-90"
          style={{ color: "#ff006e" }}
        >
          <Menu size={22} />
        </button>
        <div className="flex-1 text-center">
          <h1
            className="text-sm font-bold tracking-widest uppercase"
            style={{ color: "#f0f0f0", letterSpacing: "0.12em" }}
          >
            Selecione sua categoria
          </h1>
        </div>
        <div className="w-10" />
      </header>

      {/* Drawer Menu */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-[100]"
          onClick={() => setMenuOpen(false)}
        >
          <div className="absolute inset-0" style={{ backgroundColor: "rgba(0,0,0,0.75)" }} />
          <div
            className="absolute top-0 left-0 bottom-0 w-64 p-6 flex flex-col gap-6"
            style={{
              backgroundColor: "#141414",
              borderRight: "1px solid rgba(255,0,110,0.2)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="text-lg font-bold" style={{ color: "#ff006e" }}>
                Menu
              </span>
              <button onClick={() => setMenuOpen(false)}>
                <X size={20} style={{ color: "#888" }} />
              </button>
            </div>
            <nav className="flex flex-col gap-2">
              {[
                { label: "Home", icon: Home, action: () => { setMenuOpen(false); scrollToSection("top"); } },
                { label: "Categorias", icon: Grid3X3, action: () => { setMenuOpen(false); scrollToSection("categorias"); } },
                { label: "Prévias", icon: Play, action: () => { setMenuOpen(false); scrollToSection("previas"); } },
                { label: "Entrar no Grupo", icon: LogIn, action: () => window.open(TELEGRAM_GROUP, "_blank") },
              ].map(({ label, icon: Icon, action }) => (
                <button
                  key={label}
                  onClick={action}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all active:scale-95"
                  style={{ backgroundColor: "rgba(255,0,110,0.08)", color: "#f0f0f0" }}
                >
                  <Icon size={18} style={{ color: "#ff006e" }} />
                  {label}
                </button>
              ))}
            </nav>
          </div>
        </div>
      )}

      {/* Main scrollable content */}
      <main className="flex-1 pt-14 pb-24 overflow-y-auto" id="top">
        {/* CTA Button */}
        <div className="px-4 pt-5 pb-4">
          <a
            href={TELEGRAM_GROUP}
            target="_blank"
            rel="noopener noreferrer"
            className="neon-button block w-full text-center font-black text-base py-5 rounded-3xl uppercase tracking-widest transition-all active:scale-95"
            style={{
              background: "linear-gradient(135deg, #ff006e 0%, #cc0044 40%, #ff2255 70%, #ff006e 100%)",
              color: "#ffffff",
              letterSpacing: "0.08em",
              border: "1px solid rgba(255,0,110,0.6)",
              textShadow: "0 0 10px rgba(255,255,255,0.4)",
            }}
          >
            🔥 ENTRAR NO GRUPO DE PRÉVIAS GRÁTIS
          </a>
        </div>

        {/* Categories Section */}
        <section id="categorias" className="px-4 pt-2 pb-6">
          <div className="flex items-center gap-2 mb-4">
            <div
              className="w-1 h-5 rounded-full"
              style={{ background: "linear-gradient(180deg, #ff006e, #cc0044)" }}
            />
            <h2 className="text-base font-bold uppercase tracking-widest" style={{ color: "#f0f0f0" }}>
              Categorias
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {categories.map((cat) => (
              <a
                key={cat.id}
                href={cat.link}
                target="_blank"
                rel="noopener noreferrer"
                className="card-hover relative overflow-hidden rounded-2xl"
                style={{
                  aspectRatio: "3/4",
                  background: cat.gradient,
                  border: `1px solid ${cat.color}22`,
                  boxShadow: `0 4px 20px ${cat.color}20`,
                }}
              >
                {/* Badge */}
                <div className="absolute top-2 left-2 z-10">
                  <span
                    className="text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full"
                    style={{
                      background: "linear-gradient(90deg, #ff006e, #cc0033)",
                      color: "#fff",
                      letterSpacing: "0.1em",
                    }}
                  >
                    ● ATUALIZADO AGORA
                  </span>
                </div>

                {/* Overlay gradient */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.2) 50%, transparent 100%)",
                  }}
                />

                {/* Emoji center */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-5xl opacity-60">{cat.emoji}</span>
                </div>

                {/* Neon accent line */}
                <div
                  className="absolute top-0 left-0 right-0 h-0.5"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${cat.color}, transparent)`,
                    opacity: 0.8,
                  }}
                />

                {/* Title */}
                <div className="absolute bottom-0 left-0 right-0 px-3 pb-3">
                  <p
                    className="text-sm font-black uppercase tracking-wide"
                    style={{
                      color: "#fff",
                      textShadow: `0 0 10px ${cat.color}88`,
                    }}
                  >
                    {cat.name}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Previews Section */}
        <section id="previas" className="px-4 pb-6">
          {/* Section header */}
          <div
            className="flex items-center gap-3 mb-4 p-4 rounded-2xl"
            style={{
              background: "linear-gradient(135deg, rgba(255,0,110,0.15) 0%, rgba(200,0,50,0.08) 100%)",
              border: "1px solid rgba(255,0,110,0.25)",
            }}
          >
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <Flame size={16} style={{ color: "#ff006e" }} />
                <h2
                  className="text-base font-black uppercase tracking-widest"
                  style={{ color: "#ff006e", letterSpacing: "0.1em" }}
                >
                  Prévias Grátis
                </h2>
              </div>
              <p className="text-xs" style={{ color: "#aaa" }}>
                Toque para acessar o grupo exclusivo
              </p>
            </div>
            <a
              href={TELEGRAM_GROUP}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold px-3 py-1.5 rounded-xl"
              style={{
                background: "linear-gradient(90deg, #ff006e, #cc0033)",
                color: "#fff",
              }}
            >
              VER TUDO
            </a>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {previews.map((preview) => (
              <a
                key={preview.id}
                href={TELEGRAM_GROUP}
                target="_blank"
                rel="noopener noreferrer"
                className="card-hover relative overflow-hidden rounded-2xl"
                style={{
                  aspectRatio: "4/3",
                  background: "linear-gradient(135deg, #1a0015 0%, #2d0025 50%, #450035 100%)",
                  border: "1px solid rgba(255,0,110,0.2)",
                  boxShadow: "0 4px 16px rgba(255,0,110,0.1)",
                }}
              >
                {/* Overlay */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: "linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.1) 60%, transparent 100%)",
                  }}
                />

                {/* Play button overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center"
                    style={{
                      background: "rgba(255,0,110,0.3)",
                      border: "1px solid rgba(255,0,110,0.5)",
                    }}
                  >
                    <span className="text-lg">{preview.emoji}</span>
                  </div>
                </div>

                {/* Lock badge */}
                <div className="absolute top-2 right-2">
                  <span
                    className="text-[9px] font-black px-1.5 py-0.5 rounded-full"
                    style={{
                      background: "rgba(255,0,110,0.8)",
                      color: "#fff",
                    }}
                  >
                    GRÁTIS
                  </span>
                </div>

                {/* Bottom info */}
                <div className="absolute bottom-0 left-0 right-0 px-2 pb-2">
                  <p className="text-xs font-bold text-white truncate">{preview.label}</p>
                  <p className="text-[10px]" style={{ color: "#ff88aa" }}>
                    {preview.sub}
                  </p>
                </div>
              </a>
            ))}
          </div>

          {/* Bottom CTA */}
          <a
            href={TELEGRAM_GROUP}
            target="_blank"
            rel="noopener noreferrer"
            className="neon-button mt-4 block w-full text-center font-black text-sm py-4 rounded-2xl uppercase tracking-widest transition-all active:scale-95"
            style={{
              background: "linear-gradient(135deg, #1a0010 0%, #3d0025 50%, #6b0040 100%)",
              color: "#ff006e",
              border: "1px solid rgba(255,0,110,0.4)",
              letterSpacing: "0.06em",
            }}
          >
            🔥 ACESSAR TODAS AS PRÉVIAS GRÁTIS
          </a>
        </section>
      </main>

      {/* Bottom Navigation */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-50 flex items-center"
        style={{
          backgroundColor: "rgba(12, 12, 12, 0.97)",
          backdropFilter: "blur(16px)",
          borderTop: "1px solid rgba(255,0,110,0.2)",
          paddingBottom: "env(safe-area-inset-bottom)",
        }}
      >
        {[
          { tab: "home" as Tab, label: "Home", icon: Home, action: () => { setActiveTab("home"); scrollToSection("top"); } },
          { tab: "categorias" as Tab, label: "Categorias", icon: Grid3X3, action: () => { setActiveTab("categorias"); scrollToSection("categorias"); } },
          { tab: "previas" as Tab, label: "Prévias", icon: Play, action: () => { setActiveTab("previas"); scrollToSection("previas"); } },
          { tab: "entrar" as Tab, label: "Entrar", icon: LogIn, action: () => window.open(BOT_LINK, "_blank") },
        ].map(({ tab, label, icon: Icon, action }) => {
          const isActive = activeTab === tab && tab !== "entrar";
          const isEntrar = tab === "entrar";
          return (
            <button
              key={tab}
              onClick={action}
              className="flex-1 flex flex-col items-center py-3 gap-1 transition-all active:scale-90"
              style={{
                color: isEntrar ? "#ff006e" : isActive ? "#ff006e" : "#666",
              }}
            >
              {isEntrar ? (
                <div
                  className="p-1.5 rounded-xl"
                  style={{
                    background: "linear-gradient(135deg, #ff006e, #cc0033)",
                    boxShadow: "0 0 12px rgba(255,0,110,0.4)",
                  }}
                >
                  <Icon size={16} color="#fff" />
                </div>
              ) : (
                <Icon size={20} />
              )}
              <span
                className="text-[10px] font-semibold"
                style={{
                  color: isEntrar ? "#ff006e" : isActive ? "#ff006e" : "#555",
                  letterSpacing: "0.04em",
                }}
              >
                {label}
              </span>
              {isActive && (
                <div
                  className="absolute bottom-0 w-8 h-0.5 rounded-full"
                  style={{ background: "#ff006e" }}
                />
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
