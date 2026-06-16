import { useState, useCallback, useRef } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import {
  KNOWLEDGE_WINGS,
  WING_DOMAIN_COLORS,
  WING_TIER_COLORS,
  type KnowledgeWing,
  type WingDomain,
} from "@/data/knowledge-wings";
import { WING_DEEPENING } from "@/data/knowledge-wing-depth";
import { glossaryHash } from "@/lib/slug";

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const ALL_DOMAINS: WingDomain[] = [
  "Subtle Body",
  "Mind Science",
  "Sound & Mantra",
  "Philosophy",
  "Practice Support",
  "Living Tradition",
];

function WingCard({
  wing,
  index,
  onClick,
}: {
  wing: KnowledgeWing;
  index: number;
  onClick: () => void;
}) {
  return (
    <motion.button
      variants={fadeUp}
      custom={index}
      type="button"
      onClick={onClick}
      className="group rounded-[2rem] border border-white/10 bg-card/20 p-5 sm:p-6 text-left transition-all duration-300 hover:border-primary/30 hover:bg-primary/[0.04] safe-card safe-tap-target min-w-0 w-full"
    >
      <div className="flex items-start justify-between gap-3 mb-4 min-w-0">
        <div className="flex items-center gap-3 min-w-0">
          <span
            className="shrink-0 w-10 h-10 rounded-2xl border border-primary/20 bg-primary/8 flex items-center justify-center text-primary text-base"
            style={{ fontFamily: "monospace" }}
            aria-hidden="true"
          >
            {wing.sigil}
          </span>
          <div className="min-w-0">
            <span className="block text-[10px] uppercase tracking-widest text-primary/50 font-semibold safe-copy">
              Wing {String(wing.num).padStart(2, "0")}
            </span>
            <span
              className={`block text-[10px] uppercase tracking-widest font-semibold safe-copy ${WING_DOMAIN_COLORS[wing.domain]}`}
            >
              {wing.domain}
            </span>
          </div>
        </div>
        <span
          className={`shrink-0 rounded-full border px-2.5 py-1 text-[10px] uppercase tracking-widest font-semibold ${WING_TIER_COLORS[wing.tier]}`}
        >
          {wing.tier}
        </span>
      </div>

      <h3 className="font-serif text-xl sm:text-2xl text-foreground/90 mb-1 safe-title group-hover:text-primary/90 transition-colors duration-200">
        {wing.title}
      </h3>
      <p className="text-primary/55 text-sm italic mb-4 safe-copy">{wing.sanskrit}</p>
      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 safe-copy">{wing.essence}</p>

      <div className="mt-4 flex items-center gap-2 text-[11px] uppercase tracking-widest text-primary/50 group-hover:text-primary transition-colors duration-200">
        <span>Explore</span>
        <span className="translate-x-0 group-hover:translate-x-1 transition-transform duration-200">→</span>
      </div>
    </motion.button>
  );
}

