import { useState, useRef, useCallback } from "react";
import type { Lang, CVData, WorkExp, Education, Skill, Project, Certification, LangEntry } from "./types";
import { uid } from "./types";
import { t } from "./i18n";

// ── Reusable Field Components ─────────────────────────────────────────────────

function Field({ label, children, required = false }: { label: string; children: React.ReactNode; required?: boolean }) {
  return (
    <div className="field-group">
      <label className="field-label">{label}{required && " *"}</label>
      {children}
    </div>
  );
}

function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input className="field-input" {...props} />;
}

function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className="field-textarea" {...props} />;
}

function Select(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return <select className="field-select" {...props} />;
}

function EmptyState({ icon, title, sub }: { icon: string; title: string; sub: string }) {
  return (
    <div className="empty-state">
      <div className="empty-state__icon">{icon}</div>
      <div className="empty-state__title">{title}</div>
      <div className="empty-state__sub">{sub}</div>
    </div>
  );
}

// ── Step 1: Informations (Coordonnées + Objectif professionnel) ──────────────

function StepCoordonnees({ data, update, lang }: { data: CVData; update: (p: Partial<CVData>) => void; lang: Lang }) {
  const tr = t(lang);
  const fileRef = useRef<HTMLInputElement>(null);
  const max = 420;

  const handlePhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => update({ photo: ev.target?.result as string });
    reader.readAsDataURL(file);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {/* Avatar */}
      <div className="avatar-section">
        <div className="avatar-ring" onClick={() => fileRef.current?.click()}>
          <div className="avatar-inner">
            {data.photo ? <img src={data.photo} alt="avatar" /> : "👤"}
          </div>
          <div className="avatar-overlay">📷</div>
        </div>
        <button className="avatar-hint" onClick={() => fileRef.current?.click()}>
          {data.photo ? tr.changePhoto : tr.addPhoto}
        </button>
        <p style={{ fontSize: 11, color: "var(--text-3)", textAlign: "center", marginTop: 4 }}>
          {tr.photoTip}
        </p>
        <input ref={fileRef} type="file" accept="image/*" hidden onChange={handlePhoto} />
      </div>

      <Field label={tr.name} required>
        <Input placeholder={tr.namePh} value={data.name} onChange={(e) => update({ name: e.target.value })} />
      </Field>

      <Field label={tr.jobTitle} required>
        <Input placeholder={tr.jobTitlePh} value={data.title} onChange={(e) => update({ title: e.target.value })} />
        <p style={{ fontSize: 11, color: "var(--text-3)", marginTop: 4 }}>{tr.jobTitleTip}</p>
      </Field>

      <div className="field-row">
        <Field label={tr.email}>
          <Input type="email" placeholder={tr.emailPh} value={data.email} onChange={(e) => update({ email: e.target.value })} />
        </Field>
        <Field label={tr.phone}>
          <Input type="tel" placeholder={tr.phonePh} value={data.phone} onChange={(e) => update({ phone: e.target.value })} />
        </Field>
      </div>

      <Field label={tr.location}>
        <Input placeholder={tr.locationPh} value={data.location} onChange={(e) => update({ location: e.target.value })} />
      </Field>

      <div className="field-row">
        <Field label={tr.website}>
          <Input placeholder={tr.websitePh} value={data.website} onChange={(e) => update({ website: e.target.value })} />
        </Field>
        <Field label={tr.linkedin}>
          <Input placeholder={tr.linkedinPh} value={data.linkedin} onChange={(e) => update({ linkedin: e.target.value })} />
        </Field>
      </div>

      <div className="field-row">
        <Field label={tr.drivingLicense}>
          <Input placeholder={tr.drivingLicensePh} value={data.drivingLicense} onChange={(e) => update({ drivingLicense: e.target.value })} />
        </Field>
        <Field label={tr.availability}>
          <Input placeholder={tr.availabilityPh} value={data.availability} onChange={(e) => update({ availability: e.target.value })} />
        </Field>
      </div>

      {/* Objectif professionnel intégré ici */}
      <div style={{ marginTop: 8 }}>
        <div className="tip-card" style={{ marginBottom: 20 }}>
          <span className="tip-card__icon">💡</span>
          <span className="tip-card__text">{tr.summaryTip.replace("💡 ", "")}</span>
        </div>
        <Field label={tr.summary}>
          <Textarea
            rows={7}
            placeholder={tr.summaryPh}
            value={data.summary}
            maxLength={max}
            onChange={(e) => update({ summary: e.target.value })}
          />
          <div className="field-char-count">{data.summary.length}/{max}</div>
        </Field>
      </div>
    </div>
  );
}

