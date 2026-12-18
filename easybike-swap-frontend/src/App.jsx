
import React, { useState } from "react";
import "./styles.css";

import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  Battery,
  Bike,
  Bell,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Download,
  Filter,
  LayoutDashboard,
  MapPin,
  Menu,
  MoreHorizontal,
  Plus,
  RefreshCw,
  Search,
  Settings,
  ShieldCheck,
  Users,
  Wallet,
  Zap,
  Radio,
  X,
  TrendingUp,
} from "lucide-react";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

/* =========================
   NAVIGATION
========================= */

const nav = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Riders", icon: Users },
  { label: "Batteries", icon: Battery },
  { label: "Swap Stations", icon: MapPin },
  { label: "Slots", icon: Radio },
  { label: "Swaps", icon: RefreshCw },
  { label: "Plans", icon: ShieldCheck },
  { label: "Wallet Ledger", icon: Wallet },
  { label: "Analytics", icon: TrendingUp },
  { label: "Settings", icon: Settings },
];

/* =========================
   DEMO DATA
========================= */

const ridersSeed = [
  { id: "RDR-1001", name: "Rafiq Hasan", phone: "+880 1712-345678", plan: "Premium", wallet: 1250, status: "Active" },
  { id: "RDR-1002", name: "Nusrat Jahan", phone: "+880 1812-456789", plan: "Standard", wallet: 780, status: "Active" },
  { id: "RDR-1003", name: "Tanvir Ahmed", phone: "+880 1912-567890", plan: "Basic", wallet: 320, status: "Inactive" },
  { id: "RDR-1004", name: "Sadia Islam", phone: "+880 1612-678901", plan: "Premium", wallet: 2140, status: "Active" },
  { id: "RDR-1005", name: "Imran Hossain", phone: "+880 1512-789012", plan: "Standard", wallet: 560, status: "Pending" },
];

const batteriesSeed = [
  { id: "BAT-0001", station: "Uttara Sector 7", soc: 92, soh: 98, cycles: 124, status: "Ready" },
  { id: "BAT-0002", station: "Mirpur 10", soc: 68, soh: 94, cycles: 218, status: "Charging" },
  { id: "BAT-0003", station: "Dhanmondi 27", soc: 24, soh: 89, cycles: 342, status: "In Use" },
  { id: "BAT-0004", station: "Uttara Sector 7", soc: 12, soh: 61, cycles: 620, status: "Faulty" },
  { id: "BAT-0005", station: "Banani 11", soc: 100, soh: 99, cycles: 85, status: "Ready" },
];

const stationsSeed = [
  { id: "ST-001", name: "Uttara Sector 7", area: "Uttara, Dhaka", slots: 12, available: 9, status: "Online" },
  { id: "ST-002", name: "Mirpur 10", area: "Mirpur, Dhaka", slots: 10, available: 7, status: "Online" },
  { id: "ST-003", name: "Dhanmondi 27", area: "Dhanmondi, Dhaka", slots: 8, available: 0, status: "Offline" },
  { id: "ST-004", name: "Banani 11", area: "Banani, Dhaka", slots: 10, available: 8, status: "Online" },
];

const swapsSeed = [
  { id: "SWP-9021", rider: "Rafiq Hasan", station: "Uttara Sector 7", battery: "BAT-0001", time: "Today, 10:42 AM", fee: 35, status: "Success" },
  { id: "SWP-9020", rider: "Nusrat Jahan", station: "Mirpur 10", battery: "BAT-0002", time: "Today, 10:18 AM", fee: 30, status: "Success" },
  { id: "SWP-9019", rider: "Tanvir Ahmed", station: "Dhanmondi 27", battery: "BAT-0004", time: "Today, 09:56 AM", fee: 35, status: "Failed" },
  { id: "SWP-9018", rider: "Sadia Islam", station: "Banani 11", battery: "BAT-0005", time: "Today, 09:32 AM", fee: 25, status: "Success" },
  { id: "SWP-9017", rider: "Imran Hossain", station: "Uttara Sector 7", battery: "BAT-0003", time: "Today, 09:10 AM", fee: 30, status: "Pending" },
];

const plansSeed = [
  { id: "PLN-01", name: "Basic", price: 499, swaps: 15, validity: 30, status: "Active" },
  { id: "PLN-02", name: "Standard", price: 899, swaps: 30, validity: 30, status: "Active" },
  { id: "PLN-03", name: "Premium", price: 1499, swaps: 60, validity: 30, status: "Active" },
];

