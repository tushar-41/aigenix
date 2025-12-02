import { SidebarProvider } from "@/components/ui/sidebar";
import React, { ReactNode } from "react";

const DashboardLayout = ({ children }: any) => {
  return (
    <div>
      <SidebarProvider>{children}</SidebarProvider>
    </div>
  );
};

export default DashboardLayout;
