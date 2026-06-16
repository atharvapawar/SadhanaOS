import { lazy, Suspense } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { Layout } from "@/components/layout";
import { ROUTES } from "@/lib/routes";
import { ScrollManager } from "@/components/scroll-manager";
import { RouteErrorBoundary } from "@/components/route-error-boundary";

  const Home = lazy(() => import("@/pages/home"));
  const Roadmap = lazy(() => import("@/pages/roadmap"));
  const StageDetail = lazy(() => import("@/pages/stage-detail"));
  const InnerScience = lazy(() => import("@/pages/inner-science"));
  const Practice = lazy(() => import("@/pages/practice"));
  const Glossary = lazy(() => import("@/pages/glossary"));
  const Experience = lazy(() => import("@/pages/experience"));
  const KnowledgeWings = lazy(() => import("@/pages/knowledge-wings"));
  const PranaVidya = lazy(() => import("@/pages/prana-vidya"));
  const DailySadhana = lazy(() => import("@/pages/daily-sadhana"));
  const RiverView = lazy(() => import("@/pages/river-view"));
  const RelationshipGraph = lazy(() => import("@/pages/relationship-graph"));
  const Constitution = lazy(() => import("@/pages/constitution"));
  const AdhikaraReadiness = lazy(() => import("@/pages/adhikara-readiness"));
  const SpiritualExperiences = lazy(() => import("@/pages/spiritual-experiences"));
  const AntarayaObstacles = lazy(() => import("@/pages/antaraya-obstacles"));
  const DeathLiberation = lazy(() => import("@/pages/death-liberation"));
  const DoNotDoSafetyTemple = lazy(() => import("@/pages/do-not-do"));
  const TantraClarity = lazy(() => import("@/pages/tantra-clarity"));
  const ConsciousnessStates = lazy(() => import("@/pages/consciousness-states"));
  const SacredPractice = lazy(() => import("@/pages/sacred-practice"));
  const ExpandedSiddhiCatalogue = lazy(() => import("@/pages/expanded-siddhi-catalogue"));
  const KarmaMap = lazy(() => import("@/pages/karma-map"));
  const GuruDiscernment = lazy(() => import("@/pages/guru-discernment"));
  const InnerLadder = lazy(() => import("@/pages/inner-ladder"));
  const HumanArchitecture = lazy(() => import("@/pages/human-architecture"));
  const DiagnosticEngine = lazy(() => import("@/pages/diagnostic-engine"));
  const PrescriptionEngine = lazy(() => import("@/pages/prescription-engine"));
  const KundaliniProcess = lazy(() => import("@/pages/kundalini-process"));
  const SahajaStabilization = lazy(() => import("@/pages/sahaja-stabilization"));
  const EvolutionEngine = lazy(() => import("@/pages/evolution-engine"));
  const NotFound = lazy(() => import("@/pages/not-found"));

  function PageLoading() {
    return (
      <main className="mx-auto flex min-h-[55vh] w-full max-w-6xl items-center justify-center px-4 py-24 text-center sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-amber-200/20 bg-stone-950/70 px-6 py-5 shadow-2xl shadow-black/30 backdrop-blur">
          <p className="text-xs uppercase tracking-[0.32em] text-amber-300/80">Sadhana OS</p>
          <p className="mt-3 text-sm text-stone-300">Preparing the next chamber…</p>
        </div>
      </main>
    );
  }

  function Router() {
    return (
      <Layout>
        <ScrollManager />
        <RouteErrorBoundary>
          <Suspense fallback={<PageLoading />}>
            <Switch>
            <Route path={ROUTES.home} component={Home} />
            <Route path={ROUTES.roadmap} component={Roadmap} />
            <Route path={ROUTES.stagePattern} component={StageDetail} />
            <Route path={ROUTES.innerScience} component={InnerScience} />
            <Route path={ROUTES.commandTemple} component={Experience} />
            <Route path={ROUTES.experience} component={Experience} />
            <Route path={ROUTES.practice} component={Practice} />
            <Route path={ROUTES.glossary} component={Glossary} />
            <Route path={ROUTES.explore} component={Glossary} />
            <Route path={ROUTES.knowledgeWings} component={KnowledgeWings} />
            <Route path={ROUTES.pranaVidya} component={PranaVidya} />
            <Route path={ROUTES.dailySadhana} component={DailySadhana} />
            <Route path={ROUTES.riverView} component={RiverView} />
            <Route path={ROUTES.relationshipGraph} component={RelationshipGraph} />
            <Route path={ROUTES.constitution} component={Constitution} />
            <Route path={ROUTES.adhikaraReadiness} component={AdhikaraReadiness} />
            <Route path={ROUTES.spiritualExperiences} component={SpiritualExperiences} />
            <Route path={ROUTES.antarayaObstacles} component={AntarayaObstacles} />
            <Route path={ROUTES.deathLiberation} component={DeathLiberation} />
            <Route path={ROUTES.doNotDo} component={DoNotDoSafetyTemple} />
            <Route path={ROUTES.tantraClarity} component={TantraClarity} />
            <Route path={ROUTES.consciousnessStates} component={ConsciousnessStates} />
            <Route path={ROUTES.sacredPractice} component={SacredPractice} />
            <Route path={ROUTES.expandedSiddhiCatalogue} component={ExpandedSiddhiCatalogue} />
            <Route path={ROUTES.karmaMap} component={KarmaMap} />
            <Route path={ROUTES.guruDiscernment} component={GuruDiscernment} />
            <Route path={ROUTES.innerLadder} component={InnerLadder} />
            <Route path={ROUTES.humanArchitecture} component={HumanArchitecture} />
            <Route path={ROUTES.diagnosticEngine} component={DiagnosticEngine} />
            <Route path={ROUTES.prescriptionEngine} component={PrescriptionEngine} />
            <Route path={ROUTES.kundaliniProcess} component={KundaliniProcess} />
            <Route path={ROUTES.sahajaStabilization} component={SahajaStabilization} />
            <Route path={ROUTES.evolutionEngine} component={EvolutionEngine} />
            <Route component={NotFound} />
            </Switch>
          </Suspense>
        </RouteErrorBoundary>
      </Layout>
    );
  }

  export default function App() {
    return (
      <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
        <Router />
      </WouterRouter>
    );
  }
  