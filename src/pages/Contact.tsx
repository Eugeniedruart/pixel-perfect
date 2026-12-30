import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    const firstName = (formData.get("firstName") as string)?.trim().slice(0, 200);
    const lastName = (formData.get("lastName") as string)?.trim().slice(0, 200);
    const email = (formData.get("email") as string)?.trim().slice(0, 320);
    const company = (formData.get("company") as string)?.trim().slice(0, 300);
    const message = (formData.get("message") as string)?.trim().slice(0, 5000);

    if (!firstName || !lastName || !email) {
      toast({ title: t("contact.errorTitle"), description: t("contact.errorRequired"), variant: "destructive" });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast({ title: t("contact.errorTitle"), description: t("contact.errorEmail"), variant: "destructive" });
      return;
    }

    setLoading(true);
    const { error } = await supabase.from("contact_submissions").insert({
      first_name: firstName,
      last_name: lastName,
      email,
      company: company || null,
      message: message || null,
    });
    setLoading(false);

    if (error) {
      toast({ title: t("contact.errorTitle"), description: t("contact.errorGeneric"), variant: "destructive" });
      return;
    }

    // Notification e-mail (non bloquante)
    supabase.functions
      .invoke("notify-submission", {
        body: { type: "contact", firstName, lastName, email, company: company || "", message: message || "" },
      })
      .then(({ error: fnError }) => {
        if (fnError) console.error("notify-submission failed:", fnError.message);
      })
      .catch((err) => console.error("notify-submission failed:", err));


    toast({ title: t("contact.successTitle"), description: t("contact.successDesc") });
    form.reset();
  };

  return (
    <div className="w2 w2-page p40">
      <Header />

      <section className="w2-sec" style={{ padding: "48px 24px 24px", display: "flex", flexDirection: "column", gap: 20, alignItems: "center", textAlign: "center" }}>
        <div className="st">{t("nav.contact")}</div>
        <h1 className="h1p" style={{ fontSize: 60, maxWidth: 900 }}>
          {t("contact.title1")} <span className="it v">{t("contact.title2")}</span>
        </h1>
        <p className="lead" style={{ maxWidth: 760 }}>{t("contact.subtitle")}</p>
      </section>

      <section className="w2-sec" style={{ padding: "32px 24px 72px", display: "flex", flexWrap: "wrap", gap: 28, alignItems: "flex-start" }}>
        <form className="wcard pad48" onSubmit={handleSubmit} style={{ borderRadius: 24, padding: 40, display: "flex", flexDirection: "column", gap: 18, flex: "1 1 520px", minWidth: 0, boxSizing: "border-box" }}>
          <div className="g2" style={{ gap: 16 }}>
            <label className="wfld">
              {t("contact.firstName")} *
              <input className="win" name="firstName" placeholder={t("contact.firstNamePh")} required maxLength={200} autoComplete="given-name" />
            </label>
            <label className="wfld">
              {t("contact.lastName")} *
              <input className="win" name="lastName" placeholder={t("contact.lastNamePh")} required maxLength={200} autoComplete="family-name" />
            </label>
          </div>
          <label className="wfld">
            {t("contact.company")}
            <input className="win" name="company" placeholder={t("contact.companyPh")} maxLength={300} autoComplete="organization" />
          </label>
          <label className="wfld">
            {t("contact.email")} *
            <input className="win" name="email" type="email" placeholder={t("contact.emailPh")} required maxLength={320} autoComplete="email" />
          </label>
          <label className="wfld">
            {t("contact.message")} *
            <textarea className="win" name="message" placeholder={t("contact.messagePh")} rows={4} maxLength={5000} />
          </label>
          <button type="submit" className="btn b-violet" disabled={loading} style={{ alignSelf: "flex-start" }}>
            {loading ? t("contact.submitting") : t("contact.submit")}
          </button>
        </form>

        <aside style={{ flex: "1 1 380px", display: "flex", flexDirection: "column", gap: 20, minWidth: 0 }}>
          <div style={{ background: "#27276D", color: "#FFFFFF", borderRadius: 28, padding: 32, display: "flex", flexDirection: "column", gap: 18 }}>
            <span className="st" style={{ color: "#EAE6FC" }}>{t("eligibilite.result.contactEyebrow")}</span>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <img src="/v2/01f67f845a8cd0531e06a158e16a6f41.jpg" alt="Eugénie Druart" style={{ width: 76, height: 76, borderRadius: "50%", objectFit: "cover", flex: "none" }} />
              <span style={{ fontSize: 16, lineHeight: 1.4 }}>
                <b style={{ fontSize: 20 }}>Eugénie Druart</b>
                <br />
                {t("v2.contact.role")}
              </span>
            </div>
            <p className="it" style={{ margin: 0, fontSize: 17, lineHeight: 1.6, color: "#EAE6FC" }}>{t("v2.contact.quote")}</p>
          </div>
          <div style={{ background: "#F3F0FD", borderRadius: 24, padding: 26, display: "flex", flexDirection: "column", gap: 10 }}>
            <b style={{ fontSize: 18, color: "#27276D" }}>{t("v2.contact.elig.t")}</b>
            <span style={{ fontSize: 16, lineHeight: 1.5 }}>{t("v2.contact.elig.p")}</span>
            <Link className="btn" to="/eligibilite" style={{ background: "#FFFFFF", color: "#4141B5", border: "1.5px solid #D6D0CA", alignSelf: "flex-start" }}>{t("v2.contact.elig.btn")}</Link>
          </div>
        </aside>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
