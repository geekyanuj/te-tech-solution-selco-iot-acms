import { useEffect } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import DashboardContent from "../components/DashboardContent";

const AdminDashboard = () => {
  

  

  useEffect(() => {
    document.title = "Dashboard | ACMS";
  }, []);

  return (
    <div className="flex min-h-screen"> {/* 👈 use min-h-screen instead of h-screen */}
      <Sidebar />
      <div className="flex flex-col flex-1 bg-gray-100">
        <Header />
        <DashboardContent />
      </div>
    </div>
  );
};

export default AdminDashboard;