function WingDetailPanel({
  wing,
  onClose,
}: {
  wing: KnowledgeWing;
  onClose: () => void;
}) {
  const depth = WING_DEEPENING[wing.id];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-[2rem] border border-primary/20 bg-gradient-to-br from-card/40 via-background to-primary/[0.05] safe-card min-w-0"
    >
      {/* Panel header */}
      <div className="flex items-start justify-between gap-4 p-6 sm:p-8 border-b border-white/8 min-w-0">
        <div className="flex items-start gap-4 min-w-0">
          <span
            className="shrink-0 w-14 h-14 rounded-2xl border border-primary/25 bg-primary/10 flex items-center justify-center text-primary text-2xl"
            style={{ fontFamily: "monospace" }}
            aria-hidden="true"
          >
            {wing.sigil}
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="text-[10px] uppercase tracking-widest text-primary/50 font-semibold safe-copy">
                Knowledge Wing {String(wing.num).padStart(2, "0")}
              </span>
              <span
                className={`rounded-full border px-2.5 py-0.5 text-[10px] uppercase tracking-widest font-semibold ${WING_TIER_COLORS[wing.tier]}`}
              >
                {wing.tier}
              </span>
              <span className={`text-[10px] uppercase tracking-widest font-semibold safe-copy ${WING_DOMAIN_COLORS[wing.domain]}`}>
                {wing.domain}
              </span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl text-foreground safe-title">{wing.title}</h2>
            <p className="text-primary/55 text-sm italic mt-1 safe-copy">{wing.sanskrit}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close detail panel"
          className="shrink-0 w-9 h-9 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-white/20 transition safe-tap-target"
        >
          ✕
        </button>
      </div>

      <div className="p-6 sm:p-8 space-y-6 min-w-0">
        {/* Headline */}
        <blockquote className="border-l-2 border-primary/40 pl-5 font-serif text-lg sm:text-xl text-foreground/85 leading-relaxed italic safe-copy">
          "{wing.headline}"
        </blockquote>

        {/* Essence */}
        <div className="min-w-0">
          <div className="text-primary/50 uppercase tracking-widest text-[10px] mb-3 font-semibold safe-copy">Essence</div>
          <p className="text-sm sm:text-base text-foreground/75 leading-relaxed safe-copy">{wing.essence}</p>
        </div>

        {/* River connection */}
        <div className="rounded-2xl border border-primary/12 bg-primary/[0.05] p-5 min-w-0">
          <div className="text-primary/55 uppercase tracking-widest text-[10px] mb-3 font-semibold safe-copy">
            River Connection
          </div>
          <p className="text-sm sm:text-base text-foreground/80 leading-relaxed safe-copy">{wing.riverConnection}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {wing.stageAnchors.map((s) => (
              <Link
                key={s}
                href={`/stage/${s}`}
                onClick={onClose}
                className="rounded-full border border-primary/25 bg-primary/8 px-3 py-1 text-[11px] text-primary uppercase tracking-widest hover:bg-primary/15 transition safe-tap-target"
              >
                Stage {String(s).padStart(2, "0")}
              </Link>
            ))}
          </div>
        </div>

        {/* Deepening matrix */}
        {depth ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 min-w-0">
            <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5 min-w-0">
              <div className="text-primary/50 uppercase tracking-widest text-[10px] mb-3 font-semibold safe-copy">
                Sequence Placement
              </div>
              <p className="text-sm text-foreground/75 leading-relaxed safe-copy">{depth.sequencePlacement}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5 min-w-0">
              <div className="text-primary/50 uppercase tracking-widest text-[10px] mb-3 font-semibold safe-copy">
                Doctrine vs Practice
              </div>
              <p className="text-sm text-foreground/75 leading-relaxed safe-copy">{depth.doctrineVsPractice}</p>
            </div>
            <div className="rounded-2xl border border-emerald-700/20 bg-emerald-900/10 p-5 min-w-0">
              <div className="text-emerald-400/70 uppercase tracking-widest text-[10px] mb-3 font-semibold safe-copy">
                Readiness Check · {depth.practiceStatus}
              </div>
              <p className="text-sm text-foreground/75 leading-relaxed safe-copy">{depth.readiness}</p>
            </div>
            <div className="rounded-2xl border border-amber-600/20 bg-amber-900/10 p-5 min-w-0">
              <div className="text-amber-300/70 uppercase tracking-widest text-[10px] mb-3 font-semibold safe-copy">
                Protected Boundary
              </div>
              <p className="text-sm text-foreground/75 leading-relaxed safe-copy">{depth.protectedBoundary}</p>
            </div>
            <div className="rounded-2xl border border-primary/15 bg-primary/[0.04] p-5 min-w-0">
              <div className="text-primary/60 uppercase tracking-widest text-[10px] mb-3 font-semibold safe-copy">
                Not the Same As
              </div>
              <p className="text-sm text-foreground/75 leading-relaxed safe-copy">{depth.notSameAs}</p>
            </div>
            <div className="rounded-2xl border border-primary/15 bg-primary/[0.04] p-5 min-w-0">
              <div className="text-primary/60 uppercase tracking-widest text-[10px] mb-3 font-semibold safe-copy">
                Life Integration
              </div>
              <p className="text-sm text-foreground/75 leading-relaxed safe-copy">{depth.lifeIntegration}</p>
            </div>
            <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-gradient-to-r from-primary/[0.08] to-transparent p-5 min-w-0">
              <div className="text-primary/55 uppercase tracking-widest text-[10px] mb-3 font-semibold safe-copy">
                Contemplation
              </div>
              <p className="font-serif text-base sm:text-lg text-foreground/85 leading-relaxed italic safe-copy">
                {depth.contemplation}
              </p>
            </div>
          </div>
        ) : null}

        {/* Key principles */}
        <div className="min-w-0">
          <div className="text-primary/50 uppercase tracking-widest text-[10px] mb-4 font-semibold safe-copy">
            Key Principles
          </div>
          <div className="space-y-3">
            {wing.keyPrinciples.map((principle, i) => (
              <div key={i} className="flex gap-3 min-w-0">
                <span className="shrink-0 w-5 h-5 rounded-full border border-primary/25 bg-primary/8 flex items-center justify-center text-[9px] text-primary font-semibold mt-0.5">
                  {i + 1}
                </span>
                <p className="text-sm text-foreground/75 leading-relaxed safe-copy">{principle}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Safe entry + advanced */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 min-w-0">
          <div className="rounded-2xl border border-emerald-700/20 bg-emerald-900/10 p-5 min-w-0">
            <div className="text-emerald-400/70 uppercase tracking-widest text-[10px] mb-3 font-semibold safe-copy">
              Safe Entry Point
            </div>
            <p className="text-sm text-foreground/75 leading-relaxed safe-copy">{wing.safeEntry}</p>
          </div>
          <div className="rounded-2xl border border-primary/15 bg-primary/[0.04] p-5 min-w-0">
            <div className="text-primary/60 uppercase tracking-widest text-[10px] mb-3 font-semibold safe-copy">
              Advanced Territory
            </div>
            <p className="text-sm text-foreground/75 leading-relaxed safe-copy">{wing.advancedTerritory}</p>
          </div>
        </div>

        {/* Safety note */}
        <div className="rounded-2xl border border-amber-600/20 bg-amber-900/10 p-5 min-w-0">
          <div className="text-amber-300/70 uppercase tracking-widest text-[10px] mb-3 font-semibold safe-copy">
            Safety Note
          </div>
          <p className="text-sm text-foreground/75 leading-relaxed safe-copy">{wing.safetyNote}</p>
        </div>

        {wing.id === "guru-discernment" ? (
          <div className="rounded-2xl border border-primary/20 bg-primary/[0.06] p-5 min-w-0">
            <div className="text-primary/60 uppercase tracking-widest text-[10px] mb-3 font-semibold safe-copy">
              Dedicated Guru Discernment Wing
            </div>
            <p className="text-sm text-foreground/75 leading-relaxed mb-4 safe-copy">
              Open the full Guru Discernment module: teacher types, healthy signs, red flags, initiation boundaries, fake-guru protection, and mature devotion without dependency.
            </p>
            <Link
              href="/guru-discernment"
              onClick={onClose}
              className="inline-flex rounded-full border border-primary/40 bg-primary/10 px-5 py-2.5 text-xs uppercase tracking-widest text-primary transition hover:bg-primary/15 safe-tap-target safe-copy"
            >
              Enter Guru Discernment
            </Link>
          </div>
        ) : null}

        {wing.id === "prana-vidya" ? (
          <div className="rounded-2xl border border-primary/20 bg-primary/[0.06] p-5 min-w-0">
            <div className="text-primary/60 uppercase tracking-widest text-[10px] mb-3 font-semibold safe-copy">
              Dedicated Deep Dive
            </div>
            <p className="text-sm text-foreground/75 leading-relaxed mb-4 safe-copy">
              Open the full Prana Vidya Sequence: pranayama → bandha → mudra → mantra/nada → pratyahara → dharana → dhyana → samadhi → living awareness.
            </p>
            <Link
              href="/prana-vidya"
              onClick={onClose}
              className="inline-flex rounded-full border border-primary/40 bg-primary/10 px-5 py-2.5 text-xs uppercase tracking-widest text-primary transition hover:bg-primary/15 safe-tap-target safe-copy"
            >
              Enter Prana Vidya Sequence
            </Link>
          </div>
        ) : null}

        {wing.id === "daily-integrated-sadhana" ? (
          <div className="rounded-2xl border border-primary/20 bg-primary/[0.06] p-5 min-w-0">
            <div className="text-primary/60 uppercase tracking-widest text-[10px] mb-3 font-semibold safe-copy">
              Dedicated Practice Sequence
            </div>
            <p className="text-sm text-foreground/75 leading-relaxed mb-4 safe-copy">
              Open the full Daily Integrated Sadhana module: sankalpa → yama-niyama → cleansing → asana → shavasana → pranayama → mantra → meditation → karma yoga.
            </p>
            <Link
              href="/daily-sadhana"
              onClick={onClose}
              className="inline-flex rounded-full border border-primary/40 bg-primary/10 px-5 py-2.5 text-xs uppercase tracking-widest text-primary transition hover:bg-primary/15 safe-tap-target safe-copy"
            >
              Enter Daily Sadhana Sequence
            </Link>
          </div>
        ) : null}



        {wing.id === "adhikara-readiness" ? (
          <div className="rounded-2xl border border-primary/20 bg-primary/[0.06] p-5 min-w-0">
            <div className="text-primary/60 uppercase tracking-widest text-[10px] mb-3 font-semibold safe-copy">
              Dedicated Readiness System
            </div>
            <p className="text-sm text-foreground/75 leading-relaxed mb-4 safe-copy">
              Open the full Adhikara system: readiness levels, practice lanes, diagnostic questions, red flags, and protected boundaries before advanced yogic knowledge.
            </p>
            <Link
              href="/adhikara-readiness"
              onClick={onClose}
              className="inline-flex rounded-full border border-primary/40 bg-primary/10 px-5 py-2.5 text-xs uppercase tracking-widest text-primary transition hover:bg-primary/15 safe-tap-target safe-copy"
            >
              Enter Readiness System
            </Link>
          </div>
        ) : null}


        {wing.id === "experience-map" ? (
          <div className="rounded-2xl border border-primary/20 bg-primary/[0.06] p-5 min-w-0">
            <div className="text-primary/60 uppercase tracking-widest text-[10px] mb-3 font-semibold safe-copy">
              Dedicated Experience Map
            </div>
            <p className="text-sm text-foreground/75 leading-relaxed mb-4 safe-copy">
              Open the full Spiritual Experiences Map: calmness, pranic sensations, inner light/sound, bliss, void, witness-state, samadhi-like absorption, grounding protocols, and living-awareness integration.
            </p>
            <Link
              href="/spiritual-experiences"
              onClick={onClose}
              className="inline-flex rounded-full border border-primary/40 bg-primary/10 px-5 py-2.5 text-xs uppercase tracking-widest text-primary transition hover:bg-primary/15 safe-tap-target safe-copy"
            >
              Enter Experience Map
            </Link>
          </div>
        ) : null}

        {wing.id === "antaraya-obstacles" ? (
          <div className="rounded-2xl border border-primary/20 bg-primary/[0.06] p-5 min-w-0">
            <div className="text-primary/60 uppercase tracking-widest text-[10px] mb-3 font-semibold safe-copy">
              Dedicated Obstacles Map
            </div>
            <p className="text-sm text-foreground/75 leading-relaxed mb-4 safe-copy">
              Open the full Antaraya Map: Patanjali’s nine obstacles, modern seeker patterns, consequence signals, and correction protocols that prevent over-practice and self-blame.
            </p>
            <Link
              href="/antaraya-obstacles"
              onClick={onClose}
              className="inline-flex rounded-full border border-primary/40 bg-primary/10 px-5 py-2.5 text-xs uppercase tracking-widest text-primary transition hover:bg-primary/15 safe-tap-target safe-copy"
            >
              Enter Obstacles Map
            </Link>
          </div>
        ) : null}



        {wing.id === "death-liberation" ? (
          <div className="rounded-2xl border border-primary/20 bg-primary/[0.06] p-5 min-w-0">
            <div className="text-primary/60 uppercase tracking-widest text-[10px] mb-3 font-semibold safe-copy">
              Dedicated Death & Liberation Map
            </div>
            <p className="text-sm text-foreground/75 leading-relaxed mb-4 safe-copy">
              Open the protected doctrine wing: jiva, subtle continuity, prana withdrawal, udana, final remembrance, karma, loka, rebirth, grief support, and moksha without prediction or fear.
            </p>
            <Link
              href="/death-liberation"
              onClick={onClose}
              className="inline-flex rounded-full border border-primary/40 bg-primary/10 px-5 py-2.5 text-xs uppercase tracking-widest text-primary transition hover:bg-primary/15 safe-tap-target safe-copy"
            >
              Enter Death & Liberation Map
            </Link>
          </div>
        ) : null}



        {wing.id === "tantra-clarity" ? (
          <div className="rounded-2xl border border-primary/20 bg-primary/[0.06] p-5 min-w-0">
            <div className="text-primary/60 uppercase tracking-widest text-[10px] mb-3 font-semibold safe-copy">
              Dedicated Tantra Clarity Wing
            </div>
            <p className="text-sm text-foreground/75 leading-relaxed mb-4 safe-copy">
              Open the full Tantra Clarity module: tantra, mantra, yantra, kriya, diksha, Shakti, protected ritual boundaries, red flags, and safe integration without sensationalism or unsafe instruction.
            </p>
            <Link
              href="/tantra-clarity"
              onClick={onClose}
              className="inline-flex rounded-full border border-primary/40 bg-primary/10 px-5 py-2.5 text-xs uppercase tracking-widest text-primary transition hover:bg-primary/15 safe-tap-target safe-copy"
            >
              Enter Tantra Clarity
            </Link>
          </div>
        ) : null}


        {wing.id === "consciousness-states" ? (
          <div className="rounded-2xl border border-primary/20 bg-primary/[0.06] p-5 min-w-0">
            <div className="text-primary/60 uppercase tracking-widest text-[10px] mb-3 font-semibold safe-copy">
              Dedicated Mandukya Consciousness Map
            </div>
            <p className="text-sm text-foreground/75 leading-relaxed mb-4 safe-copy">
              Open the full Consciousness States module: Jagrat, Svapna, Sushupti, Turiya, Sakshi, Atman, AUM, state-confusion clearing, and safe Vedantic inquiry without trance-chasing or bypassing.
            </p>
            <Link
              href="/consciousness-states"
              onClick={onClose}
              className="inline-flex rounded-full border border-primary/40 bg-primary/10 px-5 py-2.5 text-xs uppercase tracking-widest text-primary transition hover:bg-primary/15 safe-tap-target safe-copy"
            >
              Enter Consciousness States
            </Link>
          </div>
        ) : null}



        {wing.id === "sacred-practice-layer" ? (
          <div className="rounded-2xl border border-primary/20 bg-primary/[0.06] p-5 min-w-0">
            <div className="text-primary/60 uppercase tracking-widest text-[10px] mb-3 font-semibold safe-copy">
              Dedicated Sacred Practice Layer
            </div>
            <p className="text-sm text-foreground/75 leading-relaxed mb-4 safe-copy">
              Open the full Sacred Practice module: puja, japa, yajna, sankalpa, vrata, arati, prasada, seva, ishta devata, and bhakti as heart purification without fear, superstition, or unsafe ritual instruction.
            </p>
            <Link
              href="/sacred-practice"
              onClick={onClose}
              className="inline-flex rounded-full border border-primary/40 bg-primary/10 px-5 py-2.5 text-xs uppercase tracking-widest text-primary transition hover:bg-primary/15 safe-tap-target safe-copy"
            >
              Enter Sacred Practice
            </Link>
          </div>
        ) : null}



        {wing.id === "expanded-siddhi-catalogue" ? (
          <div className="rounded-2xl border border-primary/20 bg-primary/[0.06] p-5 min-w-0">
            <div className="text-primary/60 uppercase tracking-widest text-[10px] mb-3 font-semibold safe-copy">
              Dedicated Siddhi Catalogue
            </div>
            <p className="text-sm text-foreground/75 leading-relaxed mb-4 safe-copy">
              Open the full Expanded Siddhi Catalogue: eight maha siddhis, Bhagavata-style siddhi groups, Patanjali Vibhuti Pada, 64 siddhis as comparative categories, and strict doctrine+caution boundaries.
            </p>
            <Link
              href="/expanded-siddhi-catalogue"
              onClick={onClose}
              className="inline-flex rounded-full border border-primary/40 bg-primary/10 px-5 py-2.5 text-xs uppercase tracking-widest text-primary transition hover:bg-primary/15 safe-tap-target safe-copy"
            >
              Enter Siddhi Catalogue
            </Link>
          </div>
        ) : null}



        {wing.id === "karma-dharma-science" ? (
          <div className="rounded-2xl border border-primary/20 bg-primary/[0.06] p-5 min-w-0">
            <div className="text-primary/60 uppercase tracking-widest text-[10px] mb-3 font-semibold safe-copy">
              Dedicated Karma Map
            </div>
            <p className="text-sm text-foreground/75 leading-relaxed mb-4 safe-copy">
              Open the full Karma, Samskara, Vasana & Klesha Map: avidya, asmita, raga, dvesha, abhinivesha, samskara-vasana loops, karma types, purification lanes, and karma-yoga integration without fatalism or blame.
            </p>
            <Link
              href="/karma-map"
              onClick={onClose}
              className="inline-flex rounded-full border border-primary/40 bg-primary/10 px-5 py-2.5 text-xs uppercase tracking-widest text-primary transition hover:bg-primary/15 safe-tap-target safe-copy"
            >
              Enter Karma Map
            </Link>
          </div>
        ) : null}


        {wing.id === "inner-ladder" ? (
          <div className="rounded-2xl border border-primary/20 bg-primary/[0.06] p-5 min-w-0">
            <div className="text-primary/60 uppercase tracking-widest text-[10px] mb-3 font-semibold safe-copy">
              Dedicated Inner Ladder
            </div>
            <p className="text-sm text-foreground/75 leading-relaxed mb-4 safe-copy">
              Open the full Inner Ladder module: kshipta, mudha, vikshipta, ekagra, dharana, dhyana, savitarka, savicara, ananda, asmita, asamprajnata, niruddha, nirbija, and kaivalya.
            </p>
            <Link
              href="/inner-ladder"
              onClick={onClose}
              className="inline-flex rounded-full border border-primary/40 bg-primary/10 px-5 py-2.5 text-xs uppercase tracking-widest text-primary transition hover:bg-primary/15 safe-tap-target safe-copy"
            >
              Enter Inner Ladder
            </Link>
          </div>
        ) : null}

        {wing.id === "do-not-do" ? (
          <div className="rounded-2xl border border-primary/20 bg-primary/[0.06] p-5 min-w-0">
            <div className="text-primary/60 uppercase tracking-widest text-[10px] mb-3 font-semibold safe-copy">
              Dedicated Safety Temple
            </div>
            <p className="text-sm text-foreground/75 leading-relaxed mb-4 safe-copy">
              Open the full Do-Not-Do Safety Temple: forceful pranayama, kundalini-chasing, advanced kriya imitation, exotic mudra, fake-guru traps, siddhi obsession, spiritual bypassing, and medical-care boundaries.
            </p>
            <Link
              href="/do-not-do"
              onClick={onClose}
              className="inline-flex rounded-full border border-primary/40 bg-primary/10 px-5 py-2.5 text-xs uppercase tracking-widest text-primary transition hover:bg-primary/15 safe-tap-target safe-copy"
            >
              Enter Safety Temple
            </Link>
          </div>
        ) : null}

        {/* Cross-links */}
        <div className="min-w-0">
          <div className="text-primary/45 uppercase tracking-widest text-[10px] mb-3 font-semibold safe-copy">
            Glossary Cross-Links
          </div>
          <div className="flex flex-wrap gap-2">
            {wing.crossLinks.map((term) => (
              <Link
                key={term}
                href={`/glossary#${glossaryHash(term)}`}
                onClick={onClose}
                className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-[11px] text-muted-foreground uppercase tracking-widest hover:border-primary/25 hover:text-primary transition safe-tap-target"
              >
                {term}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function KnowledgeWings() {
  const [activeWing, setActiveWing] = useState<KnowledgeWing | null>(null);
  const [activeDomain, setActiveDomain] = useState<WingDomain | "All">("All");
  const detailRef = useRef<HTMLDivElement>(null);

  const handleWingClick = useCallback((wing: KnowledgeWing) => {
    if (activeWing?.id === wing.id) {
      setActiveWing(null);
    } else {
      setActiveWing(wing);
      window.requestAnimationFrame(() => {
        detailRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    }
  }, [activeWing]);

  const handleClose = useCallback(() => setActiveWing(null), []);

  const handleDomainChange = useCallback((domain: WingDomain | "All") => {
    setActiveDomain(domain);
    setActiveWing(null);
  }, []);

  const filtered =
    activeDomain === "All"
      ? KNOWLEDGE_WINGS
      : KNOWLEDGE_WINGS.filter((w) => w.domain === activeDomain);

  return (
    <article className="min-h-screen min-w-0">
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-white/[0.05] pb-20 pt-20 sm:pt-28">
        <div className="pointer-events-none absolute inset-0">
          <div
            className="absolute left-1/2 top-0 -translate-x-1/2 h-[400px] w-[700px] rounded-full opacity-[0.08]"
            style={{
              background: "radial-gradient(ellipse at center, #cca84e 0%, transparent 65%)",
              filter: "blur(80px)",
            }}
          />
          <svg className="absolute inset-0 w-full h-full opacity-[0.06]" viewBox="0 0 1440 500" preserveAspectRatio="xMidYMid slice" fill="none">
            <path d="M-100,300 C200,220 500,380 800,280 C1100,180 1300,320 1540,260" stroke="url(#kw-gold)" strokeWidth="1.5" fill="none" />
            <path d="M-100,340 C300,390 600,250 900,330 C1200,410 1400,280 1540,310" stroke="url(#kw-gold)" strokeWidth="0.6" fill="none" opacity="0.5" />
            <defs>
              <linearGradient id="kw-gold" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#cca84e" stopOpacity="0" />
                <stop offset="30%" stopColor="#cca84e" stopOpacity="0.8" />
                <stop offset="70%" stopColor="#cca84e" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#cca84e" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <motion.div
          className="container mx-auto px-4 sm:px-6 max-w-4xl relative z-10 min-w-0"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.p
            variants={fadeUp}
            className="text-primary/60 uppercase tracking-[0.22em] text-[11px] font-semibold mb-6 safe-copy"
          >
            Knowledge Wings
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="font-serif text-4xl sm:text-5xl md:text-6xl leading-[1.08] text-foreground mb-6 safe-title"
          >
            The wings that carry{" "}
            <span className="text-primary italic">the river deeper.</span>
          </motion.h1>

          <motion.p variants={fadeUp} className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl safe-copy">
            The 18-stage Sadhana Krama is the spine. Knowledge Wings are the extended knowledge domains that
            deepen, contextualize, and support every stage of the path — without replacing it. Twenty-five wings.
            The same sacred identity. A wider sky.
          </motion.p>

          {/* Stats row */}
          <motion.div variants={fadeUp} className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { num: String(KNOWLEDGE_WINGS.length), label: "Knowledge Wings" },
              { num: "6", label: "Domains" },
              { num: "18", label: "Stage Anchors" },
              { num: "∞", label: "Depth Available" },
            ].map((s) => (
              <div key={s.label} className="rounded-2xl border border-white/8 bg-white/[0.025] p-4 text-center safe-card">
                <div className="font-serif text-3xl text-primary">{s.num}</div>
                <div className="mt-1 text-[10px] uppercase tracking-widest text-muted-foreground safe-copy">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* ── DOMAIN FILTER ────────────────────────────────────── */}
      <div className="sticky top-20 z-30 border-b border-white/[0.04] bg-background/90 backdrop-blur-md">
        <div className="container mx-auto px-4 sm:px-6 max-w-4xl min-w-0">
          <div className="flex gap-2 overflow-x-auto py-4 scrollbar-none" role="tablist" aria-label="Filter by domain">
            <button
              type="button"
              role="tab"
              aria-selected={activeDomain === "All"}
              onClick={() => handleDomainChange("All")}
              className={`shrink-0 rounded-full border px-4 py-2 text-[11px] uppercase tracking-widest transition safe-tap-target ${
                activeDomain === "All"
                  ? "border-primary/40 bg-primary/10 text-primary"
                  : "border-white/10 bg-white/[0.025] text-muted-foreground hover:border-primary/20 hover:text-foreground"
              }`}
            >
              All
            </button>
            {ALL_DOMAINS.map((d) => (
              <button
                key={d}
                type="button"
                role="tab"
                aria-selected={activeDomain === d}
                onClick={() => handleDomainChange(d)}
                className={`shrink-0 rounded-full border px-4 py-2 text-[11px] uppercase tracking-widest transition safe-tap-target ${
                  activeDomain === d
                    ? "border-primary/40 bg-primary/10 text-primary"
                    : "border-white/10 bg-white/[0.025] text-muted-foreground hover:border-primary/20 hover:text-foreground"
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── WING GRID + DETAIL ────────────────────────────────── */}
      <div className="container mx-auto px-4 sm:px-6 max-w-4xl py-12 sm:py-16 min-w-0">

        {/* Active wing detail panel — ref used for scroll-into-view */}
        <div ref={detailRef}>
          <AnimatePresence mode="wait">
            {activeWing && (
              <motion.div
                key={activeWing.id}
                className="mb-10"
              >
                <WingDetailPanel wing={activeWing} onClose={handleClose} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Wing cards grid */}
        <motion.div
          key={activeDomain}
          className="grid grid-cols-1 sm:grid-cols-2 gap-5"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {filtered.map((wing, i) => (
            <WingCard
              key={wing.id}
              wing={wing}
              index={i}
              onClick={() => handleWingClick(wing)}
            />
          ))}
        </motion.div>

        {/* No results */}
        {filtered.length === 0 && (
          <div className="text-center py-20 text-muted-foreground safe-copy">
            No wings in this domain.
          </div>
        )}
      </div>

      {/* ── RETURN TO RIVER ──────────────────────────────────── */}
      <section className="border-t border-white/[0.05] py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6 max-w-4xl text-center min-w-0">
          <div className="rounded-[2rem] border border-primary/12 bg-gradient-to-b from-primary/[0.05] to-transparent p-8 sm:p-12 safe-card">
            <p className="text-primary/50 uppercase tracking-[0.22em] text-[11px] font-semibold mb-5 safe-copy">
              The Central Current
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl text-foreground mb-4 safe-title">
              The wings support the river.
              <br />
              <span className="text-primary italic">The river remains the path.</span>
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl mx-auto mb-8 safe-copy">
              Knowledge Wings extend and deepen the 18-stage Sadhana Krama. They are not alternative routes — they
              are the knowledge that makes each stage more intelligent, safer, and more complete. Always return to the
              main river.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/roadmap"
                className="rounded-full border border-primary/40 bg-primary/10 px-6 py-3 text-sm uppercase tracking-widest text-primary transition hover:bg-primary/15 safe-copy safe-tap-target"
              >
                18-Stage Roadmap
              </Link>
              <Link
                href="/inner-science"
                className="rounded-full border border-white/10 bg-white/[0.025] px-6 py-3 text-sm uppercase tracking-widest text-muted-foreground transition hover:border-primary/20 hover:text-foreground safe-copy safe-tap-target"
              >
                Inner Science Map
              </Link>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
