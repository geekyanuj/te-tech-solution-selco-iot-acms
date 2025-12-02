import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

const Sidebar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { name: "Home", path: "/dashboard" },
    { name: "Analytics", path: "/dashboard/analytics" },
    { name: "Report", path: "/dashboard/report" },
  ];

  return (
    <div className="w-64 bg-gray-800 text-white flex-shrink-0">
      <div className="p-6 text-xl font-bold">Admin Dashboard</div>
      <div className="space-y-1 pb-6">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`w-full text-left py-2 px-4 rounded transition-colors duration-200 ${
                isActive
                  ? "bg-gray-700 font-semibold"
                  : "hover:bg-gray-700 hover:text-white"
              }`}
            >
              {item.name}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Sidebar;
