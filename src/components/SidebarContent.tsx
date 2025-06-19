
import { NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";
import { LayoutDashboard, Package, Users, Mail, ArrowRightLeft, Boxes, Globe, Cog } from "lucide-react";

const mainSections = [
  { to: "/dashboard", icon: LayoutDashboard, label: "Tableau de bord" },
  { to: "/users", icon: Users, label: "Ressources humaines" },
  { to: "/contacts", icon: Users, label: "Ventes" },
  { to: "/email-marketing", icon: Mail, label: "Marketing" },
  { to: "/currency-converter", icon: ArrowRightLeft, label: "Finance" },
  { to: "/inventory", icon: Boxes, label: "Supply chain" },
  { to: "/website", icon: Globe, label: "Site Web" },
];

export function SidebarContent() {
  return (
    <div className="flex h-full max-h-screen flex-col gap-2">
      <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6 transition-all duration-300 hover:bg-muted/30">
        <NavLink to="/" className="flex items-center gap-2 font-semibold group/logo">
          <Package className="h-6 w-6 transition-all duration-300 group-hover/logo:scale-110 group-hover/logo:rotate-12" />
          <span className="opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap overflow-hidden group-hover:text-primary">Coodle</span>
        </NavLink>
      </div>
      <div className="flex-1 overflow-hidden">
        <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
          {mainSections.map((section) => (
            <NavLink
              key={section.to}
              to={section.to}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all duration-300 hover:text-primary hover:bg-muted/50 hover:scale-105 hover:shadow-sm group/item",
                  isActive && "bg-muted text-primary shadow-sm"
                )
              }
            >
              <section.icon className="h-4 w-4 transition-all duration-300 group-hover/item:scale-110 flex-shrink-0" />
              <span className="opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap overflow-hidden group-hover/item:translate-x-1">{section.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>
      <div className="mt-auto border-t transition-all duration-300 hover:bg-muted/30">
        <nav className="grid items-start px-2 py-4 text-sm font-medium lg:px-4">
          <NavLink
            to="/settings"
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all duration-300 hover:text-primary hover:bg-muted/50 hover:scale-105 hover:shadow-sm group/settings",
                isActive && "bg-muted text-primary shadow-sm"
              )
            }
          >
            <Cog className="h-4 w-4 transition-all duration-300 group-hover/settings:scale-110 group-hover/settings:rotate-90 flex-shrink-0" />
            <span className="opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap overflow-hidden group-hover/settings:translate-x-1">Paramètres</span>
          </NavLink>
        </nav>
      </div>
    </div>
  );
}
