
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/useAuth";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

const ReportsPage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  useEffect(() => {
    document.title = "Dashboard | ACMS";
  }, []);

  return (
    <div className="flex h-screen">
      <Sidebar/>
      <div className="flex flex-col flex-1 bg-gray-100">
        <Header onLogout={handleLogout} />
      </div>
    </div>
  );
};

export default ReportsPage;
