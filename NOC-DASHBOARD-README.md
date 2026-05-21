# Network Operations Center (NOC) Dashboard

A professional, real-time network monitoring dashboard built with React. Features live data visualization, device status tracking, alert management, and traffic analysis.

![NOC Dashboard](https://img.shields.io/badge/Status-Production%20Ready-brightgreen) ![React](https://img.shields.io/badge/React-18+-blue) ![License](https://img.shields.io/badge/License-MIT-yellow)

## 🚀 Features

- **Real-time Monitoring**: Live bandwidth tracking with auto-refresh
- **Device Management**: Monitor 12+ network devices with health metrics
- **Alert System**: Critical, warning, and info level notifications
- **Traffic Analysis**: Protocol distribution and geographic traffic visualization
- **Performance Metrics**: CPU, memory, and uptime tracking per device
- **Responsive Design**: Optimized for desktop and large displays
- **Mission Control Aesthetic**: Dark theme optimized for 24/7 monitoring

## 📸 Dashboard Sections

1. **Network Overview** - Key metrics: bandwidth, active devices, alerts, uptime
2. **Real-time Bandwidth Chart** - Live inbound/outbound traffic visualization
3. **Active Alerts Panel** - Critical incidents requiring attention
4. **Device Status Matrix** - Health monitoring for routers, switches, servers
5. **Protocol Distribution** - Traffic breakdown by protocol type
6. **Geographic Distribution** - Regional traffic analysis

## 🛠️ Installation

### Prerequisites

- Node.js 16+ and npm/yarn
- React 18+

### Setup

1. **Clone or download** this dashboard component

2. **Install dependencies**:

```bash
npm install recharts
# or
yarn add recharts
```

3. **Import the component** in your React app:

```jsx
import NOCDashboard from './noc-dashboard';

function App() {
  return <NOCDashboard />;
}
```

4. **Run your application**:

```bash
npm start
# or
yarn start
```

## 📦 Dependencies

- **React** (^18.0.0) - UI framework
- **Recharts** (^2.5.0) - Data visualization library
- **Tailwind CSS** - Styling (automatically included via inline styles)

The dashboard uses self-contained styling with Google Fonts (Outfit & JetBrains Mono) loaded via CDN.

## 🔧 Customization

### Connect to Real Data Sources

Replace the simulated data with actual network monitoring APIs:

#### 1. Bandwidth Data

```jsx
// Replace initializeData() and updateData() functions
const fetchBandwidthData = async () => {
  const response = await fetch('https://your-api.com/bandwidth');
  const data = await response.json();
  setBandwidthData(data);
};

useEffect(() => {
  fetchBandwidthData();
  const interval = setInterval(fetchBandwidthData, 3000);
  return () => clearInterval(interval);
}, []);
```

#### 2. Device Metrics

```jsx
const fetchDeviceMetrics = async () => {
  const response = await fetch('https://your-api.com/devices');
  const devices = await response.json();
  setDevices(devices);
};
```

#### 3. Alert System

```jsx
const fetchAlerts = async () => {
  const response = await fetch('https://your-api.com/alerts');
  const alerts = await response.json();
  setAlerts(alerts);
};
```

### API Integration Examples

#### SNMP Data Collection
```jsx
// Example with SNMP monitoring
const fetchSNMPData = async (deviceIP) => {
  const response = await fetch(`/api/snmp/${deviceIP}`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' }
  });
  return response.json();
};
```

#### WebSocket for Real-time Updates
```jsx
useEffect(() => {
  const ws = new WebSocket('wss://your-monitoring-server.com');
  
  ws.onmessage = (event) => {
    const data = JSON.parse(event.data);
    updateDashboardData(data);
  };
  
  return () => ws.close();
}, []);
```

### Modify Refresh Intervals

```jsx
// Change auto-refresh rate (default: 3000ms = 3 seconds)
const interval = setInterval(updateData, 5000); // 5 seconds
```

### Customize Color Schemes

Edit the `getStatusColor` function to match your brand:

```jsx
const getStatusColor = (status) => {
  switch (status) {
    case 'healthy': return 'text-green-400 bg-green-500/20 border-green-500/50';
    case 'warning': return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/50';
    case 'critical': return 'text-red-400 bg-red-500/20 border-red-500/50';
    default: return 'text-gray-400 bg-gray-500/20 border-gray-500/50';
  }
};
```

### Add More Devices

```jsx
const newDevice = {
  name: 'Storage Server 01',
  type: 'server',
  ip: '10.0.7.50',
  status: 'healthy',
  cpu: 25,
  memory: 40,
  uptime: '99.9%'
};

setDevices(prev => [...prev, newDevice]);
```

### Alert Acknowledgment Feature

```jsx
const acknowledgeAlert = (alertId) => {
  setAlerts(prev => prev.map(alert => 
    alert.id === alertId ? { ...alert, acknowledged: true } : alert
  ));
};

// Add button in alert rendering:
<button onClick={() => acknowledgeAlert(alert.id)}>
  Acknowledge
</button>
```

## 🎨 Styling Customization

### Change Fonts

Replace the Google Fonts import in the `<style>` tag:

```jsx
@import url('https://fonts.googleapis.com/css2?family=Your+Font:wght@400;700&display=swap');
```

### Modify Background

```jsx
// Change gradient background
<div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900">
```

### Adjust Chart Colors

```jsx
// Modify gradients in the bandwidth chart
<linearGradient id="inboundGradient" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0%" stopColor="#your-color" stopOpacity={0.8}/>
  <stop offset="100%" stopColor="#your-color" stopOpacity={0.1}/>
</linearGradient>
```

## 📊 Data Structure Reference

### Device Object
```typescript
{
  name: string;          // Device name
  type: string;          // router | switch | server | firewall | loadbalancer | gateway
  ip: string;            // IP address
  status: string;        // healthy | warning | critical
  cpu: number;           // CPU usage (0-100)
  memory: number;        // Memory usage (0-100)
  uptime: string;        // Uptime percentage
}
```

### Alert Object
```typescript
{
  id: number;            // Unique identifier
  severity: string;      // critical | warning | info
  device: string;        // Device name
  message: string;       // Alert description
  time: string;          // Relative time
  acknowledged: boolean; // Acknowledgment status
}
```

### Bandwidth Data Point
```typescript
{
  time: string;          // Timestamp or label
  inbound: number;       // Inbound traffic (Mbps)
  outbound: number;      // Outbound traffic (Mbps)
}
```

## 🔐 Security Considerations

1. **API Authentication**: Implement proper authentication for data endpoints
2. **Rate Limiting**: Protect your APIs from excessive requests
3. **HTTPS**: Always use encrypted connections
4. **Input Validation**: Sanitize all data from external sources
5. **CORS**: Configure appropriate CORS policies

```jsx
// Example with authentication
const fetchData = async () => {
  const response = await fetch('https://api.example.com/data', {
    headers: {
      'Authorization': `Bearer ${yourAuthToken}`,
      'Content-Type': 'application/json'
    }
  });
  return response.json();
};
```

## 🚀 Deployment

### Build for Production

```bash
npm run build
# or
yarn build
```

### Environment Variables

Create a `.env` file:

```env
REACT_APP_API_URL=https://your-monitoring-api.com
REACT_APP_WS_URL=wss://your-websocket-server.com
REACT_APP_REFRESH_INTERVAL=3000
```

Access in code:

```jsx
const API_URL = process.env.REACT_APP_API_URL;
```

## 📈 Performance Optimization

1. **Memoization**: Use `React.memo()` for expensive components
2. **Debouncing**: Limit update frequency for high-volume data
3. **Lazy Loading**: Load chart libraries only when needed
4. **Virtual Scrolling**: For large device lists (100+ devices)

```jsx
import { memo } from 'react';

const DeviceCard = memo(({ device }) => {
  // Component code
});
```

## 🐛 Troubleshooting

### Charts Not Rendering
- Ensure `recharts` is installed: `npm install recharts`
- Check browser console for errors
- Verify data structure matches expected format

### Data Not Updating
- Check WebSocket/API connection status
- Verify `useEffect` cleanup functions
- Inspect network tab for failed requests

### Styling Issues
- Ensure Tailwind classes are properly loaded
- Check for CSS conflicts with existing styles
- Verify Google Fonts are loading

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

MIT License - feel free to use this dashboard in your projects!

## 🙏 Credits

- Built with [React](https://react.dev/)
- Charts powered by [Recharts](https://recharts.org/)
- Fonts: [Outfit](https://fonts.google.com/specimen/Outfit) & [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono)

## 📞 Support

For issues or questions:
- Open a GitHub issue
- Check existing documentation
- Review the customization examples above

---

**Ready to monitor your network infrastructure!** 🚀
