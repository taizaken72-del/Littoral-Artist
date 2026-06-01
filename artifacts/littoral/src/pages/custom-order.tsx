import { useMemo, useState } from "react";
import FadeIn from "@/components/FadeIn";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Check } from "lucide-react";
import { useCreateSubmission } from "@workspace/api-client-react";

type Option = { value: string; label: string; note?: string };
type ColorOption = Option & { swatch: string };

const APPLICATIONS: Option[] = [
  { value: "dining-table", label: "Dining Table", note: "Statement centerpiece" },
  { value: "coffee-table", label: "Coffee Table", note: "Living room focal point" },
  { value: "console-table", label: "Console Table", note: "Entryway or hallway" },
  { value: "side-table", label: "Side Table", note: "Accent piece" },
  { value: "wall-art", label: "Wall Art", note: "Mounted to hang on wall" },
  { value: "serving-board", label: "Serving Board", note: "Charcuterie & presentation" },
];

const SIZES: Option[] = [
  { value: "small", label: "Small", note: 'Up to 24"' },
  { value: "medium", label: "Medium", note: '24"–48"' },
  { value: "large", label: "Large", note: '48"–72"' },
  { value: "oversized", label: "Oversized", note: '72"+' },
  { value: "custom", label: "Custom", note: "Specify dimensions" },
];

const WOODS: Option[] = [
  { value: "black-walnut", label: "Black Walnut" },
  { value: "white-oak", label: "White Oak" },
  { value: "maple", label: "Maple" },
  { value: "acacia", label: "Acacia" },
  { value: "olive", label: "Olive Wood" },
];

const COLORS: ColorOption[] = [
  { value: "deep-ocean", label: "Deep Ocean", swatch: "#1B4965" },
  { value: "emerald", label: "Emerald Tide", swatch: "#0F5C4D" },
  { value: "turquoise", label: "Turquoise", swatch: "#2BA4A0" },
  { value: "midnight", label: "Midnight Black", swatch: "#1A1A1A" },
  { value: "translucent", label: "Sea Glass (Clear)", swatch: "#CBD8D2" },
  { value: "pearl", label: "Pearl White", swatch: "#EDEAE2" },
  { value: "other", label: "Other", swatch: "conic-gradient(from 90deg, #1B4965, #0F5C4D, #2BA4A0, #EDEAE2, #1B4965)" },
];

const FINISHES: Option[] = [
  { value: "clear-gloss", label: "Clear Gloss", note: "High-shine, glass-like" },
  { value: "satin-matte", label: "Satin Matte", note: "Soft, understated" },
  { value: "metallic-pearl", label: "Metallic Pearl", note: "Shimmer & depth" },
  { value: "pigmented", label: "Pigmented Opaque", note: "Solid, saturated color" },
];

const BASES: Option[] = [
  { value: "hairpin", label: "Hairpin Legs", note: "Slim steel" },
  { value: "wood-trestle", label: "Solid Wood Trestle", note: "Classic & warm" },
  { value: "black-metal", label: "Industrial Black Metal", note: "Bold frame" },
  { value: "pedestal", label: "Pedestal Base", note: "Sculptural center" },
];

const ACCENT = "#BFA37A";

interface Config {
  application: string;
  size: string;
  customSize: string;
  wood: string;
  color: string;
  customColor: string;
  finish: string;
  base: string;
}

const initialConfig: Config = {
  application: "",
  size: "",
  customSize: "",
  wood: "",
  color: "",
  customColor: "",
  finish: "",
  base: "",
};

function labelFor(opts: Option[], value: string) {
  return opts.find((o) => o.value === value)?.label ?? "";
}

