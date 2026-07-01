# EduBridge 🎓

**EduBridge** is a premium, fully responsive, and accessible educational resource portal designed to bridge the educational gap for students, especially those from rural and economically weaker backgrounds. 

It organizes and compiles officially available free textbooks, chapter-wise curriculum notes, previous-year question papers, and trusted video lectures in one unified directory.

## 🌟 Vision & Legality
EduBridge does **not** host copyrighted materials. It complies fully with intellectual property guidelines by indexing and linking directly to legal, public-domain, and open educational resources (OER) hosted on authorized government portals (such as NCERT, NPTEL, and SWAYAM) and verified open-license platforms (like OpenStax and Project Gutenberg).

---

## 🛠️ Technology Stack
- **Structure**: Semantic HTML5 (SEO and Screen-reader friendly)
- **Styling**: Vanilla CSS3 (HSL Variables, custom glassmorphism, fluid grids)
- **Logic**: Modern Vanilla JavaScript (Local Storage integrations, Intersection Observer API, DOM Manipulation)
- **Dependencies**: None (pure CSS/JS; offline-ready, lightning-fast rendering)

---

## 🚀 Key Features

1. **Light & Dark Mode**: Seamless dual-theme switching with memory persistence using `localStorage`.
2. **Instant Live Search**: Live client-side search indexing that filters through titles, subjects, and authors dynamically.
3. **Favorites Manager**: Heart icons that allow bookmarking textbooks or video lectures without needing accounts.
4. **Stats Counter Animations**: Dynamically increments impact counts (e.g., "500+ Resources") as the student scrolls down.
5. **Interactive FAQ Accordion**: Fully animated custom accordions for quick student guidance.
6. **Scroll Reveal Animations**: Fluid animations that reveal cards and sections as the user navigates.
7. **Contact Feedback Form**: Validates inputs client-side and gives visual feedback upon mock submission.
8. **100% Mobile Responsive**: Specifically designed to scale down beautifully on budget smartphones.

---

## 📁 File Structure
```
├── index.html       # Main semantic markup & layout structure
├── styles.css       # Design variables, custom styling, animations
├── app.js           # Client-side search, storage, and theme logic
├── package.json     # Configuration and development server scripts
├── README.md        # Project documentation
└── assets/          # Custom-generated illustrations & book covers
    ├── hero-illustration.png
    ├── book-math.png
    ├── book-physics.png
    ├── book-chemistry.png
    ├── book-cs.png
    └── thumb-math.png
```

---

## 💻 How to Run Locally

1. Clone or download the repository files.
2. Double-click the `index.html` file to launch it directly in your web browser.
3. Alternatively, if Node is installed, you can start a development server:
   ```bash
   npm run dev
   ```
   And visit `http://localhost:3000` in your browser.
