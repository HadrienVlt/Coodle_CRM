
import { SidebarContent } from "./SidebarContent";

export function Sidebar() {
  return (
    <div className="hidden lg:block fixed top-0 left-0 z-10 h-screen w-[220px] xl:w-[280px] border-r bg-muted/40 transition-all duration-300 hover:bg-muted/60 hover:shadow-lg">
      <SidebarContent />
    </div>
  );
}
