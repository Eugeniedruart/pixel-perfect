import { UseFormReturn } from "react-hook-form";
import { useTranslation } from "react-i18next";
import type { EligibiliteFormData } from "@/lib/eligibilite-schema";

interface StepQuestionnaireProps {
  form: UseFormReturn<EligibiliteFormData>;
}

type AnswerOption = { label: string; value: string };

const OptionButton = ({ option, isSelected, onSelect }: { option: AnswerOption; isSelected: boolean; onSelect: () => void }) => (
  <button type="button" onClick={onSelect} aria-pressed={isSelected} className={`wopt${isSelected ? " on" : ""}`}>
    {option.label}
  </button>
);

const qLabel = { fontSize: 17, color: "#27276D", fontWeight: 500 } as const;

const StepQuestionnaire = ({ form }: StepQuestionnaireProps) => {
  const { setValue, watch, formState: { errors } } = form;
  const { t } = useTranslation();

  const yesNo = t("eligibilite.yesNo", { returnObjects: true }) as Record<string, string>;
  const part = t("eligibilite.part", { returnObjects: true }) as Record<string, string>;
  const engagement = t("eligibilite.engagement", { returnObjects: true }) as Record<string, string>;
  const pillarTexts = t("eligibilite.pillars", { returnObjects: true }) as Array<{ title: string; q1: string; q2: string }>;

  const yesNoOptions: AnswerOption[] = [
    { label: yesNo.oui, value: "oui" },
    { label: yesNo.non, value: "non" },
    { label: yesNo.en_cours, value: "en_cours" },
    { label: yesNo.na, value: "na" },
  ];
  const partOptions: AnswerOption[] = [
    { label: part.lt20, value: "lt20" },
    { label: part["20_40"], value: "20_40" },
    { label: part.gt40, value: "gt40" },
  ];
  const engagementOptions: AnswerOption[] = [
    { label: engagement.oui, value: "oui" },
    { label: engagement.en_reflexion, value: "en_reflexion" },
    { label: engagement.non, value: "non" },
  ];

  const pillars = [
    { num: 1, title: pillarTexts[0].title, questions: [
      { field: "q_remuneration_mesure" as const, label: pillarTexts[0].q1, options: yesNoOptions },
      { field: "q_remuneration_actions" as const, label: pillarTexts[0].q2, options: yesNoOptions },
    ]},
    { num: 2, title: pillarTexts[1].title, questions: [
      { field: "q_gouvernance_part" as const, label: pillarTexts[1].q1, options: partOptions },
      { field: "q_gouvernance_objectifs" as const, label: pillarTexts[1].q2, options: yesNoOptions },
    ]},
    { num: 3, title: pillarTexts[2].title, questions: [
      { field: "q_prevention_actions" as const, label: pillarTexts[2].q1, options: yesNoOptions },
      { field: "q_prevention_formation" as const, label: pillarTexts[2].q2, options: yesNoOptions },
    ]},
    { num: 4, title: pillarTexts[3].title, questions: [
      { field: "q_equilibre_dispositifs" as const, label: pillarTexts[3].q1, options: yesNoOptions },
      { field: "q_equilibre_politiques" as const, label: pillarTexts[3].q2, options: yesNoOptions },
    ]},
  ];

  return (
    <>
      <h2 className="h2p b" style={{ fontSize: 34 }}>
        {t("eligibilite.qTitle1")} <span className="it v">{t("eligibilite.qTitle2")}</span>
      </h2>
      <p style={{ margin: 0, fontSize: 17, color: "#6B6666" }}>{t("eligibilite.qSubtitle")}</p>

      {pillars.map((pillar) => (
        <div key={pillar.num} style={{ display: "flex", flexDirection: "column", gap: 14, padding: "22px 0", borderTop: "1px solid #EAE6FC" }}>
          <span style={{ fontSize: 13, letterSpacing: ".12em", color: "#4141B5", fontWeight: 700, textTransform: "uppercase" }}>
            {t("eligibilite.pillarLabel")} {pillar.num} · {pillar.title}
          </span>
          {pillar.questions.map((q) => (
            <div key={q.field} role="group" aria-label={q.label} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <b style={qLabel}>{q.label}</b>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {q.options.map((opt) => (
                  <OptionButton
                    key={opt.value}
                    option={opt}
                    isSelected={watch(q.field) === opt.value}
                    onSelect={() => setValue(q.field, opt.value, { shouldValidate: true })}
                  />
                ))}
              </div>
              {errors[q.field] && <span className="werr">{t("eligibilite.answerRequired")}</span>}
            </div>
          ))}
        </div>
      ))}

      <div role="group" aria-label={t("eligibilite.engagementQuestion")} style={{ display: "flex", flexDirection: "column", gap: 10, padding: "22px 0 0", borderTop: "1px solid #EAE6FC" }}>
        <b style={qLabel}>{t("eligibilite.engagementQuestion")}</b>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {engagementOptions.map((opt) => (
            <OptionButton
              key={opt.value}
              option={opt}
              isSelected={watch("q_engagement_12mois") === opt.value}
              onSelect={() => setValue("q_engagement_12mois", opt.value, { shouldValidate: true })}
            />
          ))}
        </div>
        {errors.q_engagement_12mois && <span className="werr">{t("eligibilite.answerRequired")}</span>}
      </div>
    </>
  );
};

export default StepQuestionnaire;
