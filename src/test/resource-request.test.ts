import { describe, it, expect } from "vitest";
import { buildResourceRequest } from "@/lib/resource-request";

const base = { firstName: "Claire", lastName: "Martin", company: "Acme", role: "DRH", email: "claire@acme.fr", consent: true };

describe("buildResourceRequest", () => {
  it("indique le type de demande guide-parentalite", () => {
    const r = buildResourceRequest("guide-parentalite", base);
    expect(r.row?.message).toBe("Type de demande : guide-parentalite\nFonction : DRH");
    expect(r.notification?.type).toBe("guide-parentalite");
  });

  it("indique le type ipep et l'effectif facultatif", () => {
    const r = buildResourceRequest("ipep", { ...base, headcount: "50 à 249" });
    expect(r.row?.message).toBe("Type de demande : ipep\nFonction : DRH\nEffectif : 50 à 249");
  });

  it("refuse une demande sans accord sur l'utilisation des coordonnées", () => {
    expect(buildResourceRequest("ipep", { ...base, consent: false })).toEqual({ error: "required" });
  });

  it("refuse un e-mail invalide", () => {
    expect(buildResourceRequest("ipep", { ...base, email: "claire" })).toEqual({ error: "email" });
  });
});