export default function CustomOrder() {
  const [config, setConfig] = useState<Config>(initialConfig);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [fallbackUsed, setFallbackUsed] = useState(false);

  const createSubmission = useCreateSubmission();

  const isWallMounted = config.application === "wall-art";
  const needsBase = ["dining-table", "coffee-table", "console-table", "side-table"].includes(
    config.application
  );

  const set = (key: keyof Config, value: string) =>
    setConfig((c) => ({ ...c, [key]: value }));

  const missing = useMemo(() => {
    const m: string[] = [];
    if (!config.application) m.push("Application");
    if (!config.size) m.push("Size");
    else if (config.size === "custom" && !config.customSize.trim()) m.push("Dimensions");
    if (!config.wood) m.push("Wood");
    if (!config.color) m.push("Epoxy Color");
    else if (config.color === "other" && !config.customColor.trim()) m.push("Color Description");
    if (!config.finish) m.push("Finish");
    if (needsBase && !config.base) m.push("Base");
    return m;
  }, [config, needsBase]);

  const isComplete = missing.length === 0;

  const summary = useMemo(() => {
    const lines: { label: string; value: string }[] = [];
    if (config.application) lines.push({ label: "Application", value: labelFor(APPLICATIONS, config.application) });
    if (config.size) {
      const sizeVal =
        config.size === "custom" && config.customSize
          ? config.customSize
          : labelFor(SIZES, config.size);
      lines.push({ label: "Size", value: sizeVal });
    }
    if (config.wood) lines.push({ label: "Wood", value: labelFor(WOODS, config.wood) });
    if (config.color) {
      const colorVal =
        config.color === "other" && config.customColor
          ? config.customColor
          : labelFor(COLORS, config.color);
      lines.push({ label: "Epoxy Color", value: colorVal });
    }
    if (config.finish) lines.push({ label: "Finish", value: labelFor(FINISHES, config.finish) });
    if (needsBase && config.base) lines.push({ label: "Base", value: labelFor(BASES, config.base) });
    if (isWallMounted) lines.push({ label: "Mounting", value: "Wall-mounted (no base)" });
    return lines;
  }, [config, needsBase, isWallMounted]);

  const sendMailtoFallback = () => {
    const specLines = summary.map((s) => `${s.label}: ${s.value}`).join("\n");
    const subject = encodeURIComponent(`Custom Commission Request — ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n— Configuration —\n${specLines}\n\n— Notes —\n${notes || "(none)"}`
    );
    window.location.href = `mailto:romi@nosaraart.com?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isComplete || createSubmission.isPending) return;

    const details: Record<string, string> = {};
    for (const line of summary) details[line.label] = line.value;

    try {
      await createSubmission.mutateAsync({
        data: {
          type: "custom_order",
          name,
          email,
          message: notes || undefined,
          details,
        },
      });
      setSubmitted(true);
    } catch {
      // If the database save fails for any reason, fall back to email so the
      // request is never silently lost.
      setFallbackUsed(true);
      sendMailtoFallback();
    }
  };

  return (
    <div className="w-full min-h-screen pt-32 pb-24 px-6 md:px-16 bg-[#F8F6F2]">
      <FadeIn className="max-w-4xl mx-auto text-center mb-16">
        <p className="text-xs tracking-[0.3em] uppercase text-[#BFA37A] mb-5">Bespoke Commissions</p>
        <h1 className="font-serif text-4xl md:text-6xl text-[#1C1C1C] mb-6">Design Your Piece</h1>
        <p className="text-lg text-[#1C1C1C]/70 max-w-xl mx-auto font-light">
          Every LITTORAL piece is made to order. Configure your vision below and we will craft a
          one-of-a-kind work in live-edge wood and hand-poured epoxy.
        </p>
      </FadeIn>

      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-20 items-start">
        {/* Configurator */}
        <div className="w-full lg:w-2/3 space-y-16">
          <Section index="01" title="Application">
            <OptionGrid
              options={APPLICATIONS}
              selected={config.application}
              onSelect={(v) => {
                set("application", v);
                if (v === "wall-art" || v === "serving-board") set("base", "");
              }}
            />
          </Section>

          <Section index="02" title="Size">
            <OptionGrid
              options={SIZES}
              selected={config.size}
              onSelect={(v) => set("size", v)}
            />
            {config.size === "custom" && (
              <div className="mt-6 max-w-sm">
                <label htmlFor="co-customsize" className="text-xs tracking-widest uppercase text-[#1C1C1C] block mb-2">
                  Desired Dimensions
                </label>
                <Input
                  id="co-customsize"
                  name="customSize"
                  value={config.customSize}
                  onChange={(e) => set("customSize", e.target.value)}
                  className="border-b border-[#B8C0C2] bg-transparent rounded-none px-0 focus-visible:ring-0 focus-visible:border-[#1C1C1C] transition-colors"
                  placeholder='e.g. 84" × 40" × 30"H'
                />
              </div>
            )}
          </Section>

          <Section index="03" title="Wood">
            <OptionGrid
              options={WOODS}
              selected={config.wood}
              onSelect={(v) => set("wood", v)}
              columns={3}
            />
          </Section>

          <Section index="04" title="Epoxy Color">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {COLORS.map((c) => {
                const active = config.color === c.value;
                return (
                  <button
                    key={c.value}
                    type="button"
                    aria-pressed={active}
                    aria-label={`Epoxy color ${c.label}`}
                    onClick={() => set("color", c.value)}
                    className="group flex items-center gap-3 border px-4 py-3 text-left transition-all duration-300"
                    style={{
                      borderColor: active ? ACCENT : "#E2DBCF",
                      background: active ? "rgba(191,163,122,0.08)" : "transparent",
                    }}
                  >
                    <span
                      className="w-7 h-7 rounded-full shrink-0 border border-black/10"
                      style={{ background: c.swatch }}
                    />
                    <span className="text-sm text-[#1C1C1C]">{c.label}</span>
                  </button>
                );
              })}
            </div>
            {config.color === "other" && (
              <div className="mt-6 max-w-sm">
                <label htmlFor="co-customcolor" className="text-xs tracking-widest uppercase text-[#1C1C1C] block mb-2">
                  Describe Your Color
                </label>
                <Input
                  id="co-customcolor"
                  value={config.customColor}
                  onChange={(e) => set("customColor", e.target.value)}
                  className="border-b border-[#B8C0C2] bg-transparent rounded-none px-0 focus-visible:ring-0 focus-visible:border-[#1C1C1C] transition-colors"
                  placeholder="e.g. dusty rose, smoky amber, custom blend..."
                />
              </div>
            )}
          </Section>

          <Section index="05" title="Finish">
            <OptionGrid
              options={FINISHES}
              selected={config.finish}
              onSelect={(v) => set("finish", v)}
            />
          </Section>

          <Section index="06" title="Base & Mounting">
            {isWallMounted ? (
              <p className="text-[#1C1C1C]/60 font-light border border-[#E2DBCF] px-6 py-5">
                Wall-mounted piece — includes a concealed French cleat for hanging. No base required.
              </p>
            ) : config.application === "serving-board" ? (
              <p className="text-[#1C1C1C]/60 font-light border border-[#E2DBCF] px-6 py-5">
                Serving boards are finished free-standing with food-safe epoxy. No base required.
              </p>
            ) : !config.application ? (
              <p className="text-[#1C1C1C]/50 font-light italic">
                Select an application above to choose a base.
              </p>
            ) : (
              <OptionGrid
                options={BASES}
                selected={config.base}
                onSelect={(v) => set("base", v)}
              />
            )}
          </Section>
        </div>

        {/* Summary + contact */}
        <FadeIn className="w-full lg:w-1/3 lg:sticky lg:top-32" delay={0.15}>
          <div className="bg-[#1C2A2E] text-[#F8F6F2] p-8 md:p-10">
            <h2 className="font-serif text-2xl mb-6">Your Configuration</h2>

            {summary.length === 0 ? (
              <p className="text-[#F8F6F2]/50 font-light text-sm">
                Begin selecting options to build your piece.
              </p>
            ) : (
              <ul className="space-y-4 mb-8">
                {summary.map((s) => (
                  <li key={s.label} className="flex justify-between items-start gap-4 border-b border-white/10 pb-3">
                    <span className="text-xs tracking-widest uppercase text-[#BFA37A]">{s.label}</span>
                    <span className="text-sm text-right text-[#F8F6F2]">{s.value}</span>
                  </li>
                ))}
              </ul>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="co-name" className="text-xs tracking-widest uppercase text-[#F8F6F2]/70">Name</label>
                <Input
                  id="co-name"
                  name="name"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="border-b border-white/30 bg-transparent rounded-none px-0 text-[#F8F6F2] placeholder:text-white/30 focus-visible:ring-0 focus-visible:border-[#BFA37A] transition-colors"
                  placeholder="Your full name"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="co-email" className="text-xs tracking-widest uppercase text-[#F8F6F2]/70">Email</label>
                <Input
                  id="co-email"
                  name="email"
                  autoComplete="email"
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="border-b border-white/30 bg-transparent rounded-none px-0 text-[#F8F6F2] placeholder:text-white/30 focus-visible:ring-0 focus-visible:border-[#BFA37A] transition-colors"
                  placeholder="Your email address"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="co-notes" className="text-xs tracking-widest uppercase text-[#F8F6F2]/70">Notes</label>
                <Textarea
                  id="co-notes"
                  name="notes"
                  autoComplete="off"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="border-b border-white/30 bg-transparent rounded-none px-0 text-[#F8F6F2] placeholder:text-white/30 focus-visible:ring-0 focus-visible:border-[#BFA37A] transition-colors min-h-[90px] resize-none"
                  placeholder="Inspiration, timeline, delivery location..."
                />
              </div>

              {submitted ? (
                <div className="border border-[#BFA37A]/40 bg-[#BFA37A]/10 px-6 py-5 text-center space-y-2">
                  <Check className="w-5 h-5 mx-auto text-[#BFA37A]" />
                  <p className="text-[#F8F6F2] text-sm">
                    Thank you, {name.split(" ")[0] || "there"} — your commission request has been received.
                  </p>
                  <p className="text-[#F8F6F2]/50 text-xs font-light">
                    We will respond within 2 business days with a quote and timeline.
                  </p>
                </div>
              ) : fallbackUsed ? (
                <div className="border border-[#BFA37A]/40 bg-[#BFA37A]/10 px-6 py-5 text-center space-y-3">
                  <p className="text-[#F8F6F2] text-sm">
                    We opened an email with your configuration so it isn't lost. Please press send to complete your request.
                  </p>
                  <button
                    type="button"
                    onClick={sendMailtoFallback}
                    className="text-[#BFA37A] text-xs tracking-[0.2em] uppercase underline underline-offset-4 hover:text-[#F8F6F2] transition-colors"
                  >
                    Reopen email
                  </button>
                </div>
              ) : (
                <>
                  {!isComplete && (
                    <p className="text-[#BFA37A]/90 text-xs font-light text-center leading-relaxed">
                      Still to choose: {missing.join(", ")}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={!isComplete || createSubmission.isPending}
                    className="w-full flex items-center justify-center gap-2 border border-[#BFA37A] bg-[#BFA37A] text-[#1C2A2E] px-8 py-4 text-sm tracking-[0.2em] uppercase enabled:hover:bg-transparent enabled:hover:text-[#BFA37A] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <Check className="w-4 h-4" />
                    {createSubmission.isPending ? "Submitting..." : "Submit Commission"}
                  </button>
                  <p className="text-[#F8F6F2]/40 text-xs font-light text-center leading-relaxed">
                    We will respond within 2 business days with a quote and timeline.
                  </p>
                </>
              )}
            </form>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}

function Section({
  index,
  title,
  children,
}: {
  index: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <FadeIn>
      <div className="flex items-baseline gap-4 mb-6">
        <span className="font-serif text-sm text-[#BFA37A]">{index}</span>
        <h2 className="font-serif text-2xl md:text-3xl text-[#1C1C1C]">{title}</h2>
      </div>
      {children}
    </FadeIn>
  );
}

function OptionGrid({
  options,
  selected,
  onSelect,
  columns = 2,
}: {
  options: Option[];
  selected: string;
  onSelect: (value: string) => void;
  columns?: number;
}) {
  const colClass = columns === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2";
  return (
    <div className={`grid grid-cols-1 ${colClass} gap-4`}>
      {options.map((o) => {
        const active = selected === o.value;
        return (
          <button
            key={o.value}
            type="button"
            aria-pressed={active}
            onClick={() => onSelect(o.value)}
            className="group text-left border px-5 py-4 transition-all duration-300"
            style={{
              borderColor: active ? ACCENT : "#E2DBCF",
              background: active ? "rgba(191,163,122,0.08)" : "transparent",
            }}
          >
            <div className="flex items-center justify-between">
              <span className="text-[#1C1C1C]">{o.label}</span>
              {active && <Check className="w-4 h-4" style={{ color: ACCENT }} />}
            </div>
            {o.note && (
              <span className="block text-xs text-[#1C1C1C]/50 mt-1">{o.note}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
