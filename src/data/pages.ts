
export type Page = {
  name: string;
  path: string;
  keywords: string[];
  description: string;
};

export const pages: Page[] = [
  { name: "Dashboard", path: "/dashboard", keywords: ["accueil", "principal", "tableau de bord"], description: "Vue d'ensemble de votre activité." },
  { name: "Contacts", path: "/contacts", keywords: ["clients", "prospects", "carnet d'adresses"], description: "Gérez vos contacts et clients." },
  { name: "Suivi du temps", path: "/time-tracking", keywords: ["feuilles de temps", "horaires"], description: "Suivez le temps de travail de vos employés." },
  { name: "Documents", path: "/documents", keywords: ["fichiers", "stockage"], description: "Gérez vos documents d'entreprise." },
  { name: "Paie", path: "/payroll", keywords: ["salaires", "bulletins"], description: "Gérez la paie de vos employés." },
  { name: "Utilisateurs", path: "/users", keywords: ["employés", "équipe", "membres"], description: "Gérez les utilisateurs de votre organisation." },
  { name: "Paramètres", path: "/settings", keywords: ["configuration", "options"], description: "Configurez les paramètres de l'application." },
  { name: "E-mail Marketing", path: "/email-marketing", keywords: ["newsletter", "campagnes email"], description: "Créez et envoyez des campagnes d'e-mails." },
  { name: "SMS Marketing", path: "/sms-marketing", keywords: ["campagnes sms", "messages texte"], description: "Créez et envoyez des campagnes SMS." },
  { name: "Campagnes", path: "/campaigns", keywords: ["marketing", "publicité"], description: "Gérez toutes vos campagnes marketing." },
  { name: "Convertisseur de devises", path: "/currency-converter", keywords: ["taux de change", "argent"], description: "Convertissez entre différentes devises." },
  { name: "Inventaires", path: "/inventory", keywords: ["stocks", "produits"], description: "Gérez vos niveaux de stock et vos produits." },
  { name: "Achats", path: "/purchases", keywords: ["fournisseurs", "commandes"], description: "Gérez vos processus d'achat." },
  { name: "Maintenance", path: "/maintenance", keywords: ["équipement", "réparations"], description: "Planifiez et suivez les opérations de maintenance." },
  { name: "Fabrication", path: "/manufacturing", keywords: ["production", "ordres de fabrication"], description: "Gérez vos processus de fabrication." },
  { name: "PLM", path: "/plm", keywords: ["cycle de vie produit", "gestion produit"], description: "Gérez le cycle de vie de vos produits." },
  { name: "Qualité", path: "/quality", keywords: ["contrôle qualité", "normes"], description: "Assurez la qualité de vos produits." },
  { name: "Site web", path: "/website", keywords: ["site internet", "vitrine"], description: "Gérez le contenu de votre site web." },
  { name: "E-commerce", path: "/ecommerce", keywords: ["boutique en ligne", "ventes en ligne"], description: "Gérez votre boutique en ligne." },
  { name: "Forum", path: "/forum", keywords: ["communauté", "discussions"], description: "Animez votre communauté avec un forum." },
  { name: "Blog", path: "/blog", keywords: ["articles", "publications"], description: "Publiez des articles sur votre blog." },
  { name: "E-learning", path: "/elearning", keywords: ["formations", "cours en ligne"], description: "Créez et gérez des cours en ligne." },
];
