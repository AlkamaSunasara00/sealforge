"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  Check,
  ChevronDown,
  Clock,
  Disc,
  Droplets,
  Phone,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  Wrench,
} from "lucide-react";
import Button from "@/components/common/Button";
import Reveal from "@/components/about/Reveal";
import { companyInfo } from "@/data/company";
import {
  ENQUIRY_TYPES,
  EQUIPMENT_FIELDS,
  EXISTING_SEAL_FIELDS,
  FLUID_FIELDS,
  NATURE_OPTIONS,
  OTHER_FIELDS,
  SPECIAL_FEATURES,
} from "@/lib/enquirySchema";

const DRAFT_STORAGE_KEY = "sealforge_enquiry_draft_v1";
const DEFAULT_CATEGORY = ENQUIRY_TYPES[0];
const DEFAULT_NATURE = "Direct Replacement / Cross-Reference";

const datasheetTabs = [
  { id: "equipment", label: "Equipment", Icon: Wrench },
  { id: "seal", label: "Existing Seal", Icon: Disc },
  { id: "fluid", label: "Fluid & Duty", Icon: Droplets },
  { id: "other", label: "Other & Features", Icon: SlidersHorizontal },
];

const controlClass =
  "w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 text-sm text-brand-950 placeholder:text-slate-400 transition-all duration-200 hover:border-slate-300 focus:border-[#253664] focus:bg-white focus:outline-none focus:ring-3 focus:ring-[#253664]/12 motion-reduce:transition-none";
const labelClass = "block text-xs font-semibold tracking-tight text-slate-700";

function Field({ label, required, children }) {
  const id = useId();

  return (
    <div className="min-w-0 space-y-1.5">
      <label htmlFor={id} className={labelClass}>
        {label}
        {required && <span aria-hidden="true" className="ml-1 text-bronze-600">*</span>}
      </label>
      {children(id)}
    </div>
  );
}

function TextField({ label, required, ...props }) {
  return (
    <Field label={label} required={required}>
      {(id) => (
        <input
          id={id}
          type="text"
          {...props}
          required={required}
          className={`${controlClass} h-11`}
        />
      )}
    </Field>
  );
}

function SelectField({ name, label, options, defaultValue, required }) {
  return (
    <Field label={label} required={required}>
      {(id) => (
        <div className="relative">
          <select
            id={id}
            name={name}
            defaultValue={defaultValue}
            required={required}
            className={`${controlClass} h-11 appearance-none py-2 pr-9 cursor-pointer`}
          >
            {options.map((option) => <option key={option}>{option}</option>)}
          </select>
          <ChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#253664]"
          />
        </div>
      )}
    </Field>
  );
}

function RenderFieldList({ fields }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {fields.map((field) =>
        field.type === "select" ? (
          <SelectField
            key={field.name}
            name={field.name}
            label={field.label}
            options={field.options}
            defaultValue={field.options[0]}
          />
        ) : (
          <TextField key={field.name} {...field} />
        )
      )}
    </div>
  );
}

function serializeFormPayload(formElement) {
  const formData = new FormData(formElement);
  const payload = {};

  for (const [key, value] of formData.entries()) {
    payload[key] = typeof value === "string" ? value : "";
  }

  for (const [flagKey] of SPECIAL_FEATURES) {
    payload[flagKey] = formData.has(flagKey);
  }

  return payload;
}

function hasDraftData(payload, category) {
  if (category && category !== DEFAULT_CATEGORY) return true;

  for (const [flagKey] of SPECIAL_FEATURES) {
    if (payload[flagKey]) return true;
  }

  for (const [key, value] of Object.entries(payload)) {
    if (key === "enquiryType" || typeof value !== "string") continue;
    const trimmed = value.trim();
    if (!trimmed) continue;
    if (key === "nature" && trimmed === DEFAULT_NATURE) continue;
    if (trimmed === "Not Specified") continue;
    return true;
  }

  return false;
}

function clearSavedDraft() {
  try {
    window.localStorage.removeItem(DRAFT_STORAGE_KEY);
  } catch {
    // Ignore storage access errors in restricted browsing modes.
  }
}

