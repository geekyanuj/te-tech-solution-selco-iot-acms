// src/components/Header.tsx
import React from "react";
import { useAuth } from "../auth/useAuth";
import { PowerIcon  } from '@heroicons/react/24/outline';
import { useNavigate } from "react-router-dom";


const Header: React.FC = () => {
  const { user, logout } = useAuth();
    const navigate = useNavigate();


  const handleLogout = async () => {
      await logout();
      navigate("/");
    };

  return (
    <div className="flex justify-between items-center p-4 bg-blue-600 text-white">
      <div className="text-xl font-bold">Dashboard | Air Conditioner Monitoring System</div>
      <div className="flex items-center space-x-4">
        <span>{user?.email}</span>
        {/* Logout Icon with Tooltip */}
        <div className="relative group cursor-pointer" onClick={handleLogout}>
          <PowerIcon  className="h-6 w-6 text-white hover:text-red-400" />
          <div className="absolute mb-2 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-black rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            Logout
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
