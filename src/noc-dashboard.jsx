import React, { useState, useEffect, useCallback } from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const NOCDashboard = () => {
  const API_URL = process.env.REACT_APP_API_URL;
  const WS_URL = process.env.REACT_APP_WS_URL;
  const refreshInterval = Number(process.env.REACT_APP_REFRESH_INTERVAL) || 3000;
  const chartUpdateInterval = Number(process.env.REACT_APP_CHART_UPDATE_INTERVAL) || 3000;
  const [currentTime, setCurrentTime] = useState(new Date());
  const [bandwidthData, setBandwidthData] = useState([]);
  const [mounted, setMounted] = useState(false);
  const [devices, setDevices] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [networkStats, setNetworkStats] = useState({
    totalBandwidth: 0,
    activeDevices: 0,
    criticalAlerts: 0,
    uptime: 99.8
  });
  const [trafficByProtocol, setTrafficByProtocol] = useState([]);
  const [trafficByRegion, setTrafficByRegion] = useState([]);

  // Debug: surface environment usage
  // eslint-disable-next-line no-console
  console.log('NOCDashboard initializing', { API_URL, WS_URL, refreshInterval, chartUpdateInterval });

  // Live clock
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  // Initialize dashboard data and refresh periodically
  /* eslint-disable react-hooks/exhaustive-deps */
  useEffect(() => {
    if (API_URL) {
      fetchAllData();
      const interval = setInterval(fetchAllData, refreshInterval);
      return () => clearInterval(interval);
    }

    initializeSimulatedData();
    const interval = setInterval(simulateUpdate, chartUpdateInterval);
    return () => clearInterval(interval);
  }, [API_URL, refreshInterval, chartUpdateInterval]);
  /* eslint-enable react-hooks/exhaustive-deps */

  // Optional WebSocket live updates
  /* eslint-disable react-hooks/exhaustive-deps */
  useEffect(() => {
    if (!WS_URL) return undefined;

    const ws = new WebSocket(WS_URL);

    ws.onmessage = (event) => {
      try {
        const payload = JSON.parse(event.data);
        if (typeof applyRealtimePayload === 'function') applyRealtimePayload(payload);
      } catch (error) {
        console.warn('WebSocket payload parse failed', error);
      }
    };

    ws.onerror = () => console.warn('WebSocket connection error');
    return () => ws.close();
  }, [WS_URL]);
  /* eslint-enable react-hooks/exhaustive-deps */

  const initializeSimulatedData = () => {
    // Initial bandwidth data
    const initialBandwidth = Array.from({ length: 20 }, (_, i) => ({
      time: `${String(i).padStart(2, '0')}:00`,
      inbound: Math.random() * 800 + 200,
      outbound: Math.random() * 600 + 150
    }));
    setBandwidthData(initialBandwidth);

    // Initial devices
    const deviceList = [
      { name: 'Core Router 01', type: 'router', ip: '10.0.0.1', status: 'healthy', cpu: 23, memory: 45, uptime: '99.9%' },
      { name: 'Core Router 02', type: 'router', ip: '10.0.0.2', status: 'healthy', cpu: 28, memory: 52, uptime: '99.7%' },
      { name: 'Edge Switch 01', type: 'switch', ip: '10.0.1.10', status: 'warning', cpu: 67, memory: 78, uptime: '98.2%' },
      { name: 'Edge Switch 02', type: 'switch', ip: '10.0.1.11', status: 'healthy', cpu: 34, memory: 48, uptime: '99.5%' },
      { name: 'Firewall Main', type: 'firewall', ip: '10.0.2.1', status: 'healthy', cpu: 41, memory: 62, uptime: '99.9%' },
      { name: 'Firewall Backup', type: 'firewall', ip: '10.0.2.2', status: 'healthy', cpu: 12, memory: 28, uptime: '99.9%' },
      { name: 'Web Server 01', type: 'server', ip: '10.0.3.50', status: 'healthy', cpu: 56, memory: 71, uptime: '99.3%' },
      { name: 'Web Server 02', type: 'server', ip: '10.0.3.51', status: 'critical', cpu: 92, memory: 95, uptime: '97.1%' },
      { name: 'DB Server Primary', type: 'server', ip: '10.0.4.100', status: 'healthy', cpu: 48, memory: 68, uptime: '99.8%' },
      { name: 'DB Server Replica', type: 'server', ip: '10.0.4.101', status: 'healthy', cpu: 35, memory: 54, uptime: '99.6%' },
      { name: 'Load Balancer', type: 'loadbalancer', ip: '10.0.5.1', status: 'healthy', cpu: 29, memory: 38, uptime: '99.9%' },
      { name: 'VPN Gateway', type: 'gateway', ip: '10.0.6.1', status: 'warning', cpu: 71, memory: 69, uptime: '98.8%' }
    ];
    setDevices(deviceList);

    // Initial alerts
    const alertList = [
      { id: 1, severity: 'critical', device: 'Web Server 02', message: 'CPU usage above 90%', time: '2 min ago', acknowledged: false },
      { id: 2, severity: 'warning', device: 'Edge Switch 01', message: 'High memory utilization', time: '8 min ago', acknowledged: false },
      { id: 3, severity: 'warning', device: 'VPN Gateway', message: 'Elevated CPU temperature', time: '15 min ago', acknowledged: true },
      { id: 4, severity: 'info', device: 'Core Router 01', message: 'Firmware update available', time: '1 hr ago', acknowledged: true },
      { id: 5, severity: 'critical', device: 'DB Server Primary', message: 'Connection pool exhausted', time: '3 hr ago', acknowledged: true }
    ];
    setAlerts(alertList);

    // Traffic by protocol
    setTrafficByProtocol([
      { name: 'HTTPS', value: 45, color: '#10b981' },
      { name: 'HTTP', value: 20, color: '#3b82f6' },
      { name: 'SSH', value: 15, color: '#8b5cf6' },
      { name: 'DNS', value: 10, color: '#f59e0b' },
      { name: 'Other', value: 10, color: '#6b7280' }
    ]);

    // Traffic by region
    setTrafficByRegion([
      { region: 'US East', traffic: 450 },
      { region: 'US West', traffic: 380 },
      { region: 'EU', traffic: 320 },
      { region: 'Asia', traffic: 290 },
      { region: 'Others', traffic: 180 }
    ]);

    // Network stats
    setNetworkStats({
      totalBandwidth: 1247,
      activeDevices: 12,
      criticalAlerts: 2,
      uptime: 99.8
    });
  };

  const simulateUpdate = () => {
    // Update bandwidth data
    setBandwidthData(prev => {
      const newData = [...prev.slice(1), {
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        inbound: Math.random() * 800 + 200,
        outbound: Math.random() * 600 + 150
      }];
      return newData;
    });

    // Randomly update device metrics
    setDevices(prev => prev.map(device => ({
      ...device,
      cpu: Math.min(100, Math.max(0, device.cpu + (Math.random() - 0.5) * 10)),
      memory: Math.min(100, Math.max(0, device.memory + (Math.random() - 0.5) * 8))
    })));

    // Update network stats
    setNetworkStats(prev => ({
      ...prev,
      totalBandwidth: Math.round(Math.random() * 400 + 1000),
      uptime: Math.min(100, prev.uptime + (Math.random() - 0.48) * 0.1)
    }));
  };

  const fetchJson = async (url, opts = {}) => {
    const token = process.env.REACT_APP_AUTH_TOKEN;
    const apiKey = process.env.REACT_APP_API_KEY;

    const headers = { 'Content-Type': 'application/json', ...(opts.headers || {}) };
    if (token && !headers.Authorization) headers.Authorization = `Bearer ${token}`;
    if (apiKey && !headers['x-api-key']) headers['x-api-key'] = apiKey;

    try {
      const response = await fetch(url, { ...opts, headers });
      if (!response.ok) {
        // eslint-disable-next-line no-console
        console.warn(`fetchJson non-ok response ${response.status} ${response.statusText} for ${url}`);
        throw new Error(`Fetch failed: ${response.status}`);
      }
      return response.json();
    } catch (err) {
      // eslint-disable-next-line no-console
      console.warn('fetchJson error for', url, err && err.message ? err.message : err);
      throw err;
    }
  };

  const normalizeBandwidth = (data) => {
    if (!Array.isArray(data)) return [];
    return data.map(point => ({
      time: point.time || point.timestamp || '',
      inbound: Number(point.inbound ?? point.in ?? point.rx ?? 0),
      outbound: Number(point.outbound ?? point.out ?? point.tx ?? 0)
    }));
  };

  const normalizeDevices = (data) => {
    if (!Array.isArray(data)) return [];
    return data.map(device => ({
      name: device.name || device.id || 'Unknown device',
      type: device.type || 'device',
      ip: device.ip || device.address || '0.0.0.0',
      status: device.status || device.health || 'healthy',
      cpu: Number(device.cpu ?? device.cpuUsage ?? 0),
      memory: Number(device.memory ?? device.memoryUsage ?? 0),
      uptime: device.uptime ?? `${Number(device.uptimePct ?? device.uptimePercent ?? 99).toFixed(1)}%`
    }));
  };

  const normalizeAlerts = (data) => {
    if (!Array.isArray(data)) return [];
    return data.map((alert, index) => ({
      id: alert.id ?? index,
      severity: alert.severity || alert.level || 'info',
      device: alert.device || alert.source || 'Unknown',
      message: alert.message || alert.description || 'No details provided',
      time: alert.time || alert.timestamp || 'now',
      acknowledged: Boolean(alert.acknowledged)
    }));
  };

  const normalizeTraffic = (data) => {
    if (!Array.isArray(data)) return [];
    return data.map(point => ({
      name: point.name || point.protocol || 'Unknown',
      value: Number(point.value ?? point.percent ?? point.share ?? 0),
      color: point.color || '#6b7280'
    }));
  };

  const normalizeRegionTraffic = (data) => {
    if (!Array.isArray(data)) return [];
    return data.map(point => ({
      region: point.region || point.location || 'Unknown',
      traffic: Number(point.traffic ?? point.value ?? 0)
    }));
  };

  const normalizeStats = (data) => ({
    totalBandwidth: Number(data.totalBandwidth ?? data.bandwidth ?? 0),
    activeDevices: Number(data.activeDevices ?? data.devices ?? 0),
    criticalAlerts: Number(data.criticalAlerts ?? data.critical ?? 0),
    uptime: Number(data.uptime ?? data.uptimePct ?? data.uptimePercent ?? 99.8)
  });

  async function fetchAllData() {
    if (!API_URL) return;

    try {
      const [bandwidth, deviceList, alertList, protocolTraffic, regionTraffic, stats] = await Promise.all([
        fetchJson(`${API_URL}/bandwidth`).catch(() => []),
        fetchJson(`${API_URL}/devices`).catch(() => []),
        fetchJson(`${API_URL}/alerts`).catch(() => []),
        fetchJson(`${API_URL}/traffic/protocol`).catch(() => []),
        fetchJson(`${API_URL}/traffic/region`).catch(() => []),
        fetchJson(`${API_URL}/stats`).catch(() => ({}))
      ]);

      setBandwidthData(normalizeBandwidth(bandwidth));
      setDevices(normalizeDevices(deviceList));
      setAlerts(normalizeAlerts(alertList));
      setTrafficByProtocol(normalizeTraffic(protocolTraffic));
      setTrafficByRegion(normalizeRegionTraffic(regionTraffic));
      setNetworkStats(prev => ({ ...prev, ...normalizeStats(stats) }));
    } catch (error) {
      console.warn('Realtime fetch failed, using simulated fallback data:', error);
      initializeSimulatedData();
    }
  }

  const applyRealtimePayload = useCallback((payload) => {
    if (!payload || typeof payload !== 'object') return;

    if (payload.bandwidth) setBandwidthData(normalizeBandwidth(payload.bandwidth));
    if (payload.devices) setDevices(normalizeDevices(payload.devices));
    if (payload.alerts) setAlerts(normalizeAlerts(payload.alerts));
    if (payload.trafficByProtocol) setTrafficByProtocol(normalizeTraffic(payload.trafficByProtocol));
    if (payload.trafficByRegion) setTrafficByRegion(normalizeRegionTraffic(payload.trafficByRegion));
    if (payload.stats) setNetworkStats(prev => ({ ...prev, ...normalizeStats(payload.stats) }));
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'healthy': return 'text-emerald-400 bg-emerald-500/20 border-emerald-500/50';
      case 'warning': return 'text-amber-400 bg-amber-500/20 border-amber-500/50';
      case 'critical': return 'text-red-400 bg-red-500/20 border-red-500/50';
      default: return 'text-gray-400 bg-gray-500/20 border-gray-500/50';
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return 'bg-red-500/20 border-red-500 text-red-400';
      case 'warning': return 'bg-amber-500/20 border-amber-500 text-amber-400';
      case 'info': return 'bg-blue-500/20 border-blue-500 text-blue-400';
      default: return 'bg-gray-500/20 border-gray-500 text-gray-400';
    }
  };

    return (
      <div className={`app-shell min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-gray-100 p-6 font-sans ${mounted ? 'mounted' : ''}`}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap');

        *, *::before, *::after {
          box-sizing: border-box;
        }

        body, html, #root {
          min-height: 100%;
        }

        body {
          margin: 0;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          background: #04060b;
          color: #e2e8f0;
        }

        .app-shell {
          position: relative;
          min-height: 100vh;
          padding: 36px;
          background: radial-gradient(circle at top left, rgba(248, 169, 50, 0.16), transparent 28%),
                      radial-gradient(circle at 30% 20%, rgba(56, 189, 248, 0.12), transparent 22%),
                      linear-gradient(180deg, #05070f 0%, #090d18 45%, #04060b 100%);
          overflow: hidden;
          opacity: 0;
          transform: translateY(8px);
          transition: opacity 420ms cubic-bezier(.2,.9,.26,1), transform 420ms cubic-bezier(.2,.9,.26,1);
        }

        .app-shell.mounted {
          opacity: 1;
          transform: translateY(0);
        }

        .app-shell::before {
          content: '';
          position: absolute;
          inset: 0;
          pointer-events: none;
          background-image: radial-gradient(circle at 15% 10%, rgba(255,255,255,0.06), transparent 24%),
                            radial-gradient(circle at 85% 88%, rgba(251, 191, 36, 0.08), transparent 18%);
          opacity: 0.9;
        }

        .font-sans {
          font-family: 'Inter', sans-serif;
        }

        .mono {
          font-family: 'JetBrains Mono', monospace;
        }

        .section-heading {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 1.25rem;
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.05rem;
          text-transform: uppercase;
          letter-spacing: 0.14em;
          color: #f8fafc;
        }

        .section-heading .marker {
          width: 5px;
          height: 40px;
          border-radius: 999px;
          background: linear-gradient(180deg, #fbbf24, #f97316);
          box-shadow: 0 0 20px rgba(251, 191, 36, 0.35);
        }

        .page-title {
          margin: 0;
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(2.8rem, 6vw, 4.5rem);
          line-height: 0.95;
          letter-spacing: -0.04em;
          max-width: 900px;
          background: linear-gradient(90deg, #f8fafc, #fbbf24 40%, #f97316);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          transform-origin: left center;
          transition: transform 480ms cubic-bezier(.2,.9,.26,1), opacity 420ms ease;
        }

        .subtitle {
          margin-top: 0.5rem;
          color: #bccddf;
          font-size: 1rem;
          line-height: 1.6;
        }

        .flex { display: flex; }
        .grid { display: grid; }
        .justify-between { justify-content: space-between; }
        .items-start { align-items: flex-start; }
        .items-center { align-items: center; }
        .text-right { text-align: right; }
        .mb-8 { margin-bottom: 2rem; }
        .mb-6 { margin-bottom: 1.5rem; }
        .mb-4 { margin-bottom: 1rem; }
        .mb-2 { margin-bottom: 0.5rem; }
        .mb-1 { margin-bottom: 0.25rem; }
        .mt-4 { margin-top: 1rem; }
        .mt-8 { margin-top: 2rem; }
        .gap-4 { gap: 1rem; }
        .gap-3 { gap: 0.75rem; }
        .gap-2 { gap: 0.5rem; }
        .gap-6 { gap: 1.5rem; }
        .rounded-xl { border-radius: 1rem; }
        .p-6 { padding: 1.5rem; }
        .text-xs { font-size: 0.75rem; }
        .text-sm { font-size: 0.875rem; }
        .text-lg { font-size: 1.125rem; }
        .text-3xl { font-size: 1.875rem; }
        .text-4xl { font-size: 2.25rem; }
        .text-5xl { font-size: 3rem; }
        .font-bold { font-weight: 700; }
        .font-medium { font-weight: 500; }
        .font-semibold { font-weight: 600; }
        .uppercase { text-transform: uppercase; }
        .tracking-wider { letter-spacing: 0.1em; }
        .bg-clip-text { -webkit-background-clip: text; background-clip: text; }
        .text-transparent { color: transparent; }
        .w-2 { width: 0.5rem; }
        .h-2 { height: 0.5rem; }
        .w-3 { width: 0.75rem; }
        .h-3 { height: 0.75rem; }
        .mr-2 { margin-right: 0.5rem; }
        .mr-3 { margin-right: 0.75rem; }
        .ml-1 { margin-left: 0.25rem; }
        .ml-2 { margin-left: 0.5rem; }
        .rounded-full { border-radius: 9999px; }
        .opacity-70 { opacity: 0.7; }
        .opacity-80 { opacity: 0.8; }
        .opacity-60 { opacity: 0.6; }
        .overflow-y-auto { overflow-y: auto; }
        .max-h-80 { max-height: 20rem; }
        .max-h-96 { max-height: 24rem; }
        .space-y-3 > :not([hidden]) ~ :not([hidden]) { margin-top: 0.75rem; }
        .space-y-2 > :not([hidden]) ~ :not([hidden]) { margin-top: 0.5rem; }
        .transition-transform { transition: transform 0.35s ease; }
        .hover\\:scale-105:hover { transform: scale(1.05); }
        .bg-gray-400 { color: #94a3b8; }
        .text-gray-400 { color: #94a3b8; }
        .text-cyan-400 { color: #38bdf8; }
        .text-emerald-400 { color: #34d399; }
        .text-red-400 { color: #f87171; }
        .text-blue-400 { color: #60a5fa; }
        .text-amber-300 { color: #fcd34d; }
        .bg-cyan-400 { background-color: #22d3ee; }
        .bg-emerald-400 { background-color: #34d399; }
        .bg-red-400 { background-color: #f87171; }
        .bg-blue-400 { background-color: #60a5fa; }
        .bg-purple-400 { background-color: #a78bfa; }
        .bg-gradient-to-r { background-image: linear-gradient(90deg, var(--tw-gradient-stops)); }
        .from-blue-400 { --tw-gradient-from: #60a5fa; }
        .via-cyan-400 { --tw-gradient-stops: var(--tw-gradient-from), #22d3ee, var(--tw-gradient-to); }
        .to-teal-400 { --tw-gradient-to: #2dd4bf; }
        .bg-clip-text { -webkit-background-clip: text; background-clip: text; }
        .text-transparent { color: transparent; }
        .text-center { text-align: center; }
        .grid-cols-1 { grid-template-columns: repeat(1, minmax(0, 1fr)); }
        .lg\\:grid-cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
        .md\\:grid-cols-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
        .md\\:grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .lg\\:col-span-2 { grid-column: span 2 / span 2; }
        .lg\\:col-span-3 { grid-column: span 3 / span 3; }

        @media (min-width: 768px) {
          .md\\:grid-cols-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
          .md\\:grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }

        @media (min-width: 1024px) {
          .lg\\:grid-cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
        }

        .stats-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
        }

        @media (min-width: 768px) {
          .stats-grid {
            grid-template-columns: repeat(4, minmax(0, 1fr));
          }
        }

        .panel {
          position: relative;
          border-radius: 30px;
          padding: 28px;
          background: rgba(10, 13, 26, 0.84);
          border: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow: 0 30px 80px rgba(0, 0, 0, 0.24);
          backdrop-filter: blur(18px);
          transition: transform 0.35s cubic-bezier(.2,.9,.26,1), box-shadow 0.35s cubic-bezier(.2,.9,.26,1), border-color 0.35s ease, opacity 420ms ease;
          will-change: transform, opacity;
        }

        .panel:hover {
          transform: translateY(-6px) scale(1.01);
          box-shadow: 0 48px 120px rgba(0, 0, 0, 0.36);
        }

        .panel::after {
          content: '';
          position: absolute;
          left: -60%;
          top: -30%;
          width: 40%;
          height: 160%;
          background: linear-gradient(120deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02), rgba(255,255,255,0));
          transform: rotate(-18deg) translateX(-10%);
          opacity: 0;
          transition: opacity 680ms ease, transform 680ms ease;
          pointer-events: none;
        }

        .panel:hover::after { opacity: 1; transform: rotate(-18deg) translateX(6%); }

        .glass-panel {
          background: linear-gradient(180deg, rgba(9, 13, 24, 0.92), rgba(9, 15, 30, 0.84));
        }

        .overview-card::after {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at top right, rgba(251, 191, 36, 0.18), transparent 40%);
          pointer-events: none;
          border-radius: inherit;
        }

        .stats-value {
          font-family: 'Cormorant Garamond', serif;
          font-size: 3rem;
          line-height: 1;
          letter-spacing: -0.03em;
          color: #fdf9f0;
        }

        .stats-meta {
          color: #94a3b8;
          font-size: 0.88rem;
        }

        .status-pulse {
          animation: pulse-glow 2.2s ease-in-out infinite;
        }

        @keyframes pulse-glow {
          0%, 100% { opacity: 1; box-shadow: 0 0 20px currentColor; }
          50% { opacity: 0.65; box-shadow: 0 0 12px currentColor; }
        }

        @keyframes slideIn {
          from { transform: translateX(-12px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }

        .slide-in {
          animation: slideIn 0.45s ease-out both;
        }

        .alert-panel {
          max-height: 520px;
          overflow-y: auto;
        }

        .alert-card {
          padding: 18px;
          border-radius: 22px;
          border: 1px solid rgba(148, 163, 184, 0.14);
          background: rgba(11, 15, 28, 0.88);
          box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.04);
          transition: transform 260ms cubic-bezier(.2,.9,.26,1), box-shadow 260ms cubic-bezier(.2,.9,.26,1);
        }

        .alert-card:hover {
          transform: translateX(4px);
        }

        .device-grid {
          display: grid;
          gap: 18px;
          max-height: 620px;
          overflow-y: auto;
        }

        @media (min-width: 768px) {
          .device-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        .device-card {
          border-radius: 22px;
          border: 1px solid rgba(148, 163, 184, 0.12);
          background: rgba(10, 14, 25, 0.9);
          box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.04);
          transition: transform 260ms cubic-bezier(.2,.9,.26,1), box-shadow 260ms cubic-bezier(.2,.9,.26,1);
        }

        .device-card:hover {
          transform: translateY(-6px) scale(1.005);
          box-shadow: 0 22px 60px rgba(2,6,23,0.45);
        }

        /* Smooth custom scrollbar */
        .alert-panel::-webkit-scrollbar, .device-grid::-webkit-scrollbar { height: 8px; width: 8px; }
        .alert-panel::-webkit-scrollbar-thumb, .device-grid::-webkit-scrollbar-thumb { background: rgba(148,163,184,0.12); border-radius: 99px; }

        @media (prefers-reduced-motion: reduce) {
          .app-shell, .panel, .device-card, .alert-card { transition: none !important; animation: none !important; }
        }

        .status-chip {
          padding: 0.45rem 0.9rem;
          border-radius: 999px;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
        }

        .traffic-key {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-top: 1rem;
        }

        .traffic-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 0.95rem;
          color: #dbeafe;
        }

        .traffic-item .label {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .protocol-dot {
          width: 12px;
          height: 12px;
          border-radius: 999px;
        }

        .footer-text {
          margin-top: 36px;
          text-align: center;
          color: #94a3b8;
          font-size: 0.95rem;
        }

        .chart-surface {
          position: relative;
        }

        .chart-surface::before {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at center, rgba(255,255,255,0.05), transparent 36%);
          pointer-events: none;
        }

        @media (max-width: 768px) {
          .app-shell { padding: 22px; }
          .panel { padding: 22px; }
        }
      `}</style>

      {/* Header */}
      <div className="mb-8">
        <div className="flex justify-between items-start mb-6">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <h1 className="page-title">
                Network Operations Center
              </h1>
              <div style={{ alignSelf: 'flex-end' }}>
                <span className={`mono text-sm font-semibold rounded-full px-3 py-1`} style={{
                  background: API_URL ? 'rgba(16,185,129,0.12)' : 'rgba(148,163,184,0.06)',
                  color: API_URL ? '#10b981' : '#94a3b8',
                  border: `1px solid ${API_URL ? 'rgba(16,185,129,0.18)' : 'rgba(148,163,184,0.06)'}`
                }}>{API_URL ? 'Actual Network' : 'Simulation'}</span>
              </div>
            </div>
            <p className="subtitle">Real-time Infrastructure Monitoring & Analytics</p>
          </div>
          <div className="text-right">
            <div className="mono text-3xl font-bold text-cyan-400 mb-1">
              {currentTime.toLocaleTimeString('en-US', { hour12: false })}
            </div>
            <div className="text-gray-400 text-sm">
              {currentTime.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </div>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="stats-grid">
          <div className="glass glass-panel panel overview-card rounded-xl p-6 glow-effect hover:scale-105 transition-transform">
            <div className="flex items-center justify-between mb-2">
              <div className="text-gray-400 text-sm font-medium">Total Bandwidth</div>
              <div className="w-2 h-2 bg-cyan-400 rounded-full status-pulse"></div>
            </div>
            <div className="mono stats-value text-cyan-400 mb-1">
              {networkStats.totalBandwidth}
              <span className="text-xl stats-meta ml-2">Mbps</span>
            </div>
            <div className="stats-meta">↑ 12.5% from baseline</div>
          </div>

          <div className="glass glass-panel panel overview-card rounded-xl p-6 glow-effect hover:scale-105 transition-transform">
            <div className="flex items-center justify-between mb-2">
              <div className="text-gray-400 text-sm font-medium">Active Devices</div>
              <div className="w-2 h-2 bg-emerald-400 rounded-full status-pulse"></div>
            </div>
            <div className="mono stats-value text-emerald-400 mb-1">{networkStats.activeDevices}</div>
            <div className="stats-meta">All systems operational</div>
          </div>

          <div className="glass glass-panel panel overview-card rounded-xl p-6 glow-effect hover:scale-105 transition-transform">
            <div className="flex items-center justify-between mb-2">
              <div className="text-gray-400 text-sm font-medium">Critical Alerts</div>
              <div className="w-2 h-2 bg-red-400 rounded-full status-pulse"></div>
            </div>
            <div className="mono stats-value text-red-400 mb-1">{networkStats.criticalAlerts}</div>
            <div className="text-amber-300 text-xs">Requires attention</div>
          </div>

          <div className="glass glass-panel panel overview-card rounded-xl p-6 glow-effect hover:scale-105 transition-transform">
            <div className="flex items-center justify-between mb-2">
              <div className="text-gray-400 text-sm font-medium">Network Uptime</div>
              <div className="w-2 h-2 bg-blue-400 rounded-full status-pulse"></div>
            </div>
            <div className="mono stats-value text-blue-400 mb-1">
              {networkStats.uptime.toFixed(2)}
              <span className="text-xl stats-meta ml-1">%</span>
            </div>
            <div className="stats-meta">Last 30 days</div>
          </div>
        </div>
      </div>

      {/* Main Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Bandwidth Chart - Spans 2 columns */}
        <div className="lg:col-span-2 glass glass-panel panel chart-panel rounded-xl p-6">
          <h2 className="section-heading">
            <span className="marker"></span>
            Real-time Bandwidth Usage
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={bandwidthData}>
              <defs>
                <linearGradient id="inboundGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.8}/>
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.1}/>
                </linearGradient>
                <linearGradient id="outboundGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity={0.8}/>
                  <stop offset="100%" stopColor="#10b981" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
              <XAxis dataKey="time" stroke="#64748b" tick={{ fill: '#94a3b8' }} />
              <YAxis stroke="#64748b" tick={{ fill: '#94a3b8' }} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                labelStyle={{ color: '#e2e8f0' }}
              />
              <Legend wrapperStyle={{ color: '#94a3b8' }} />
              <Line type="monotone" dataKey="inbound" stroke="#3b82f6" strokeWidth={3} fill="url(#inboundGradient)" dot={false} name="Inbound (Mbps)" />
              <Line type="monotone" dataKey="outbound" stroke="#10b981" strokeWidth={3} fill="url(#outboundGradient)" dot={false} name="Outbound (Mbps)" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Active Alerts */}
        <div className="glass glass-panel panel alert-panel rounded-xl p-6">
          <h2 className="section-heading">
            <span className="marker"></span>
            Active Alerts
          </h2>
          <div className="space-y-3 max-h-80 overflow-y-auto">
            {alerts.filter(a => !a.acknowledged).map((alert) => (
              <div key={alert.id} className={`alert-card slide-in ${getSeverityColor(alert.severity)}`}>
                <div className="flex items-start justify-between mb-1">
                  <span className="font-semibold text-sm uppercase tracking-wider">{alert.severity}</span>
                  <span className="text-xs opacity-70">{alert.time}</span>
                </div>
                <div className="text-sm font-medium mb-1">{alert.device}</div>
                <div className="text-xs opacity-80">{alert.message}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Device Status Grid */}
        <div className="lg:col-span-2 glass glass-panel panel rounded-xl p-6">
          <h2 className="section-heading">
            <span className="marker"></span>
            Device Status Matrix
          </h2>
          <div className="device-grid">
            {devices.map((device, index) => (
              <div key={index} className={`device-card p-4 rounded-lg border ${getStatusColor(device.status)} hover:scale-105 transition-transform`}>
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <div className="font-semibold text-sm">{device.name}</div>
                    <div className="mono text-xs opacity-70">{device.ip}</div>
                  </div>
                  <div className={`px-2 py-1 rounded text-xs font-bold uppercase ${
                    device.status === 'healthy' ? 'bg-emerald-500' :
                    device.status === 'warning' ? 'bg-amber-500' : 'bg-red-500'
                  }`}>
                    {device.status}
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div>
                    <div className="opacity-60">CPU</div>
                    <div className="mono font-bold">{Math.round(device.cpu)}%</div>
                  </div>
                  <div>
                    <div className="opacity-60">Memory</div>
                    <div className="mono font-bold">{Math.round(device.memory)}%</div>
                  </div>
                  <div>
                    <div className="opacity-60">Uptime</div>
                    <div className="mono font-bold">{device.uptime}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Traffic Analysis */}
        <div className="glass glass-panel panel rounded-xl p-6">
          <h2 className="section-heading">
            <span className="marker"></span>
            Traffic by Protocol
          </h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={trafficByProtocol}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={5}
                dataKey="value"
              >
                {trafficByProtocol.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            {trafficByProtocol.map((proto, idx) => (
              <div key={idx} className="flex items-center justify-between text-sm">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: proto.color }}></div>
                  <span>{proto.name}</span>
                </div>
                <span className="mono font-bold">{proto.value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Geographic Distribution */}
        <div className="lg:col-span-3 glass glass-panel panel rounded-xl p-6">
          <h2 className="section-heading">
            <span className="marker"></span>
            Traffic Distribution by Region
          </h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={trafficByRegion}>
              <defs>
                <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.9}/>
                  <stop offset="100%" stopColor="#1d4ed8" stopOpacity={0.7}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
              <XAxis dataKey="region" stroke="#64748b" tick={{ fill: '#94a3b8' }} />
              <YAxis stroke="#64748b" tick={{ fill: '#94a3b8' }} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                labelStyle={{ color: '#e2e8f0' }}
              />
              <Bar dataKey="traffic" fill="url(#barGradient)" radius={[8, 8, 0, 0]} name="Traffic (Mbps)" />
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* Footer */}
      <div className="footer-text">
        <p>NOC Dashboard v2.0 • Monitoring {networkStats.activeDevices} network devices • Auto-refresh every 3s</p>
      </div>
    </div>
  );
};

export default NOCDashboard;
