
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import NotFound from "./pages/NotFound";
import Layout from "./components/Layout";
import DashboardPage from "./pages/DashboardPage";
import ContactsPage from "./pages/ContactsPage";
import TimeTrackingPage from "./pages/TimeTrackingPage";
import DocumentManagementPage from "./pages/DocumentManagementPage";
import PayrollPage from "./pages/PayrollPage";
import UsersPage from "./pages/UsersPage";
import SettingsPage from "./pages/SettingsPage";
import EmailMarketingPage from "./pages/EmailMarketingPage";
import SmsMarketingPage from "./pages/SmsMarketingPage";
import CampaignsPage from "./pages/CampaignsPage";
import CurrencyConverterPage from "./pages/CurrencyConverterPage";
import InventoryPage from "./pages/InventoryPage";
import PurchasesPage from "./pages/PurchasesPage";
import MaintenancePage from "./pages/MaintenancePage";
import ManufacturingPage from "./pages/ManufacturingPage";
import PLMPage from "./pages/PLMPage";
import QualityPage from "./pages/QualityPage";
import WebsitePage from "./pages/WebsitePage";
import EcommercePage from "./pages/EcommercePage";
import ForumPage from "./pages/ForumPage";
import BlogPage from "./pages/BlogPage";
import ElearningPage from "./pages/ElearningPage";
import SearchPage from "./pages/SearchPage";
import InvoicingPage from "./pages/InvoicingPage";
import AccountingPage from "./pages/AccountingPage";
import ExpenseReportsPage from "./pages/ExpenseReportsPage";
import SpreadsheetPage from "./pages/SpreadsheetPage";
import SignaturePage from "./pages/SignaturePage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/contacts" element={<ContactsPage />} />
            <Route path="/time-tracking" element={<TimeTrackingPage />} />
            <Route path="/documents" element={<DocumentManagementPage />} />
            <Route path="/payroll" element={<PayrollPage />} />
            <Route path="/users" element={<UsersPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/email-marketing" element={<EmailMarketingPage />} />
            <Route path="/sms-marketing" element={<SmsMarketingPage />} />
            <Route path="/campaigns" element={<CampaignsPage />} />
            <Route path="/currency-converter" element={<CurrencyConverterPage />} />
            <Route path="/accounting" element={<AccountingPage />} />
            <Route path="/invoicing" element={<InvoicingPage />} />
            <Route path="/expense-reports" element={<ExpenseReportsPage />} />
            <Route path="/spreadsheet" element={<SpreadsheetPage />} />
            <Route path="/signature" element={<SignaturePage />} />
            <Route path="/inventory" element={<InventoryPage />} />
            <Route path="/purchases" element={<PurchasesPage />} />
            <Route path="/maintenance" element={<MaintenancePage />} />
            <Route path="/manufacturing" element={<ManufacturingPage />} />
            <Route path="/plm" element={<PLMPage />} />
            <Route path="/quality" element={<QualityPage />} />
            <Route path="/website" element={<WebsitePage />} />
            <Route path="/ecommerce" element={<EcommercePage />} />
            <Route path="/forum" element={<ForumPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/elearning" element={<ElearningPage />} />
            <Route path="/search" element={<SearchPage />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
