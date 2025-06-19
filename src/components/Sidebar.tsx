
import { SidebarContent } from "./SidebarContent";

export function Sidebar() {
  return (
    <div className="hidden lg:block fixed top-0 left-0 z-10 h-screen w-[60px] xl:w-[60px] border-r bg-muted/40 transition-all duration-300 hover:w-[220px] xl:hover:w-[280px] hover:bg-muted/60 hover:shadow-lg group">
      <SidebarContent />
    </div>
  );
}
