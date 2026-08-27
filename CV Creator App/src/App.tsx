import { useState, useEffect, useCallback } from "react";
import type { Lang, CVData } from "./types";
import { EMPTY_CV } from "./types";
import { t } from "./i18n";
import { FormScreen } from "./Form";
import { PreviewScreen } from "./Preview";

type Screen = "splash" | "lang" | "welcome" | "form" | "preview";

// ── Splash Screen ─────────────────────────────────────────────────────────────

function SplashScreen() {
  return (
    <div className="splash">
      <div className="splash__orb splash__orb--1" />
      <div className="splash__orb splash__orb--2" />
      <div className="splash__orb splash__orb--3" />

      <div className="splash__icon-wrap">📄</div>
      <h1 className="splash__title">CV Creator</h1>
      <p className="splash__subtitle">Pro · Fast · Free</p>

      <div className="splash__dots">
        <div className="splash__dot splash__dot--active" />
        <div className="splash__dot splash__dot--active" style={{ animationDelay: "0.2s" }} />
        <div className="splash__dot splash__dot--active" style={{ animationDelay: "0.4s" }} />
      </div>
    </div>
  );
}

// ── Language Select ───────────────────────────────────────────────────────────

function LangSelectScreen({ onSelect }: { onSelect: (l: Lang) => void }) {
  return (
    <div className="lang-screen anim-fade">
      <div className="lang-screen__heading">
        <div className="lang-screen__emoji">🌍</div>
        <h1 className="lang-screen__title">Bienvenue / أهلاً</h1>
        <p className="lang-screen__sub">Choisissez votre langue / اختر لغتك</p>
      </div>

      <div className="lang-cards">
        <button className="lang-card" onClick={() => onSelect("fr")}>
          <span className="lang-card__flag">🇫🇷</span>
          <div className="lang-card__info">
            <div className="lang-card__name">Français</div>
            <div className="lang-card__native">Créez votre CV en français</div>
          </div>
          <span className="lang-card__arrow">→</span>
        </button>

        <button className="lang-card" onClick={() => onSelect("ar")} dir="rtl">
          <span className="lang-card__flag">🇲🇦</span>
          <div className="lang-card__info" style={{ textAlign: "right" }}>
            <div className="lang-card__name" style={{ fontFamily: "'Nunito', sans-serif" }}>العربية</div>
            <div className="lang-card__native">أنشئ سيرتك الذاتية بالعربية</div>
          </div>
          <span className="lang-card__arrow" style={{ transform: "scaleX(-1)" }}>→</span>
        </button>
      </div>
    </div>
  );
}

// ── Welcome Screen ────────────────────────────────────────────────────────────

function WelcomeScreen({ lang, onStart, onSwitchLang }: {
  lang: Lang;
  onStart: () => void;
  onSwitchLang: () => void;
}) {
  const tr = t(lang);
  const isRTL = lang === "ar";

  return (
    <div className="welcome anim-screen" dir={tr.dir}>
      {/* Hero */}
      <div className="welcome__hero">
        <div className="welcome__hero-orb welcome__hero-orb--1" />
        <div className="welcome__hero-orb welcome__hero-orb--2" />

        <div className="welcome__lang-switch">
          <button className="lang-pill" onClick={onSwitchLang}>
            <span>{lang === "fr" ? "🇫🇷" : "🇲🇦"}</span>
            <span>{lang === "fr" ? "FR" : "ع"}</span>
            <span style={{ opacity: 0.7, fontSize: 11 }}>↕</span>
          </button>
        </div>

        <div className="welcome__illustration">
          <div className="welcome__cv-card">
            <div className="welcome__cv-avatar">👤</div>
            <div className="welcome__cv-lines">
              <div className="welcome__cv-line welcome__cv-line--md" />
              <div className="welcome__cv-line welcome__cv-line--sm" />
              <div className="welcome__cv-line welcome__cv-line--full" />
              <div className="welcome__cv-line welcome__cv-line--lg" />
              <div className="welcome__cv-line welcome__cv-line--md" />
            </div>
          </div>
        </div>

        <h1 className="welcome__hero-title">{tr.tagline}</h1>
        <p className="welcome__hero-sub">{tr.subtitle}</p>
      </div>

      {/* Body */}
      <div className="welcome__body">
        <div className="welcome__features">
          {tr.features.map((f, i) => (
            <div className="feature-item" key={i}>
              <div
                className="feature-item__icon"
                style={{
                  background: ["#EDE9FE", "#FFF0F0", "#E0FBF4"][i],
                }}>
                {f.icon}
              </div>
              <div className="feature-item__text">
                <strong>{f.title}</strong>
                <span>{f.sub}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="welcome__cta">
          <button className="btn btn--primary" onClick={onStart} style={{ fontSize: 17 }}>
            {tr.start}
          </button>
          <p style={{ textAlign: "center", fontSize: 11, color: "var(--text-3)", fontFamily: "var(--font-display)" }}>
            {lang === "fr" ? "Aucun compte requis · 100% gratuit" : "لا حساب مطلوب · مجاني 100%"}
          </p>
        </div>
      </div>
    </div>
  );
}

// ── Status Bar ────────────────────────────────────────────────────────────────

function StatusBar({ dark = false }: { dark?: boolean }) {
  const color = dark ? "rgba(255,255,255,0.7)" : "var(--text-2)";
  const notchBg = dark ? "transparent" : "var(--surface)";
  return (
    <div className="status-bar" style={{ position: "relative", zIndex: 10 }}>
      <span className="status-bar__time" style={{ color }}>9:41</span>
      <div className="status-bar__notch" style={{ background: notchBg }} />
      <div className="status-bar__icons" style={{ color }}>
        <span>●●●</span>
        <span>🔋</span>
      </div>
    </div>
  );
}

// ── App Root ──────────────────────────────────────────────────────────────────

export default function App() {
  const [screen, setScreen] = useState<Screen>("splash");
  const [lang, setLang] = useState<Lang>("fr");
  const [cvData, setCVData] = useState<CVData>(EMPTY_CV);

  // Auto-advance from splash
  useEffect(() => {
    if (screen !== "splash") return;
    const id = setTimeout(() => setScreen("lang"), 2600);
    return () => clearTimeout(id);
  }, [screen]);

  const update = useCallback((patch: Partial<CVData>) => {
    setCVData((prev) => ({ ...prev, ...patch }));
  }, []);

  const handleLangSelect = (l: Lang) => {
    setLang(l);
    setScreen("welcome");
  };

  const isSplash = screen === "splash";

  return (
    <div className="app-root">
      <div className="phone-shell">
        <StatusBar dark={isSplash} />

        <div className="screen-content">
          {screen === "splash" && <SplashScreen />}
          {screen === "lang" && <LangSelectScreen onSelect={handleLangSelect} />}
          {screen === "welcome" && (
            <WelcomeScreen
              lang={lang}
              onStart={() => setScreen("form")}
              onSwitchLang={() => setScreen("lang")}
            />
          )}
          {screen === "form" && (
            <FormScreen
              lang={lang}
              data={cvData}
              update={update}
              onPreview={() => setScreen("preview")}
            />
          )}
          {screen === "preview" && (
            <PreviewScreen
              lang={lang}
              data={cvData}
              onBack={() => setScreen("form")}
            />
          )}
        </div>
      </div>
    </div>
  );
}