// ── Step 2: Formation ─────────────────────────────────────────────────────────

function StepFormation({ data, update, lang }: { data: CVData; update: (p: Partial<CVData>) => void; lang: Lang }) {
  const tr = t(lang);

  const add = () => update({
    education: [...data.education, { id: uid(), school: "", degree: "", field: "", year: "" }]
  });

  const upd = (id: string, patch: Partial<Education>) =>
    update({ education: data.education.map((e) => e.id === id ? { ...e, ...patch } : e) });

  const del = (id: string) => update({ education: data.education.filter((e) => e.id !== id) });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      {data.education.length === 0 && (
        <EmptyState icon="🎓" title={tr.noEducation} sub={tr.noEducationSub} />
      )}

      {data.education.map((edu, i) => (
        <div key={edu.id} className="entry-card">
          <div className="entry-card__header">
            <div className="entry-card__number">
              <div className="entry-card__number-badge">{i + 1}</div>
              {tr.education}
            </div>
            <button className="btn btn--sm btn--danger" onClick={() => del(edu.id)}>{tr.delete}</button>
          </div>

          <Field label={tr.school}>
            <Input placeholder={tr.schoolPh} value={edu.school} onChange={(e) => upd(edu.id, { school: e.target.value })} />
          </Field>

          <div className="field-row">
            <Field label={tr.degree}>
              <Input placeholder={tr.degreePh} value={edu.degree} onChange={(e) => upd(edu.id, { degree: e.target.value })} />
            </Field>
            <Field label={tr.field}>
              <Input placeholder={tr.fieldPh} value={edu.field} onChange={(e) => upd(edu.id, { field: e.target.value })} />
            </Field>
          </div>

          <Field label={tr.year}>
            <Input placeholder={tr.yearPh} value={edu.year} onChange={(e) => upd(edu.id, { year: e.target.value })} />
          </Field>
        </div>
      ))}

      <button className="btn btn--secondary" onClick={add}>{tr.addEducation}</button>
    </div>
  );
}

// ── Step 3: Expérience ────────────────────────────────────────────────────────

function StepExperience({ data, update, lang }: { data: CVData; update: (p: Partial<CVData>) => void; lang: Lang }) {
  const tr = t(lang);

  const add = () => update({
    experience: [...data.experience, { id: uid(), company: "", role: "", startDate: "", endDate: "", current: false, description: "" }]
  });

  const upd = (id: string, patch: Partial<WorkExp>) =>
    update({ experience: data.experience.map((e) => e.id === id ? { ...e, ...patch } : e) });

  const del = (id: string) => update({ experience: data.experience.filter((e) => e.id !== id) });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div className="tip-card">
        <span className="tip-card__icon">💡</span>
        <span className="tip-card__text">{tr.expTip.replace("💡 ", "")}</span>
      </div>

      {data.experience.length === 0 && (
        <EmptyState icon="💼" title={tr.noExperience} sub={tr.noExperienceSub} />
      )}

      {data.experience.map((exp, i) => (
        <div key={exp.id} className="entry-card">
          <div className="entry-card__header">
            <div className="entry-card__number">
              <div className="entry-card__number-badge">{i + 1}</div>
              {tr.experience}
            </div>
            <button className="btn btn--sm btn--danger" onClick={() => del(exp.id)}>{tr.delete}</button>
          </div>

          <Field label={tr.company}>
            <Input placeholder={tr.companyPh} value={exp.company} onChange={(e) => upd(exp.id, { company: e.target.value })} />
          </Field>
          <Field label={tr.role}>
            <Input placeholder={tr.rolePh} value={exp.role} onChange={(e) => upd(exp.id, { role: e.target.value })} />
          </Field>

          <div className="field-row">
            <Field label={tr.startDate}>
              <Input placeholder={tr.startDatePh} value={exp.startDate} onChange={(e) => upd(exp.id, { startDate: e.target.value })} />
            </Field>
            <Field label={tr.endDate}>
              <Input placeholder={exp.current ? (lang === "fr" ? "Présent" : "حالياً") : tr.endDatePh}
                value={exp.current ? "" : exp.endDate} disabled={exp.current}
                onChange={(e) => upd(exp.id, { endDate: e.target.value })} />
            </Field>
          </div>

          <label className="checkbox-row">
            <input type="checkbox" checked={exp.current}
              onChange={(e) => upd(exp.id, { current: e.target.checked, endDate: "" })} />
            <span>{tr.currentJob}</span>
          </label>

          <Field label={tr.description}>
            <Textarea rows={3} placeholder={tr.descriptionPh} value={exp.description}
              onChange={(e) => upd(exp.id, { description: e.target.value })} />
          </Field>
        </div>
      ))}

      <button className="btn btn--secondary" onClick={add}>{tr.addExperience}</button>
    </div>
  );
}

