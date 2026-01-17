"use client";

import { Search, Bell } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { UserButton } from "@clerk/nextjs";

export default function Topbar() {
  return (
    <header
      className="
        sticky top-4 z-20
        mx-4
        flex h-14 items-center gap-4
        rounded-xl
        border border-zinc-200
        bg-slate-50
        px-4
      "
    >
      {/* Sidebar toggle */}
      <SidebarTrigger className="text-slate-800 hover:text-zinc-900 hover:bg-slate-200" />

      {/* Search (fills available space) */}
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-800" />
        <Input
          type="search"
          placeholder="Search dashboard…"
          className="
            h-9 w-full
            pl-9
            text-lg text-zinc-800 border-none
            placeholder:text-zinc-500
          "
        />
      </div>
      {/* Right actions */}
      <div className="ml-auto flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          className="text-zinc-800 hover:text-zinc-900 hover:bg-slate-200"
        >
          <Bell className="h-4 w-4" />
        </Button>
        <UserButton
          appearance={{
            elements: {
              avatarBox: "w-8 h-8 rounded-full",
            },
          }}
        />
      </div>
    </header>
  );
}
