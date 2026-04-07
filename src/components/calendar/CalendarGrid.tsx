import { motion, AnimatePresence } from "framer-motion";
import { useMemo } from "react";
import { cn } from "@/lib/utils";

interface CalendarGridProps {
  year: number;
  month: number;
  startDate: Date | null;
  endDate: Date | null;
  onDayClick: (date: Date) => void;
  noteDates: Set<string>;
  direction: number;
}

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const holidays: Record<string, string> = {
  "0-1": "🎆", "1-14": "♥", "3-1": "☘", "6-4": "★",
  "9-31": "🎃", "11-25": "❄", "11-31": "✧",
};

const CalendarGrid = ({
  year, month, startDate, endDate, onDayClick, noteDates, direction,
}: CalendarGridProps) => {
  const { days, blanks } = useMemo(() => {
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    return {
      days: Array.from({ length: daysInMonth }, (_, i) => i + 1),
      blanks: Array.from({ length: firstDay }, (_, i) => i),
    };
  }, [year, month]);

  const isSunday = (day: number) => new Date(year, month, day).getDay() === 0;

  const isInRange = (day: number) => {
    if (!startDate || !endDate) return false;
    const d = new Date(year, month, day);
    return d > startDate && d < endDate;
  };

  const isStart = (day: number) =>
    startDate?.getDate() === day && startDate?.getMonth() === month && startDate?.getFullYear() === year;

  const isEnd = (day: number) =>
    endDate?.getDate() === day && endDate?.getMonth() === month && endDate?.getFullYear() === year;

  const isToday = (day: number) => {
    const now = new Date();
    return now.getDate() === day && now.getMonth() === month && now.getFullYear() === year;
  };

  const getHoliday = (day: number) => holidays[`${month}-${day}`];
  const hasNote = (day: number) => noteDates.has(`${year}-${month}-${day}`);

  // Page flip variants
  const pageVariants = {
    enter: (dir: number) => ({
      rotateX: dir > 0 ? 90 : -90,
      opacity: 0,
      transformOrigin: dir > 0 ? "bottom center" : "top center",
    }),
    center: {
      rotateX: 0,
      opacity: 1,
      transformOrigin: "center center",
    },
    exit: (dir: number) => ({
      rotateX: dir > 0 ? -90 : 90,
      opacity: 0,
      transformOrigin: dir > 0 ? "top center" : "bottom center",
    }),
  };

  return (
    <div className="w-full px-2 md:px-4" style={{ perspective: "1200px" }}>
      {/* Day headers */}
      <div className="grid grid-cols-7 mb-1">
        {DAYS.map((d, i) => (
          <div
            key={d}
            className={cn(
              "text-center text-[10px] md:text-xs font-display font-medium py-2 uppercase tracking-[0.15em]",
              i === 0 ? "text-accent" : "text-muted-foreground"
            )}
          >
            {d}
          </div>
        ))}
      </div>

      {/* Thin ruled line */}
      <div className="h-px bg-border mb-2" />

      {/* Day grid with page flip */}
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={`${year}-${month}`}
          custom={direction}
          variants={pageVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-7 gap-y-0.5 gap-x-0.5"
        >
          {blanks.map((b) => (
            <div key={`blank-${b}`} className="aspect-square" />
          ))}
          {days.map((day) => {
            const sunday = isSunday(day);
            const start = isStart(day);
            const end = isEnd(day);
            const range = isInRange(day);
            const today = isToday(day);
            const holiday = getHoliday(day);
            const noted = hasNote(day);

            return (
              <motion.button
                key={day}
                onClick={() => onDayClick(new Date(year, month, day))}
                whileHover={{ scale: 1.12 }}
                whileTap={{ scale: 0.92 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: day * 0.012, duration: 0.25 }}
                className={cn(
                  "relative aspect-square flex flex-col items-center justify-center text-sm transition-all duration-200 cursor-pointer rounded-sm",
                  "ruled-line",
                  start && "day-start-bg rounded-lg",
                  end && "day-end-bg rounded-lg",
                  range && "day-range-bg",
                  !start && !end && !range && sunday && "sunday-text",
                  !start && !end && !range && !sunday && "text-foreground",
                  today && !start && !end && "ring-1 ring-primary"
                )}
              >
                <span className={cn(
                  "relative z-10 font-body text-sm md:text-base",
                  sunday && !start && !end && "font-semibold italic"
                )}>
                  {day}
                </span>

                {/* Holiday marker */}
                {holiday && (
                  <span className="absolute -top-0.5 -right-0.5 text-[9px] md:text-[11px] opacity-70">
                    {holiday}
                  </span>
                )}

                {/* Note indicator - ink dot */}
                {noted && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute bottom-0.5 md:bottom-1 note-dot"
                  />
                )}

                {/* Today marker - small circle */}
                {today && !start && !end && (
                  <span className="absolute bottom-0.5 md:bottom-1 w-1 h-1 rounded-full bg-primary" />
                )}

                {/* Sunday decorative mark */}
                {sunday && !start && !end && (
                  <span className="absolute top-0 left-0.5 text-[7px] text-accent opacity-40 font-hand">✝</span>
                )}
              </motion.button>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default CalendarGrid;
