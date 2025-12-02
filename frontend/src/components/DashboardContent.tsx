import React, { useState } from "react";
import { BellIcon, MapPinIcon, XMarkIcon } from "@heroicons/react/24/solid";
import { useNavigate } from "react-router-dom";

interface CardProps {
  title: string;
  acOn: number;
  acOff: number;
  total: number;
  defected: number;
}

const Card: React.FC<CardProps> = ({ title, acOn, acOff, total, defected }) => {
  const navigate = useNavigate();
  const path = `/location/${title.toLowerCase().replace(/\s+/g, "-")}`;

  return (
    <div
      onClick={() => navigate(path)}
      className="bg-[ #30b08e] text-white rounded-lg p-3 w-80 shadow-lg flex flex-col justify-between h-36 
                 transform transition-transform duration-200 hover:scale-105 cursor-pointer active:scale-95"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-2">
          <MapPinIcon className="h-5 w-5 text-red-600" />
          <div className="text-lg font-bold">{title}</div>
        </div>
        <div className="w-4 h-4 bg-yellow-400 rounded-sm"></div>
      </div>

      {/* AC Info */}
      <div className="flex justify-between mt-1 text-base font-semibold">
        <span className="text-green-300">{acOn} ON</span>
        <span className="text-blue-100">{acOff} OFF</span>
      </div>

      {/* Footer */}
      <div className="flex justify-between text-sm mt-1">
        <span className="text-white/90">{total} AC</span>
        <span className="text-pink-300">{defected} Defected</span>
      </div>
    </div>
  );
};

const DashboardContent: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Example notifications — replace with API data later
  const notifications = [
    {
      id: 1,
      title: "AC-12 requires maintenance",
      description: "Filter cleaning is overdue by 5 days.",
      location: "Salt Lake",
      time: "2 hours ago",
      type: "maintenance",
    },
    {
      id: 2,
      title: "AC-7 not responding",
      description: "Possible connection issue detected.",
      location: "Gariahat",
      time: "4 hours ago",
      type: "damage",
    },
    {
      id: 3,
      title: "AC-3 scheduled for service",
      description: "Routine maintenance tomorrow.",
      location: "Park Market",
      time: "1 day ago",
      type: "maintenance",
    },
  ];

  const data = [
    { title: "Salt Lake", acOn: 2, acOff: 8, total: 10, defected: 0 },
    { title: "Gariahat", acOn: 20, acOff: 3, total: 23, defected: 0 },
    { title: "Park Market", acOn: 20, acOff: 15, total: 35, defected: 0 },
    { title: "Bara Bazar", acOn: 10, acOff: 14, total: 24, defected: 0 },
    { title: "Sealdah", acOn: 20, acOff: 15, total: 35, defected: 0 },
    { title: "New Town", acOn: 10, acOff: 14, total: 24, defected: 0 },
    { title: "Barrackpore", acOn: 2, acOff: 2, total: 4, defected: 0 },
    { title: "City Centre", acOn: 2, acOff: 2, total: 4, defected: 0 },
    { title: "Howrah", acOn: 2, acOff: 2, total: 4, defected: 0 },
  ];

  const totalOn = data.reduce((sum, item) => sum + item.acOn, 0);
  const totalOff = data.reduce((sum, item) => sum + item.acOff, 0);
  const totalDefected = data.reduce((sum, item) => sum + item.defected, 0);
  const totalAC = data.reduce((sum, item) => sum + item.total, 0);

  return (
    <div className="flex flex-col gap-10 py-6 px-20 bg-[#E8F7FC] min-h-screen relative">
      {/* Location Cards */}
      <div className="flex flex-wrap gap-6 justify-between">
        {data.map((item) => (
          <Card key={item.title} {...item} />
        ))}
      </div>

      {/* Footer Section */}
      <div className="w-full bg-[#f8f89c] rounded-lg shadow-md p-4 flex flex-wrap justify-between items-center gap-4">
        {/* Total No of AC */}
        <div className="bg-white/30 rounded-lg p-4 flex flex-col justify-between w-56 shadow-sm">
          <p className="font-semibold text-sm text-black">
            Total No of AC : {totalAC}
          </p>
          <div className="text-xl font-bold mt-2 text-black">
            {totalOn} <span className="text-sm font-medium">ON</span>{" "}
            <span className="ml-2">{totalOff}</span>{" "}
            <span className="text-sm font-medium">OFF</span>
          </div>
        </div>

        {/* Total No of Defected AC */}
        <div className="bg-white/30 rounded-lg p-4 flex flex-col justify-between w-56 shadow-sm">
          <p className="font-semibold text-sm text-black">
            Total No of Defected AC
          </p>
          <div className="text-xl font-bold mt-2 text-black">
            {totalDefected} <span className="text-sm font-medium">ON</span>
          </div>
        </div>

        {/* Total Energy Uses */}
        <div className="bg-white/30 rounded-lg p-4 flex flex-col justify-between w-56 shadow-sm">
          <p className="font-semibold text-sm text-black">
            Total Energy Uses (This Month)
          </p>
          <div className="text-xl font-bold mt-2 text-black">4599 KWH</div>
        </div>

        {/* Notification Bell */}
        <div
          onClick={() => setIsModalOpen(true)}
          className="bg-white/30 rounded-lg p-4 w-20 h-20 flex items-center justify-center shadow-sm cursor-pointer hover:bg-white/50 transition"
        >
          <BellIcon className="h-10 w-10 text-black" />
        </div>
      </div>

      {/* ========================== */}
      {/* 🔔 Notification Modal */}
      {/* ========================== */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-[500px] max-h-[80vh] overflow-hidden flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-gray-200">
              <h2 className="text-lg font-bold text-gray-800">Notifications</h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 hover:bg-gray-100 rounded-full"
              >
                <XMarkIcon className="h-6 w-6 text-gray-700" />
              </button>
            </div>

            {/* Notification List */}
            <div className="overflow-y-auto p-4 space-y-3">
              {notifications.length === 0 ? (
                <p className="text-gray-500 text-center">No notifications</p>
              ) : (
                notifications.map((note) => (
                  <div
                    key={note.id}
                    className={`p-3 rounded-md shadow-sm border ${
                      note.type === "damage"
                        ? "border-red-300 bg-red-50"
                        : "border-yellow-300 bg-yellow-50"
                    }`}
                  >
                    <div className="flex justify-between">
                      <h3 className="font-semibold text-gray-800">
                        {note.title}
                      </h3>
                      <span className="text-xs text-gray-500">
                        {note.time}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">
                      {note.description}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Location: <span className="font-medium">{note.location}</span>
                    </p>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="px-5 py-3 border-t border-gray-200 text-right">
              <button
                onClick={() => setIsModalOpen(false)}
                className="bg-[#3ba6ff] text-white px-4 py-1.5 rounded-md hover:bg-[#2a8ce0] transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardContent;
