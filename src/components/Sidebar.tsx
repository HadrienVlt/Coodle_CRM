
import { NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";
import { LayoutDashboard, Users, Package, Clock, File, FileText, Cog, Mail, MessageSquare, Megaphone, ArrowRightLeft, Boxes, Factory, ShieldCheck, ShoppingCart, Workflow, Wrench, Globe, Store, MessagesSquare, Newspaper, GraduationCap, BookText, Receipt, Sheet, PenLine } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function Sidebar() {
  return (
    <div className="hidden md:block fixed top-0 left-0 z-10 h-screen w-[220px] lg:w-[280px] border-r bg-muted/40">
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
              Tableau de bord
            </NavLink>

            <Accordion type="multiple" className="w-full">
              <AccordionItem value="ressources-humaines" className="border-b-0">
                <AccordionTrigger className="py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:no-underline">
                  Ressource humaine
                </AccordionTrigger>
                <AccordionContent>
                  <div className="flex flex-col gap-1 py-1">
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
                  </div>
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="ventes" className="border-b-0">
                <AccordionTrigger className="py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:no-underline">
                  Ventes
                </AccordionTrigger>
                <AccordionContent>
                  <div className="flex flex-col gap-1 py-1">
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
                  </div>
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="marketing" className="border-b-0">
                <AccordionTrigger className="py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:no-underline">
                  Marketing
                </AccordionTrigger>
                <AccordionContent>
                  <div className="flex flex-col gap-1 py-1">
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
                  </div>
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="finance" className="border-b-0">
                <AccordionTrigger className="py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:no-underline">
                  Finance
                </AccordionTrigger>
                <AccordionContent>
                  <div className="flex flex-col gap-1 py-1">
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
                    <NavLink
                      to="/accounting"
                      className={({ isActive }) =>
                        cn(
                          "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                          isActive && "bg-muted text-primary"
                        )
                      }
                    >
                      <BookText className="h-4 w-4" />
                      Comptabilité
                    </NavLink>
                    <NavLink
                      to="/invoicing"
                      className={({ isActive }) =>
                        cn(
                          "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                          isActive && "bg-muted text-primary"
                        )
                      }
                    >
                      <Receipt className="h-4 w-4" />
                      Facturation
                    </NavLink>
                    <NavLink
                      to="/expense-reports"
                      className={({ isActive }) =>
                        cn(
                          "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                          isActive && "bg-muted text-primary"
                        )
                      }
                    >
                      <FileText className="h-4 w-4" />
                      Notes de frais
                    </NavLink>
                    <NavLink
                      to="/spreadsheet"
                      className={({ isActive }) =>
                        cn(
                          "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                          isActive && "bg-muted text-primary"
                        )
                      }
                    >
                      <Sheet className="h-4 w-4" />
                      Feuille de Calcul
                    </NavLink>
                    <NavLink
                      to="/signature"
                      className={({ isActive }) =>
                        cn(
                          "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                          isActive && "bg-muted text-primary"
                        )
                      }
                    >
                      <PenLine className="h-4 w-4" />
                      Signature
                    </NavLink>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="supply-chain" className="border-b-0">
                <AccordionTrigger className="py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:no-underline">
                  Supply chain
                </AccordionTrigger>
                <AccordionContent>
                  <div className="flex flex-col gap-1 py-1">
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
                  </div>
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="site-web" className="border-b-0">
                <AccordionTrigger className="py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:no-underline">
                  Site Web
                </AccordionTrigger>
                <AccordionContent>
                  <div className="flex flex-col gap-1 py-1">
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
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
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
