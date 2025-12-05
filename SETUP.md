# Quick Setup Instructions

## Prerequisites
- Node.js v16+ installed
- npm or yarn package manager

## Installation & Running

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Open in Browser**
   - Navigate to: `http://localhost:5173`

## Build for Production

```bash
npm run build
```

The optimized build will be in the `dist/` folder.

## Project Structure

```
src/
├── components/     # Reusable UI components
├── pages/          # Page components (Home, Library, Converter, Practice)
├── data/           # Numeral systems and puzzle data
├── utils/          # Converter algorithms
├── types/          # TypeScript type definitions
└── App.tsx         # Main application component
```

## Features to Test

1. **Library** - Browse 8 numeral systems with detailed explanations
2. **Converter** - Convert numbers between systems with step-by-step logic
3. **Practice** - Solve 10 Olympiad-style puzzles with hints

## Technology Stack

- React 18 + TypeScript
- Vite (build tool)
- Tailwind CSS (styling)
- React Router (navigation)

---

**Note**: First `npm install` may take a few minutes to download all dependencies.
