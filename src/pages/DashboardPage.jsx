import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";
import RightPanel from "../components/layout/RightPanel";
import DashboardMain from "../components/dashboard/DashboardMain";

export default function DashboardPage() {
  return (
    <div className="flex h-screen w-full bg-gradient-dark">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Topbar />
        <DashboardMain />
      </div>

      <RightPanel />
    </div>
  );
}
