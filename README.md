<div align="center">

# 🔒 Remote Screen Locker

**Lock your Windows PC from your phone.**
A mobile-first web dashboard (React + Firebase) paired with a lightweight Python agent.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-Auth_%2B_Firestore-FFCA28?logo=firebase&logoColor=black)
![Python](https://img.shields.io/badge/Python-3.9+-3776AB?logo=python&logoColor=white)
![Platform](https://img.shields.io/badge/Agent-Windows-0078D6?logo=windows&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

</div>

---

## 📖 Overview

**Remote Screen Locker** lets an administrator lock a registered Windows machine remotely from a mobile-friendly web app.

The web app writes a command to **Cloud Firestore**. A small **Python agent** running on the target PC listens for commands addressed to its device ID, locks the workstation through the Windows API, and reports its live status (`online` / `locked` / `offline`) back to the dashboard in real time.

It is a full-stack project that combines a modern React front end, a serverless backend (Firebase), and a native system agent.

## 📸 Screenshots

<table>
  <tr>
    <td align="center"><img src="docs/screenshots/login.png" width="250" alt="Login screen" /><br /><sub><b>Authorized admin login</b></sub></td>
    <td align="center"><img src="docs/screenshots/dashboard.png" width="250" alt="Dashboard" /><br /><sub><b>Live dashboard</b></sub></td>
    <td align="center"><img src="docs/screenshots/devices.png" width="250" alt="Devices list" /><br /><sub><b>Devices with live status</b></sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/device-detail.png" width="250" alt="Device details, online" /><br /><sub><b>Device online, ready to lock</b></sub></td>
    <td align="center"><img src="docs/screenshots/device-locked.png" width="250" alt="Device locked" /><br /><sub><b>Lock sent, device locked</b></sub></td>
    <td align="center"><img src="docs/screenshots/activity.png" width="250" alt="Activity log" /><br /><sub><b>Activity log</b></sub></td>
  </tr>
</table>

## 🎬 Demo Flow

1. Sign in to the web app from a phone or browser.
2. Open an **online** device and tap **Lock Device**.
3. The Python agent on the PC locks Windows within seconds and the status changes to **Locked**.
4. When the user signs in with their Windows password, the agent detects it and the status returns to **Online**.
5. Every step is recorded in the **Activity** log, which can be exported as CSV.

## ⚙️ How It Works

```mermaid
sequenceDiagram
    participant U as Admin (Web App)
    participant F as Firebase (Auth + Firestore)
    participant A as Python Agent (Windows PC)

    U->>F: Sign in (Firebase Auth)
    U->>F: Create command { deviceId, "lock", status: "pending" }
    loop every 3 seconds
        A->>F: Query pending commands for my deviceId
    end
    F-->>A: Pending "lock" command
    A->>A: LockWorkStation() via Win32 API
    A->>F: Mark command "done" and set device status "locked"
    F-->>U: Real-time update (onSnapshot)
    A->>F: Detects user sign-in again, sets status "online"
```

## ✨ Features

**Web app**

- Email/password authentication (Firebase Auth) with protected routes
- Device registry: add PCs with name, OS, IP and location
- Real-time device list with status filter (`online` / `locked` / `offline`) and search
- One-tap **remote lock** from the device screen, plus **Lock All Devices** for every online PC
- Live dashboard: device counts, status chart, commands sent in the last 24 hours and recent activity, all driven by Firestore
- Activity log: lock commands and their result (executed / failed), user sign-ins and agent connect/disconnect events, with Today / 7 Days filters and **CSV export**
- Session security: configurable auto logout after inactivity and password reset by email link
- Contact form that stores messages in Firestore
- Mobile-first dark UI built with Tailwind CSS v4 and shadcn/ui

**Python agent (Windows)**

- Locks the workstation using the Win32 `LockWorkStation` API
- Publishes the device status and goes `offline` automatically when it exits
- Detects when the user signs back in (by watching `LogonUI.exe`) and flips the status back to `online`
- Writes activity events and marks a command as `failed` if it cannot be executed
- Runs silently in the background (`pythonw` + VBS launcher) and can start at login

## 🧰 Tech Stack

| Layer | Technologies |
|---|---|
| Front end | React 18, TypeScript, Vite, React Router 7, Tailwind CSS v4, shadcn/ui (Radix UI), Recharts, Lucide icons |
| Backend (serverless) | Firebase Authentication, Cloud Firestore |
| Agent | Python, `firebase-admin`, `ctypes` (Win32 API) |
| Tooling | Git, npm |

## 🧠 Concepts Demonstrated

- Designing a **command queue** on Firestore (`pending` → `done` / `failed`)
- **Real-time UI** with Firestore listeners
- Authentication, protected routes and **Firestore Security Rules**
- **Native OS integration** from Python (Win32 API through `ctypes`)
- A mobile-first interface with Tailwind CSS and shadcn/ui

## 📁 Project Structure

```
remote-screen-locker/
├── app/                    # React + Vite web app (mobile-first dashboard)
│   ├── src/
│   │   ├── firebase.ts     # Firebase web config
│   │   └── app/
│   │       ├── components/ # Screens, auth, navigation, ui (shadcn)
│   │       ├── hooks/      # useDevices, useActivity, useInactivityLogout
│   │       └── routes.tsx
│   └── package.json
├── agent/                  # Python agent that runs on the target PC
│   ├── agent.py
│   ├── config.example.json # copy to config.json
│   ├── requirements.txt
│   ├── start_agent.bat
│   └── start_agent.vbs     # silent launcher (no console window)
├── docs/screenshots/
├── firestore.rules         # baseline security rules
├── LICENSE
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- Python 3.9+ on the **Windows** PC you want to control
- A free [Firebase](https://console.firebase.google.com) project

### 1. Set up Firebase

1. Create a Firebase project.
2. **Authentication → Sign-in method →** enable **Email/Password**.
3. **Firestore Database →** create a database.
4. **Project settings → General →** add a **Web app** and copy its config into `app/src/firebase.ts`.
5. **Project settings → Service accounts → Generate new private key.** Save the file as `agent/serviceAccountKey.json`.
   > ⚠️ This file grants full admin access to your project. **Never commit it.** It is already listed in `.gitignore`.
6. Publish the rules from [`firestore.rules`](firestore.rules) (see [Security](#-security-notes)).

### 2. Run the web app

```bash
cd app
npm install
npm run dev
```

Open `http://localhost:5173`. The dev server also listens on your network, so you can open `http://<your-pc-ip>:5173` from your phone on the same Wi-Fi.

Create an account, then add your PC from **Devices → Add Device**.

### 3. Run the agent on the target PC

```bash
cd agent
pip install -r requirements.txt
copy config.example.json config.json
```

Edit `config.json` and set `device_id` to the ID of the device you just added. You can find it as the last part of the URL when you open the device in the app (`/home/devices/<DEVICE_ID>`), or as the document ID in the Firestore `Devices` collection.

```bash
python agent.py
```

The device should turn **online** in the dashboard. Open it and tap **Lock**.

### 4. Start the agent automatically (optional)

Press `Win + R`, type `shell:startup`, and place a shortcut to `agent/start_agent.vbs` in that folder. The agent will then start silently at every login.

## 🗄️ Data Model

| Collection | Document fields |
|---|---|
| `users/{uid}` | `fullName`, `email`, `role`, `createdAt` |
| `Devices/{deviceId}` | `name`, `os`, `ip`, `location`, `status` (`online` \| `locked` \| `offline`), `lastActive`, `createdAt` |
| `commands/{commandId}` | `deviceId`, `command` (`lock`), `status` (`pending` \| `done` \| `failed`), `timestamp` |
| `activity/{eventId}` | `deviceId`, `type` (`login_detected` \| `agent_online` \| `agent_offline`), `timestamp` (written by the agent) |
| `messages/{messageId}` | `name`, `email`, `message`, `uid`, `createdAt` |

## 🛡️ Security Notes

- **Service account key:** stays only on the target PC and is git-ignored. If it was ever exposed, generate a new key and delete the old one in Google Cloud Console.
- **Firebase web config:** the web `apiKey` in `app/src/firebase.ts` is a public identifier, not a secret. Access is controlled by **Authentication + Firestore Security Rules**, so do not skip the rules. Restricting the key to your domains in Google Cloud Console is also recommended.
- **Lock down who can send commands.** Because anyone can create an account, an open ruleset would let any signed-in user lock your devices. The provided [`firestore.rules`](firestore.rules) restricts access to an allow-list of admin UIDs. Replace the placeholder UID with yours, and consider disabling new sign-ups once your account exists.
- The agent uses the Admin SDK, which bypasses Firestore rules, so it keeps working regardless of the rules above.

## 🔐 Responsible Use

This project is built for **educational purposes and for managing devices you own or are explicitly authorised to administer** (for example, your own PC or a lab you manage). Do not use it on machines without the owner's permission.

## 👤 Author

**Mehwish Bibi**

- GitHub: [@Mehwish-bibi8](https://github.com/Mehwish-bibi8)
- LinkedIn: [Mehwish Bibi](https://www.linkedin.com/in/mehwish-bibi-24561036a/)

Feedback and suggestions are welcome. Feel free to open an issue.

## 📄 License

Released under the [MIT License](LICENSE).

UI components are from [shadcn/ui](https://ui.shadcn.com/) (MIT). See [`app/ATTRIBUTIONS.md`](app/ATTRIBUTIONS.md).