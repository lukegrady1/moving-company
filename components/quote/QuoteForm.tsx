"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Home, Briefcase, Route, Music, Calendar, MapPin, Box, Star, User, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { COMPANY } from "@/lib/data/company";

type MoveType = "residential" | "commercial" | "long-distance" | "specialty";
type DateChoice = { date: string; flexible: boolean };

type FormState = {
  moveType: MoveType | null;
  date: DateChoice;
  origin: string;
  destination: string;
  size: string;
  specialItems: string[];
  name: string;
  phone: string;
  email: string;
};

const initialState: FormState = {
  moveType: null,
  date: { date: "", flexible: false },
  origin: "",
  destination: "",
  size: "",
  specialItems: [],
  name: "",
  phone: "",
  email: "",
};

const moveTypes: {
  value: MoveType;
  label: string;
  desc: string;
  icon: typeof Home;
}[] = [
  { value: "residential", label: "Residential", desc: "Home or apartment move", icon: Home },
  { value: "commercial", label: "Commercial", desc: "Office or retail space", icon: Briefcase },
  { value: "long-distance", label: "Long-distance", desc: "Across state lines", icon: Route },
  { value: "specialty", label: "Specialty", desc: "Piano, safe, art, or unique items", icon: Music },
];

const sizes = [
  "Studio",
  "1 bedroom",
  "2 bedrooms",
  "3 bedrooms",
  "4+ bedrooms",
  "Office < 2,500 sqft",
  "Office 2,500–10,000 sqft",
  "Office > 10,000 sqft",
];

const specialItems = [
  "Piano",
  "Safe",
  "Fine art",
  "Antiques",
  "Pool table",
  "Hot tub",
  "Gun safe",
  "Wine collection",
];

const STEPS = [
  { key: "moveType", label: "Move type", icon: Box },
  { key: "date", label: "Date", icon: Calendar },
  { key: "origin", label: "Origin", icon: MapPin },
  { key: "destination", label: "Destination", icon: MapPin },
  { key: "size", label: "Size", icon: Home },
  { key: "specialItems", label: "Special items", icon: Star },
  { key: "contact", label: "Contact", icon: User },
];

