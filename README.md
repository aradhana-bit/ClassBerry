<h1 align="center">🍓 ClassBerry</h1>

<p align="center">
  <strong>A little more clarity, a lot less attendance anxiety.</strong><br />
  A friendly, pastel-themed attendance tracker that helps students understand where they stand — and plan what comes next.
</p>

<p align="center">
  <a href="https://classberry.onrender.com"><strong>🌷 Open ClassBerry</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/aradhana-bit/ClassBerry/issues">Report a bug</a>
  &nbsp;·&nbsp;
  <a href="https://github.com/aradhana-bit/ClassBerry">View source</a>
</p>

<p align="center">
  <img alt="React" src="https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=20232A" />
  <img alt="Vite" src="https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white" />
  <img alt="Capacitor" src="https://img.shields.io/badge/Capacitor-8-119EFF?logo=capacitor&logoColor=white" />
  <img alt="Tests" src="https://img.shields.io/badge/Tests-Node.js%20test%20runner-339933?logo=nodedotjs&logoColor=white" />
</p>

---

## ✨ What is ClassBerry?

ClassBerry makes attendance easier to understand and manage. Add your subjects, mark each class as present or absent, set your own attendance target, and see how many additional classes you can safely miss — or how many you need to attend to recover.

The goal is simple: make attendance numbers clear, useful and less stressful.

## 🌼 Current features

| Feature | What it does |
| --- | --- |
| **Attendance overview** | See your overall attendance, subject summaries and attendance status. |
| **Subject tracking** | Add subjects, set individual attendance targets, mark classes and remove subjects. |
| **Skip Planner** | Simulate missing or attending upcoming classes without changing your records. |
| **Smart Advisor** | Review safe skips, recovery calculations, risk status and semester-end attendance forecasts. |
| **Berry Buddy** | A friendly companion with saved preferences and progress. |
| **Cloud account** | Optional email sign-up/sign-in with verification and manual sync to keep your data available across devices. |
| **Installable app** | Install ClassBerry from a supported browser; the service worker caches the app shell and can fall back to it when the server is unreachable. |
| **Mobile setup** | Capacitor configuration and setup instructions are included for Android and iOS builds. |

## 🧁 Getting started

1. Open the [ClassBerry app](https://classberry.onrender.com).
2. Add your subjects and choose an attendance target for each one.
3. Mark each lecture as **Present** or **Absent**.
4. Use **Skip Planner** and **Smart Advisor** to understand your attendance position.

Cloud sync is optional. Choose **Connect cloud** to create an account or sign in, then select **Sync now**. When local and cloud records both exist, ClassBerry asks which copy you want to keep.

## 🔒 Data and privacy

- Attendance and Berry Buddy data are saved locally in your browser.
- If you choose to connect a cloud account, the app syncs your data to the ClassBerry Neon database using your authenticated session.
- Cloud records are scoped to the signed-in user through a database row-level security policy.
- Local browser data and cloud data are separate copies. Use **Sync now** to restore or upload data between devices.
- Clearing browser storage can remove the local copy. Keep cloud sync current if you want a second copy.

## 🛠️ Built with

- **React 18** — user interface
- **Vite 6** — development server and production build
- **Neon Auth** — optional email authentication
- **Neon Data API** — authenticated cloud sync
- **Capacitor 8** — Android and iOS project setup
- **Tesseract.js** — OCR dependency and timetable parsing utilities
- **Node.js test runner** — automated tests

## 💻 Run locally

Use Node.js 22 or newer and npm.

```bash
git clone https://github.com/aradhana-bit/ClassBerry.git
cd ClassBerry
npm install
npm run dev
```

Vite prints the local development URL in your terminal.

## 🧪 Tests and production build

Run the automated tests:

```bash
npm test
```

Create a production build (the build script runs tests first):

```bash
npm run build
```

## 📱 Android and iOS

See [MOBILE_APP_SETUP.md](MOBILE_APP_SETUP.md) for the Capacitor setup instructions. Android builds require Android Studio. iOS builds require macOS and Xcode.

## 🚀 Deployment

The live web app is hosted on Render:

**[https://classberry.onrender.com](https://classberry.onrender.com)**

## 🤍 Contributing

Found a bug? [Open an issue](https://github.com/aradhana-bit/ClassBerry/issues) with the steps to reproduce it and, if possible, a screenshot.

---

<p align="center">
  Made with care, pastel pixels and a little berry energy. 🍓
</p>
