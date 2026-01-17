"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
  SidebarGroupContent,
} from "@/components/ui/sidebar";
import { LayoutDashboard, CreditCard, MessageCircleQuestionMark, Plus } from "lucide-react";
import { Separator } from "../ui/separator";

const items = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Q&A",
    href: "/qa",
    icon: MessageCircleQuestionMark,
  },
  {
    title: "Billing",
    href: "/billing",
    icon: CreditCard,
  },
  {
    title: "Create Project",
    href: "/create",
    icon: Plus,
  },
]
const projects = [
  { name: "Project One", },
  { name: "Project Two", },
];

export default function AppSidebar() {
  return (
    <Sidebar variant="floating" collapsible="icon" className="group border-r bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60 [--sidebar-width-icon:3rem]">
      <SidebarHeader className="flex items-center justify-center px-4 py-3">
        <Link href={'/'}>
          <Image
            src="/gitgud.svg"
            alt="GitGud"
            width={125}
            height={125}
            className="block group-data-[state=collapsed]:hidden"
          />
          <Image
            src="/gitgud-logo.svg"
            alt="GitGud Icon"
            width={50}
            height={50}
            className="hidden group-data-[state=collapsed]:block"
          />
        </Link>
      </SidebarHeader>
      <div className="px-3">
        <Separator />
      </div>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild className="h-11 text-base gap-3">
                    <Link href={item.href}>
                      <item.icon className="h-5 w-5 shrink-0" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
          <div className="px-3 mt-2">
            <Separator />
          </div>
        </SidebarGroup>
        <SidebarGroup>
          {/* Section label (hidden when collapsed) */}
          <SidebarContent>
            <div className="px-4 pb-2 text-xs font-medium text-muted-foreground group-data-[state=collapsed]:hidden">
              Your Projects
            </div>
          </SidebarContent>

          <SidebarGroupContent>
            <SidebarMenu>
              {projects.map((project) => (
                <SidebarMenuItem key={project.name}>
                  <SidebarMenuButton
                    asChild
                    className="
                h-10
                gap-3
                text-sm
                text-muted-foreground
                hover:text-foreground
              "
                  >
                    <Link href={'/'}>
                      {/* Dot indicator (replaces text when collapsed) */}
                      <span
                        className="
    flex h-5 w-5 items-center justify-center
    rounded bg-orange-400
    text-xs font-medium text-white
    group-data-[state=collapsed]:mx-auto
  "
                      >
                        {project.name[0]}
                      </span>
                      <span className="truncate group-data-[state=collapsed]:hidden">
                        {project.name}
                      </span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}