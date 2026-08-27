import { useState, useRef, useCallback } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import type { Lang, CVData } from "./types";
import { t } from "./i18n";

// ── CV Template: Modern ───────────────────────────────────────────────────────

function CVModern({ data, lang }: { data: CVData; lang: Lang }) {
  const isAR = lang === "ar";
  const textAlign = isAR ? "right" : "left";

  const sectionTitle = (text: string, color = "#6C47FF") => (
    <div style={{
      fontFamily: "'Nunito', sans-serif",
      fontSize: 11,
      fontWeight: 800,
      textTransform: "uppercase",
      letterSpacing: "1.2px",
      color,
      borderBottom: `2px solid ${color}`,
      paddingBottom: 4,
      marginBottom: 10,
    }}>{text}</div>
  );

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 10.5, color: "#1A0A4B", background: "white", lineHeight: 1.5 }} dir={isAR ? "rtl" : "ltr"}>
      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #6C47FF 0%, #8B5CF6 100%)", padding: "28px 24px 24px", color: "white" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 12 }}>
          {data.photo && (
            <img src={data.photo} alt="avatar"
              style={{ width: 68, height: 68, borderRadius: "50%", objectFit: "cover", border: "3px solid rgba(255,255,255,0.4)", flexShrink: 0 }} />
          )}
          <div>
            <div style={{ fontFamily: "'Nunito', sans-serif", fontSize: 24, fontWeight: 900, letterSpacing: "-0.3px", marginBottom: 3 }}>
              {data.name || (isAR ? "اسمك الكامل" : "Votre Nom")}
            </div>
            <div style={{ fontSize: 13, opacity: 0.9, fontWeight: 500 }}>
              {data.title || (isAR ? "المسمى الوظيفي" : "Votre titre")}
            </div>
          </div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 14, fontSize: 10, opacity: 0.85 }}>
          {data.email && <span>✉ {data.email}</span>}
          {data.phone && <span>📱 {data.phone}</span>}
          {data.location && <span>📍 {data.location}</span>}
          {data.website && <span>🔗 {data.website}</span>}
          {data.linkedin && <span>💼 {data.linkedin}</span>}
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: "20px 24px", display: "grid", gridTemplateColumns: "1fr 176px", gap: 24 }}>
        {/* Left */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {data.summary && (
            <section>
              {sectionTitle(isAR ? "الملخص المهني" : "Profil")}
              <p style={{ color: "#374151", margin: 0, lineHeight: 1.6 }}>{data.summary}</p>
            </section>
          )}

          {data.experience.length > 0 && (
            <section>
              {sectionTitle(isAR ? "الخبرة المهنية" : "Expérience Professionnelle")}
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {data.experience.map((exp) => (
                  <div key={exp.id}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <div>
                        <div style={{ fontWeight: 700, color: "#111827", fontSize: 11.5 }}>{exp.role}</div>
                        <div style={{ color: "#6C47FF", fontWeight: 600, marginTop: 1 }}>{exp.company}</div>
                      </div>
                      <div style={{ fontSize: 9.5, color: "#9CA3AF", whiteSpace: "nowrap", textAlign }}>
                        {exp.startDate}{exp.startDate ? " – " : ""}{exp.current ? (isAR ? "حالياً" : "Présent") : exp.endDate}
                      </div>
                    </div>
                    {exp.description && (
                      <div style={{ color: "#4B5563", marginTop: 5, paddingLeft: isAR ? 0 : 10, paddingRight: isAR ? 10 : 0, borderLeft: isAR ? "none" : "2px solid #EDE9FE", borderRight: isAR ? "2px solid #EDE9FE" : "none", lineHeight: 1.6 }}>
                        {exp.description}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {data.education.length > 0 && (
            <section>
              {sectionTitle(isAR ? "التعليم" : "Formation")}
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {data.education.map((edu) => (
                  <div key={edu.id} style={{ display: "flex", justifyContent: "space-between" }}>
                    <div>
                      <div style={{ fontWeight: 700, color: "#111827", fontSize: 11 }}>{edu.degree}{edu.field ? ` – ${edu.field}` : ""}</div>
                      <div style={{ color: "#6B7280", marginTop: 2 }}>{edu.school}</div>
                    </div>
                    <div style={{ fontSize: 9.5, color: "#9CA3AF" }}>{edu.year}</div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {data.projects.length > 0 && (
            <section>
              {sectionTitle(isAR ? "المشاريع" : "Projets", "#FF6B6B")}
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {data.projects.map((p) => (
                  <div key={p.id}>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <div style={{ fontWeight: 700, color: "#111827", fontSize: 11 }}>{p.name}</div>
                      {p.link && <div style={{ fontSize: 9, color: "#6C47FF" }}>{p.link}</div>}
                    </div>
                    {p.description && <div style={{ color: "#4B5563", marginTop: 3, lineHeight: 1.55 }}>{p.description}</div>}
                    {p.technologies && (
                      <div style={{ marginTop: 4, display: "flex", flexWrap: "wrap", gap: 4 }}>
                        {p.technologies.split(",").map((tech, i) => (
                          <span key={i} style={{ fontSize: 9, background: "#EDE9FE", color: "#6C47FF", padding: "1px 7px", borderRadius: 100, fontWeight: 600 }}>
                            {tech.trim()}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Right */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18, textAlign }}>
          {data.skills.length > 0 && (
            <section>
              {sectionTitle(isAR ? "المهارات" : "Compétences", "#00C896")}
              <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                {data.skills.map((sk) => (
                  <div key={sk.id}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                      <span style={{ fontWeight: 600, color: "#111827", fontSize: 10.5 }}>{sk.name}</span>
                    </div>
                    <div style={{ display: "flex", gap: 3 }}>
                      {[1,2,3,4,5].map((n) => (
                        <div key={n} style={{ width: 10, height: 10, borderRadius: "50%", background: n <= sk.level ? "#6C47FF" : "#EDE9FE" }} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {data.languages.length > 0 && (
            <section>
              {sectionTitle(isAR ? "اللغات" : "Langues", "#FFB020")}
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {data.languages.map((l) => (
                  <div key={l.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontWeight: 600, color: "#111827", fontSize: 10.5 }}>{l.lang}</span>
                    <span style={{ fontSize: 9, color: "#6B7280", background: "#F3F4F6", padding: "2px 7px", borderRadius: 100 }}>{l.level}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {data.certifications.length > 0 && (
            <section>
              {sectionTitle(isAR ? "الشهادات" : "Certifications", "#FFB020")}
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {data.certifications.map((c) => (
                  <div key={c.id}>
                    <div style={{ fontWeight: 700, color: "#111827", fontSize: 10 }}>{c.name}</div>
                    <div style={{ color: "#6B7280", fontSize: 9.5 }}>{c.issuer}{c.date ? ` · ${c.date}` : ""}</div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {data.interests.length > 0 && (
            <section>
              {sectionTitle(isAR ? "الاهتمامات" : "Intérêts", "#FF6B6B")}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                {data.interests.map((interest, i) => (
                  <span key={i} style={{ fontSize: 9.5, background: "#FFF0F0", color: "#FF6B6B", padding: "2px 8px", borderRadius: 100, fontWeight: 600, border: "1px solid rgba(255,107,107,0.25)" }}>
                    {interest}
                  </span>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

// ── CV Template: Minimal ──────────────────────────────────────────────────────

function CVMinimal({ data, lang }: { data: CVData; lang: Lang }) {
  const isAR = lang === "ar";

  const sectionTitle = (text: string) => (
    <div style={{
      fontFamily: "'Nunito', sans-serif",
      fontSize: 10,
      fontWeight: 800,
      textTransform: "uppercase",
      letterSpacing: "2px",
      color: "#1A0A4B",
      marginBottom: 10,
    }}>{text}</div>
  );

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 10.5, color: "#1A0A4B", background: "white", lineHeight: 1.5 }} dir={isAR ? "rtl" : "ltr"}>
      {/* Header */}
      <div style={{ padding: "28px 28px 20px", borderBottom: "3px solid #1A0A4B" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 10 }}>
          {data.photo && (
            <img src={data.photo} alt="avatar"
              style={{ width: 60, height: 60, borderRadius: "50%", objectFit: "cover", flexShrink: 0 }} />
          )}
          <div>
            <div style={{ fontFamily: "'Nunito', sans-serif", fontSize: 26, fontWeight: 900, color: "#1A0A4B", letterSpacing: "-0.5px" }}>
              {data.name || (isAR ? "اسمك" : "Votre Nom")}
            </div>
            <div style={{ fontSize: 13, color: "#6B6890", fontWeight: 500, marginTop: 2 }}>{data.title}</div>
          </div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 16, fontSize: 9.5, color: "#6B7280" }}>
          {data.email && <span>{data.email}</span>}
          {data.phone && <span>{data.phone}</span>}
          {data.location && <span>{data.location}</span>}
          {data.website && <span>{data.website}</span>}
          {data.linkedin && <span>{data.linkedin}</span>}
        </div>
      </div>

      <div style={{ padding: "20px 28px", display: "grid", gridTemplateColumns: "1fr 170px", gap: 28 }}>
        {/* Left */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {data.summary && (
            <section>
              {sectionTitle(isAR ? "الملخص" : "À propos")}
              <p style={{ color: "#4B5563", margin: 0 }}>{data.summary}</p>
            </section>
          )}

          {data.experience.length > 0 && (
            <section>
              {sectionTitle(isAR ? "الخبرة المهنية" : "Expériences")}
              {data.experience.map((exp) => (
                <div key={exp.id} style={{ display: "grid", gridTemplateColumns: isAR ? "1fr 72px" : "72px 1fr", gap: 10, marginBottom: 12 }}>
                  <span style={{ fontSize: 9.5, color: "#9CA3AF", paddingTop: 2, textAlign: isAR ? "right" : "left" }}>
                    {exp.startDate}{exp.startDate ? "–" : ""}{exp.current ? (isAR ? "اليوم" : "Auj.") : exp.endDate}
                  </span>
                  <div>
                    <div style={{ fontWeight: 700, color: "#111827", fontSize: 11.5 }}>{exp.role}</div>
                    <div style={{ color: "#6B7280", marginTop: 1 }}>{exp.company}</div>
                    {exp.description && <div style={{ color: "#4B5563", marginTop: 4, lineHeight: 1.6 }}>{exp.description}</div>}
                  </div>
                </div>
              ))}
            </section>
          )}

          {data.education.length > 0 && (
            <section>
              {sectionTitle(isAR ? "التعليم" : "Formation")}
              {data.education.map((edu) => (
                <div key={edu.id} style={{ display: "grid", gridTemplateColumns: isAR ? "1fr 60px" : "60px 1fr", gap: 10, marginBottom: 10 }}>
                  <span style={{ fontSize: 9.5, color: "#9CA3AF", paddingTop: 2, textAlign: isAR ? "right" : "left" }}>{edu.year}</span>
                  <div>
                    <div style={{ fontWeight: 700, color: "#111827", fontSize: 11 }}>{edu.degree}{edu.field ? ` · ${edu.field}` : ""}</div>
                    <div style={{ color: "#6B7280", marginTop: 1 }}>{edu.school}</div>
                  </div>
                </div>
              ))}
            </section>
          )}

          {data.projects.length > 0 && (
            <section>
              {sectionTitle(isAR ? "المشاريع" : "Projets")}
              {data.projects.map((p) => (
                <div key={p.id} style={{ marginBottom: 10 }}>
                  <div style={{ fontWeight: 700, color: "#111827", fontSize: 11 }}>{p.name}{p.link ? ` — ${p.link}` : ""}</div>
                  {p.description && <div style={{ color: "#4B5563", marginTop: 3 }}>{p.description}</div>}
                  {p.technologies && <div style={{ fontSize: 9.5, color: "#9CA3AF", marginTop: 3 }}>{p.technologies}</div>}
                </div>
              ))}
            </section>
          )}
        </div>

        {/* Right */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {data.skills.length > 0 && (
            <section>
              {sectionTitle(isAR ? "المهارات" : "Compétences")}
              {data.skills.map((sk) => (
                <div key={sk.id} style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 6 }}>
                  <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#1A0A4B", flexShrink: 0 }} />
                  <span style={{ color: "#374151", fontSize: 10.5 }}>{sk.name}</span>
                </div>
              ))}
            </section>
          )}

          {data.languages.length > 0 && (
            <section>
              {sectionTitle(isAR ? "اللغات" : "Langues")}
              {data.languages.map((l) => (
                <div key={l.id} style={{ marginBottom: 7 }}>
                  <div style={{ fontWeight: 600, color: "#111827", fontSize: 10.5 }}>{l.lang}</div>
                  <div style={{ fontSize: 9.5, color: "#9CA3AF" }}>{l.level}</div>
                </div>
              ))}
            </section>
          )}

          {data.certifications.length > 0 && (
            <section>
              {sectionTitle(isAR ? "الشهادات" : "Certifications")}
              {data.certifications.map((c) => (
                <div key={c.id} style={{ marginBottom: 8 }}>
                  <div style={{ fontWeight: 700, color: "#111827", fontSize: 10 }}>{c.name}</div>
                  <div style={{ color: "#9CA3AF", fontSize: 9.5 }}>{c.issuer}{c.date ? ` · ${c.date}` : ""}</div>
                </div>
              ))}
            </section>
          )}

          {data.interests.length > 0 && (
            <section>
              {sectionTitle(isAR ? "الاهتمامات" : "Intérêts")}
              {data.interests.map((item, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 5 }}>
                  <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#9CA3AF", flexShrink: 0 }} />
                  <span style={{ color: "#374151", fontSize: 10.5 }}>{item}</span>
                </div>
              ))}
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Preview Screen ────────────────────────────────────────────────────────────

export function PreviewScreen({ lang, data, onBack }: {
  lang: Lang;
  data: CVData;
  onBack: () => void;
}) {
  const tr = t(lang);
  const [template, setTemplate] = useState<"modern" | "minimal">("modern");
  const [exporting, setExporting] = useState<"" | "pdf" | "jpeg">("");
  const cvRef = useRef<HTMLDivElement>(null);
  const isRTL = lang === "ar";

  const exportAs = useCallback(async (format: "pdf" | "jpeg") => {
    if (!cvRef.current || exporting) return;
    setExporting(format);
    try {
      const canvas = await html2canvas(cvRef.current, {
        scale: 2.5,
        useCORS: true,
        backgroundColor: "#ffffff",
        width: cvRef.current.scrollWidth,
        height: cvRef.current.scrollHeight,
        logging: false,
      });

      if (format === "jpeg") {
        const link = document.createElement("a");
        link.download = `CV_${data.name || "mon_cv"}.jpg`;
        link.href = canvas.toDataURL("image/jpeg", 0.95);
        link.click();
      } else {
        const { jsPDF: JsPDF } = await import("jspdf");
        const pdf = new JsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
        const imgData = canvas.toDataURL("image/png", 1);
        const pdfW = pdf.internal.pageSize.getWidth();
        const pdfH = (canvas.height * pdfW) / canvas.width;
        pdf.addImage(imgData, "PNG", 0, 0, pdfW, pdfH);
        pdf.save(`CV_${data.name || "cv"}.pdf`);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setExporting("");
    }
  }, [data.name, exporting]);

  return (
    <div className="preview-screen anim-screen" dir={tr.dir}>
      {/* Header */}
      <div className="preview-header">
        <div className="preview-header__top">
          <button className="preview-header__back" onClick={onBack}>
            {isRTL ? "تعديل →" : "← Modifier"}
          </button>
          <div className="preview-header__title">{tr.previewTitle}</div>
          <div style={{ width: 60 }} />
        </div>

        <div className="template-tabs">
          <button
            className={`template-tab ${template === "modern" ? "template-tab--active" : ""}`}
            onClick={() => setTemplate("modern")}>
            {tr.templateModern}
          </button>
          <button
            className={`template-tab ${template === "minimal" ? "template-tab--active" : ""}`}
            onClick={() => setTemplate("minimal")}>
            {tr.templateMinimal}
          </button>
        </div>
      </div>

      {/* CV Preview */}
      <div className="preview-body">
        <div className="cv-wrapper">
          <div ref={cvRef}>
            {template === "modern"
              ? <CVModern data={data} lang={lang} />
              : <CVMinimal data={data} lang={lang} />
            }
          </div>
        </div>

        {/* Watermark hint */}
        <p style={{ textAlign: "center", fontSize: 11, color: "var(--text-3)", marginTop: 12, fontFamily: "var(--font-display)" }}>
          {lang === "fr" ? "Touchez un bouton ci-dessous pour exporter" : "اضغط زراً أدناه للتصدير"}
        </p>
      </div>

      {/* Export */}
      <div className="preview-footer">
        <div className="preview-footer__label">{tr.exportLabel}</div>
        <div className="export-btns">
          <button
            className="btn--export-pdf"
            onClick={() => exportAs("pdf")}
            disabled={!!exporting}
            style={{ opacity: exporting ? 0.6 : 1 }}>
            {exporting === "pdf" ? tr.exporting : tr.exportPDF}
          </button>
          <button
            className="btn--export-jpg"
            onClick={() => exportAs("jpeg")}
            disabled={!!exporting}
            style={{ opacity: exporting ? 0.6 : 1 }}>
            {exporting === "jpeg" ? tr.exporting : tr.exportJPEG}
          </button>
        </div>
      </div>
    </div>
  );
}