function saveDraftToStorage(formEl, { selectedCategory, showDatasheet, activeTab }) {
  if (!formEl) return;

  const payload = serializeFormPayload(formEl);
  payload.enquiryType = selectedCategory;

  if (!hasDraftData(payload, selectedCategory)) {
    clearSavedDraft();
    return;
  }

  try {
    window.localStorage.setItem(
      DRAFT_STORAGE_KEY,
      JSON.stringify({
        fields: payload,
        ui: { selectedCategory, showDatasheet, activeTab },
      }),
    );
  } catch {
    // Ignore quota or storage errors cleanly.
  }
}

export default function ContactForm() {
  const formRef = useRef(null);
  const cardRef = useRef(null);
  const operatingId = useId();
  const [selectedCategory, setSelectedCategory] = useState(DEFAULT_CATEGORY);
  const [showDatasheet, setShowDatasheet] = useState(false);
  const [activeTab, setActiveTab] = useState("equipment");
  const [draftRestored, setDraftRestored] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [statusType, setStatusType] = useState("idle"); // "idle" | "success" | "error"
  const [submittedSummary, setSubmittedSummary] = useState(null);

  // Restore half-filled draft from localStorage on mount if available.
  useEffect(() => {
    let frameId;
    try {
      const raw = window.localStorage.getItem(DRAFT_STORAGE_KEY);
      if (!raw) return undefined;

      const parsed = JSON.parse(raw);
      const fields = parsed?.fields;
      const ui = parsed?.ui;
      if (!fields || typeof fields !== "object") return undefined;

      const formEl = formRef.current;
      if (!formEl) return undefined;

      if (!hasDraftData(fields, ui?.selectedCategory)) {
        clearSavedDraft();
        return undefined;
      }

      const flagSet = new Set(SPECIAL_FEATURES.map(([key]) => key));

      for (const [name, value] of Object.entries(fields)) {
        if (name === "enquiryType") continue;
        const control = formEl.elements.namedItem(name);
        if (!control || typeof control === "string") continue;
        if (flagSet.has(name) && "checked" in control) {
          control.checked = Boolean(value);
        } else if ("value" in control && typeof value === "string") {
          control.value = value;
        }
      }

      frameId = window.requestAnimationFrame(() => {
        if (ui?.selectedCategory && ENQUIRY_TYPES.includes(ui.selectedCategory)) {
          setSelectedCategory(ui.selectedCategory);
        }
        if (typeof ui?.showDatasheet === "boolean") {
          setShowDatasheet(ui.showDatasheet);
        }
        if (ui?.activeTab && datasheetTabs.some((t) => t.id === ui.activeTab)) {
          setActiveTab(ui.activeTab);
        }
        setDraftRestored(true);
      });
    } catch {
      clearSavedDraft();
    }

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  // Scroll smoothly to the confirmation card after it mounts so it never hides above the viewport.
  useEffect(() => {
    if (statusType !== "success" || !submittedSummary || !cardRef.current) {
      return undefined;
    }

    let innerFrameId;
    const frameId = window.requestAnimationFrame(() => {
      innerFrameId = window.requestAnimationFrame(() => {
        if (!cardRef.current) return;
        window.__lenis?.resize();
        const top = Math.max(
          0,
          cardRef.current.getBoundingClientRect().top + window.scrollY - 92,
        );
        if (window.__lenis) {
          window.__lenis.scrollTo(top, { duration: 0.65 });
        } else {
          window.scrollTo({ top, behavior: "smooth" });
        }
      });
    });

    return () => {
      window.cancelAnimationFrame(frameId);
      if (innerFrameId) window.cancelAnimationFrame(innerFrameId);
    };
  }, [statusType, submittedSummary]);

  function persistDraft(overrides = {}) {
    saveDraftToStorage(formRef.current, {
      selectedCategory: overrides.selectedCategory ?? selectedCategory,
      showDatasheet: overrides.showDatasheet ?? showDatasheet,
      activeTab: overrides.activeTab ?? activeTab,
    });
  }

  function handleCategoryChange(cat) {
    setSelectedCategory(cat);
    if (statusType !== "idle") {
      setStatusMessage("");
      setStatusType("idle");
    }
    persistDraft({ selectedCategory: cat });
  }

  function handleClearDraft() {
    clearSavedDraft();
    formRef.current?.reset();
    setSelectedCategory(DEFAULT_CATEGORY);
    setShowDatasheet(false);
    setActiveTab("equipment");
    setDraftRestored(false);
    setStatusMessage("");
    setStatusType("idle");
  }

  function handleSendAnother() {
    setSubmittedSummary(null);
    setStatusMessage("");
    setStatusType("idle");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (isSubmitting) return;

    const formElement = event.currentTarget;
    setIsSubmitting(true);
    setStatusMessage("");
    setStatusType("idle");

    try {
      const payload = serializeFormPayload(formElement);

      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.ok) {
        throw new Error(result.error || "Could not send your enquiry. Please try again.");
      }

      // Clear saved draft on confirmed send so submitted data is never kept in localStorage.
      clearSavedDraft();
      formElement.reset();
      setSelectedCategory(DEFAULT_CATEGORY);
      setShowDatasheet(false);
      setActiveTab("equipment");
      setDraftRestored(false);

      setSubmittedSummary({
        fullName: payload.fullName,
        companyName: payload.companyName,
        workEmail: payload.workEmail,
        enquiryType: payload.enquiryType,
        enquiryNo: payload.enquiryNo || "",
      });
      setStatusType("success");
      setStatusMessage(
        "Enquiry sent to the SealForge technical desk. An engineer will respond within 24 business hours.",
      );
    } catch (error) {
      setStatusType("error");
      setStatusMessage(error?.message || "Something went wrong. Your details have been preserved.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section
      id="conversation"
      aria-labelledby="contact-form-title"
      className="scroll-mt-24 border-b border-slate-200 bg-slate-50/70 py-14 sm:py-18 lg:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Sticky Engineering Brief Panel */}
          <aside className="lg:col-span-4 lg:sticky lg:top-[84px] lg:self-start space-y-5">
            <Reveal>
              <div className="relative isolate overflow-hidden rounded-3xl bg-brand-950 p-6 sm:p-8 text-white shadow-[0_24px_60px_-24px_rgba(10,17,34,0.45)]">
                <div
                  aria-hidden="true"
                  className="bg-grid-pattern absolute inset-0 -z-10 opacity-[0.07]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-20 -top-20 -z-10 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(182,129,42,0.24)_0%,transparent_70%)] blur-2xl"
                />

                <div className="inline-flex items-center gap-2 text-[11px] font-mono font-bold tracking-widest uppercase text-bronze-300 mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-bronze-400" />
                  <span>Seal Selection &amp; Enquiry</span>
                </div>

                <h2
                  id="contact-form-title"
                  className="text-2xl sm:text-3xl font-bold tracking-tight leading-tight"
                >
                  Tell us about your{" "}
                  <span className="text-bronze-400">application.</span>
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-steel-200">
                  Share your equipment, fluid, or replacement seal details. Fill in
                  as much as you have—our application engineers handle the rest.
                </p>

                {/* 3-Step Roadmap */}
                <div className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                  {[
                    { step: "01", title: "Enquiry & Application", sub: "Category, remarks & reference" },
                    { step: "02", title: "Technical Datasheet", sub: "Optional equipment, seal & fluid specs" },
                    { step: "03", title: "Purchaser Details", sub: "Contact person & plant location" },
                  ].map((item) => (
                    <div
                      key={item.step}
                      className="flex items-start gap-3 rounded-xl bg-white/[0.04] border border-white/10 px-3.5 py-2.5"
                    >
                      <span className="mt-0.5 inline-flex h-5 w-6 shrink-0 items-center justify-center rounded-md bg-bronze-500/20 font-mono text-[10px] font-bold text-bronze-300">
                        {item.step}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-white">{item.title}</p>
                        <p className="text-[11px] text-steel-300">{item.sub}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Guarantees */}
                <div className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs font-mono text-steel-200">
                  <div className="flex items-center gap-2">
                    <Clock aria-hidden="true" className="h-3.5 w-3.5 text-bronze-400 shrink-0" />
                    <span>Response within 24 business hours</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5 text-bronze-400 shrink-0" />
                    <span>Direct engineer review</span>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Urgent Breakdown Support Card */}
            <Reveal delay={80}>
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#253664] text-bronze-300">
                    <Phone aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
                      Urgent Support
                    </p>
                    <a
                      href={`tel:${companyInfo.phone.replace(/\s+/g, "")}`}
                      className="text-sm font-bold text-brand-950 hover:text-[#253664] transition-colors"
                    >
                      {companyInfo.phoneDisplay}
                    </a>
                  </div>
                </div>
                <a
                  href={`tel:${companyInfo.phone.replace(/\s+/g, "")}`}
                  className="shrink-0 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-brand-950 hover:bg-[#253664] hover:border-[#253664] hover:text-white transition-colors"
                >
                  Call
                </a>
              </div>
            </Reveal>
          </aside>

          {/* Right Interactive Form / Confirmation Card */}
          <div ref={cardRef} className="lg:col-span-8">
            <Reveal delay={60}>
              {statusType === "success" && submittedSummary ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white px-6 py-12 sm:px-10 sm:py-16 text-center shadow-[0_24px_60px_-24px_rgba(10,17,34,0.12)]"
                >
                  {/* Big Green Circle with Centered Tick Mark */}
                  <div className="mx-auto flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full bg-emerald-500 text-white ring-8 ring-emerald-100 shadow-[0_14px_34px_-10px_rgba(16,185,129,0.55)]">
                    <Check aria-hidden="true" className="h-10 w-10 sm:h-12 sm:w-12 stroke-[2.75]" />
                  </div>

                  {/* Thank You Message */}
                  <div className="mx-auto mt-7 max-w-lg space-y-2.5">
                    <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-brand-950">
                      Thank you, {submittedSummary.fullName}!
                    </h3>
                    <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                      Your technical enquiry for{" "}
                      <strong className="font-semibold text-brand-950">
                        {submittedSummary.enquiryType}
                      </strong>{" "}
                      has been submitted successfully. Our engineering team will
                      respond within 24 business hours.
                    </p>
                  </div>

                  {/* Compact Submission Infos */}
                  <div className="mx-auto mt-7 max-w-md rounded-2xl border border-slate-200/80 bg-slate-50/80 px-5 py-4 text-left space-y-2.5 text-xs sm:text-sm">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Company
                      </span>
                      <span className="font-semibold text-brand-950 text-right">
                        {submittedSummary.companyName}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Reply-To
                      </span>
                      <span className="font-semibold text-brand-950 break-all text-right">
                        {submittedSummary.workEmail}
                      </span>
                    </div>
                    {submittedSummary.enquiryNo && (
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500">
                          Reference No.
                        </span>
                        <span className="font-mono font-semibold text-bronze-700 text-right">
                          {submittedSummary.enquiryNo}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <Button variant="primary" type="button" onClick={handleSendAnother}>
                      Submit another enquiry
                    </Button>
                  </div>
                </div>
              ) : (
                <form
                  ref={formRef}
                  onInput={() => {
                    if (statusType !== "idle") {
                      setStatusMessage("");
                      setStatusType("idle");
                    }
                    persistDraft();
                  }}
                  onChange={() => {
                    if (statusType !== "idle") {
                      setStatusMessage("");
                      setStatusType("idle");
                    }
                    persistDraft();
                  }}
                  onSubmit={handleSubmit}
                  className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-[0_24px_60px_-24px_rgba(10,17,34,0.12)]"
                >
                  {draftRestored && (
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-bronze-200/80 bg-bronze-50/90 px-5 py-2.5 text-xs text-brand-950 sm:px-8 lg:px-10">
                      <span className="font-medium">
                        Saved draft restored from your previous session.
                      </span>
                      <button
                        type="button"
                        onClick={handleClearDraft}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-bronze-300 bg-white px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-brand-950 hover:border-[#253664] hover:text-[#253664] transition-colors cursor-pointer"
                      >
                        <RotateCcw aria-hidden="true" className="h-3 w-3" />
                        <span>Clear draft</span>
                      </button>
                    </div>
                  )}

                  <div className="space-y-9 p-5 sm:p-8 lg:p-10">
                    {/* Step 01: Application & Enquiry */}
                    <fieldset className="min-w-0 space-y-6">
                      <div className="flex items-center justify-between gap-3 border-b border-slate-200/80 pb-3.5">
                        <div className="flex items-center gap-3">
                          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#253664] font-mono text-xs font-bold text-white">
                            01
                          </span>
                          <legend className="text-lg font-bold tracking-tight text-brand-950">
                            Enquiry &amp; application overview
                          </legend>
                        </div>
                        <span className="hidden sm:inline-block font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                          Required
                        </span>
                      </div>

                      {/* Interactive Product Category Pills */}
                      <div className="space-y-2">
                        <span className={labelClass}>
                          Product category <span aria-hidden="true" className="text-bronze-600">*</span>
                        </span>
                        <input type="hidden" name="enquiryType" value={selectedCategory} />
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {ENQUIRY_TYPES.map((cat) => {
                            const isSelected = selectedCategory === cat;
                            return (
                              <button
                                key={cat}
                                type="button"
                                onClick={() => handleCategoryChange(cat)}
                                aria-pressed={isSelected}
                                className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-[13px] font-semibold transition-all cursor-pointer ${
                                  isSelected
                                    ? "border-[#253664] bg-[#253664] text-white shadow-xs"
                                    : "border-slate-200 bg-slate-50/60 text-brand-950 hover:border-[#253664]/40 hover:bg-white"
                                }`}
                              >
                                <span className="truncate">{cat}</span>
                                {isSelected && (
                                  <Check aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-bronze-300" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                        <SelectField
                          name="nature"
                          label="Enquiry type"
                          options={NATURE_OPTIONS}
                          defaultValue={DEFAULT_NATURE}
                        />
                        <TextField
                          name="enquiryNo"
                          label="Enquiry / Reference No. (optional)"
                          placeholder="e.g. ENQ-2026-042"
                        />
                        <div className="sm:col-span-2">
                          <TextField
                            name="endUser"
                            label="End user / Plant (if different from buyer)"
                            placeholder="e.g. Reliance Jamnagar / Tata Chemicals"
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <Field label="Application details & remarks" required>
                            {(id) => (
                              <textarea
                                id={id}
                                name="message"
                                required
                                rows={4}
                                placeholder="Tell us which part you need to replace, what’s failing, or what you’re sizing for."
                                className={`${controlClass} block min-h-[8rem] resize-y py-3 leading-relaxed`}
                              />
                            )}
                          </Field>
                        </div>
                      </div>
                    </fieldset>

                    {/* Step 02: Expandable Technical Datasheet */}
                    <fieldset className="min-w-0 space-y-4">
                      <div className="flex items-center justify-between gap-3 border-b border-slate-200/80 pb-3.5">
                        <div className="flex items-center gap-3">
                          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#253664] font-mono text-xs font-bold text-white">
                            02
                          </span>
                          <legend className="text-lg font-bold tracking-tight text-brand-950">
                            Technical datasheet
                          </legend>
                        </div>
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                          Optional
                        </span>
                      </div>

                      <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-50/40">
                        <button
                          type="button"
                          aria-expanded={showDatasheet}
                          aria-controls={operatingId}
                          onClick={() => {
                            const nextOpen = !showDatasheet;
                            setShowDatasheet(nextOpen);
                            persistDraft({ showDatasheet: nextOpen });
                          }}
                          className="flex min-h-13 w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-slate-100/70 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#253664] cursor-pointer sm:px-5"
                        >
                          <span className="inline-flex items-center gap-2.5 text-sm font-semibold text-brand-950">
                            <SlidersHorizontal aria-hidden="true" className="h-4 w-4 text-bronze-600 shrink-0" />
                            <span>
                              {showDatasheet
                                ? "Hide equipment, seal & fluid datasheet"
                                : "Add equipment, existing seal & fluid operating details"}
                            </span>
                          </span>
                          <ChevronDown
                            aria-hidden="true"
                            className={`h-4 w-4 shrink-0 text-[#253664] motion-safe:transition-transform motion-safe:duration-300 ${showDatasheet ? "rotate-180" : ""}`}
                          />
                        </button>

                        <div
                          id={operatingId}
                          className={`grid motion-safe:transition-[grid-template-rows] motion-safe:duration-300 ${showDatasheet ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                        >
                          <div className="min-h-0 overflow-hidden">
                            <div className={`border-t border-slate-200/80 bg-white p-4 sm:p-5 ${showDatasheet ? "" : "invisible"}`}>
                              {/* Datasheet Tabs */}
                              <div
                                role="tablist"
                                aria-label="Technical datasheet sections"
                                className="mb-5 grid grid-cols-2 sm:grid-cols-4 gap-1.5 rounded-xl bg-slate-100/90 p-1.5 border border-slate-200/70"
                              >
                                {datasheetTabs.map(({ id, label, Icon }) => {
                                  const isSelected = activeTab === id;
                                  return (
                                    <button
                                      key={id}
                                      type="button"
                                      role="tab"
                                      aria-selected={isSelected}
                                      onClick={() => {
                                        setActiveTab(id);
                                        persistDraft({ activeTab: id });
                                      }}
                                      className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                                        isSelected
                                          ? "bg-[#253664] text-white shadow-xs"
                                          : "text-slate-600 hover:bg-white/80 hover:text-brand-950"
                                      }`}
                                    >
                                      <Icon className={`h-3.5 w-3.5 shrink-0 ${isSelected ? "text-bronze-300" : "text-slate-400"}`} />
                                      <span className="truncate">{label}</span>
                                    </button>
                                  );
                                })}
                              </div>

                              {/* Keep all tab panels mounted so values submit cleanly */}
                              <div className={activeTab === "equipment" ? "block" : "hidden"}>
                                <RenderFieldList fields={EQUIPMENT_FIELDS} />
                              </div>

                              <div className={activeTab === "seal" ? "block" : "hidden"}>
                                <RenderFieldList fields={EXISTING_SEAL_FIELDS} />
                              </div>

                              <div className={activeTab === "fluid" ? "block" : "hidden"}>
                                <RenderFieldList fields={FLUID_FIELDS} />
                              </div>

                              <div className={activeTab === "other" ? "block space-y-5" : "hidden"}>
                                <RenderFieldList fields={OTHER_FIELDS} />

                                <TextField
                                  name="installationConstraints"
                                  label="Special installation constraints"
                                  placeholder="e.g. Limited axial stuffing box length, sleeve clearance"
                                />

                                <div>
                                  <p className="mb-2.5 text-xs font-semibold text-slate-700">
                                    Operating &amp; feature flags
                                  </p>
                                  <div className="grid gap-2.5 sm:grid-cols-2">
                                    {SPECIAL_FEATURES.map(([name, label]) => (
                                      <label
                                        key={name}
                                        className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200/90 bg-slate-50/60 px-3.5 py-2.5 text-xs sm:text-sm text-brand-950 transition-colors hover:border-[#253664]/40 has-[:checked]:border-[#253664] has-[:checked]:bg-[#253664]/[0.05]"
                                      >
                                        <input
                                          type="checkbox"
                                          name={name}
                                          className="h-4 w-4 shrink-0 accent-[#253664]"
                                        />
                                        <span>{label}</span>
                                      </label>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </fieldset>

                    {/* Step 03: Purchaser & Contact Details */}
                    <fieldset className="min-w-0 space-y-5">
                      <div className="flex items-center justify-between gap-3 border-b border-slate-200/80 pb-3.5">
                        <div className="flex items-center gap-3">
                          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#253664] font-mono text-xs font-bold text-white">
                            03
                          </span>
                          <legend className="text-lg font-bold tracking-tight text-brand-950">
                            Purchaser &amp; contact details
                          </legend>
                        </div>
                        <span className="hidden sm:inline-block font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                          Required
                        </span>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                        <TextField name="fullName" label="Full name / Engineer" autoComplete="name" required />
                        <TextField name="companyName" label="Buyer / Company name" autoComplete="organization" required />
                        <TextField name="workEmail" label="Work email" type="email" autoComplete="email" required />
                        <TextField name="phoneNumber" label="Phone or WhatsApp number" type="tel" autoComplete="tel" required />
                        <div className="sm:col-span-2">
                          <TextField
                            name="location"
                            label="Plant or delivery location (optional)"
                            placeholder="City, state, and country"
                          />
                        </div>
                      </div>
                    </fieldset>
                  </div>

                  {/* Form Footer */}
                  <div className="flex flex-col gap-4 border-t border-slate-200/80 bg-slate-50/80 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
                    <div className="text-xs sm:text-sm text-slate-500">
                      <p>
                        Fields marked with <span className="font-semibold text-bronze-600">*</span> are required.
                      </p>
                      {statusType === "error" && (
                        <p
                          role="alert"
                          className="mt-2 rounded-lg bg-red-50 border border-red-200 px-3 py-1.5 text-xs sm:text-sm font-semibold text-red-700"
                        >
                          {statusMessage}
                        </p>
                      )}
                    </div>
                    <Button variant="primary" type="submit" disabled={isSubmitting} showArrow={!isSubmitting}>
                      {isSubmitting ? "Sending enquiry..." : "Submit enquiry"}
                    </Button>
                  </div>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
