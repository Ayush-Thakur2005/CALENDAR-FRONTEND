import { useState, useCallback, useMemo, useEffect } from "react";
import { motion } from "framer-motion";
import CalendarHero from "./CalendarHero";
import CalendarGrid from "./CalendarGrid";
import NotesPanel from "./NotesPanel";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

interface Note {
  id: string;
  date: string;
  text: string;
  color: number;
}

const STORAGE_KEY = "wall-calendar-notes";

const WallCalendar = () => {
  const now = new Date();
  const [currentMonth, setCurrentMonth] = useState(now.getMonth());
  const [currentYear, setCurrentYear] = useState(now.getFullYear());
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [notes, setNotes] = useState<Note[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  }, [notes]);

  const handlePrev = useCallback(() => {
    setDirection(-1);
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonth((m) => m - 1);
    }
  }, [currentMonth]);

  const handleNext = useCallback(() => {
    setDirection(1);
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonth((m) => m + 1);
    }
  }, [currentMonth]);

  const handleDayClick = useCallback(
    (date: Date) => {
      if (!startDate || (startDate && endDate)) {
        setStartDate(date);
        setEndDate(null);
      } else {
        if (date < startDate) {
          setEndDate(startDate);
          setStartDate(date);
        } else if (date.getTime() === startDate.getTime()) {
          setStartDate(null);
          setEndDate(null);
        } else {
          setEndDate(date);
        }
      }
    },
    [startDate, endDate]
  );

  const handleAddNote = useCallback((text: string, date: string, color: number) => {
    setNotes((prev) => [
      { id: crypto.randomUUID(), date, text, color },
      ...prev,
    ]);
  }, []);

  const handleDeleteNote = useCallback((id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }, []);

  // Build set of dates that have notes — match note date string back to date keys
  const noteDates = useMemo(() => {
    const set = new Set<string>();
    // When we add notes with date range format, store the start date
    if (startDate) {
      set.add(`${startDate.getFullYear()}-${startDate.getMonth()}-${startDate.getDate()}`);
    }
    // Also mark based on existing notes
    notes.forEach((n) => {
      // Parse "Apr 7" or "Apr 7 — Apr 10" back to dates
      const match = n.date.match(/^(\w+)\s+(\d+)/);
      if (match) {
        const monthNames = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
        const mi = monthNames.indexOf(match[1]);
        if (mi !== -1) {
          set.add(`${currentYear}-${mi}-${parseInt(match[2])}`);
        }
      }
    });
    return set;
  }, [notes, startDate, currentYear]);

  return (
    <div className="min-h-screen w-full bg-background paper-texture">
      {/* Subtle page background pattern */}
      <div className="fixed inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage: `
            radial-gradient(ellipse at 30% 20%, hsla(35, 25%, 75%, 0.3) 0%, transparent 60%),
            radial-gradient(ellipse at 70% 80%, hsla(35, 25%, 70%, 0.2) 0%, transparent 60%)
          `
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-6xl mx-auto px-3 md:px-6 py-4 md:py-8"
      >
        {/* Title header */}
        <div className="text-center mb-4 md:mb-6">
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[10px] md:text-xs uppercase tracking-[0.4em] text-muted-foreground font-display"
          >
            ❧ Botanical Wall Calendar ❧
          </motion.p>
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
          {/* Left: Calendar page (paper card) */}
          <motion.div
            initial={{ opacity: 0, rotateY: -5 }}
            animate={{ opacity: 1, rotateY: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="lg:col-span-2 paper rounded-sm border border-border overflow-hidden paper-texture"
            style={{ perspective: "1000px" }}
          >
            <CalendarHero
              month={MONTHS[currentMonth]}
              year={currentYear}
              onPrev={handlePrev}
              onNext={handleNext}
              direction={direction}
            />

            <CalendarGrid
              year={currentYear}
              month={currentMonth}
              startDate={startDate}
              endDate={endDate}
              onDayClick={handleDayClick}
              noteDates={noteDates}
              direction={direction}
            />

            {/* Legend */}
            <div className="px-4 md:px-6 py-3 flex flex-wrap gap-4 text-[10px] text-muted-foreground font-display uppercase tracking-widest border-t border-border">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm day-start-bg" /> Start
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm day-end-bg" /> End
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm day-range-bg" /> Range
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 sunday-text font-bold italic">S</span> Sunday
              </div>
              <div className="flex items-center gap-1.5">
                <span className="note-dot" /> Has note
              </div>
            </div>
          </motion.div>

          {/* Right: Notes Panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25, duration: 0.5 }}
            className="lg:min-h-[600px]"
          >
            <NotesPanel
              notes={notes}
              onAddNote={handleAddNote}
              onDeleteNote={handleDeleteNote}
              selectedRange={{ start: startDate, end: endDate }}
            />
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-6 md:mt-8"
        >
          <p className="font-hand text-lg text-muted-foreground">
            Click dates to select a range · Jot down your notes · Flip through months
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default WallCalendar;
