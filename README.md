# ⚡ TicTrack: IT Command System

[![Next.js](https://img.shields.io/badge/Next.js-15+-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)

> **Status:** Live & Operational 🚨  
> **Mission:** Streamlining campus-wide IT operations with high-impact, rapid-response infrastructure.

TicTrack is a high-performance IT ticketing and management ecosystem built for speed, clarity, and modern aesthetics. It bridges the gap between students in need and technical "Response Forces" through a dual-portal architecture that feels like a mission control center.

---

## 🛰️ Operational Architecture

### 🛡️ IT Command Center (Admin Dashboard)
Designed for maximum situational awareness. The dashboard features:
- **Three-Tier Navigation:** Simplified focus on *Operational Overview*, *Overdue Feed*, and *All Dispatch*.
- **Sub-Tab Dispatch System:** A nested status navigation (Open, Reopened, Under Repair, Resolved, Archived) that allows technicians to drill down into specific sectors without losing context.
- **Live System Pulses:** Real-time ticket tracking with visual "signals" and priority indicators.
- **Manual Logging:** Rapid entry for offline/walk-in technical support.

### 🎓 Student Hub (Portal)
A frictionless entry point for reporting hardware and software failures:
- **Multi-Step Submission Wizard:** Breaks down complex technical reporting into digestible steps.
- **"Quick Assist" Hub:** Pre-defined templates (Quick Picks) for common issues like Wi-Fi failures, account lockouts, and hardware damage.
- **Hardware Extraction Helper:** Integrated guide for students to retrieve MAC addresses and device IPs across different OS environments.
- **Self-Service Status:** Real-time visibility into the repair pipeline.

---

## 🛠️ The Tech Stack

This project leverages the "Bleeding Edge" of web performance:

*   **Core:** [Next.js 15+](https://nextjs.org/) (App Router & Turbopack) for blazing-fast server/client rendering.
*   **Engine:** [React 19](https://react.dev/) for optimized state transitions and concurrent features.
*   **Styling:** [Tailwind CSS v4.0](https://tailwindcss.com/) — Utilizes a customized "IT Command" design system:
    - High-contrast **Zinc & Red** palette.
    - Glassmorphism effects and modern micro-animations via `tailwindcss-animate`.
*   **Logic & Validation:** 
    - [Zustand](https://github.com/pmndrs/zustand) for global state (e.g., visual effects stores).
    - [Zod](https://zod.dev/) for strict, type-safe schema validation.
    - [React Hook Form](https://react-hook-form.com/) for performance-first form handling.
*   **Components:** Built on [Radix UI](https://www.radix-ui.com/) primitives (Accordion, Tabs, Dialogs) for peak accessibility.
*   **Icons:** [Lucide React](https://lucide.dev/) for crisp, scalable technical iconography.

---

## 📐 Project Structure

```bash
├── app/                  # Next.js App Router (IT & Student routes)
├── components/           
│   ├── it/               # Mission Control components (Sidebar, Dashboard)
│   ├── student/          # Portal components (Ticket form, Quick Picks)
│   └── ui/               # Reusable primitive design system
├── lib/                  
│   ├── ticket-data.ts    # Operations & Data Persistence layer
│   └── types.ts          # Core technical definitions
└── public/               # Static assets (Logos, Icons)
```

---

## 🚀 Getting Started

1.  **Clone the command center:**
    ```bash
    git clone https://github.com/your-username/TicTrack.git
    ```
2.  **Initialize dependencies:**
    ```bash
    npm install
    ```
3.  **Boot the system:**
    ```bash
    npm run dev
    ```

---

## 📜 Mission Log (Recent Updates)
*   ✅ **Navigation Refactor:** Implemented nested Dispatch sub-tabs for better status filtering.
*   ✅ **Performance Cleanup:** Purged deprecated components and optimized build assets.
*   ✅ **Frictionless Creation:** Made issue tags optional to speed up ticket submission.

---

> Built with ⚡ by the ElSewedy IT Development Team.