const walletSeed = [
  { id: "TXN-5012", rider: "Rafiq Hasan", type: "Swap fee", method: "Wallet", amount: -35, date: "Today, 10:42 AM", status: "Completed" },
  { id: "TXN-5011", rider: "Nusrat Jahan", type: "Wallet top-up", method: "bKash", amount: 500, date: "Today, 10:20 AM", status: "Completed" },
  { id: "TXN-5010", rider: "Sadia Islam", type: "Swap fee", method: "Wallet", amount: -25, date: "Today, 09:32 AM", status: "Completed" },
  { id: "TXN-5009", rider: "Imran Hossain", type: "Refund", method: "Nagad", amount: 100, date: "Today, 09:05 AM", status: "Pending" },
];

const swapTrend = [
  { day: "Mon", swaps: 420 },
  { day: "Tue", swaps: 510 },
  { day: "Wed", swaps: 470 },
  { day: "Thu", swaps: 650 },
  { day: "Fri", swaps: 590 },
  { day: "Sat", swaps: 820 },
  { day: "Sun", swaps: 760 },
];

const monthly = [
  { month: "Jan", riders: 230, swaps: 310, revenue: 260 },
  { month: "Feb", riders: 280, swaps: 390, revenue: 340 },
  { month: "Mar", riders: 320, swaps: 420, revenue: 390 },
  { month: "Apr", riders: 350, swaps: 510, revenue: 450 },
  { month: "May", riders: 420, swaps: 620, revenue: 560 },
  { month: "Jun", riders: 470, swaps: 700, revenue: 640 },
];

const money = (n) => `৳${Number(n).toLocaleString("en-BD")}`;

/* =========================
   REUSABLE COMPONENTS
========================= */

function Status({ value }) {
  const key = String(value).toLowerCase().replaceAll(" ", "-");

  return (
    <span className={`status status-${key}`}>
      <i />
      {value}
    </span>
  );
}

function SectionTitle({ title, subtitle, action }) {
  return (
    <div className="section-title">
      <div>
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>
      {action}
    </div>
  );
}

function StatCard({ title, value, change, icon: Icon, tone, detail }) {
  return (
    <div className={`stat-card tone-${tone}`}>
      <div className="stat-top">
        <span>{title}</span>
        <span className="stat-icon">
          <Icon size={19} />
        </span>
      </div>

      <div className="stat-value">{value}</div>

      <div className="stat-bottom">
        <span className="growth">
          <ArrowUpRight size={14} />
          {change}
        </span>
        <span>{detail}</span>
      </div>
    </div>
  );
}

