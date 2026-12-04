/** Spanish presentation of the EU record on Spanish territory pages. */
export function euCardIn(id: string, language: string) {
  if (language !== "es" || id !== "eu-emfaf-first-vessel-acquisition") return undefined;
  return {
    name: "FEMPA: primera adquisición de un buque de pesca",
    offers:
      "El reglamento europeo permite financiar la primera compra de un buque pesquero o de una parte de él. La ayuda se solicita en la convocatoria estatal o autonómica que corresponda.",
  };
}
