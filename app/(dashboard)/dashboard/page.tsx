import AppSidebar from "@/components/app-sidebar";
import { SidebarTrigger } from "@/components/ui/sidebar";
import NavbarDashboard from "../_components/NavbarDashboard";
import AddContentArea from "../_components/AddContentArea";

const DashBoardPage = () => {
  return (
    <div className="flex ">
      <AppSidebar />
      <NavbarDashboard />
      <AddContentArea />
    </div>
  );
};

export default DashBoardPage;