function Table({ columns, rows, empty = "No records found", className = "" }) {
  return (
    <div className="table-wrap">
      <table className={className}>
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c.key}>{c.label}</th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.length ? (
            rows.map((row, i) => (
              <tr key={row.id || i}>
                {columns.map((c) => (
                  <td key={c.key}>
                    {c.render
                      ? c.render(row[c.key], row)
                      : row[c.key] ?? "—"}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length} className="empty">
                {empty}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

function SearchBox({
  value,
  onChange,
  placeholder = "Search anything...",
}) {
  return (
    <label className="search-box">
      <Search size={16} />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </label>
  );
}

/* =========================
   DASHBOARD
========================= */

function Dashboard({ swaps, onNavigate }) {
  const completed = swaps.filter((s) => s.status === "Success").length;

  return (
    <>
      <SectionTitle
        title="Dashboard Overview"
        subtitle="Welcome back, Admin! Here's what's happening with your EasyBike Swap system."
        action={
          <button className="btn btn-outline">
            <CalendarDays size={16} />
            Last 30 Days
            <ChevronDown size={15} />
          </button>
        }
      />

      <div className="stats-grid">
        <StatCard title="Total Riders" value="12,456" change="12.8%" detail="vs last month" icon={Users} tone="green" />
        <StatCard title="Total Batteries" value="6,132" change="8.4%" detail="vs last month" icon={Battery} tone="blue" />
        <StatCard title="Swap Stations" value="48" change="5.2%" detail="vs last month" icon={MapPin} tone="orange" />
        <StatCard title="Completed Swaps" value={completed.toLocaleString("en-BD")} change="15.1%" detail="vs last month" icon={RefreshCw} tone="purple" />
      </div>

      <div className="dashboard-grid">
        <div className="panel chart-panel">
          <div className="panel-head">
            <div>
              <h3>Swap Activity Overview</h3>
              <p>Daily battery swap activity</p>
            </div>
            <button className="icon-btn">
              <MoreHorizontal />
            </button>
          </div>

          <div className="chart-area">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={swapTrend}>
                <defs>
                  <linearGradient id="swapFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#16b86a" stopOpacity={0.24} />
                    <stop offset="95%" stopColor="#16b86a" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#edf1ef" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#87928d", fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#87928d", fontSize: 12 }} />
                <Tooltip />
                <Area type="monotone" dataKey="swaps" stroke="#13ad62" strokeWidth={3} fill="url(#swapFill)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="panel health-panel">
          <div className="panel-head">
            <div>
              <h3>Battery Health</h3>
              <p>Overall battery condition</p>
            </div>
            <span className="mini-dot">Live</span>
          </div>

          <div className="health-ring">
            <div>
              <strong>92%</strong>
              <span>Healthy</span>
            </div>
          </div>

          <div className="health-legend">
            <span>
              <i className="dot green" />
              Healthy batteries
              <b>5,642</b>
            </span>
            <span>
              <i className="dot orange" />
              Needs attention
              <b>390</b>
            </span>
          </div>
        </div>

        <div className="panel activity-panel">
          <div className="panel-head">
            <div>
              <h3>Recent Activities</h3>
              <p>Latest system updates</p>
            </div>
            <button className="text-btn" onClick={() => onNavigate("Swaps")}>
              View all <ChevronRight size={14} />
            </button>
          </div>

          <div className="activity-list">
            <div className="activity-item">
              <span className="activity-icon green-bg">
                <Check size={16} />
              </span>
              <div>
                <b>New swap completed</b>
                <small>Rafiq Hasan · Uttara Sector 7</small>
              </div>
              <time>2 min ago</time>
            </div>

            <div className="activity-item">
              <span className="activity-icon blue-bg">
                <Battery size={16} />
              </span>
              <div>
                <b>Battery fully charged</b>
                <small>BAT-0005 · Banani 11</small>
              </div>
              <time>8 min ago</time>
            </div>

            <div className="activity-item">
              <span className="activity-icon orange-bg">
                <AlertTriangle size={16} />
              </span>
              <div>
                <b>Low battery alert</b>
                <small>BAT-0004 · 12% remaining</small>
              </div>
              <time>14 min ago</time>
            </div>
          </div>
        </div>

        <div className="promo-card">
          <div>
            <span className="promo-tag">ECO MOBILITY</span>
            <h3>
              Go Electric.
              <br />
              Go Green.
            </h3>
            <p>Powering a cleaner tomorrow, one swap at a time.</p>
            <button className="promo-btn" onClick={() => onNavigate("Analytics")}>
              Explore reports <ArrowUpRight size={15} />
            </button>
          </div>

          <div className="scooter-art">
            <Bike size={86} strokeWidth={1.3} />
            <Zap size={24} />
          </div>
        </div>
      </div>

      <div className="panel table-panel">
        <div className="panel-head">
          <div>
            <h3>Recent Battery Swaps</h3>
            <p>Monitor the latest swap transactions</p>
          </div>

          <button className="btn btn-outline btn-small" onClick={() => onNavigate("Swaps")}>
            View all swaps <ChevronRight size={15} />
          </button>
        </div>

        <Table
          className="recent-swaps-table"
          columns={[
            { key: "id", label: "Swap ID" },
            { key: "rider", label: "Rider" },
            { key: "station", label: "Station" },
            { key: "battery", label: "Battery ID" },
            { key: "time", label: "Time" },
            {
              key: "status",
              label: "Status",
              render: (v) => <Status value={v} />,
            },
          ]}
          rows={swaps.slice(0, 4)}
        />
      </div>
    </>
  );
}

/* =========================
   ANALYTICS
========================= */

function AnalyticsPage() {
  return (
    <>
      <SectionTitle
        title="Analytics & Reports"
        subtitle="Understand platform performance and operational trends."
        action={
          <button className="btn btn-outline">
            <Download size={16} /> Export report
          </button>
        }
      />

      <div className="stats-grid">
        <StatCard title="Total Revenue" value="৳8,42,500" change="14.2%" detail="vs last month" icon={Wallet} tone="green" />
        <StatCard title="Total Swaps" value="24,850" change="18.6%" detail="vs last month" icon={RefreshCw} tone="blue" />
        <StatCard title="Active Riders" value="10,284" change="9.3%" detail="vs last month" icon={Users} tone="orange" />
        <StatCard title="Success Rate" value="98.4%" change="2.1%" detail="vs last month" icon={CheckCircle2} tone="purple" />
      </div>

      <div className="panel chart-panel large-chart">
        <div className="panel-head">
          <div>
            <h3>Monthly Performance</h3>
            <p>Riders, swaps and revenue index</p>
          </div>
        </div>

        <div className="chart-area">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthly}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#edf1ef" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <Tooltip />
              <Bar dataKey="riders" fill="#18b96b" radius={[5, 5, 0, 0]} />
              <Bar dataKey="swaps" fill="#3995f5" radius={[5, 5, 0, 0]} />
              <Bar dataKey="revenue" fill="#ffab2e" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="panel">
        <div className="panel-head">
          <div>
            <h3>Performance summary</h3>
            <p>Key operational indicators</p>
          </div>
        </div>

        <div className="summary-grid">
          <div><span>Average swaps per day</span><b>828</b></div>
          <div><span>Average swap fee</span><b>৳32.50</b></div>
          <div><span>Battery utilization</span><b>86.2%</b></div>
          <div><span>Station uptime</span><b>99.1%</b></div>
        </div>
      </div>
    </>
  );
}

/* =========================
   SETTINGS
========================= */

function SettingsPage() {
  const [saved, setSaved] = useState(false);

  return (
    <>
      <SectionTitle
        title="Settings"
        subtitle="Manage your admin profile and platform preferences."
      />

      <div className="settings-grid">
        <div className="panel settings-nav">
          <b>General settings</b>
          <span className="selected">Profile information</span>
          <span>Notifications</span>
          <span>Security</span>
          <span>System preferences</span>
          <span>API configuration</span>
        </div>

        <div className="panel settings-content">
          <h3>Profile information</h3>
          <p>Update your administrator account details.</p>

          <div className="profile-row">
            <div className="avatar avatar-large">A</div>
            <div>
              <b>Admin User</b>
              <small>Super Administrator</small>
            </div>
          </div>

          <div className="form-grid">
            <label className="field-label">
              Full name
              <input defaultValue="Admin User" />
            </label>

            <label className="field-label">
              Email address
              <input defaultValue="admin@easybikeswap.com" />
            </label>

            <label className="field-label">
              Phone number
              <input defaultValue="+880 1700-000000" />
            </label>

            <label className="field-label">
              Role
              <input value="Super Administrator" readOnly />
            </label>
          </div>

          <button className="btn btn-primary" onClick={() => setSaved(true)}>
            Save changes
          </button>

          {saved && <p className="growth">Profile changes saved locally.</p>}

          <div className="api-hint">
            <CircleHelp size={17} />
            <span>
              Backend API settings can be configured in the{" "}
              <code>.env</code> file using{" "}
              <code>VITE_API_BASE_URL</code>.
            </span>
          </div>
        </div>
      </div>
    </>
  );
}

/* =========================
   DATA MANAGEMENT
========================= */

function DataPage({ page, data, setData }) {
  const [query, setQuery] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [newName, setNewName] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [newStatus, setNewStatus] = useState("Active");

  const config = {
    Riders: {
      title: "Rider Management",
      sub: "Manage rider accounts, subscriptions and wallet information.",
      add: "Add Rider",
      columns: [
        { key: "id", label: "Rider ID" },
        { key: "name", label: "Rider Name" },
        { key: "phone", label: "Phone Number" },
        { key: "plan", label: "Plan" },
        { key: "wallet", label: "Wallet Balance", render: (v) => money(v) },
        { key: "status", label: "Status", render: (v) => <Status value={v} /> },
      ],
    },

    Batteries: {
      title: "Battery Management",
      sub: "Track battery health, charge level and operational status.",
      add: "Add Battery",
      columns: [
        { key: "id", label: "Battery ID" },
        { key: "station", label: "Current Station" },
        {
          key: "soc",
          label: "SOC",
          render: (v) => (
            <div className="progress-cell">
              <div className="progress">
                <i style={{ width: `${v}%` }} />
              </div>
              <b>{v}%</b>
            </div>
          ),
        },
        { key: "soh", label: "SOH", render: (v) => `${v}%` },
        { key: "cycles", label: "Cycle Count" },
        { key: "status", label: "Status", render: (v) => <Status value={v} /> },
      ],
    },

    "Swap Stations": {
      title: "Swap Station Management",
      sub: "Monitor station availability, location and operational status.",
      add: "Add Station",
      columns: [
        { key: "id", label: "Station ID" },
        { key: "name", label: "Station Name" },
        { key: "area", label: "Location" },
        {
          key: "available",
          label: "Available Slots",
          render: (v, r) => <b>{v} / {r.slots}</b>,
        },
        { key: "status", label: "Status", render: (v) => <Status value={v} /> },
      ],
    },

    Slots: {
      title: "Slot Management",
      sub: "View slot capacity and charging or ready states across stations.",
      add: "Add Slot",
      columns: [
        { key: "id", label: "Slot ID" },
        { key: "station", label: "Station" },
        { key: "battery", label: "Battery ID" },
        { key: "type", label: "Slot Type" },
        { key: "status", label: "Status", render: (v) => <Status value={v} /> },
      ],
    },

    Swaps: {
      title: "Battery Swap History",
      sub: "Review battery returns, issued batteries and swap outcomes.",
      add: "Create Swap",
      columns: [
        { key: "id", label: "Swap ID" },
        { key: "rider", label: "Rider" },
        { key: "station", label: "Station" },
        { key: "battery", label: "Issued Battery" },
        { key: "time", label: "Date & Time" },
        { key: "fee", label: "Swap Fee", render: (v) => money(v) },
        { key: "status", label: "Status", render: (v) => <Status value={v} /> },
      ],
    },

    Plans: {
      title: "Subscription Plans",
      sub: "Configure rider packages, included swaps and validity.",
      add: "Create Plan",
      columns: [
        { key: "id", label: "Plan ID" },
        { key: "name", label: "Plan Name" },
        { key: "price", label: "Price", render: (v) => money(v) },
        { key: "swaps", label: "Included Swaps" },
        { key: "validity", label: "Validity (days)" },
        { key: "status", label: "Status", render: (v) => <Status value={v} /> },
      ],
    },

    "Wallet Ledger": {
      title: "Wallet & Transactions",
      sub: "Track rider top-ups, swap fees, refunds and payment status.",
      add: "Add Transaction",
      columns: [
        { key: "id", label: "Transaction ID" },
        { key: "rider", label: "Rider" },
        { key: "type", label: "Transaction Type" },
        { key: "method", label: "Payment Method" },
        {
          key: "amount",
          label: "Amount",
          render: (v) => (
            <b className={v >= 0 ? "amount-positive" : "amount-negative"}>
              {v >= 0 ? "+" : "−"}{money(Math.abs(v))}
            </b>
          ),
        },
        { key: "date", label: "Date" },
        { key: "status", label: "Status", render: (v) => <Status value={v} /> },
      ],
    },
  };

  if (page === "Analytics") return <AnalyticsPage />;
  if (page === "Settings") return <SettingsPage />;

  const cfg = config[page];

  if (!cfg) {
    return (
      <div className="panel">
        <h3>Page not found</h3>
        <p>Please select a valid menu item.</p>
      </div>
    );
  }

  const rows = data[page] || [];

  const filtered = rows.filter((r) =>
    Object.values(r).join(" ").toLowerCase().includes(query.toLowerCase())
  );

  const saveRecord = () => {
    if (!newName.trim()) return;

    let item;

    switch (page) {
      case "Riders":
        item = {
          id: `RDR-${1000 + rows.length + 1}`,
          name: newName,
          phone: newPhone || "Not provided",
          plan: "Basic",
          wallet: 0,
          status: newStatus,
        };
        break;

      case "Batteries":
        item = {
          id: newName,
          station: "Unassigned",
          soc: 0,
          soh: 100,
          cycles: 0,
          status: "Ready",
        };
        break;

      case "Swap Stations":
        item = {
          id: `ST-${String(rows.length + 1).padStart(3, "0")}`,
          name: newName,
          area: "Not specified",
          slots: 0,
          available: 0,
          status: "Offline",
        };
        break;

      case "Slots":
        item = {
          id: `SL-${String(rows.length + 1).padStart(3, "0")}`,
          station: newName,
          battery: "—",
          type: "Standard",
          status: "Empty",
        };
        break;

      case "Swaps":
        item = {
          id: `SWP-${9000 + rows.length + 1}`,
          rider: newName,
          station: "Not assigned",
          battery: "—",
          time: new Date().toLocaleString(),
          fee: 0,
          status: "Pending",
        };
        break;

      case "Plans":
        item = {
          id: `PLN-${String(rows.length + 1).padStart(2, "0")}`,
          name: newName,
          price: 0,
          swaps: 0,
          validity: 30,
          status: "Active",
        };
        break;

      case "Wallet Ledger":
        item = {
          id: `TXN-${5012 + rows.length}`,
          rider: newName,
          type: "Wallet top-up",
          method: "Wallet",
          amount: 0,
          date: new Date().toLocaleString(),
          status: "Pending",
        };
        break;

      default:
        return;
    }

    setData((prev) => ({
      ...prev,
      [page]: [item, ...(prev[page] || [])],
    }));

    setNewName("");
    setNewPhone("");
    setNewStatus("Active");
    setShowModal(false);
  };

  return (
    <>
      <SectionTitle
        title={cfg.title}
        subtitle={cfg.sub}
        action={
          <button className="btn btn-primary" onClick={() => setShowModal(true)}>
            <Plus size={16} />
            {cfg.add}
          </button>
        }
      />

      <div className="panel data-panel">
        <div className="toolbar">
          <SearchBox
            value={query}
            onChange={setQuery}
            placeholder={`Search ${page.toLowerCase()}...`}
          />

          <div className="toolbar-actions">
            <button className="btn btn-outline">
              <Filter size={15} /> Filter
            </button>

            <button
              className="btn btn-outline"
              onClick={() => {
                const csv = [
                  cfg.columns.map((c) => c.label).join(","),
                  ...filtered.map((row) =>
                    cfg.columns.map((c) =>
                      JSON.stringify(row[c.key] ?? "")
                    ).join(",")
                  ),
                ].join("\n");

                const blob = new Blob([csv], {
                  type: "text/csv;charset=utf-8;",
                });

                const url = URL.createObjectURL(blob);
                const link = document.createElement("a");
                link.href = url;
                link.download = `${page.toLowerCase().replaceAll(" ", "-")}.csv`;
                link.click();
                URL.revokeObjectURL(url);
              }}
            >
              <Download size={15} /> Export
            </button>
          </div>
        </div>

        <Table columns={cfg.columns} rows={filtered} />

        <div className="table-footer">
          <span>
            Showing {filtered.length} of {rows.length} records
          </span>

          <div className="pagination">
            <button disabled><ChevronLeft size={16} /></button>
            <button className="current">1</button>
            <button disabled>2</button>
            <button disabled>3</button>
            <button disabled><ChevronRight size={16} /></button>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3>{cfg.add}</h3>
              <button className="icon-btn" onClick={() => setShowModal(false)}>
                <X size={18} />
              </button>
            </div>

            <p className="modal-note">
              Add a new record to the {page.toLowerCase()} list.
              This demo saves data in the current React session.
            </p>

            <label className="field-label">
              {page === "Riders"
                ? "Rider name"
                : page === "Batteries"
                ? "Battery ID"
                : page === "Swap Stations"
                ? "Station name"
                : page === "Slots"
                ? "Station name"
                : page === "Swaps"
                ? "Rider name"
                : page === "Plans"
                ? "Plan name"
                : "Rider name"}
              <input
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Enter name or ID"
                autoFocus
              />
            </label>

            {page === "Riders" && (
              <>
                <label className="field-label">
                  Phone number
                  <input
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value)}
                    placeholder="+880 1XXX-XXXXXX"
                  />
                </label>

                <label className="field-label">
                  Account status
                  <select
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value)}
                  >
                    <option>Active</option>
                    <option>Pending</option>
                    <option>Inactive</option>
                  </select>
                </label>
              </>
            )}

            <div className="modal-actions">
              <button className="btn btn-outline" onClick={() => setShowModal(false)}>
                Cancel
              </button>

              <button
                className="btn btn-primary"
                onClick={saveRecord}
                disabled={!newName.trim()}
              >
                Save record
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/* =========================
   MAIN APP
========================= */

export default function App() {
  const [active, setActive] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState("");

  const [data, setData] = useState({
    Riders: ridersSeed,
    Batteries: batteriesSeed,
    "Swap Stations": stationsSeed,

    Slots: [
      { id: "SL-001", station: "Uttara Sector 7", battery: "BAT-0001", type: "Standard", status: "Ready" },
      { id: "SL-002", station: "Uttara Sector 7", battery: "BAT-0002", type: "Fast charge", status: "Charging" },
      { id: "SL-003", station: "Mirpur 10", battery: "—", type: "Standard", status: "Empty" },
      { id: "SL-004", station: "Dhanmondi 27", battery: "BAT-0004", type: "Standard", status: "Faulty" },
    ],

    Swaps: swapsSeed,
    Plans: plansSeed,
    "Wallet Ledger": walletSeed,
  });

  const currentDate = new Intl.DateTimeFormat("en", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date());

  const pageTitles = {
    Dashboard: "Dashboard",
    Riders: "Riders",
    Batteries: "Batteries",
    "Swap Stations": "Swap Stations",
    Slots: "Slots",
    Swaps: "Swap History",
    Plans: "Subscription Plans",
    "Wallet Ledger": "Wallet Ledger",
    Analytics: "Analytics",
    Settings: "Settings",
  };

  const navigate = (item) => {
    setActive(item);
    setSidebarOpen(false);
  };

  return (
    <div className="app-shell">
      {/* SIDEBAR */}

      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">
            <Bike size={25} />
          </div>

          <div>
            <b>EasyBike</b>
            <strong>Swap</strong>
          </div>

          <button className="mobile-close" onClick={() => setSidebarOpen(false)}>
            <X />
          </button>
        </div>

        <div className="nav-caption">MAIN MENU</div>

        <nav>
          {nav.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.label}
                className={`nav-item ${active === item.label ? "active" : ""}`}
                onClick={() => navigate(item.label)}
              >
                <Icon size={18} />
                <span>{item.label}</span>
                {item.label === "Swaps" && <em>4</em>}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon">
              <CircleHelp size={18} />
            </div>

            <b>Need some help?</b>
            <p>Check our help center for quick answers.</p>

            <button onClick={() => window.open("mailto:support@easybikeswap.com", "_blank")}>
              Visit help center <ChevronRight size={14} />
            </button>
          </div>

          <div className="user-profile">
            <div className="avatar">AU</div>

            <div>
              <b>Admin User</b>
              <small>Super Admin</small>
            </div>

            <button className="icon-btn">
              <MoreHorizontal size={18} />
            </button>
          </div>
        </div>
      </aside>

      {sidebarOpen && (
        <div className="sidebar-scrim" onClick={() => setSidebarOpen(false)} />
      )}

      {/* MAIN CONTENT */}

      <main className="main-content">
        {/* TOPBAR */}

        <header className="topbar">
          <div className="top-left">
            <button className="mobile-menu" onClick={() => setSidebarOpen(true)}>
              <Menu />
            </button>

            <div className="breadcrumb">
              Pages
              <ChevronRight size={14} />
              <b>{pageTitles[active]}</b>
            </div>
          </div>

          <div className="top-actions">
            <SearchBox
              value={globalSearch}
              onChange={setGlobalSearch}
              placeholder="Search anything..."
            />

            <button className="icon-btn notification">
              <Bell size={19} />
              <i />
            </button>

            <div className="top-user">
              <div className="avatar avatar-small">AU</div>
              <span>Admin</span>
              <ChevronDown size={14} />
            </div>
          </div>
        </header>

        {/* PAGE CONTENT */}

        <div className="page-content">
          <div className="page-meta">
            <span className="eyebrow">EASYBIKE SWAP / ADMIN PANEL</span>

            <span className="date-label">
              <CalendarDays size={14} />
              {currentDate}
            </span>
          </div>

          {active === "Dashboard" ? (
            <Dashboard swaps={data.Swaps} onNavigate={navigate} />
          ) : (
            <DataPage page={active} data={data} setData={setData} />
          )}

          {/* FOOTER */}

          <footer className="footer">
            <span>© 2025 EasyBike Swap. All rights reserved.</span>

            <span>
              Made for smarter electric mobility{" "}
              <span className="footer-heart">♥</span>
            </span>
          </footer>
        </div>
      </main>
    </div>
  );
}