// ── Step 4: Compétences ───────────────────────────────────────────────────────

function StepCompetences({ data, update, lang }: { data: CVData; update: (p: Partial<CVData>) => void; lang: Lang }) {
  const tr = t(lang);
  const [input, setInput] = useState("");
  const [sector, setSector] = useState<"all" | "vente" | "compta" | "info" | "industrie">("all");

  const addSkill = (name: string) => {
    const trimmed = name.trim();
    if (!trimmed || data.skills.find((s) => s.name.toLowerCase() === trimmed.toLowerCase())) return;
    update({ skills: [...data.skills, { id: uid(), name: trimmed, level: 3 }] });
    setInput("");
  };

  const setLevel = (id: string, level: number) =>
    update({ skills: data.skills.map((s) => s.id === id ? { ...s, level } : s) });

  const del = (id: string) => update({ skills: data.skills.filter((s) => s.id !== id) });

  const allSuggestions = [
    ...tr.suggestionsVente,
    ...tr.suggestionsComptabilite,
    ...tr.suggestionsInformatique,
    ...tr.suggestionsIndustrie
  ];

  let filteredSugg: string[] = [];
  if (sector === "all") {
    filteredSugg = allSuggestions.filter((s) => !data.skills.find((sk) => sk.name === s)).slice(0, 10);
  } else {
    const map: Record<string, string[]> = {
      vente: tr.suggestionsVente,
      compta: tr.suggestionsComptabilite,
      info: tr.suggestionsInformatique,
      industrie: tr.suggestionsIndustrie
    };
    filteredSugg = (map[sector] || []).filter((s) => !data.skills.find((sk) => sk.name === s)).slice(0, 8);
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div className="tip-card">
        <span className="tip-card__icon">⭐</span>
        <span className="tip-card__text">{tr.skillTip.replace("💡 ", "")}</span>
      </div>

      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        <button className={`suggestion-chip ${sector === "all" ? "suggestion-chip--active" : ""}`} onClick={() => setSector("all")} style={{ background: sector === "all" ? "var(--primary)" : "transparent", color: sector === "all" ? "white" : "var(--text-2)" }}>Tous</button>
        <button className={`suggestion-chip ${sector === "vente" ? "suggestion-chip--active" : ""}`} onClick={() => setSector("vente")} style={{ background: sector === "vente" ? "var(--primary)" : "transparent", color: sector === "vente" ? "white" : "var(--text-2)" }}>Vente</button>
        <button className={`suggestion-chip ${sector === "compta" ? "suggestion-chip--active" : ""}`} onClick={() => setSector("compta")} style={{ background: sector === "compta" ? "var(--primary)" : "transparent", color: sector === "compta" ? "white" : "var(--text-2)" }}>Comptabilité</button>
        <button className={`suggestion-chip ${sector === "info" ? "suggestion-chip--active" : ""}`} onClick={() => setSector("info")} style={{ background: sector === "info" ? "var(--primary)" : "transparent", color: sector === "info" ? "white" : "var(--text-2)" }}>Informatique</button>
        <button className={`suggestion-chip ${sector === "industrie" ? "suggestion-chip--active" : ""}`} onClick={() => setSector("industrie")} style={{ background: sector === "industrie" ? "var(--primary)" : "transparent", color: sector === "industrie" ? "white" : "var(--text-2)" }}>Industrie</button>
      </div>

      <div className="skill-add-row">
        <input className="field-input" placeholder={tr.skillPh} value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addSkill(input); } }} />
        <button className="add-btn" onClick={() => addSkill(input)}>+</button>
      </div>

      {filteredSugg.length > 0 && (
        <div className="skill-suggestions">
          {filteredSugg.map((s) => (
            <button key={s} className="suggestion-chip" onClick={() => addSkill(s)}>+ {s}</button>
          ))}
        </div>
      )}

      {data.skills.length > 0 && (
        <div className="skill-list">
          <div className="section-label">{tr.skills} ({data.skills.length})</div>
          {data.skills.map((sk) => (
            <div key={sk.id} className="skill-row">
              <span className="skill-row__name">{sk.name}</span>
              <div className="skill-dots">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button key={n} className={`skill-dot ${n <= sk.level ? "skill-dot--filled" : ""}`}
                    onClick={() => setLevel(sk.id, n)} />
                ))}
              </div>
              <button className="skill-row__remove" onClick={() => del(sk.id)}>✕</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Step 5: Projets ───────────────────────────────────────────────────────────

function StepProjets({ data, update, lang }: { data: CVData; update: (p: Partial<CVData>) => void; lang: Lang }) {
  const tr = t(lang);

  const add = () => update({
    projects: [...data.projects, { id: uid(), name: "", description: "", link: "", technologies: "" }]
  });

  const upd = (id: string, patch: Partial<Project>) =>
    update({ projects: data.projects.map((p) => p.id === id ? { ...p, ...patch } : p) });

  const del = (id: string) => update({ projects: data.projects.filter((p) => p.id !== id) });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      {data.projects.length === 0 && (
        <EmptyState icon="🚀" title={tr.noProjects} sub={tr.noProjectsSub} />
      )}

      {data.projects.map((proj, i) => (
        <div key={proj.id} className="entry-card">
          <div className="entry-card__header">
            <div className="entry-card__number">
              <div className="entry-card__number-badge" style={{ background: "#FFF0F0", color: "#FF6B6B" }}>{i + 1}</div>
              {tr.projects}
            </div>
            <button className="btn btn--sm btn--danger" onClick={() => del(proj.id)}>{tr.delete}</button>
          </div>

          <Field label={tr.projectName}>
            <Input placeholder={tr.projectNamePh} value={proj.name} onChange={(e) => upd(proj.id, { name: e.target.value })} />
          </Field>
          <Field label={tr.projectDesc}>
            <Textarea rows={3} placeholder={tr.projectDescPh} value={proj.description}
              onChange={(e) => upd(proj.id, { description: e.target.value })} />
          </Field>
          <div className="field-row">
            <Field label={tr.projectLink}>
              <Input placeholder={tr.projectLinkPh} value={proj.link} onChange={(e) => upd(proj.id, { link: e.target.value })} />
            </Field>
            <Field label={tr.technologies}>
              <Input placeholder={tr.technologiesPh} value={proj.technologies}
                onChange={(e) => upd(proj.id, { technologies: e.target.value })} />
            </Field>
          </div>
        </div>
      ))}

      <button className="btn btn--secondary" onClick={add}>{tr.addProject}</button>
    </div>
  );
}

// ── Step 6: Certifications ────────────────────────────────────────────────────

function StepCertifications({ data, update, lang }: { data: CVData; update: (p: Partial<CVData>) => void; lang: Lang }) {
  const tr = t(lang);

  const add = () => update({
    certifications: [...data.certifications, { id: uid(), name: "", issuer: "", date: "", link: "" }]
  });

  const upd = (id: string, patch: Partial<Certification>) =>
    update({ certifications: data.certifications.map((c) => c.id === id ? { ...c, ...patch } : c) });

  const del = (id: string) => update({ certifications: data.certifications.filter((c) => c.id !== id) });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      {data.certifications.length === 0 && (
        <EmptyState icon="🏆" title={tr.noCertifications} sub={tr.noCertificationsSub} />
      )}

      {data.certifications.map((cert, i) => (
        <div key={cert.id} className="entry-card">
          <div className="entry-card__header">
            <div className="entry-card__number">
              <div className="entry-card__number-badge" style={{ background: "#FFF8E1", color: "#B45309" }}>{i + 1}</div>
              {tr.certifications}
            </div>
            <button className="btn btn--sm btn--danger" onClick={() => del(cert.id)}>{tr.delete}</button>
          </div>

          <Field label={tr.certName}>
            <Input placeholder={tr.certNamePh} value={cert.name} onChange={(e) => upd(cert.id, { name: e.target.value })} />
          </Field>
          <div className="field-row">
            <Field label={tr.certIssuer}>
              <Input placeholder={tr.certIssuerPh} value={cert.issuer} onChange={(e) => upd(cert.id, { issuer: e.target.value })} />
            </Field>
            <Field label={tr.certDate}>
              <Input placeholder={tr.certDatePh} value={cert.date} onChange={(e) => upd(cert.id, { date: e.target.value })} />
            </Field>
          </div>
          <Field label={tr.certLink}>
            <Input placeholder={tr.certLinkPh} value={cert.link} onChange={(e) => upd(cert.id, { link: e.target.value })} />
          </Field>
        </div>
      ))}

      <button className="btn btn--secondary" onClick={add}>{tr.addCertification}</button>
    </div>
  );
}

