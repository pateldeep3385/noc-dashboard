# NOC Dashboard 🚀

> A **production-ready Network Operations Center (NOC) dashboard** with real-time infrastructure monitoring, elegant UI, and seamless real/simulated data switching.

[![GitHub Pages](https://img.shields.io/badge/demo-live-brightgreen?style=flat-square)](https://pateldeep3385.github.io/noc-dashboard)
[![React](https://img.shields.io/badge/react-18.2.0-blue?style=flat-square&logo=react)](https://reactjs.org)
[![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)](LICENSE)

---

## ✨ Features

- **Real-time Monitoring** – Live bandwidth, device status, alerts, and regional traffic metrics
- **Dual Mode Operation** – Switch between **simulated demo data** and **actual network APIs** via environment variables
- **Polished UI** – Dark cinematic theme with glass panels, smooth animations, and typography inspired by *Life After Death*
- **Auth Support** – Built-in Bearer token and API key headers (no secrets in code)
- **WebSocket Ready** – Optional live updates via WebSocket for real-time push events
- **Responsive Charts** – Bandwidth trends (line), protocol distribution (pie), and regional traffic (bar) using Recharts
- **Device Matrix** – View CPU, memory, uptime, and health status for 12+ devices at a glance
- **Alert Panel** – Severity-based alerts with acknowledgment state and timestamps
- **Zero-Config Fallback** – Defaults to realistic simulated data; no API required to demo

---

## 🎯 Live Demo

**[View Live Dashboard](https://pateldeep3385.github.io/noc-dashboard)** – Running in simulation mode by default.

The dashboard displays:
- 4 key metrics (Bandwidth, Active Devices, Critical Alerts, Uptime)
- Real-time bandwidth chart (inbound/outbound)
- Active alerts panel
- Device status matrix (routers, switches, servers, firewalls)
- Traffic by protocol (HTTPS, HTTP, SSH, DNS, Other)
- Regional traffic distribution

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | React 18.2.0 with Hooks (useState, useEffect, useCallback) |
| **Build** | Create React App (react-scripts 5.0.1) |
| **Charts** | Recharts 2.5.0 |
| **Styling** | CSS-in-JS (embedded styles, Tailwind utilities) |
| **Fonts** | Google Fonts (Cormorant Garamond, Inter, JetBrains Mono) |
| **Deployment** | GitHub Pages via gh-pages |
| **Data** | Fetch API + optional WebSocket |

---

## 🚀 Quick Start

### 1. **Clone & Install**

```bash
git clone https://github.com/pateldeep3385/noc-dashboard.git
cd noc-dashboard
npm install
```

### 2. **Run Locally** (Simulation Mode)

```bash
npm start
```

The app opens at `http://localhost:3000` with simulated network data updating every 3 seconds.

### 3. **Build for Production**

```bash
npm run build
```

Optimized production bundle is created in `build/`.

### 4. **Deploy to GitHub Pages**

```bash
npm run deploy
```

Builds and publishes to `https://your-username.github.io/noc-dashboard`.

---

## 🔌 Enable Real Data

To monitor **actual network devices**, set environment variables:

### Option A: Via `.env` File

Create `.env` in the project root:

```env
REACT_APP_API_URL=https://api.your-noc.com
REACT_APP_WS_URL=wss://ws.your-noc.com
REACT_APP_AUTH_TOKEN=your-bearer-token
REACT_APP_API_KEY=optional-api-key-header
REACT_APP_REFRESH_INTERVAL=3000
REACT_APP_CHART_UPDATE_INTERVAL=3000
```

### Option B: Via PowerShell (Dev)

```powershell
$env:REACT_APP_API_URL="https://api.your-noc.com"
$env:REACT_APP_WS_URL="wss://ws.your-noc.com"
$env:REACT_APP_AUTH_TOKEN="your-bearer-token"
npm start
```

### Option C: For Deployment

Set GitHub Actions secrets or build-time environment variables:

```bash
REACT_APP_API_URL=https://api.your-noc.com npm run build && npm run deploy
```

---

## 📡 API Integration

When `REACT_APP_API_URL` is set, the dashboard expects these REST endpoints:

| Endpoint | Response Format |
|----------|-----------------|
| `GET /bandwidth` | `[{ time, inbound, outbound }, ...]` |
| `GET /devices` | `[{ name, type, ip, status, cpu, memory, uptime }, ...]` |
| `GET /alerts` | `[{ id, severity, device, message, time, acknowledged }, ...]` |
| `GET /traffic/protocol` | `[{ name, value, color }, ...]` |
| `GET /traffic/region` | `[{ region, traffic }, ...]` |
| `GET /stats` | `{ totalBandwidth, activeDevices, criticalAlerts, uptime }` |

**Headers sent automatically:**
- `Content-Type: application/json`
- `Authorization: Bearer ${REACT_APP_AUTH_TOKEN}` (if set)
- `x-api-key: ${REACT_APP_API_KEY}` (if set)

### WebSocket (Optional)

If `REACT_APP_WS_URL` is set, the dashboard connects and listens for real-time updates:

```json
{
  "bandwidth": [{ "time": "14:32", "inbound": 250, "outbound": 180 }],
  "devices": [{ "name": "Router 1", "status": "healthy", "cpu": 45 }],
  "alerts": [{ "id": 1, "severity": "warning", "device": "Switch 01", "message": "High CPU" }],
  "trafficByProtocol": [{ "name": "HTTPS", "value": 45 }],
  "trafficByRegion": [{ "region": "US East", "traffic": 450 }],
  "stats": { "totalBandwidth": 1200, "activeDevices": 12, "criticalAlerts": 2, "uptime": 99.8 }
}
```

---

## 🎨 UI & Design

### Dark Cinematic Theme
- Gradient background: slate-950 → slate-900 → slate-950
- Gold accents (#fbbf24, #f97316) for highlights
- Glass-morphism panels with backdrop blur
- Subtle animations and smooth transitions

### Typography
- **Titles:** Cormorant Garamond (elegant serif)
- **Body:** Inter (clean sans-serif)
- **Metrics:** JetBrains Mono (monospace data values)

### Responsiveness
- Adapts to mobile (1 column) → tablet (2 columns) → desktop (4 columns)
- Touch-friendly spacing and buttons
- Prefers-reduced-motion support for accessibility

---

## 📊 Simulated Data

When no API is configured, the dashboard generates realistic mock data:

- **12 devices** (routers, switches, firewalls, servers)
- **Bandwidth chart** with random inbound/outbound (200–1000 Mbps)
- **5 alerts** (2 critical, 2 warning, 1 info)
- **Traffic by protocol** (HTTPS 45%, HTTP 20%, SSH 15%, DNS 10%, Other 10%)
- **Regional distribution** (US East, US West, EU, Asia, Others)
- **Auto-update** every 3 seconds with realistic variance

Perfect for **demos, testing, and development** without needing a backend.

---

## 🔐 Security Notes

- **Tokens are never logged** – Only status codes and errors are logged to console
- **Use HTTPS** – Bearer tokens should only be sent over secure connections
- **GitHub Pages limitation** – If deploying with auth tokens, use build-time secrets (GitHub Actions recommended)
- **API Key Header** – Falls back gracefully if key is not provided

---

## 📦 Project Structure

```
noc-dashboard/
├── public/
│   └── index.html              # HTML entry point
├── src/
│   ├── App.js                  # Root wrapper component
│   ├── index.js                # React DOM mount
│   ├── index.css               # Global resets
│   └── noc-dashboard.jsx       # Main dashboard component (~2500 lines)
├── package.json                # Dependencies & scripts
├── .gitignore
└── README.md                   # This file
```

**Main Component:** `src/noc-dashboard.jsx` contains:
- State management (bandwidth, devices, alerts, stats)
- Data fetching (REST + WebSocket)
- Simulation logic
- All UI rendering
- Embedded CSS styles

---

## 🛠 Development

### Install Dependencies
```bash
npm install
```

### Start Dev Server
```bash
npm start
```
Runs on `http://localhost:3000` with hot reload.

### Build Production
```bash
npm run build
```
Creates optimized bundle in `build/` folder.

### Run Tests
```bash
npm test
```

### Fix Lint Warnings
```bash
# The codebase is ESLint-compliant with no critical warnings
```

---

## 🚀 Deployment

### GitHub Pages (Live Now!)

The dashboard is already deployed to:  
**https://pateldeep3385.github.io/noc-dashboard**

To redeploy after changes:

```bash
git add .
git commit -m "Update dashboard"
git push origin master
npm run deploy
```

### Docker (Optional)

A `Dockerfile` is included for containerized deployment:

```bash
docker build -t noc-dashboard .
docker run -p 3000:3000 noc-dashboard
```

### Other Platforms

- **Vercel:** Connect GitHub repo, set homepage to `./`, deploy
- **Netlify:** Drag-and-drop `build/` folder
- **AWS S3 + CloudFront:** Upload `build/` to S3, serve via CloudFront

---

## 📝 Environment Variables Reference

| Variable | Purpose | Example | Required |
|----------|---------|---------|----------|
| `REACT_APP_API_URL` | Base URL for REST API | `https://api.noc.com` | No |
| `REACT_APP_WS_URL` | WebSocket server URL | `wss://ws.noc.com` | No |
| `REACT_APP_AUTH_TOKEN` | Bearer token for auth | `sk_live_abc123...` | No |
| `REACT_APP_API_KEY` | X-API-Key header value | `key_xyz789...` | No |
| `REACT_APP_REFRESH_INTERVAL` | REST polling interval (ms) | `3000` | No (default: 3000) |
| `REACT_APP_CHART_UPDATE_INTERVAL` | Chart update interval (ms) | `3000` | No (default: 3000) |

---

## 🎯 Use Cases

✅ **Network Monitoring** – Track bandwidth, latency, device health in real-time  
✅ **DevOps Dashboards** – Monitor infrastructure, alerts, SLA compliance  
✅ **ISP/Telecom** – Display customer network status and traffic analytics  
✅ **Data Center Operations** – Device inventory, uptime tracking, capacity planning  
✅ **Demos & Prototypes** – Pre-built UI for pitching monitoring solutions  

---

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Commit changes (`git commit -m "Add feature"`)
4. Push to branch (`git push origin feature/your-feature`)
5. Open a Pull Request

---

## 📜 License

This project is licensed under the **MIT License** – see [LICENSE](LICENSE) file for details.

---

## 💬 Support & Feedback

- **Issues?** Open a GitHub Issue
- **Questions?** Check the code comments in `src/noc-dashboard.jsx`
- **Feature Requests?** Submit a discussion or PR

---

## 🎬 Credits

**UI Inspiration:** Big Poppa (Biggie Smalls) – "Life After Death" aesthetic  
**Built with:** React, Recharts, CSS-in-JS, Google Fonts  
**Deployed via:** GitHub Pages

---

### 🌟 If you found this useful, please give it a ⭐!

```
https://github.com/pateldeep3385/noc-dashboard
```

---

**Last Updated:** May 2026 | **Version:** 1.0.0
