# CAD Validation System - AI CAD Validator

An AI-Powered CAD Validation System built to detect design flaws instantly and improve engineering efficiency. Upload your CAD file (like `.STEP` or `.STL`) and get an AI-driven analysis of your model's viability for manufacturing.

## 🚀 Features

- **Rule-Based Validation**: Automatic checks for wall thickness, hole sizing, draft angles, tolerance stacks, and 50+ design rules.
- **AI-Powered Suggestions**: GPT-4 analyzes your errors and generates precise, actionable improvement recommendations.
- **Design Score Tracking**: Visual score from 0–100 with before/after comparisons to track your design improvement over time and understand the impact of optimizations.
- **Rich Dashboard Analytics**: Interactive fake 3D Mock Preview, issue list categorization (Errors, Warnings), and visually distinctive reports with dark mode UI, neon accents, and responsive layout.

## 🛠️ Technology Stack

- **Frontend Framework**: React 19 + Vite
- **Styling**: Tailwind CSS v4 + Vanilla CSS for dynamic aesthetics and glassmorphism UI
- **Icons**: Lucide React
- **Charts / Analytics**: Recharts
- **Routing**: React Router v7
- **API Requests**: Axios

## 📂 Project Structure

```
eureka-3.0/
├── public/                 # Static assets
└── src/
    ├── assets/             # Images, icons, or visual assets
    ├── components/         # Reusable React components (Navbar, ScoreRing, IssueCard, AISuggestionCard)
    ├── pages/              # Application pages (LandingPage, UploadPage, DashboardPage, AnalyticsPage)
    ├── utils/              # Helper functions and business logic (e.g. cadValidator.js)
    ├── App.jsx             # Main routing component
    ├── main.jsx            # Application entry point
    └── index.css           # Global vanilla CSS and Tailwind layer definitions
```

## ⚙️ Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Poonam146/CAD-Validation-System
   cd "Eureka 3.0"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Launch Application:**
   Navigate to `http://localhost:5173` (or the port specified by Vite) to view the application in your browser.

## ✨ UI/UX Highlights

- **Vibrant Dark Mode**: Sleek dark mode with glassmorphic cards and dynamic micro-animations.
- **Color-Coded Feedback**: Intuitive metrics for 'Passed', 'Warnings', and 'Errors' featuring `#00ff88` (success/passed), `#fbbf24` (warnings), and `#f87171` (errors).
- **Responsive Layout**: Fluid grids and flexbox implementations perfect for varying screen sizes.
