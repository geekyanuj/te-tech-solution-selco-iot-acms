import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";

// ===========================
// 🔹 Mock API Calls
// ===========================





const fetchFloors = async (): Promise<string[]> => {
  return Promise.resolve([
    "1st Floor",
    "2nd Floor",
    "3rd Floor",
    "4th Floor",
    "Ground Floor",
  ]);
};

const fetchFloorStats = async (floor: string) => {
  const statsMap: Record<
    string,
    {
      temp: string;
      totalEnergy: string;
      defected: string;
      total: string;
      on: string;
      off: string;
      chart: { day: string; working: number; saving: number }[];
    }
  > = {
    "1st Floor": {
      temp: "23° C",
      totalEnergy: "459 KWH",
      defected: "0 AC",
      total: "10 AC",
      on: "8 AC",
      off: "2 AC",
      chart: [
        { day: "Mon", working: 8, saving: 4 },
        { day: "Tue", working: 6, saving: 3 },
        { day: "Wed", working: 7, saving: 5 },
        { day: "Thu", working: 7, saving: 3 },
        { day: "Fri", working: 4, saving: 5 },
      ],
    },
    "2nd Floor": {
      temp: "25° C",
      totalEnergy: "529 KWH",
      defected: "1 AC",
      total: "12 AC",
      on: "9 AC",
      off: "3 AC",
      chart: [
        { day: "Mon", working: 6, saving: 5 },
        { day: "Tue", working: 5, saving: 4 },
        { day: "Wed", working: 6, saving: 4 },
        { day: "Thu", working: 7, saving: 3 },
        { day: "Fri", working: 5, saving: 4 },
      ],
    },
    "3rd Floor": {
      temp: "22° C",
      totalEnergy: "488 KWH",
      defected: "0 AC",
      total: "8 AC",
      on: "7 AC",
      off: "1 AC",
      chart: [
        { day: "Mon", working: 9, saving: 3 },
        { day: "Tue", working: 8, saving: 2 },
        { day: "Wed", working: 7, saving: 3 },
        { day: "Thu", working: 6, saving: 4 },
        { day: "Fri", working: 8, saving: 3 },
      ],
    },
  };

  return statsMap[floor] || statsMap["1st Floor"];
};

// ===========================
// 🔹 Info Card
// ===========================
const InfoCard = ({
  title,
  value,
  subtext,
  color,
}: {
  title: string;
  value: string;
  subtext?: string;
  color?: string;
}) => (
  <div className="bg-[#3ba6ff] text-white rounded-lg px-4 py-3 flex flex-col justify-center w-60 shadow-lg transition-transform hover:scale-105 duration-200">
    <p className="font-semibold text-sm">{title}</p>
    <div className="flex items-baseline mt-2">
      <div className={`text-2xl font-bold ${color ?? "text-white"}`}>
        {value}
      </div>
      {subtext && <span className="text-sm ml-2">{subtext}</span>}
    </div>
  </div>
);

// ===========================
// 🔹 Main Component
// ===========================
const SingleLocationPage: React.FC = () => {
  const { locationName } = useParams<{ locationName: string }>();
  const formattedLocationName = locationName
    ?.split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ") || "Unknown Location";
  const [floors, setFloors] = useState<string[]>([]);
  const [selectedFloor, setSelectedFloor] = useState<string>("");
  const [stats, setStats] = useState({
    temp: "--",
    totalEnergy: "--",
    defected: "--",
    total: "--",
    on: "--",
    off: "--",
    chart: [] as { day: string; working: number; saving: number }[],
  });

  useEffect(() => {
    document.title = formattedLocationName+" Dashboard | ACMS";
    fetchFloors().then((fetched) => {
      setFloors(fetched);
      if (fetched.length > 0) {
        setSelectedFloor(fetched[0]);
        fetchFloorStats(fetched[0]).then(setStats);
      }
    });
  }, []);

  const handleFloorChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const floor = e.target.value;
    setSelectedFloor(floor);
    fetchFloorStats(floor).then(setStats);
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <div className="flex flex-col flex-1 bg-[#E8F7FC] text-dark">
        <Header />

        <div className="flex flex-col flex-1 p-6 gap-6 overflow-y-auto">
          {/* Floor Selection */}
          <div className="flex justify-between items-center border-b border-gray-700 pb-3">
            <div className="flex items-center gap-3">
              <select
                value={selectedFloor}
                onChange={handleFloorChange}
                className="bg-white text-gray-900 px-3 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all cursor-pointer"
              >
                {floors.map((floor) => (
                  <option key={floor} value={floor}>
                    {floor}
                  </option>
                ))}
              </select>
              <div className="text-center">

                <div className="text-center text-lg font-bold">{formattedLocationName}</div>

              </div>
            </div>
          </div>

          {/* Info Cards */}
          <div className="grid grid-cols-3 gap-6">
            <InfoCard
              title="Live Temperature"
              value={stats.temp}
              subtext="Ambient"
              color="text-yellow-400"
            />
            <InfoCard title="Total Energy Uses" value={stats.totalEnergy} />
            <InfoCard
              title="Total Defected AC"
              value={stats.defected}
              color="text-red-400"
            />
            <InfoCard title="Total No of AC" value={stats.total} />
            <InfoCard title="ON" value={stats.on} color="text-green-300" />
            <InfoCard title="OFF" value={stats.off} color="text-yellow-300" />
          </div>

          {/* Chart */}
          <div>
            <h3 className="text-sm font-semibold mb-2">
              AC USES — {selectedFloor}
            </h3>
            <div className="bg-white rounded-lg p-3 text-black shadow-lg">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart
                  data={stats.chart}
                  margin={{ top: 10, right: 20, left: 0, bottom: 20 }}
                >
                  <XAxis dataKey="day" tick={{ fill: "#333" }} />
                  <YAxis tick={{ fill: "#333" }} />
                  <Tooltip />
                  <Bar
                    dataKey="working"
                    fill="#00b3ff"
                    name="AC Working Time"
                    barSize={30}
                  />
                  <Bar
                    dataKey="saving"
                    fill="#a0e1e1"
                    name="Saving Time"
                    barSize={30}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleLocationPage;
