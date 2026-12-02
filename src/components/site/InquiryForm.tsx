import { useState, type ReactNode } from "react";
import { z } from "zod";
import { contactPage, partnerships, topics } from "@/content/site";
import { Arrow } from "./Blocks";

// Submissions go to Netlify Forms (form name "contact"). A matching static form in
// index.html lets Netlify detect the fields at build time. Email notifications are
// configured in the Netlify dashboard under Forms > Form notifications.
export const FORM_NAME = "contact";

const topicFromParam: Record<string, (typeof topics)[number]> = {
  general: "General question",
  partnership: "Partnership",
  partner: "Partnership",
  jobs: "Jobs",
  reefledger: "ReefLedger",
  research: "Research collaboration",
};
export const resolveTopic = (param: string | null) => (param && topicFromParam[param]) || topics[0];

const schema = z.object({
  topic: z.string().min(1),
  partnershipType: z.string().optional().or(z.literal("")),
  name: z.string().trim().min(1, "Required").max(120),
  organization: z.string().trim().max(160).optional().or(z.literal("")),
  email: z.string().trim().email("Enter a valid email").max(255),
  location: z.string().trim().max(160).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Tell us a little more").max(4000),
  heardAbout: z.string().trim().max(300).optional().or(z.literal("")),
  "bot-field": z.string().optional(),
});
type FormData = z.infer<typeof schema>;

export const Field = ({ label, required, error, children, className = "" }: {
  label: string; required?: boolean; error?: string; children: ReactNode; className?: string;
}) => (
  <label className={`fld ${className}`}>
    <span>{label}{required && <em aria-hidden="true">*</em>}</span>
    {children}
    {error && <span className="err" role="alert">{error}</span>}
  </label>
);

export const encode = (data: Record<string, string>) =>
  Object.entries(data).map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v ?? "")}`).join("&");

/** Posts a validated form to Netlify Forms. */
export const postNetlify = async (formName: string, data: Record<string, string>) => {
  const res = await fetch("/", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: encode({ "form-name": formName, ...data }),
  });
  if (!res.ok) throw new Error(String(res.status));
};

/** Honeypot field: hidden from people, filled in by bots, filtered out by Netlify. */
export const Honeypot = ({ value, onChange }: { value: string; onChange: (v: string) => void }) => (
  <p className="sr" aria-hidden="true">
    <label>Leave this empty<input name="bot-field" tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} /></label>
  </p>
);

export const InquiryForm = ({ defaultTopic = topics[0], defaultType = "", heading, compact = false }: {
  defaultTopic?: (typeof topics)[number]; defaultType?: string; heading?: string; compact?: boolean;
}) => {
  const [data, setData] = useState<FormData>({
    topic: defaultTopic, partnershipType: defaultType, name: "", organization: "", email: "", location: "", message: "", heardAbout: "", "bot-field": "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const set = (k: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setData((d) => ({ ...d, [k]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse(data);
    if (!result.success) {
      const errs: Record<string, string> = {};
      result.error.issues.forEach((i) => { errs[i.path.join(".")] = i.message; });
      setErrors(errs);
      return;
    }
    setErrors({});
    setStatus("submitting");
    try {
      await postNetlify(FORM_NAME, result.data as Record<string, string>);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="done" role="status">
        <h3>Thank you.</h3>
        <p>We have received your message and will be in touch.</p>
      </div>
    );
  }

  return (
    <form className="form" name={FORM_NAME} onSubmit={submit} noValidate>
      {heading && <h3>{heading}</h3>}
      <fieldset className="fieldset">
        <legend>What is this about?</legend>
        <div className="chips" role="radiogroup">
          {topics.map((t) => (
            <label key={t} className={data.topic === t ? "on" : ""}>
              <input className="sr" type="radio" name="topic" value={t} checked={data.topic === t} onChange={set("topic")} />{t}
            </label>
          ))}
        </div>
      </fieldset>

      {data.topic === "Partnership" && (
        <Field label="Kind of collaboration">
          <select value={data.partnershipType} onChange={set("partnershipType")}>
            <option value="">Select…</option>
            {partnerships.types.map((t) => <option key={t}>{t}</option>)}
          </select>
        </Field>
      )}

      <div className="f2">
        <Field label="Name" required error={errors.name}><input value={data.name} onChange={set("name")} autoComplete="name" /></Field>
        <Field label="Email" required error={errors.email}><input type="email" value={data.email} onChange={set("email")} autoComplete="email" /></Field>
      </div>
      <div className={compact ? "" : "f2"}>
        <Field label="Organization"><input value={data.organization} onChange={set("organization")} autoComplete="organization" /></Field>
        {!compact && <Field label="Location"><input value={data.location} onChange={set("location")} placeholder="City, region or country" /></Field>}
      </div>
      <Field label="Message" required error={errors.message}>
        <textarea rows={compact ? 4 : 6} value={data.message} onChange={set("message")} />
      </Field>
      {!compact && <Field label="How did you hear about Groundcurrent?"><input value={data.heardAbout} onChange={set("heardAbout")} /></Field>}
      <Honeypot value={data["bot-field"] ?? ""} onChange={(v) => setData((d) => ({ ...d, "bot-field": v }))} />

      {status === "error" && <div className="alert" role="alert">Something went wrong sending your message. Please try again.</div>}
      {!compact && <p className="fine">{contactPage.disclaimer}</p>}

      <button className="btn" type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending…" : <>{contactPage.submit} <Arrow /></>}
      </button>
    </form>
  );
};
