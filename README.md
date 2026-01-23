
---

# 🖥 Frontend – Appointment Booking UI

## Overview

The frontend application allows users to:
- Select a date
- View available time slots
- Book an appointment
- Receive confirmation feedback

A simple admin navigation is also provided to manage availability slots.

---

## 🛠 Tech Stack

- React (Vite)
- TypeScript
- Fetch API
- Custom CSS (no UI framework)

---

## 🚀 Installation & Run

### Prerequisites
- Node.js (v18+)
- npm

### Steps

```bash
npm install
npm run dev

The frontend will be available at:

http://localhost:5173

🌐 Environment Configuration

Create a .env file in the frontend root:

VITE_API_BASE_URL=http://localhost:8001/api

📄 Pages

/ – Book an Appointment (User Flow)

/admin/slots – Admin Availability Management (No Authentication)

🎨 UI Notes

UI is intentionally minimal and clean (Calendly-style)
Layout is fully responsive
No external UI libraries used
State handled using React hooks

🤖 AI Tools Used

- ChatGPT was used to:
  - Assist with component structure
  - Refine UI alignment and styling

---