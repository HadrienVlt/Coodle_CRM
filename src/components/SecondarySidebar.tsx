
import { NavLink, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { 
  Users, 
  Clock, 
  File, 
  FileText, 
  Mail, 
  MessageSquare, 
  Megaphone,
  ArrowRightLeft,
  BookText,
  Receipt,
  Sheet as SheetIcon,
  PenLine,
  Boxes,
  ShoppingCart,
  Wrench,
  Factory,
  Workflow,
  ShieldCheck,
  Globe,
  Store,
  MessagesSquare,
  Newspaper,
  GraduationCap,
  Cog
} from "lucide-react";
import { useState, useEffect } from "react";

const menuSections = {
  'ressources-humaines': [
    { to: '/users', icon: Users, label: 'Utilisateurs' },
    { to: '/time-tracking', icon: Clock, label: 'Saisie de temps' },
    { to: '/documents', icon: File, label: 'Gestion documentaire' },
    { to: '/payroll', icon: FileText, label: 'Paie' }
  ],
  'ventes': [
    { to: '/contacts', icon: Users, label: 'Contacts' }
  ],
  'marketing': [
    { to: '/email-marketing', icon: Mail, label: 'E-mail marketing' },
    { to: '/sms-marketing', icon: MessageSquare, label: 'SMS marketing' },
    { to: '/campaigns', icon: Megaphone, label: 'Campagnes' }
  ],
  'finance': [
    { to: '/currency-converter', icon: ArrowRightLeft, label: 'Convertisseur de monnaie' },
    { to: '/accounting', icon: BookText, label: 'Comptabilité' },
    { to: '/invoicing', icon: Receipt, label: 'Facturation' },
    { to: '/expense-reports', icon: FileText, label: 'Notes de frais' },
    { to: '/spreadsheet', icon: SheetIcon, label: 'Feuille de Calcul' },
    { to: '/signature', icon: PenLine, label: 'Signature' }
  ],
  'supply-chain': [
    { to: '/inventory', icon: Boxes, label: 'Inventaires' },
    { to: '/purchases', icon: ShoppingCart, label: 'Achats' },
    { to: '/maintenance', icon: Wrench, label: 'Maintenance' },
    { to: '/manufacturing', icon: Factory, label: 'Fabrication' },
    { to: '/plm', icon: Workflow, label: 'GCVP' },
    { to: '/quality', icon: ShieldCheck, label: 'Qualité' }
  ],
  'site-web': [
    { to: '/website', icon: Globe, label: 'Web site' },
    { to: '/ecommerce', icon: Store, label: 'E-commerce' },
    { to: '/forum', icon: MessagesSquare, label: 'Forum' },
    { to: '/blog', icon: Newspaper, label: 'Blog' },
    { to: '/elearning', icon: GraduationCap, label: 'E-learning' }
  ]
};

function getCurrentSection(pathname: string) {
  if (['/users', '/time-tracking', '/documents', '/payroll'].includes(pathname)) {
    return 'ressources-humaines';
  }
  if (['/contacts'].includes(pathname)) {
    return 'ventes';
  }
  if (['/email-marketing', '/sms-marketing', '/campaigns'].includes(pathname)) {
    return 'marketing';
  }
  if (['/currency-converter', '/accounting', '/invoicing', '/expense-reports', '/spreadsheet', '/signature'].includes(pathname)) {
    return 'finance';
  }
  if (['/inventory', '/purchases', '/maintenance', '/manufacturing', '/plm', '/quality'].includes(pathname)) {
    return 'supply-chain';
  }
  if (['/website', '/ecommerce', '/forum', '/blog', '/elearning'].includes(pathname)) {
    return 'site-web';
  }
  return null;
}

export function SecondarySidebar() {
  const location = useLocation();
  const currentSection = getCurrentSection(location.pathname);
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    setIsVisible(!!currentSection);
  }, [currentSection]);

  if (!currentSection || !isVisible) {
    return null;
  }

  const sectionItems = menuSections[currentSection as keyof typeof menuSections];

  return (
    <div 
      className="fixed top-0 left-[60px] z-40 h-screen w-[200px] border-r bg-background shadow-lg transition-all duration-300 hover:shadow-xl group"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      <div className="flex h-full max-h-screen flex-col gap-2">
        <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6 transition-all duration-300 hover:bg-muted/30">
          <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wider transition-all duration-300 hover:text-primary hover:scale-105">
            {currentSection.replace('-', ' ')}
          </span>
        </div>
        <div className="flex-1 overflow-hidden">
          <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
            {sectionItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all duration-300 hover:text-primary hover:bg-muted/50 hover:scale-105 hover:shadow-sm hover:translate-x-1 group/item",
                    isActive && "bg-muted text-primary shadow-sm scale-105"
                  )
                }
              >
                <item.icon className="h-4 w-4 transition-all duration-300 group-hover/item:scale-110 group-hover/item:rotate-6 flex-shrink-0" />
                <span className="transition-all duration-300 group-hover/item:font-medium">{item.label}</span>
              </NavLink>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
}
