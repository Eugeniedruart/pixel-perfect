import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StepSiret from "@/components/eligibilite/StepSiret";
import StepQuestionnaire from "@/components/eligibilite/StepQuestionnaire";
import StepContact from "@/components/eligibilite/StepContact";
import ResultScreen from "@/components/eligibilite/ResultScreen";
import { eligibiliteSchema, stepFields, type EligibiliteFormData } from "@/lib/eligibilite-schema";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const TOTAL_STEPS = 3;

const Eligibilite = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const { toast } = useToast();
  const { t } = useTranslation();

  const form = useForm<EligibiliteFormData>({
    resolver: zodResolver(eligibiliteSchema),
    defaultValues: {
      companyName: "", employeeCount: "", conventionCollective: "",
      q_remuneration_mesure: "", q_remuneration_actions: "",
      q_gouvernance_part: "", q_gouvernance_objectifs: "",
      q_prevention_actions: "", q_prevention_formation: "",
      q_equilibre_dispositifs: "", q_equilibre_politiques: "",
      q_engagement_12mois: "",
      contactNom: "", contactPrenom: "", contactEmail: "", contactFonction: "",
    },
  });

  const saveToDatabase = async (data: EligibiliteFormData) => {
    const { error } = await supabase.from("eligibilite_submissions").insert({
      company_name: data.companyName,
      employee_count: data.employeeCount,
      convention_collective: data.conventionCollective,
      q_remuneration_mesure: data.q_remuneration_mesure,
      q_remuneration_actions: data.q_remuneration_actions,
      q_gouvernance_part: data.q_gouvernance_part,
      q_gouvernance_objectifs: data.q_gouvernance_objectifs,
      q_prevention_actions: data.q_prevention_actions,
      q_prevention_formation: data.q_prevention_formation,
      q_equilibre_dispositifs: data.q_equilibre_dispositifs,
      q_equilibre_politiques: data.q_equilibre_politiques,
      q_engagement_12mois: data.q_engagement_12mois,
      contact_nom: data.contactNom || null,
      contact_prenom: data.contactPrenom || null,
      contact_email: data.contactEmail || null,
      contact_fonction: data.contactFonction || null,
    });
    if (error) {
      toast({ title: t("eligibilite.errorTitle"), description: t("eligibilite.errorToast"), variant: "destructive" });
      return;
    }
    if (data.contactEmail) {
      supabase.functions
        .invoke("notify-submission", {
          body: {
            type: "eligibilite",
            companyName: data.companyName,
            employeeCount: data.employeeCount,
            conventionCollective: data.conventionCollective,
            firstName: data.contactPrenom || "",
            lastName: data.contactNom || "",
            email: data.contactEmail,
            fonction: data.contactFonction || "",
            answers: {
              "Rémunération – mesure": data.q_remuneration_mesure,
              "Rémunération – actions": data.q_remuneration_actions,
              "Gouvernance – part": data.q_gouvernance_part,
              "Gouvernance – objectifs": data.q_gouvernance_objectifs,
              "Prévention – actions": data.q_prevention_actions,
              "Prévention – formation": data.q_prevention_formation,
              "Équilibre – dispositifs": data.q_equilibre_dispositifs,
              "Équilibre – politiques": data.q_equilibre_politiques,
              "Engagement 12 mois": data.q_engagement_12mois,
            },
          },
        })
        .then(({ error: fnError }) => {
          if (fnError) console.error("notify-submission failed:", fnError.message);
        })
        .catch((err) => console.error("notify-submission failed:", err));
    }
  };

  const handleNext = async () => {
    const fields = stepFields[currentStep];
    const valid = await form.trigger(fields);
    if (!valid) return;
    if (currentStep === TOTAL_STEPS) await saveToDatabase(form.getValues());
    setCurrentStep((s) => s + 1);
  };

  // Ramène le haut de la carte à l'écran quand on change d'étape.
  const cardRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return; }
    if (currentStep > TOTAL_STEPS) { window.scrollTo(0, 0); return; }
    cardRef.current?.scrollIntoView({ block: "start" });
  }, [currentStep]);

  const handlePrevious = () => setCurrentStep((s) => Math.max(1, s - 1));
  const handleSkipContact = () => setCurrentStep(TOTAL_STEPS + 1);

  if (currentStep === TOTAL_STEPS + 1) {
    return (
      <div>
        <Header />
        <ResultScreen data={form.getValues()} />
      </div>
    );
  }

  const stepNames = t("v2.elig.steps", { returnObjects: true }) as string[];

  return (
    <div className="w2 w2-page p40">
      <Header />

      <section className="w2-sec" style={{ padding: "48px 24px 24px", display: "flex", flexDirection: "column", gap: 20, alignItems: "center", textAlign: "center" }}>
        <div className="st">{t("v2.elig.st")}</div>
        <h1 className="h1p" style={{ fontSize: 60, maxWidth: 900 }}>
          {t("eligibilite.headerTitle1")} <span className="it v">{t("eligibilite.headerTitle2")}</span>
        </h1>
        <p className="lead" style={{ maxWidth: 760 }}>{t("eligibilite.qSubtitle")}</p>
        <ol aria-label={t("v2.elig.st")} style={{ margin: "12px 0 0", padding: 0, listStyle: "none", display: "flex", alignItems: "center", justifyContent: "center", gap: 10, flexWrap: "wrap" }}>
          {stepNames.map((name, i) => {
            const on = i + 1 <= currentStep;
            return (
              <li key={name} aria-current={i + 1 === currentStep ? "step" : undefined} style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
                {i > 0 && <span aria-hidden="true" style={{ width: 40, height: 2, background: "#D6D0CA" }} />}
                <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 15, fontWeight: 700, color: on ? "#27276D" : "#8A8484" }}>
                  <span className="numc" style={{ width: 34, height: 34, fontSize: 16, background: on ? "#4141B5" : "#EAE6FC", color: on ? "#FFFFFF" : "#27276D" }}>{i + 1}</span>
                  {name}
                </span>
              </li>
            );
          })}
        </ol>
      </section>

      <section style={{ boxSizing: "border-box", maxWidth: 908, margin: "0 auto", padding: "24px 24px 80px", display: "flex", flexDirection: "column", gap: 28 }}>
        <div ref={cardRef} className="wcard pad48" style={{ borderRadius: 24, padding: 40, display: "flex", flexDirection: "column", gap: currentStep === 2 ? 14 : 18, scrollMarginTop: 24 }}>
          <span style={{ fontSize: 13, letterSpacing: ".12em", color: "#4141B5", fontWeight: 700 }}>{t("v2.elig.stepOf", { n: currentStep, total: TOTAL_STEPS })}</span>
          {currentStep === 1 && <StepSiret form={form} />}
          {currentStep === 2 && <StepQuestionnaire form={form} />}
          {currentStep === 3 && <StepContact form={form} onSkip={handleSkipContact} />}

          <div className="w2-steps-nav" style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: currentStep > 1 ? "space-between" : "flex-end", marginTop: currentStep === 2 ? 8 : 0 }}>
            {currentStep > 1 && (
              <button type="button" className="btn" onClick={handlePrevious} style={{ background: "#FFFFFF", color: "#363232", border: "1.5px solid #D6D0CA" }}>
                ← {t("eligibilite.previous")}
              </button>
            )}
            <button type="button" className={`btn ${currentStep === TOTAL_STEPS ? "b-violet-l" : "b-violet"}`} onClick={handleNext}>
              {currentStep === TOTAL_STEPS ? t("eligibilite.submit") : `${t("eligibilite.next")} →`}
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Eligibilite;
