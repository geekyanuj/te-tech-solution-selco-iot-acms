import { useAuth } from "../auth/useAuth";
import { useNavigate } from "react-router-dom";

const ManagerDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();       // clear session
    navigate("/");   // redirect to login page
  };

  return (
    <div>
      <h1>Welcome, {user?.name}</h1>
      <p>Your role: {user?.role}</p>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
};

export default ManagerDashboard;
