# Midwest 3 on 3 — Registrant Demographics Dashboard

A high-fidelity, interactive data visualization dashboard designed to analyze and present player demographic trends for the **Midwest 3 on 3** basketball program. This report focuses on registration volume by graduation year across the 2025 and 2026 seasons, providing actionable insights into cohort growth and shifts.

![Dashboard Preview](https://via.placeholder.com/1200x600?text=Midwest+3+on+3+Demographics+Dashboard)

## 🏀 Project Overview

This dashboard analyzes a dataset of **22,231 total records** to help the Midwest 3 on 3 team understand their audience. It tracks participation peaks, identifies the strongest graduation cohorts (currently 2032), and monitors the "older skew" trend appearing in the 2026 season registrations.

### Key Insights
- **All-Time Peak:** Grad year 2032 (current 8th graders) is the program's largest cohort with 2,588 total registrants.
- **Growth:** The program saw an 11% year-over-year growth from 2024 to 2025.
- **2026 Shift:** Early data for 2026 shows a shift toward older cohorts (2033–2035) compared to the same point in 2025.

## 🛠️ Technology Stack

- **Core:** Semantic HTML5 & Modern CSS (Vanilla)
- **Visualization:** [Chart.js](https://www.chartjs.org/) (v4.4.0)
- **Typography:** Anton & Inter (Google Fonts)
- **Deployment:** Optimized for Vercel

## 🚀 Getting Started

### Local Development
Since this is a static project, you can run it using any local web server.

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd vercel
   ```

2. **Serve the files:**
   Using VS Code Live Server or a simple Python server:
   ```bash
   # Python 3
   python -m http.server 8000
   ```
   Then open `http://localhost:8000` in your browser.

## 📂 Project Structure

- `index.html` - The main structure, containing the hero section, KPI cards, and chart containers.
- `style.css` - Custom design system following the Midwest 3 on 3 brand guide (Royal Blue, Deep Navy, and Bright Orange).
- `charts.js` - Data processing and initialization for all 10+ interactive charts.
- `demographics_data.json` - Raw demographic data (used for reference or future dynamic loading).

## 📊 Design System

The dashboard adheres to the **Midwest 3 on 3 Brand Specification**:
- **Primary Colors:** Royal Blue (`#1E63B5`) and Deep Navy (`#0F3D7C`).
- **Accent Color:** Bright Orange (`#F26B21`).
- **Typography:** Anton for headings; Inter for body and data labels.
- **Components:** Glassmorphism headers, pill-shaped status badges, and animated KPI cards.

---

*Note: The 2026 season data is currently "In Progress" and numbers will continue to grow as the season progresses.*