// ── Step 7: Langues ───────────────────────────────────────────────────────────

function StepLangues({ data, update, lang }: { data: CVData; update: (p: Partial<CVData>) => void; lang: Lang }) {
  const tr = t(lang);

  const add = () => update({
    languages: [...data.languages, { id: uid(), lang: "", level: tr.langLevels[2] }]
  });

  const upd = (id: string, patch: Partial<LangEntry>) =>
    update({ languages: data.languages.map((l) => l.id === id ? { ...l, ...patch } : l) });

  const del = (id: string) => update({ languages: data.languages.filter((l) => l.id !== id) });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      {data.languages.length === 0 && (
        <EmptyState icon="🌍" title={tr.noLanguages} sub={tr.noLanguagesSub} />
      )}

      {data.languages.map((entry) => (
        <div key={entry.id} className="lang-row">
          <input className="field-input field-input--inline" style={{ flex: 1, padding: "10px 12px" }}
            placeholder={tr.langNamePh} value={entry.lang}
            onChange={(e) => upd(entry.id, { lang: e.target.value })} />
          <select className="field-select" style={{ flex: 1, padding: "10px 12px" }}
            value={entry.level} onChange={(e) => upd(entry.id, { level: e.target.value })}>
            {tr.langLevels.map((lv) => <option key={lv} value={lv}>{lv}</option>)}
          </select>
          <button className="skill-row__remove" onClick={() => del(entry.id)}>✕</button>
        </div>
      ))}

      <button className="btn btn--secondary" onClick={add}>{tr.addLanguage}</button>
    </div>
  );
}

