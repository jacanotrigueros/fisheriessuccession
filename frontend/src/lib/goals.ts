/** Reader tasks used by the resource directory and search. */
import type { Resource } from "../../../src/types/snapshot.ts";

export type Goal = { id: string; kinds: ReadonlyArray<Resource["kind"]> };

export const GOALS = [
  { id: "handover", kinds: ["SUCCESSION_SERVICE", "OFFICIAL_PORTAL"] },
  { id: "money", kinds: ["FINANCIAL_SUPPORT"] },
  { id: "learn", kinds: ["TRAINING"] },
  { id: "context", kinds: ["POLICY", "ADVICE", "LAND_BANK", "NETWORK", "OTHER"] },
] as const satisfies readonly Goal[];

export type GoalId = (typeof GOALS)[number]["id"];

const KIND_GOAL = new Map(GOALS.flatMap((goal) => goal.kinds.map((kind) => [kind, goal.id] as const)));

/** Which situation a record answers. Every kind the schema allows is in exactly one, and a test says so. */
export const goalOf = (kind: Resource["kind"]): GoalId => {
  const goal = KIND_GOAL.get(kind);
  if (goal === undefined) throw new Error(`no situation covers the record kind ${kind}: add it to goals.ts before publishing one`);
  return goal;
};

/**
 * Kinds a reader applies to (a grant or a course): only there can an active record lack an open
 * application period. Advice, law, tax information, networks and portals have no call, so the note that an
 * active badge is not an open call would only confuse.
 */
const APPLIED_FOR: ReadonlySet<Resource["kind"]> = new Set(["FINANCIAL_SUPPORT", "TRAINING"]);
export const isAppliedFor = (resource: Resource): boolean => APPLIED_FOR.has(resource.kind);

/** Whether the access link downloads a PDF: its address says so, or the record does for a file service. */
export const isPdf = (resource: Resource): boolean =>
  resource.accessFormat === "PDF" || new URL(resource.accessUrl).pathname.toLowerCase().endsWith(".pdf");

/** A grant for setting up a fish farm is a first establishment too, and it is not about a vessel. */
const AQUACULTURE = /aquacult|aquakult|acquacolt|akvakult/iu;

/** Only a documented first-vessel grant gets the prominent territory link. */
export const isFirstEstablishmentAid = (resource: Resource): boolean =>
  !AQUACULTURE.test(`${resource.id} ${resource.name}`) &&
  resource.kind === "FINANCIAL_SUPPORT" &&
  resource.instrumentType === "GRANT" &&
  ((resource.purposes ?? []) as readonly string[]).includes("FIRST_ESTABLISHMENT");
