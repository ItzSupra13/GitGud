import { SidebarProvider } from "@/components/ui/sidebar";
import AppSidebar from '@/components/web/AppSidebar';
import Topbar from "@/components/web/Topbar";

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="flex h-screen w-full">
        <AppSidebar />

        <div className="flex min-w-0 flex-1 flex-col">
          <Topbar />
          <main className="flex-1 overflow-y-auto px-4 pt-7 pb-4">
            <div
              className="
                h-full
                rounded-2xl
                border border-zinc-200
                bg-slate-50
                p-6
              "
            >
              {children}
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
