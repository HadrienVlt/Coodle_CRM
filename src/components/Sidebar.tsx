
import { NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";
import { LayoutDashboard, Users, Package, Clock, File, FileText, Cog, Mail, MessageSquare, Megaphone, ArrowRightLeft, Boxes, Factory, ShieldCheck, ShoppingCart, Workflow, Wrench, Globe, Store, MessagesSquare, Newspaper, GraduationCap } from "lucide-react";

export function Sidebar() {
  return (
    <div className="hidden h-full border-r bg-muted/40 md:block">
      <div className="flex h-full max-h-screen flex-col gap-2">
        <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
          <NavLink to="/" className="flex items-center gap-2 font-semibold">
            <Package className="h-6 w-6" />
            <span className="">Coodle</span>
          </NavLink>
        </div>
        <div className="flex-1 overflow-auto">
          <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                  isActive && "bg-muted text-primary"
                )
              }
            >
              <LayoutDashboard className="h-4 w-4" />
              Dashboard
            </NavLink>

            <h3 className="mt-4 px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Ressource humaine
            </h3>
            <NavLink
              to="/users"
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                  isActive && "bg-muted text-primary"
                )
              }
            >
              <Users className="h-4 w-4" />
              Utilisateurs
            </NavLink>
            <NavLink
              to="/time-tracking"
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                  isActive && "bg-muted text-primary"
                )
              }
            >
              <Clock className="h-4 w-4" />
              Saisie de temps
            </NavLink>
            <NavLink
              to="/documents"
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                  isActive && "bg-muted text-primary"
                )
              }
            >
              <File className="h-4 w-4" />
              Gestion documentaire
            </NavLink>
            <NavLink
              to="/payroll"
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                  isActive && "bg-muted text-primary"
                )
              }
            >
              <FileText className="h-4 w-4" />
              Paie
            </NavLink>
            
            <h3 className="mt-4 px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Ventes
            </h3>
            <NavLink
              to="/contacts"
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                  isActive && "bg-muted text-primary"
                )
              }
            >
              <Users className="h-4 w-4" />
              Contacts
            </NavLink>

            <h3 className="mt-4 px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Marketing
            </h3>
            <NavLink
              to="/email-marketing"
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                  isActive && "bg-muted text-primary"
                )
              }
            >
              <Mail className="h-4 w-4" />
              E-mail marketing
            </NavLink>
            <NavLink
              to="/sms-marketing"
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                  isActive && "bg-muted text-primary"
                )
              }
            >
              <MessageSquare className="h-4 w-4" />
              SMS marketing
            </NavLink>
            <NavLink
              to="/campaigns"
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                  isActive && "bg-muted text-primary"
                )
              }
            >
              <Megaphone className="h-4 w-4" />
              Campagnes
            </NavLink>
            
            <h3 className="mt-4 px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Finance
            </h3>
            <NavLink
              to="/currency-converter"
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                  isActive && "bg-muted text-primary"
                )
              }
            >
              <ArrowRightLeft className="h-4 w-4" />
              Convertisseur de monnaie
            </NavLink>

            <h3 className="mt-4 px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Supply chain
            </h3>
            <NavLink
              to="/inventory"
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                  isActive && "bg-muted text-primary"
                )
              }
            >
              <Boxes className="h-4 w-4" />
              Inventaires
            </NavLink>
            <NavLink
              to="/purchases"
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                  isActive && "bg-muted text-primary"
                )
              }
            >
              <ShoppingCart className="h-4 w-4" />
              Achats
            </NavLink>
            <NavLink
              to="/maintenance"
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                  isActive && "bg-muted text-primary"
                )
              }
            >
              <Wrench className="h-4 w-4" />
              Maintenance
            </NavLink>
            <NavLink
              to="/manufacturing"
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                  isActive && "bg-muted text-primary"
                )
              }
            >
              <Factory className="h-4 w-4" />
              Fabrication
            </NavLink>
            <NavLink
              to="/plm"
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                  isActive && "bg-muted text-primary"
                )
              }
            >
              <Workflow className="h-4 w-4" />
              GCVP
            </NavLink>
            <NavLink
              to="/quality"
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                  isActive && "bg-muted text-primary"
                )
              }
            >
              <ShieldCheck className="h-4 w-4" />
              Qualité
            </NavLink>


            <h3 className="mt-4 px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Site Web
            </h3>
            <NavLink
              to="/website"
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                  isActive && "bg-muted text-primary"
                )
              }
            >
              <Globe className="h-4 w-4" />
              Web site
            </NavLink>
            <NavLink
              to="/ecommerce"
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                  isActive && "bg-muted text-primary"
                )
              }
            >
              <Store className="h-4 w-4" />
              E-commerce
            </NavLink>
            <NavLink
              to="/forum"
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                  isActive && "bg-muted text-primary"
                )
              }
            >
              <MessagesSquare className="h-4 w-4" />
              Forum
            </NavLink>
            <NavLink
              to="/blog"
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                  isActive && "bg-muted text-primary"
                )
              }
            >
              <Newspaper className="h-4 w-4" />
              Blog
            </NavLink>
            <NavLink
              to="/elearning"
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                  isActive && "bg-muted text-primary"
                )
              }
            >
              <GraduationCap className="h-4 w-4" />
              E-learning
            </NavLink>
          </nav>
        </div>
        <div className="mt-auto border-t">
          <nav className="grid items-start px-2 py-4 text-sm font-medium lg:px-4">
            <NavLink
              to="/settings"
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                  isActive && "bg-muted text-primary"
                )
              }
            >
              <Cog className="h-4 w-4" />
              Paramètres
            </NavLink>
          </nav>
        </div>
      </div>
    </div>
  );
}
