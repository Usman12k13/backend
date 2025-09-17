import React from "react";
import "../CSS/AnalyticsPage.css"; // Import CSS
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";
import {
  TrendingUp,
  Users,
  DollarSign,
  ShoppingBag,
  Activity,
  ArrowDown,
} from "lucide-react";

// Chart Data
const data = [
  { name: "Jan", sales: 4000, revenue: 2400 },
  { name: "Feb", sales: 3000, revenue: 1398 },
  { name: "Mar", sales: 2000, revenue: 9800 },
  { name: "Apr", sales: 2780, revenue: 3908 },
  { name: "May", sales: 1890, revenue: 4800 },
  { name: "Jun", sales: 2390, revenue: 3800 },
  { name: "Jul", sales: 3490, revenue: 4300 },
];

const pieData = [
  { name: "Desktop", value: 400 },
  { name: "Mobile", value: 300 },
  { name: "Tablet", value: 300 },
];

const COLORS = ["#6366F1", "#10B981", "#F59E0B"];

const AnalyticsPage = () => {
  return (
    <div
      className="p-6 space-y-10 min-h-screen font-inter 
      bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 text-gray-800 
      dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 dark:text-gray-100 transition-colors"
    >
      {/* Header */}
      <header className="flex justify-between items-center">
        <h1
          className="text-4xl font-extrabold text-transparent bg-clip-text 
          bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 
          dark:from-indigo-400 dark:via-purple-400 dark:to-pink-400"
        >
          📊 Analytics Dashboard
        </h1>
       <button className="pro-btn">Export Report</button>

      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Sales */}
        <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-md border border-indigo-100 dark:border-gray-700 rounded-2xl shadow-lg p-6 flex flex-col gap-4 hover:shadow-2xl transition">
          <div className="flex items-center gap-4">
            <TrendingUp className="w-10 h-10 text-indigo-500" />
            <div>
              <h2 className="text-sm text-gray-500 dark:text-gray-400">Total Sales</h2>
              <p className="text-2xl font-bold text-indigo-700 dark:text-indigo-400">12,340</p>
              <p className="text-green-600 text-sm">+12% vs last month</p>
            </div>
          </div>
        </div>

        {/* Revenue */}
        <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-md border border-green-100 dark:border-gray-700 rounded-2xl shadow-lg p-6 flex flex-col gap-4 hover:shadow-2xl transition">
          <div className="flex items-center gap-4">
            <DollarSign className="w-10 h-10 text-green-500" />
            <div>
              <h2 className="text-sm text-gray-500 dark:text-gray-400">Revenue</h2>
              <p className="text-2xl font-bold text-green-700 dark:text-green-400">$56,800</p>
              <p className="text-red-500 text-sm flex items-center gap-1">
                <ArrowDown className="w-3 h-3" /> -4% vs last month
              </p>
            </div>
          </div>
        </div>

        {/* Users */}
        <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-md border border-pink-100 dark:border-gray-700 rounded-2xl shadow-lg p-6 flex flex-col gap-4 hover:shadow-2xl transition">
          <div className="flex items-center gap-4">
            <Users className="w-10 h-10 text-pink-500" />
            <div>
              <h2 className="text-sm text-gray-500 dark:text-gray-400">Active Users</h2>
              <p className="text-2xl font-bold text-pink-700 dark:text-pink-400">8,920</p>
              <p className="text-green-600 text-sm">+22% vs last week</p>
            </div>
          </div>
        </div>

        {/* Conversion */}
        <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-md border border-yellow-100 dark:border-gray-700 rounded-2xl shadow-lg p-6 flex flex-col gap-4 hover:shadow-2xl transition">
          <div className="flex items-center gap-4">
            <ShoppingBag className="w-10 h-10 text-yellow-500" />
            <div>
              <h2 className="text-sm text-gray-500 dark:text-gray-400">Conversion Rate</h2>
              <p className="text-2xl font-bold text-yellow-700 dark:text-yellow-400">4.8%</p>
              <p className="text-green-600 text-sm">Steady growth</p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Line Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
          <h2 className="text-lg font-semibold mb-4 text-indigo-600 dark:text-indigo-400">
            📈 Sales & Revenue Trends
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="name" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="sales" stroke="#6366F1" strokeWidth={3} />
              <Line type="monotone" dataKey="revenue" stroke="#10B981" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
          <h2 className="text-lg font-semibold mb-4 text-green-600 dark:text-green-400">
            📊 Monthly Sales
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="name" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip />
              <Legend />
              <Bar dataKey="sales" fill="#6366F1" radius={[8, 8, 0, 0]} />
              <Bar dataKey="revenue" fill="#10B981" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 lg:col-span-2 hover:shadow-xl transition">
          <h2 className="text-lg font-semibold mb-4 text-purple-600 dark:text-purple-400">
            📱 Device Usage
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={120}
                dataKey="value"
                label
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Performance Overview */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
        <h2 className="text-lg font-semibold mb-6 text-pink-600 dark:text-pink-400">
          ⚡ Performance Overview
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="hover:scale-105 transition">
            <Activity className="w-8 h-8 mx-auto text-indigo-500" />
            <p className="text-2xl font-bold text-indigo-700 dark:text-indigo-400">98%</p>
            <p className="text-gray-500 dark:text-gray-400">Server Uptime</p>
          </div>
          <div className="hover:scale-105 transition">
            <TrendingUp className="w-8 h-8 mx-auto text-green-500" />
            <p className="text-2xl font-bold text-green-700 dark:text-green-400">65%</p>
            <p className="text-gray-500 dark:text-gray-400">Engagement</p>
          </div>
          <div className="hover:scale-105 transition">
            <Users className="w-8 h-8 mx-auto text-pink-500" />
            <p className="text-2xl font-bold text-pink-700 dark:text-pink-400">1.2k</p>
            <p className="text-gray-500 dark:text-gray-400">New Signups</p>
          </div>
          <div className="hover:scale-105 transition">
            <DollarSign className="w-8 h-8 mx-auto text-yellow-500" />
            <p className="text-2xl font-bold text-yellow-700 dark:text-yellow-400">$9.3k</p>
            <p className="text-gray-500 dark:text-gray-400">Profit</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
