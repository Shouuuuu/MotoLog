MotoLog

Offline Motorcycle Maintenance, PMS & Fuel Tracker** built with Ionic, Angular, and Capacitor for Android.

MotoLog helps riders stay on top of Preventive Maintenance Schedules (PMS), track daily odometer mileage, calculate real-world fuel economy (`km/L`), and receive local push reminders—completely offline with zero account sign-ups or cloud dependencies.

---

 Features

- Multi-Vehicle Garage: Add and manage multiple motorcycles or scooters with custom nicknames, plate numbers, models, and starting odometer readings.
- Smart Odometer Telemetry: Increment mileage in one tap using quick-adjust pills (`+1`, `+5`, `+10`, `+50`, `+100`) or edit exact readings directly.
- Preventive Maintenance Schedule (PMS):
- Visual progress bars with color-coded status indicators (OK, Due Soon, Overdue).
- Complete CRUD support: add custom maintenance intervals, log completed services (auto-resetting intervals), edit tasks, or remove them.
- Fuel Economy & Cost Tracking (`km/L`):
- Automatically computes real-world fuel consumption (`km/L`) between full-tank refills.
- Syncs vehicle odometer readings and calculates price per liter (`₱/L`) on every entry.
- Service & Parts Logbook:** Historical archive of completed maintenance, installed parts, and service notes.
- 24-Hour Odometer Reminders:** Native Android local notifications (`@capacitor/local-notifications`) remind you to log your mileage if you haven't updated your odometer in 24 hours.
- 100% Offline-First:** All vehicle records, schedules, and logs persist locally on-device via `localStorage`.
- Dark Purple Glassmorphism UI:** Custom obsidian-and-violet theme featuring translucent frosted-glass cards (`backdrop-filter: blur`) and tabular-numeral telemetry gauges.

---

 Tech Stack

Framework: Ionic Framework + Angular (Standalone Components & Angular Signals)
Native Runtime: Capacitor (`@capacitor/android`, `@capacitor/local-notifications`)
Styling: Custom SCSS, CSS Variables, Glassmorphism (`backdrop-filter`)
Storage: On-device `localStorage`

---

Getting Started

Prerequisites
- [Node.js](https://nodejs.org/) (LTS)
- [Ionic CLI](https://ionicframework.com/docs/cli) (`npm install -g @ionic/cli`)
- [Android Studio](https://developer.android.com/studio) (for building/running the Android APK)

 nstallation & Local Development

1. Clone the repository:
   ```bash
   git clone [https://github.com/your-username/motolog.git](https://github.com/your-username/motolog.git)
   cd motolog
