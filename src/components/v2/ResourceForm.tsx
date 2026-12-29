import { useId, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { supabase } from "@/integrations/supabase/client";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { buildResourceRequest, type ResourceRequestType } from "@/lib/resource-request";

type Props = { type: ResourceRequestType; title: string; submitLabel: string; withHeadcount?: boolean };

/** Formulaire « Guide de la parentalité » / « IPEP® » : même enregistrement que le formulaire de contact. */
const ResourceForm = ({ type, title, submitLabel, withHeadcount }: Props) => {
  const { t } = useTranslation();
  const id = useId();
  const f = (key: string) => t(`v2.ressources.form.${key}`);
  const [headcount, setHeadcount] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (name: string) => (data.get(name) as string) ?? "";
    const built = buildResourceRequest(type, {
      firstName: get("firstName"),
      lastName: get("lastName"),
      company: get("company"),
      role: get("role"),
      email: get("email"),
      headcount,
      consent: data.get("consent") === "on",
    });
    if ("error" in built) {
      setError(t(built.error === "email" ? "contact.errorEmail" : "contact.errorRequired"));
      return;
    }

    setError("");
    setLoading(true);
    const { error: dbError } = await supabase.from("contact_submissions").insert(built.row);
    setLoading(false);
    if (dbError) {
      setError(t("contact.errorGeneric"));
      return;
    }

    // Notification e-mail (non bloquante)
    supabase.functions
      .invoke("notify-submission", { body: built.notification })
      .then(({ error: fnError }) => {
        if (fnError) console.error("notify-submission failed:", fnError.message);
      })
      .catch((err) => console.error("notify-submission failed:", err));

    setSent(true);
  };

  if (sent) {
    return (
      <div className="form">
        <h3>{title}</h3>
        <p role="status" className="full" style={{ margin: 0, fontSize: 16, lineHeight: 1.5 }}>
          <b style={{ color: "#27276D" }}>{t("contact.successTitle")}</b> {t("contact.successDesc")}
        </p>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <h3>{title}</h3>
      <label>{f("firstName")}<input className="inp" name="firstName" required maxLength={200} autoComplete="given-name" /></label>
      <label>{f("lastName")}<input className="inp" name="lastName" required maxLength={200} autoComplete="family-name" /></label>
      <label>{f("company")}<input className="inp" name="company" required maxLength={300} autoComplete="organization" /></label>
      <label>{f("role")}<input className="inp" name="role" required maxLength={200} autoComplete="organization-title" /></label>
      <label className="full">{f("email")}<input className="inp" name="email" type="email" required maxLength={320} autoComplete="email" /></label>
      {withHeadcount && (
        <div className="full fld">
          <span id={`${id}-hc`}>{f("headcount")} <span style={{ fontWeight: 400, color: "#5A5555" }}>{f("optional")}</span></span>
          <Select value={headcount} onValueChange={setHeadcount}>
            <SelectTrigger className="inp sel" aria-labelledby={`${id}-hc`}>
              <SelectValue placeholder={f("select")} />
            </SelectTrigger>
            <SelectContent>
              {(t("v2.ressources.form.headcounts", { returnObjects: true }) as string[]).map((option) => (
                <SelectItem key={option} value={option}>{option}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}
      <label className="ok">
        <input className="box" type="checkbox" name="consent" required />
        <span>
          {f("consentPre")}
          <Link className="w2-a" to="/politique-confidentialite">{f("consentLink")}</Link>
          {f("consentPost")}
        </span>
      </label>
      {error && <p role="alert" className="full" style={{ margin: 0, fontSize: 14, color: "#C52221" }}>{error}</p>}
      <button type="submit" className="btn full b-violet" disabled={loading} style={{ justifyContent: "space-between", border: 0, cursor: "pointer", font: "inherit", fontWeight: 700, fontSize: 16 }}>
        {loading ? t("contact.submitting") : submitLabel}
        <span aria-hidden="true">→</span>
      </button>
    </form>
  );
};

export default ResourceForm;
