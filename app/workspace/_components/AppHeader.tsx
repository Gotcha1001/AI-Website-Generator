import { SidebarTrigger } from "@/components/ui/sidebar";
import { UserButton } from "@clerk/nextjs";
import React from "react";

function AppHeader() {
  return (
    <div className="flex justify-between items-center p-4 shadow">
      <SidebarTrigger className="text-indigo-500" />
      <UserButton />
    </div>
  );
}

export default AppHeader;
