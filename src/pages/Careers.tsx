import { useState } from "react";
import { z } from "zod";
import { Link } from "react-router-dom";
import { careers, jobs, slug, type Job } from "@/content/site";
import { Arrow, PageHero, SectionHead } from "@/components/site/Blocks";
import { Field, Honeypot, postNetlify } from "@/components/site/InquiryForm";
import { Reveal } from "@/components/site/Reveal";
import { RolesTable } from "./Index";

// Netlify Forms (form name "careers"); the static twin lives in index.html.
const FORM_NAME = "careers";

const schema = z.object({
  name: z.string().trim().min(1, "Required").max(120),
  email: z.string().trim().email("Enter a valid email").max(255),
  location: z.string().trim().max(120).optional().or(z.literal("")),
  profileUrl: z.string().trim().max(255).optional().or(z.literal("")),
  role: z.string().min(1, "Required"),
  area: z.string().min(1, "Required"),
  involvement: z.string().optional().or(z.literal("")),
  message: z.string().trim().min(10, "Tell us a little more").max(3000),
  consent: z.literal("yes", { errorMap: () => ({ message: "Consent is required" }) }),
  "bot-field": z.string().optional(),
});
type FormData = z.infer<typeof schema>;

const involvement = ["Full-time", "Part-time", "Advisor or mentor", "Research collaborator", "Exploratory conversation"];

/** One posted role. Everything below the title is optional so short postings stay short. */
const JobCard = ({ job }: { job: Job }) => (
  <Reveal as="article" className="job" id={slug(job.title)}>
    <p className="eyebrow" style={{ marginBottom: 0 }}>{job.team} · {job.location} · {job.type}</p>
    <h3>{job.title}</h3>
    <p className="prose" style={{ marginTop: 14 }}>{job.summary}</p>
    <div className="cols">
      {job.responsibilities?.length ? <div><p className="tag">You will</p><ul>{job.responsibilities.map((r) => <li key={r}>{r}</li>)}</ul></div> : null}
      {job.requirements?.length ? <div><p className="tag">You bring</p><ul>{job.requirements.map((r) => <li key={r}>{r}</li>)}</ul></div> : null}
    </div>
    {job.applyNote && <p className="note">{job.applyNote}</p>}
    <div className="ctas"><a className="btn" href="#interest">Apply for this role <Arrow /></a></div>
  </Reveal>
);

const InterestForm = () => {
  const [data, setData] = useState<Record<keyof FormData, string>>({
    name: "", email: "", location: "", profileUrl: "", role: jobs.length ? "" : "General interest", area: "", involvement: "", message: "", consent: "", "bot-field": "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const set = (k: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setData((d) => ({ ...d, [k]: e.target.type === "checkbox" ? ((e.target as HTMLInputElement).checked ? "yes" : "") : e.target.value }));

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
        <p>We read every note and will be in touch.</p>
      </div>
    );
  }

  return (
    <form className="form" name={FORM_NAME} onSubmit={submit} noValidate>
      <h3>{careers.cta}</h3>
      <div className="f2">
        <Field label="Name" required error={errors.name}><input value={data.name} onChange={set("name")} autoComplete="name" /></Field>
        <Field label="Email" required error={errors.email}><input type="email" value={data.email} onChange={set("email")} autoComplete="email" /></Field>
        <Field label="Location"><input value={data.location} onChange={set("location")} placeholder="City, Country" /></Field>
        <Field label="LinkedIn, portfolio or website"><input value={data.profileUrl} onChange={set("profileUrl")} placeholder="https://" /></Field>
        <Field label="Role" required error={errors.role}>
          <select value={data.role} onChange={set("role")}>
            <option value="">Select…</option>
            {jobs.map((j) => <option key={j.title}>{j.title}</option>)}
            <option>General interest</option>
          </select>
        </Field>
        <Field label="Area" required error={errors.area}>
          <select value={data.area} onChange={set("area")}>
            <option value="">Select…</option>
            {careers.areas.map((a) => <option key={a.t}>{a.t}</option>)}
            <option>Other</option>
          </select>
        </Field>
      </div>
      <Field label="How would you like to be involved?">
        <select value={data.involvement} onChange={set("involvement")}>
          <option value="">Select…</option>
          {involvement.map((o) => <option key={o}>{o}</option>)}
        </select>
      </Field>
      <Field label="Tell us about yourself and what you would like to work on" required error={errors.message}>
        <textarea rows={6} value={data.message} onChange={set("message")} />
      </Field>
      <label className="check">
        <input type="checkbox" checked={data.consent === "yes"} onChange={set("consent")} />
        <span>I agree to be contacted about roles and collaboration with Groundcurrent.</span>
      </label>
      {errors.consent && <span className="fld"><span className="err" role="alert">{errors.consent}</span></span>}
      <Honeypot value={data["bot-field"]} onChange={(v) => setData((d) => ({ ...d, "bot-field": v }))} />
      {status === "error" && <div className="alert" role="alert">Something went wrong. Please try again.</div>}
      <button className="btn" type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending…" : <>Send <Arrow /></>}
      </button>
    </form>
  );
};

const Careers = () => (
  <>
    <PageHero eyebrow={careers.eyebrow} title={<>Build <b>With Us</b></>} lead={careers.body}>
      <div className="ctas"><a className="btn" href="#interest">{careers.cta} <Arrow /></a></div>
    </PageHero>

    <section className="sec tight">
      <div className="wrap">
        <SectionHead eyebrow="Where you could contribute" title="Five areas, one coastal mission." />
        <div className="cards4" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))" }}>
          {careers.areas.map((a, i) => (
            <Reveal key={a.t} as="article" className="card static" delay={i * 60}>
              <span className="no">{String(i + 1).padStart(2, "0")}</span>
              <h3>{a.t}</h3>
              <p>{a.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <section className="sec">
      <div className="wrap">
        <SectionHead eyebrow="Open roles" title={jobs.length ? "Current openings." : "No open roles right now."} />
        {jobs.length ? <div style={{ display: "grid", gap: 18 }}>{jobs.map((j) => <JobCard key={j.title} job={j} />)}</div> : <Reveal><RolesTable /></Reveal>}
      </div>
    </section>

    <section className="sec" id="interest">
      <div className="wrap split">
        <SectionHead eyebrow="Introduce yourself" title="Tell us what you would like to work on." intro={<p>Prefer to start with a conversation? Use the <Link to="/contact?topic=jobs" style={{ textDecoration: "underline" }}>contact form</Link> and choose “Jobs”.</p>} />
        <Reveal><InterestForm /></Reveal>
      </div>
    </section>
  </>
);

export default Careers;
