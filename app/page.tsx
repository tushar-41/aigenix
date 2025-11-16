import AppSidebar from "@/components/app-sidebar";
import { SidebarTrigger } from "@/components/ui/sidebar";

export default function Home() {
  return (
    <div className="flex bg-zinc-50 font-sans dark:bg-black">
      <AppSidebar />
      <SidebarTrigger />
    </div>
  );
}
