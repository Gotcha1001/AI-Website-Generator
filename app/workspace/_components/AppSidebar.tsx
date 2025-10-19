"use client";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
} from "@/components/ui/sidebar";
import { Skeleton } from "@/components/ui/skeleton";
import { UserDetailContext } from "@/context/UserDetailContext";
import { useAuth, UserButton } from "@clerk/nextjs";

import axios from "axios";
import Image from "next/image";
import Link from "next/link";
import { useContext, useEffect, useState } from "react";

export function AppSidebar() {
  const [projectList, setProjectList] = useState([]);

  const { userDetail, setUserDetail } = useContext(UserDetailContext);
  const [loading, setLoading] = useState(false);
  const { has } = useAuth();

  useEffect(() => {
    GetProjectsList();
  }, []);

  const hasUnlimited = has && has({ plan: "unlimited" });

  const GetProjectsList = async () => {
    setLoading(true);
    const result = await axios.get("/api/get-all-projects");
    console.log("RESULT:", result.data);
    setProjectList(result.data);
    setLoading(false);
  };

  return (
    <Sidebar>
      <SidebarHeader className="p-5">
        <div className="flex items-center gap-2 justify-center">
          <Link href={"/"}>
            <Image
              src={"/1.jpg"}
              alt="Logo"
              height={300}
              width={300}
              className="rounded-lg"
            />
          </Link>
        </div>
        <Link href={"/workspace"} className="mt-5 w-full">
          <Button variant={"band"} className="w-full">
            + Add New Project
          </Button>
        </Link>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarGroup>
          <SidebarGroupLabel>Projects</SidebarGroupLabel>
          {!loading && projectList.length == 0 && (
            <h2 className="text-sm px-2 text-gray-500">No Project Found</h2>
          )}
          <div>
            {!loading && projectList.length > 0
              ? projectList.map((project: any, index) => (
                  <Link
                    href={`/playground/${project.projectId}?frameId=${project.frameId}`}
                    key={index}
                  >
                    <div className="my-2 rounded-lg bg-indigo-700 hover:bg-purple-800 p-2 cursor-pointer hover:scale-105 transition-all ease-in-out">
                      <h2 className="line-clamp-1 p-1">
                        {project.chats[0].chatMessage[0]?.content}
                      </h2>
                    </div>
                  </Link>
                ))
              : [1, 2, 3, 4, 5].map((_, index) => (
                  <Skeleton
                    key={index}
                    className="w-full rounded-lg h-10 mt-2 gradient-background2 p-5"
                  />
                ))}
          </div>
        </SidebarGroup>
        <SidebarGroup />
      </SidebarContent>
      <SidebarFooter className="p-2">
        {!hasUnlimited && (
          <div className="p-3 border rounded-xl space-y-3 bg-secondary">
            <h2 className="flex justify-between items-center">
              Remaining Credits
              <span className="font-bold">{userDetail?.credits}</span>
            </h2>
            <Progress value={(userDetail?.credits / 2) * 100} />
            <Link href={"/workspace/pricing"}>
              <Button variant={"work1"} className="w-full">
                Upgrade to Unlimited
              </Button>
            </Link>
          </div>
        )}
        <div className="p-4 bg-gray-100 flex items-center gap-2">
          <UserButton />
          <Button variant={"ghost"}>Settings</Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
