import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface Room {
  title: string;
  href: string;
  body: string;
  tier: "Core Spine" | "Power Amplifier" | "Advanced Intensifier" | "Support System";
}

const TIER_BADGE: Record<Room["tier"], string> = {
  "Core Spine":             "text-amber-300/80 bg-amber-500/10 border-amber-500/20",
  "Power Amplifier":        "text-violet-300/80 bg-violet-500/10 border-violet-500/20",
  "Advanced Intensifier":   "text-rose-300/80 bg-rose-500/10 border-rose-500/20",
  "Support System":         "text-sky-300/80 bg-sky-500/10 border-sky-500/20",
};

interface RelatedRoomsProps {
  items: Room[];
  heading?: string;
}

export function RelatedRooms({ items, heading = "Continue Your Journey" }: RelatedRoomsProps) {
  if (!items.length) return null;

  return (
    <section className="mt-20 border-t border-white/[0.05] pt-12">
      <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="h-[1px] w-8 bg-gradient-to-r from-primary/40 to-transparent" />
            <p className="text-[10px] uppercase tracking-[0.28em] text-primary/60">{heading}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((room, i) => (
              <motion.div
                key={room.href}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link
                  href={room.href}
                  className="group flex flex-col justify-between gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 transition-all duration-300 hover:border-primary/20 hover:bg-white/[0.04] hover:shadow-lg hover:shadow-primary/5 h-full"
                >
                  <div>
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[9px] uppercase tracking-[0.22em] mb-3 ${TIER_BADGE[room.tier]}`}
                    >
                      {room.tier}
                    </span>
                    <p className="font-serif text-base text-foreground/90 group-hover:text-primary transition-colors duration-200 leading-snug">
                      {room.title}
                    </p>
                    <p className="mt-2 text-xs text-muted-foreground/70 leading-relaxed">{room.body}</p>
                  </div>
                  <div className="flex items-center gap-1.5 text-primary/50 group-hover:text-primary/80 transition-colors text-xs">
                    <span>Enter</span>
                    <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