export function QuoteForm() {
  const [step, setStep] = useState(0);
  const [state, setState] = useState<FormState>(initialState);
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setState((s) => ({ ...s, [key]: value }));

  const next = () => setStep((s) => Math.min(s + 1, STEPS.length - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  const canAdvance = () => {
    switch (step) {
      case 0:
        return !!state.moveType;
      case 1:
        return state.date.flexible || !!state.date.date;
      case 2:
        return state.origin.trim().length > 3;
      case 3:
        return state.destination.trim().length > 3;
      case 4:
        return !!state.size;
      case 5:
        return true; // optional
      case 6:
        return (
          state.name.trim().length > 1 &&
          state.phone.trim().length >= 10 &&
          /\S+@\S+\.\S+/.test(state.email)
        );
      default:
        return false;
    }
  };

  const submit = async () => {
    setSubmitting(true);
    // Simulate submission
    await new Promise((r) => setTimeout(r, 800));
    const params = new URLSearchParams({ name: state.name.split(" ")[0] });
    router.push(`/quote/success?${params.toString()}`);
  };

  const progress = ((step + 1) / STEPS.length) * 100;

  return (
    <div className="container-tight pt-8 pb-32 md:pt-12">
      <div className="max-w-3xl mx-auto">
        {/* Header / progress */}
        <div className="mb-10 md:mb-14">
          <div className="flex items-center justify-between text-xs uppercase tracking-eyebrow text-ink-muted mb-3">
            <span>Takes 90 seconds</span>
            <span>
              Step {step + 1} of {STEPS.length}
            </span>
          </div>
          <div className="h-1 w-full bg-rule rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-signal"
              initial={false}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            {step === 0 && (
              <Step
                title="What are we moving?"
                subtitle="Pick the option that fits best — we'll dial it in from there."
              >
                <div className="grid gap-3 sm:grid-cols-2">
                  {moveTypes.map((m) => {
                    const Icon = m.icon;
                    const selected = state.moveType === m.value;
                    return (
                      <button
                        key={m.value}
                        onClick={() => update("moveType", m.value)}
                        className={cn(
                          "flex items-start gap-4 rounded border-[1.5px] p-5 text-left transition-all",
                          selected
                            ? "border-signal bg-signal/5"
                            : "border-rule hover:border-ink"
                        )}
                      >
                        <Icon
                          className={cn(
                            "h-6 w-6 mt-0.5 stroke-[1.5] transition-colors",
                            selected ? "text-signal" : "text-ink-muted"
                          )}
                          aria-hidden
                        />
                        <div>
                          <p className="font-serif text-xl font-semibold">
                            {m.label}
                          </p>
                          <p className="text-sm text-ink-muted mt-0.5">{m.desc}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </Step>
            )}

            {step === 1 && (
              <Step
                title="When are you moving?"
                subtitle="A rough date is fine. Flexible is even better."
              >
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Move date
                    </label>
                    <input
                      type="date"
                      value={state.date.date}
                      disabled={state.date.flexible}
                      onChange={(e) =>
                        update("date", { ...state.date, date: e.target.value })
                      }
                      className="w-full border-b-[1.5px] border-rule bg-transparent py-3 text-lg outline-none focus:border-signal disabled:opacity-40"
                    />
                  </div>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={state.date.flexible}
                      onChange={(e) =>
                        update("date", {
                          date: e.target.checked ? "" : state.date.date,
                          flexible: e.target.checked,
                        })
                      }
                      className="h-5 w-5 accent-signal"
                    />
                    <span className="text-[15px]">My date is flexible</span>
                  </label>
                </div>
              </Step>
            )}

            {step === 2 && (
              <Step
                title="Where are you moving from?"
                subtitle="Street address or city/zip — whatever you've got."
              >
                <input
                  type="text"
                  autoFocus
                  value={state.origin}
                  onChange={(e) => update("origin", e.target.value)}
                  placeholder="e.g. 142 Beacon St, Boston, MA"
                  className="w-full border-b-[1.5px] border-rule bg-transparent py-3 text-lg outline-none focus:border-signal placeholder:text-ink-muted/60"
                />
              </Step>
            )}

            {step === 3 && (
              <Step
                title="And where are you headed?"
                subtitle="Destination address, city, or even just a state if you don't know yet."
              >
                <input
                  type="text"
                  autoFocus
                  value={state.destination}
                  onChange={(e) => update("destination", e.target.value)}
                  placeholder="e.g. Newton, MA"
                  className="w-full border-b-[1.5px] border-rule bg-transparent py-3 text-lg outline-none focus:border-signal placeholder:text-ink-muted/60"
                />
              </Step>
            )}

            {step === 4 && (
              <Step
                title="How big is the move?"
                subtitle="A rough size is enough — we'll get exact on the walkthrough."
              >
                <div className="grid gap-2 sm:grid-cols-2">
                  {sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => update("size", s)}
                      className={cn(
                        "rounded border-[1.5px] px-5 py-4 text-left transition-all",
                        state.size === s
                          ? "border-signal bg-signal/5"
                          : "border-rule hover:border-ink"
                      )}
                    >
                      <span className="font-serif text-lg">{s}</span>
                    </button>
                  ))}
                </div>
              </Step>
            )}

            {step === 5 && (
              <Step
                title="Anything special?"
                subtitle="Items that need extra care. Skip if none apply."
              >
                <div className="grid gap-2 sm:grid-cols-2">
                  {specialItems.map((item) => {
                    const checked = state.specialItems.includes(item);
                    return (
                      <button
                        key={item}
                        onClick={() => {
                          const next = checked
                            ? state.specialItems.filter((i) => i !== item)
                            : [...state.specialItems, item];
                          update("specialItems", next);
                        }}
                        className={cn(
                          "flex items-center gap-3 rounded border-[1.5px] px-5 py-4 text-left transition-all",
                          checked
                            ? "border-signal bg-signal/5"
                            : "border-rule hover:border-ink"
                        )}
                      >
                        <span
                          className={cn(
                            "flex h-5 w-5 items-center justify-center rounded border-[1.5px] transition-colors",
                            checked ? "border-signal bg-signal" : "border-ink-muted"
                          )}
                        >
                          {checked && <Check className="h-3 w-3 text-white stroke-[3]" />}
                        </span>
                        <span className="font-serif text-lg">{item}</span>
                      </button>
                    );
                  })}
                </div>
              </Step>
            )}

            {step === 6 && (
              <Step
                title="Where should we send the quote?"
                subtitle="No spam, no sharing, no automated calls. We'll be in touch within 2 business hours."
              >
                <div className="space-y-6 max-w-lg">
                  <Field
                    label="Your name"
                    value={state.name}
                    onChange={(v) => update("name", v)}
                    placeholder="First and last"
                    autoFocus
                  />
                  <Field
                    label="Phone"
                    type="tel"
                    value={state.phone}
                    onChange={(v) => update("phone", v)}
                    placeholder="(555) 123-4567"
                  />
                  <Field
                    label="Email"
                    type="email"
                    value={state.email}
                    onChange={(v) => update("email", v)}
                    placeholder="you@example.com"
                  />
                </div>
              </Step>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Nav */}
        <div className="mt-12 flex items-center justify-between border-t border-rule pt-6">
          {step > 0 ? (
            <button
              onClick={back}
              className="flex items-center gap-2 text-ink-muted hover:text-ink transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </button>
          ) : (
            <Link
              href="/"
              className="flex items-center gap-2 text-ink-muted hover:text-ink transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Cancel
            </Link>
          )}

          {step < STEPS.length - 1 ? (
            <button
              onClick={next}
              disabled={!canAdvance()}
              className="btn-primary disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none"
            >
              Continue
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              onClick={submit}
              disabled={!canAdvance() || submitting}
              className="btn-primary disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none"
            >
              {submitting ? "Sending…" : "Send my quote request"}
              {!submitting && <ArrowRight className="h-4 w-4" />}
            </button>
          )}
        </div>

        {/* Reassurance footer */}
        <p className="mt-10 text-center text-xs text-ink-muted">
          Already moving today? Skip the form and call{" "}
          <a href={COMPANY.phoneHref} className="text-signal font-medium">
            {COMPANY.phone}
          </a>
          .
        </p>
      </div>
    </div>
  );
}

function Step({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h1
        className="font-serif font-semibold text-balance"
        style={{ fontSize: "clamp(2rem, 4vw, 3rem)", lineHeight: "1.1", letterSpacing: "-0.02em" }}
      >
        {title}
      </h1>
      <p className="mt-3 text-ink-muted text-balance max-w-xl">{subtitle}</p>
      <div className="mt-10">{children}</div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  autoFocus,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  autoFocus?: boolean;
}) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-eyebrow text-ink-muted mb-2 font-medium">
        {label}
      </label>
      <input
        type={type}
        value={value}
        autoFocus={autoFocus}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full border-b-[1.5px] border-rule bg-transparent py-3 text-lg outline-none focus:border-signal placeholder:text-ink-muted/60"
      />
    </div>
  );
}
