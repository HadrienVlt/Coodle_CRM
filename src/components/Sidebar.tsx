
import { SidebarContent } from "./SidebarContent";

export function Sidebar() {
  return (
    <div className="hidden md:block fixed top-0 left-0 z-10 h-screen w-[220px] lg:w-[280px] border-r bg-muted/40">
      <SidebarContent />
    </div>
  );
}
