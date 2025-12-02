import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#4B0082"];

// Dummy Data
const locationData = [
  { name: "Location A", value: 7.3 },
  { name: "Location B", value: 12.2 },
  { name: "Location C", value: 17.1 },
  { name: "Location D", value: 26.8 },
  { name: "Location E", value: 36.6 },
];

const monthlyPowerData = [
  { month: "Jan", uses: 5000, save: 2000 },
  { month: "Feb", uses: 8000, save: 3000 },
  { month: "Mar", uses: 12000, save: 5000 },
  { month: "Apr", uses: 15000, save: 6000 },
  { month: "May", uses: 18000, save: 7000 },
  { month: "Jun", uses: 14000, save: 5000 },
  { month: "Jul", uses: 20000, save: 8000 },
  { month: "Aug", uses: 23000, save: 9000 },
  { month: "Sep", uses: 26000, save: 10000 },
  { month: "Oct", uses: 30000, save: 11000 },
  { month: "Nov", uses: 33000, save: 12000 },
  { month: "Dec", uses: 35000, save: 13000 },
];

const dailyAcData = [
  { day: "Mon", working: 8, saving: 6 },
  { day: "Tue", working: 6, saving: 9 },
  { day: "Wed", working: 7, saving: 6 },
  { day: "Thu", working: 7, saving: 3 },
  { day: "Fri", working: 4, saving: 5 },
  { day: "Sat", working: 5, saving: 8 },
  { day: "Sun", working: 7, saving: 4 },
  { day: "Mon", working: 8, saving: 7 },
  { day: "Tue", working: 6, saving: 4 },
  { day: "Wed", working: 5, saving: 8 },
  { day: "Thu", working: 5, saving: 6 },
  { day: "Fri", working: 3, saving: 9 },
  { day: "Sat", working: 7, saving: 6 },
  { day: "Sun", working: 6, saving: 7 },
];

const AnalyticsContent: React.FC = () => {
  return (
    <div className="p-6 space-y-6 overflow-auto bg-[#E8F7FC]">
      {/* Top Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Donut Chart */}
        <div className="bg-white rounded-lg shadow p-4">
          <h2 className="font-semibold mb-4 text-gray-800">
            Power Consumption by Location
          </h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={locationData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                innerRadius={40}
                label={({ name, percent }) =>
                  `${name} ${(percent * 100).toFixed(1)}%`
                }
              >
                {locationData.map((_, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Monthly Power Savings */}
        <div className="bg-white rounded-lg shadow p-4">
          <h2 className="font-semibold mb-4 text-gray-800">
            Monthly Power Savings
          </h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={monthlyPowerData}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="uses" fill="#00C49F" name="USES" />
              <Bar dataKey="save" fill="#004c6d" name="Save" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom Chart: AC Usage vs Saving per Day */}
      <div className="bg-white rounded-lg shadow p-4">
        <h2 className="font-semibold mb-4 text-gray-800">
          AC Working Time vs Saving Time
        </h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart layout="vertical" data={dailyAcData}>
            <XAxis type="number" />
            <YAxis dataKey="day" type="category" />
            <Tooltip />
            <Legend />
            <Bar dataKey="working" fill="#0088FE" name="AC Working Time" />
            <Bar dataKey="saving" fill="#b0e0e6" name="Saving Time" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AnalyticsContent;
