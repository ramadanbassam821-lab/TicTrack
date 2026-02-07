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

## 🛠️ The Full Arsenal (Tech Stack)

### Core Engine
- **Next.js 15+**: App Router architecture for seamless routing and Turbopack for lightning-fast development builds.
- **React 19**: Utilizing the latest in React concurrent rendering and server component optimization.
- **TypeScript**: Strict type-safety across the entire data layer (Tickets, Updates, Users).

### Design & Interaction
- **Tailwind CSS v4.0**: Modern utility-first CSS with a custom-engineered design system.
- **Radix UI Primitives**: 
  - *Context*: Used for high-accessibility components (Accordion, Dialog, Popover, Select, Tabs, Tooltip).
  - *List*: `@radix-ui/react-navigation-menu`, `menubar`, `dropdown-menu`, etc.
- **Lucide React**: 0.450+ technical iconography set.
- **Framer Motion & Tailwind Animate**: Powering the "IT Command" micro-animations and status transitions.
- **Sonner & Vaul**: Elegant toast notifications and drawer components.

### Logic & State Management
- **Zustand**: Lightweight global state management for visual effects and theme persistence.
- **React Hook Form**: Optimized form handling with minimal re-renders.
- **Zod**: Runtime schema validation for ticket creation and profile updates.
- **Recharts**: Data visualization for the IT Dashboard "Operational Overview" (Signal Strength, Resolve Rates).

---

## 🛰️ Technical Deep Dive

### 💾 Data Persistence Strategy
TicTrack uses a **Client-Side Hybrid Persistence** model. 
- **Mechanism**: Data is managed via `lib/ticket-data.ts` which synchronizes an in-memory state with `localStorage`.
- **Hydration**: The system includes a robust initialization routine to prevent SSR/CSR hydration mismatches, ensuring the "IT Command" state is consistent across browser sessions.

### 🔔 Intelligence & Notifications
- **Browser Notification API**: Integrated real-time alerts for overdue tickets.
- **Priority Logic**: Automatic "Overdue" detection (15-minute threshold) that triggers OS-level notifications and custom audio cues (`lib/notification.ts`).
- **Notification Persistence**: A `useRef` based tracking system prevents redundant alerts for the same ticket signature.

### 🎨 Design Philosophy: "IT Command"
The UI isn't just a theme; it's a custom-built environment defined in `globals.css`:
- **OKLCH Color Space**: Utilizing `oklch` for perceptually uniform colors, enabling the crisp Zinc-to-Red gradients.
- **Micro-Animations**: Custom keyframes for `shimmer`, `float`, and `confetti` (for resolved tickets) to provide high-quality feedback.
- **Modern Inputs**: A bespoke utility layer for interactive elements (e.g., `.input-modern`) that implements high-end focus states and hover transitions.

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

## 📜 Mission Log (Recent Updates)
*   ✅ **Navigation Refactor:** Implemented nested Dispatch sub-tabs for better status filtering.
*   ✅ **Performance Cleanup:** Purged deprecated components and optimized build assets.
*   ✅ **Frictionless Creation:** Made issue tags optional to speed up ticket submission.
*   **More Updates will be avilable upon finishing the project:**  
---

> Built By Abdallah Ahmed.