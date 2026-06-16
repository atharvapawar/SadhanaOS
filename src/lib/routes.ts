import { glossaryHash } from "@/lib/slug";
export const ROUTES = {
  home: "/",
  roadmap: "/roadmap",
  stage: (num: number) => `/stage/${num}`,
  stagePattern: "/stage/:num",
  innerScience: "/inner-science",
  commandTemple: "/command-temple",
  experience: "/experience", // legacy alias for backward compatibility
  practice: "/practice",
  glossary: "/glossary",
  explore: "/explore", // legacy alias redirected to glossary
  knowledgeWings: "/knowledge-wings",
  pranaVidya: "/prana-vidya",
  dailySadhana: "/daily-sadhana",
  riverView: "/river-view",
  relationshipGraph: "/relationship-graph",
  constitution: "/constitution",
  adhikaraReadiness: "/adhikara-readiness",
  spiritualExperiences: "/spiritual-experiences",
  antarayaObstacles: "/antaraya-obstacles",
  deathLiberation: "/death-liberation",
  doNotDo: "/do-not-do",
  tantraClarity: "/tantra-clarity",
  consciousnessStates: "/consciousness-states",
  sacredPractice: "/sacred-practice",
  expandedSiddhiCatalogue: "/expanded-siddhi-catalogue",
  karmaMap: "/karma-map",
  guruDiscernment: "/guru-discernment",
  innerLadder: "/inner-ladder",
  humanArchitecture: "/human-architecture",
  diagnosticEngine: "/diagnostic-engine",
  prescriptionEngine: "/prescription-engine",
  kundaliniProcess: "/kundalini-process",
  sahajaStabilization: "/sahaja-stabilization",
  evolutionEngine: "/evolution-engine",
} as const;

export const ROUTE_GROUPS = {
  commandTemple: [ROUTES.commandTemple, ROUTES.experience, ROUTES.dailySadhana],
  explore: [
    ROUTES.glossary,
    ROUTES.explore,
    ROUTES.knowledgeWings,
    ROUTES.innerScience,
    ROUTES.humanArchitecture,
    ROUTES.diagnosticEngine,
    ROUTES.prescriptionEngine,
    ROUTES.kundaliniProcess,
    ROUTES.sahajaStabilization,
    ROUTES.evolutionEngine,
    ROUTES.adhikaraReadiness,
    ROUTES.spiritualExperiences,
    ROUTES.antarayaObstacles,
    ROUTES.deathLiberation,
    ROUTES.doNotDo,
    ROUTES.tantraClarity,
    ROUTES.consciousnessStates,
    ROUTES.sacredPractice,
    ROUTES.expandedSiddhiCatalogue,
    ROUTES.karmaMap,
    ROUTES.guruDiscernment,
    ROUTES.relationshipGraph,
  ],
  roadmap: [ROUTES.roadmap, ROUTES.stagePattern],
} as const;

export function isRouteActive(location: string, candidates: readonly string[]) {
  return candidates.some((path) => {
    if (path === "/") return location === "/";
    if (path.endsWith("/")) return location.startsWith(path);
    if (path.endsWith(":num")) return location.startsWith(path.slice(0, -4));
    return location === path;
  });
}

export function legacyRedirectTarget(canonicalPath: string) {
  return `${canonicalPath}${window.location.search}${window.location.hash}`;
}

export function exploreQueryHref(query: string) {
  return `${ROUTES.glossary}#${glossaryHash(query)}`;
}

export function exploreHashHref(term: string) {
  return `${ROUTES.glossary}#${term}`;
}
