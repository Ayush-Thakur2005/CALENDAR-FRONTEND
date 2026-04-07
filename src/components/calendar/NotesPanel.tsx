import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

interface Note {
  id: string;
  date: string;
  text: string;
  color: number;
}

interface NotesPanelProps {
  notes: Note[];
  onAddNote: (text: string, date: string, color: number) => void;
  onDeleteNote: (id: string) => void;
  selectedRange: { start: Date | null; end: Date | null };
}

const INK_COLORS = [
  "border-l-forest",
  "border-l-sienna",
  "border-l-accent",
  "border-l-gold",
];

const NotesPanel = ({ notes, onAddNote, onDeleteNote, selectedRange }: NotesPanelProps) => {
  const [input, setInput] = useState("");
  const [colorIdx, setColorIdx] = useState(0);

  const handleAdd = () => {
    if (!input.trim()) return;
    const dateStr = selectedRange.start
      ? format(selectedRange.start, "MMM d") +
        (selectedRange.end ? ` — ${format(selectedRange.end, "MMM d")}` : "")
      : "General memo";
    onAddNote(input.trim(), dateStr, colorIdx);
    setInput("");
    setColorIdx((c) => (c + 1) % INK_COLORS.length);
  };

  return (
    <div className="paper-raised rounded-sm p-4 md:p-5 flex flex-col h-full paper-texture border border-border">
      {/* Header with wax seal decoration */}
      <div className="flex items-center gap-3 mb-4">
        <div className="wax-seal w-6 h-6 rounded-full flex items-center justify-center">
          <span className="text-[8px] text-accent-foreground font-display font-bold">N</span>
        </div>
        <h3 className="font-display text-lg font-semibold italic text-foreground">
          Notes & Memoranda
        </h3>
      </div>

      {/* Divider */}
      <div className="flex items-center gap-2 mb-4">
        <div className="flex-1 h-px bg-border" />
        <span className="text-[10px] text-muted-foreground font-hand text-lg">anno {new Date().getFullYear()}</span>
        <div className="flex-1 h-px bg-border" />
      </div>

      {/* Selection indicator */}
      <AnimatePresence>
        {selectedRange.start && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-3 px-3 py-2 paper-inset rounded-sm text-xs italic text-foreground font-body border-l-2 border-l-primary"
          >
            ✎ {format(selectedRange.start, "MMMM d, yyyy")}
            {selectedRange.end && ` → ${format(selectedRange.end, "MMMM d, yyyy")}`}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Input area — styled as ruled lines */}
      <div className="flex gap-2 mb-4">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
          placeholder={
            selectedRange.start
              ? `Note for ${format(selectedRange.start, "MMM d")}...`
              : "Jot down a memo..."
          }
          className="flex-1 bg-transparent border-b border-border px-2 py-2 text-sm font-hand text-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
        />
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.9, rotate: -5 }}
          onClick={handleAdd}
          className="bg-primary text-primary-foreground rounded-sm px-3 py-2 text-sm font-display font-semibold"
        >
          Ink
        </motion.button>
      </div>

      {/* Notes list — handwritten journal style */}
      <div className="flex-1 overflow-y-auto space-y-1 pr-1">
        <AnimatePresence>
          {notes.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-10"
            >
              <p className="font-hand text-2xl text-muted-foreground italic">
                Select dates & write notes...
              </p>
              <p className="text-xs text-muted-foreground mt-2 font-body">
                ✦ click a date to begin ✦
              </p>
            </motion.div>
          )}
          {notes.map((note, i) => (
            <motion.div
              key={note.id}
              layout
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20, height: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className={cn(
                "group relative px-3 py-2.5 border-l-2 ruled-line",
                INK_COLORS[note.color % INK_COLORS.length]
              )}
            >
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-display mb-0.5">
                {note.date}
              </p>
              <p className="text-base font-hand text-xl text-foreground leading-snug">
                {note.text}
              </p>
              <motion.button
                whileHover={{ scale: 1.3 }}
                onClick={() => onDeleteNote(note.id)}
                className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive text-xs font-display"
                title="Remove"
              >
                ╳
              </motion.button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default NotesPanel;
