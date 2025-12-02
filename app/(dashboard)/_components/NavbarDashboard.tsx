import { SidebarTrigger } from "@/components/ui/sidebar";

const NavbarDashboard = () => {
  return (
    <div className="flex items-center justify-evenly h-10 w-full bg-black/20">
      <div>
        <SidebarTrigger />
      </div>
    </div>
  );
};

export default NavbarDashboard;
