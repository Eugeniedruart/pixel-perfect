import { UseFormReturn } from "react-hook-form";
import { useTranslation } from "react-i18next";
import type { EligibiliteFormData } from "@/lib/eligibilite-schema";

interface StepContactProps {
  form: UseFormReturn<EligibiliteFormData>;
  onSkip?: () => void;
}

const StepContact = ({ form }: StepContactProps) => {
  const { register, formState: { errors } } = form;
  const { t } = useTranslation();

  return (
    <>
      <h2 className="h2p b" style={{ fontSize: 34 }}>
        {t("eligibilite.contactTitle1")} <span className="it v">{t("eligibilite.contactTitle2")}</span>
      </h2>
      <p style={{ margin: 0, fontSize: 17, color: "#6B6666" }}>{t("eligibilite.contactSubtitle")}</p>

      <div className="g2" style={{ gap: 16 }}>
        <label className="wfld">
          {t("eligibilite.contactNom")}
          <input className="win" {...register("contactNom")} placeholder={t("eligibilite.contactNomPh")} autoComplete="family-name" />
        </label>
        <label className="wfld">
          {t("eligibilite.contactPrenom")}
          <input className="win" {...register("contactPrenom")} placeholder={t("eligibilite.contactPrenomPh")} autoComplete="given-name" />
        </label>
        <label className="wfld">
          {t("eligibilite.contactEmail")}
          <input className="win" {...register("contactEmail")} type="email" placeholder={t("eligibilite.contactEmailPh")} autoComplete="email" aria-invalid={!!errors.contactEmail} />
          {errors.contactEmail && <span className="werr">{t("v2.elig.errors.contactEmail", { defaultValue: errors.contactEmail.message })}</span>}
        </label>
        <label className="wfld">
          {t("eligibilite.contactFonction")}
          <input className="win" {...register("contactFonction")} placeholder={t("eligibilite.contactFonctionPh")} autoComplete="organization-title" />
        </label>
      </div>
    </>
  );
};

export default StepContact;