// ── Step 8: Activités ─────────────────────────────────────────────────────────

function StepInterets({ data, update, lang }: { data: CVData; update: (p: Partial<CVData>) => void; lang: Lang }) {
  const tr = t(lang);
  const [input, setInput] = useState("");

  const add = () => {
    const trimmed = input.trim();
    if (!trimmed || data.interests.includes(trimmed)) return;
    update({ interests: [...data.interests, trimmed] });
    setInput("");
  };

  const del = (item: string) => update({ interests: data.interests.filter((i) => i !== item) });

  const presets = tr.interestsPresets || [];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div className="skill-add-row">
        <input className="field-input" placeholder={tr.interestPh} value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); add(); } }} />
        <button className="add-btn" style={{ background: "linear-gradient(135deg, #FF6B6B, #FF8E53)" }} onClick={add}>+</button>
      </div>

      <div className="skill-suggestions">
        {presets.filter((p) => !data.interests.includes(p)).slice(0, 8).map((p) => (
          <button key={p} className="suggestion-chip" onClick={() => {
            if (!data.interests.includes(p)) update({ interests: [...data.interests, p] });
          }}>{p}</button>
        ))}
      </div>

      {data.interests.length === 0 && (
        <EmptyState icon="❤️" title={tr.noInterests} sub={tr.noInterestsSub} />
      )}

      {data.interests.length > 0 && (
        <div className="chips-list">
          {data.interests.map((item) => (
            <span key={item} className="chip chip--amber">
              {item}
              <button className="chip__remove" onClick={() => del(item)}>✕</button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Form Screen (orchestrator) ────────────────────────────────────────────────

const STEP_COUNT = 8;
// Nouvel ordre : 0:Infos, 1:Formation, 2:Expérience, 3:Compétences, 4:Projets, 5:Certifications, 6:Langues, 7:Activités
const STEP_ORDER = [0, 1, 2, 3, 4, 5, 6, 7];

export function FormScreen({ lang, data, update, onPreview }: {
  lang: Lang;
  data: CVData;
  update: (p: Partial<CVData>) => void;
  onPreview: () => void;
}) {
  const [step, setStep] = useState(0);
  const tr = t(lang);
  const isRTL = lang === "ar";

  // Map les étapes réelles vers l'ordre affiché
  const actualStep = STEP_ORDER[step];

  const canGoNext = useCallback(() => {
    if (step === 0) return data.name.trim().length > 0 && data.title.trim().length > 0;
    return true;
  }, [step, data.name, data.title]);

  const goNext = () => {
    if (step < STEP_COUNT - 1) setStep(step + 1);
    else onPreview();
  };

  const goBack = () => {
    if (step > 0) setStep(step - 1);
  };

  const renderStep = () => {
    const props = { data, update, lang };
    const s = actualStep;
    switch (s) {
      case 0: return <StepCoordonnees {...props} />;
      case 1: return <StepFormation {...props} />;
      case 2: return <StepExperience {...props} />;
      case 3: return <StepCompetences {...props} />;
      case 4: return <StepProjets {...props} />;
      case 5: return <StepCertifications {...props} />;
      case 6: return <StepLangues {...props} />;
      case 7: return <StepInterets {...props} />;
      default: return <StepCoordonnees {...props} />;
    }
  };

  const progress = ((step + 1) / STEP_COUNT) * 100;

  // Afficher les noms des étapes dans le bon ordre
  const displaySteps = STEP_ORDER.map((i) => ({ icon: tr.stepsIcons[i], label: tr.steps[i] }));

  return (
    <div className="form-screen" dir={tr.dir}>
      {/* Header */}
      <div className="step-header">
        <div className="step-header__top">
          <div className="step-header__info">
            <div className="step-header__count">{tr.stepOf(step + 1, STEP_COUNT)}</div>
            <div className="step-header__name">
              {tr.stepsIcons[actualStep]} {tr.steps[actualStep]}
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {/* Bouton de retour à l'accueil */}
            <button
              onClick={() => {
                if (confirm(lang === "fr" ? "Quitter le formulaire ? Vos données seront perdues." : "الخروج من النموذج؟ ستضيع بياناتك.")) {
                  window.location.href = "/";
                }
              }}
              style={{
                background: "var(--surface)",
                border: "1.5px solid var(--border)",
                borderRadius: 100,
                padding: "6px 14px",
                fontSize: 12,
                fontWeight: 700,
                color: "var(--text-2)",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 4,
                fontFamily: "var(--font-display)",
                transition: "all var(--transition)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--secondary)";
                e.currentTarget.style.color = "var(--secondary)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--border)";
                e.currentTarget.style.color = "var(--text-2)";
              }}
            >
              🏠 {lang === "fr" ? "Accueil" : "الرئيسية"}
            </button>
            <button className="step-header__preview-btn" onClick={onPreview}>
              {isRTL ? "← معاينة" : "Aperçu →"}
            </button>
          </div>
        </div>

        {/* Progress bar */}
        <div className="step-progress-bar">
          <div className="step-progress-fill" style={{ width: `${progress}%` }} />
        </div>

        {/* Step bubbles */}
        <div className="step-bubbles">
          {displaySteps.map((s, i) => (
            <div
              key={i}
              className={`step-bubble ${i === step ? "step-bubble--active" : i < step ? "step-bubble--done" : ""}`}
              onClick={() => { if (i <= step || i === step + 1) setStep(i); }}
            >
              <div className="step-bubble__dot">
                {i < step ? "✓" : s.icon}
              </div>
              <div className="step-bubble__label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="step-body" key={step}>
        {renderStep()}
      </div>

      {/* Navigation */}
      <div className="step-nav">
        {step > 0 ? (
          <button className="btn btn--secondary" style={{ flex: 1 }} onClick={goBack}>
            {tr.back}
          </button>
        ) : (
          <div style={{ flex: 1 }} />
        )}
        <button
          className="btn btn--primary"
          style={{ flex: 2 }}
          onClick={goNext}
          disabled={!canGoNext()}>
          {step === STEP_COUNT - 1 ? tr.preview : tr.next}
        </button>
      </div>
    </div>
  );
}