
import { useEffect } from "react";
// import { useAuth } from "../auth/useAuth";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import AnalyticsContent from "@/components/AnalyticsContent";

const AnalyticsPage = () => {


  useEffect(() => {
    document.title = "Dashboard | ACMS";
  }, []);

  return (
    <div className="flex h-screen">
      <Sidebar/>
      <div className="flex flex-col flex-1 bg-gray-100">
        <Header />
        <AnalyticsContent/>
      </div>
    </div>
  );
};

export default AnalyticsPage;
