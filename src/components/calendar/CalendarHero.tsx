import { motion, AnimatePresence } from "framer-motion";
import heroImage from "@/assets/calendar-hero-botanical.jpg";

interface CalendarHeroProps {
  month: string;
  year: number;
  onPrev: () => void;
  onNext: () => void;
  direction: number;
}

const CalendarHero = ({ month, year, onPrev, onNext, direction }: CalendarHeroProps) => {
  return (
    <div className="relative w-full">
      {/* Binding holes */}
      <div className="flex justify-around px-12 pb-3 pt-1">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="calendar-hole" />
        ))}
      </div>

      {/* Hero Image with parchment frame */}
      <div className="relative overflow-hidden border border-border mx-2">
        <div className="relative aspect-[16/8] overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.img
              key={`${month}-${year}`}
              src={heroImage}
              alt="Botanical illustration"
              width={1920}
              height={1080}
              className="w-full h-full object-cover"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            />
          </AnimatePresence>

          {/* Aged overlay */}
          <div className="absolute inset-0 pointer-events-none"
            style={{
              background: "radial-gradient(ellipse at center, transparent 50%, hsla(35, 25%, 70%, 0.3))",
              mixBlendMode: "multiply"
            }}
          />
        </div>

        {/* Decorative tape strips */}
        <div className="absolute top-2 left-3 w-12 h-5 bg-muted/60 rotate-[-8deg] rounded-sm" style={{ mixBlendMode: "multiply" }} />
        <div className="absolute top-2 right-3 w-12 h-5 bg-muted/60 rotate-[6deg] rounded-sm" style={{ mixBlendMode: "multiply" }} />
      </div>

      {/* Month/Year header */}
      <div className="flex items-center justify-between px-4 pt-5 pb-2">
        <motion.button
          whileHover={{ x: -3 }}
          whileTap={{ scale: 0.9 }}
          onClick={onPrev}
          className="text-muted-foreground hover:text-foreground transition-colors p-2"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </motion.button>

        <div className="text-center">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.h1
              key={`${month}-${year}`}
              custom={direction}
              initial={{ y: direction * 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: direction * -30, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="text-3xl md:text-5xl font-display font-bold italic text-foreground tracking-wide"
            >
              {month}
            </motion.h1>
          </AnimatePresence>
          <p className="text-sm font-hand text-muted-foreground text-xl mt-0.5">{year}</p>
        </div>

        <motion.button
          whileHover={{ x: 3 }}
          whileTap={{ scale: 0.9 }}
          onClick={onNext}
          className="text-muted-foreground hover:text-foreground transition-colors p-2"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </motion.button>
      </div>

      {/* Decorative divider */}
      <div className="flex items-center gap-3 px-6 pb-2">
        <div className="flex-1 h-px bg-border" />
        <span className="text-muted-foreground text-xs">✦</span>
        <div className="flex-1 h-px bg-border" />
      </div>
    </div>
  );
};

export default CalendarHero;
