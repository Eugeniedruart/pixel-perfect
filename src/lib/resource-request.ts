export type ResourceRequestType = "guide-parentalite" | "ipep";

export interface ResourceRequestFields {
  firstName: string;
  lastName: string;
  company: string;
  role: string;
  email: string;
  headcount?: string;
  consent: boolean;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const cut = (value: string | undefined, max: number) => (value ?? "").trim().slice(0, max);

/**
 * Prépare l'enregistrement d'une demande « Guide de la parentalité » ou « IPEP® »
 * dans la même table que le formulaire de contact. Le type de demande, la fonction
 * et l'effectif sont consignés dans le champ message.
 */
export function buildResourceRequest(type: ResourceRequestType, fields: ResourceRequestFields) {
  const firstName = cut(fields.firstName, 200);
  const lastName = cut(fields.lastName, 200);
  const company = cut(fields.company, 300);
  const role = cut(fields.role, 200);
  const email = cut(fields.email, 320);
  const headcount = cut(fields.headcount, 50);

  if (!firstName || !lastName || !company || !role || !email || !fields.consent) return { error: "required" as const };
  if (!EMAIL.test(email)) return { error: "email" as const };

  const lines = [`Type de demande : ${type}`, `Fonction : ${role}`];
  if (headcount) lines.push(`Effectif : ${headcount}`);

  return {
    row: { first_name: firstName, last_name: lastName, email, company, message: lines.join("\n") },
    notification: { type, firstName, lastName, email, company, fonction: role, headcount },
  };
}
