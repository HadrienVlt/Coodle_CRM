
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
            <Route path="/inventory" element={<InventoryPage />} />
            <Route path="/purchases" element={<PurchasesPage />} />
            <Route path="/maintenance" element={<MaintenancePage />} />
            <Route path="/manufacturing" element={<ManufacturingPage />} />
            <Route path="/plm" element={<PLMPage />} />
            <Route path="/quality" element={<QualityPage />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
