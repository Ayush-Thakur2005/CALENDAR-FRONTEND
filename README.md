# Botanical Wall Calendar

A vintage-aesthetic React calendar component built for a frontend design challenge.
Inspired by aged journals, botanical field guides, and hand-inked wall calendars —
the opposite of generic UI.

project link :- https://serene-tulumba-98aea6.netlify.app/

Video Demo Link :- https://drive.google.com/file/d/1Dr1XY9Q8AjLtBc6lQBWde1eL3wP0sH6U/view?usp=sharing

## ✨ Features

### 🗓 Wall Calendar Experience
- Hero image panel paired with the monthly grid — like a real wall calendar torn from a pad
- Decorative tape strips, binding holes, ruled lines, and parchment textures throughout
- Wax seal accent decoration on the hero image panel
- **Physical page-turn animation** — 3D `rotateX` flip simulates peeling a calendar page when navigating months

### 🖋 Vintage Typography & Palette
| Role | Font |
|---|---|
| Display / Headings | Playfair Display |
| Body / Dates | Crimson Text |
| Handwritten Notes | Caveat |

| Color | Usage |
|---|---|
| `#f5f0e8` Cream Parchment | Background, tiles |
| `#2d5016` Forest Green | Headers, accents |
| `#8b4513` Burnt Sienna | Ink dots, highlights |
| `#b8960c` Aged Gold | Borders, decorative elements |

Zero neon. Zero gradients. Zero generic AI aesthetic.

### 📅 Calendar Interactions
- **Day Range Selector** — click a start date, click an end date; the range fills with a warm sienna wash
- Clear visual states for: start date, end date, in-between days, today, and empty cells
- **Sundays** rendered in red italic ink with a small `✝` cross mark — faithful to old wall calendars
- **Note indicators** — sienna ink dots appear on date tiles that have attached notes

### 📝 Integrated Notes
- Per-date notes attached to any selected date or range
- Notes panel rendered in Caveat handwriting font on a ruled-paper background
- General monthly memo area for loose thoughts

### 📱 Fully Responsive
- **Desktop** — side-by-side layout: hero image left, calendar grid right, notes panel below
- **Mobile** — gracefully stacked vertically; full touch support for date selection and note entry
- No layout breakage at any viewport width

---

## 🛠 Tech Stack

- **React** (functional components + hooks)
- **CSS custom properties** for the full design token system
- **Google Fonts** — Playfair Display, Crimson Text, Caveat

---

## 🚀 Getting Started
```bash
# Clone the repo
git clone https://github.com/your-username/botanical-calendar.git
cd botanical-calendar

# Install dependencies
npm install

# Start dev server
npm run dev
```

---

---

## 🎨 Design Decisions

## Design Decisions and Rationale

The calendar interface was designed to go beyond basic functionality and create a more engaging and intuitive user experience, I used lovable and my own design ideas to implement my ideas more efficiently but rather than copy pasting i used its code as boilerplate and added my coponents that can be seen in my webiste i replaces those AI generic neon designs and implemented my ideas.

**Visual Theme:**
A botanical/floral design was chosen to introduce a calm and aesthetically pleasing environment. Unlike conventional digital calendars, this approach makes the interface feel more personal and less mechanical, similar to a physical journal or wall calendar. Every Different months have different heroic images according to winter summer and rainy season to give a good seasonal vibe

**Color and Texture:**
Soft, paper-like textures and muted colors were used to reduce visual strain and create a warm, premium look. This aligns with the overall goal of making the interface feel natural rather than screen-heavy.

**Interaction Design (Flip Animation):**
The month transition uses a flip-style animation to mimic the experience of turning pages on a physical calendar. This enhances user engagement and adds a tactile, real-world feel to digital interaction.

**Sunday Highlighting:**
Sundays are visually distinguished to reflect common real-world calendar conventions. This improves readability and allows users to quickly identify week structures.

**Date Selection and Feedback:**
Selected dates are clearly highlighted to provide immediate visual feedback, ensuring clarity in user interaction and reducing ambiguity.

**Notes Indicator:**
Dates with notes are marked using minimal indicators (dots), allowing users to identify important days without cluttering the interface. This maintains a clean and balanced design.

**Notes Panel Layout:**
A dedicated side panel for notes was implemented instead of modal popups to ensure continuity in workflow. Users can view and edit notes without losing context of the calendar.

**Overall Approach:**
The design focuses on combining usability with emotional engagement, aiming to replicate the familiarity of a physical calendar while leveraging digital interactivity.

---

---

## 📸 Screenshots
Mobile View 
<img width="346" height="740" alt="Screenshot 2026-04-07 at 21 27 22" src="https://github.com/user-attachments/assets/3c56344f-f2d2-49ef-ba8b-c68c879ff26c" />

<img width="349" height="746" alt="Screenshot 2026-04-07 at 21 27 39" src="https://github.com/user-attachments/assets/d03101b6-ea1d-45e5-a625-65e99f760c07" />



Desktop View
<img width="1452" height="831" alt="Screenshot 2026-04-07 at 21 27 58" src="https://github.com/user-attachments/assets/c432b145-8a01-44cd-b743-7e13c925791e" />

<img width="1455" height="828" alt="Screenshot 2026-04-07 at 21 28 14" src="https://github.com/user-attachments/assets/ddc0d6c4-8719-4fc7-bcea-ce5a8522a9fe" />

<img width="1468" height="828" alt="Screenshot 2026-04-08 at 13 21 43" src="https://github.com/user-attachments/assets/28d5ab89-3358-41ba-acac-3d14a05145ff" />

<img width="1455" height="833" alt="Screenshot 2026-04-08 at 13 22 02" src="https://github.com/user-attachments/assets/fbf7852f-6a8b-4fb7-a477-0ec4e33db251" />

---

## 📄 License

MIT
