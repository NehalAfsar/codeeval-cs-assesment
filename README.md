# CodeEval — Tech Assessment & Learning Platform

CodeEval is a premium, interactive web application designed for developers to test and verify their skills across major programming languages and computer science concepts. It features dynamic assessments, performance diagnostics, and personalized study paths.

---

## ✨ Features

- **Comprehensive Curriculum**: 
  - **C Programming**: Pointers, memory allocation, arrays, and system-level concepts.
  - **Python**: Core syntax, OOP, generators, decorators, and file handling.
  - **JavaScript**: ES6+, closures, prototype inheritance, and asynchronous event loops.
  - **HTML & CSS**: Semantics, accessibility, Flexbox, Grid layouts, and animations.
  - **Data Structures & Algorithms**: Complexity analysis (Big-O), trees, sorting, and graph algorithms.
- **Dynamic Quiz Engine**:
  - Automatically loads 4 to 10 highly targeted MCQs per topic.
  - Fully randomized options to ensure assessment integrity.
  - Active countdown timer per quiz.
  - Interactive confetti celebrations upon achieving a passing score (75%+).
- **Advanced Diagnostics & Analytics**:
  - **Interactive Radar Chart**: Recharts-based visualization that displays performance metrics. It dynamically adapts to show only the categories tested in your current session.
  - **Score-Based Guidance**: Tailored feedback highlighting specific areas of strength and weakness based on performance tiers (<60%, 60%–80%, ≥80%, and perfect 100%).
  - **Next Step Recommendations**: Smart redirection mapping out the next logical topics to study next.
- **Modern UI/UX Design**:
  - Sleek, modern interface with glassmorphic cards, custom logo assets, and micro-animations.
  - Full support for both **Dark Mode** and **Light Mode** with smooth transitions.

---

## 🛠️ Technology Stack

- **Framework**: React (using Hooks & Context API)
- **Styling**: Tailwind CSS & Custom CSS
- **Visualizations**: Recharts (Radar Chart)
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Package Manager**: npm

---

## 🚀 Getting Started

### 1. Installation
Install the project dependencies locally:
```bash
npm install
```

### 2. Run the Development Server
Launch the local dev server at `http://localhost:5173/`:
```bash
npm run dev
```

### 3. Build for Production
Compile the optimized, minified production build in the `dist/` directory:
```bash
npm run build
```

---

## 🌐 GitHub Pages Deployment

This project is pre-configured for automated hosting on **GitHub Pages** using **GitHub Actions**.

### How it works:
1. When you push your code to the `main` branch, a GitHub Actions workflow (`.github/workflows/deploy.yml`) triggers automatically.
2. It installs dependencies, compiles your code using the relative base path (`base: './'` in `vite.config.js`), and deploys it to GitHub Pages.

### Setup Instructions:
1. Initialize Git and commit the project:
   ```bash
   git init
   git add .
   git commit -m "Initial commit with GitHub Pages configuration"
   ```
2. Create a new repository on GitHub (keep it empty, do not initialize with README or license).
3. Connect your local directory to GitHub and push your code:
   ```bash
   git remote add origin https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPO_NAME.git
   git branch -M main
   git push -u origin main
   ```
4. Go to your repository settings on GitHub:
   * **Settings** ➔ **Pages**
   * Under **Build and deployment** ➔ **Source**, select **GitHub Actions** from the dropdown menu.
   * Your site will build and be live in a few minutes!
