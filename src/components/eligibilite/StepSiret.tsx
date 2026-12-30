import { UseFormReturn } from "react-hook-form";
import { useTranslation } from "react-i18next";
import type { EligibiliteFormData } from "@/lib/eligibilite-schema";

interface StepSiretProps {
  form: UseFormReturn<EligibiliteFormData>;
}

const StepSiret = ({ form }: StepSiretProps) => {
  const { register, formState: { errors } } = form;
  const { t } = useTranslation();

  return (
    <>
      <h2 className="h2p b" style={{ fontSize: 34 }}>
        {t("eligibilite.siretTitle1")} <span className="it v">{t("eligibilite.siretTitle2")}</span>
      </h2>
      <p style={{ margin: 0, fontSize: 17, color: "#6B6666" }}>{t("eligibilite.siretSubtitle")}</p>

      <label className="wfld">
        {t("eligibilite.companyName")}
        <input className="win" {...register("companyName")} placeholder={t("eligibilite.companyNamePh")} aria-invalid={!!errors.companyName} />
        {errors.companyName && <span className="werr">{t("v2.elig.errors.companyName", { defaultValue: errors.companyName.message })}</span>}
      </label>
      <div className="g2" style={{ gap: 16 }}>
        <label className="wfld">
          {t("eligibilite.employeeCount")}
          <input className="win" inputMode="numeric" {...register("employeeCount")} placeholder={t("eligibilite.employeeCountPh")} aria-invalid={!!errors.employeeCount} />
          {errors.employeeCount && <span className="werr">{t("v2.elig.errors.employeeCount", { defaultValue: errors.employeeCount.message })}</span>}
        </label>
        <label className="wfld">
          {t("eligibilite.convention")}
          <input className="win" {...register("conventionCollective")} placeholder={t("eligibilite.conventionPh")} aria-invalid={!!errors.conventionCollective} />
          {errors.conventionCollective && <span className="werr">{t("v2.elig.errors.conventionCollective", { defaultValue: errors.conventionCollective.message })}</span>}
        </label>
      </div>
    </>
  );
};

export default StepSiret;
