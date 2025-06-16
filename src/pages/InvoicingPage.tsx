
import React from "react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { FilePlus } from "lucide-react";
import type { Invoice } from "@/types";
import { useToast } from "@/components/ui/use-toast";
import { v4 as uuidv4 } from 'uuid';
import { InvoiceFilters } from "@/components/invoicing/InvoiceFilters";
import { InvoiceTable } from "@/components/invoicing/InvoiceTable";
import { InvoiceFormDialog } from "@/components/invoicing/InvoiceFormDialog";

const initialInvoices: Invoice[] = [
  { id: '1', invoiceNumber: 'FACT-001', customer: 'Acme Inc.', date: '2025-06-01', dueDate: '2025-07-01', amount: 1200.00, status: 'Payée' },
  { id: '2', invoiceNumber: 'FACT-002', customer: 'Stark Industries', date: '2025-06-05', dueDate: '2025-07-05', amount: 2500.50, status: 'En attente' },
  { id: '3', invoiceNumber: 'FACT-003', customer: 'Wayne Enterprises', date: '2025-05-10', dueDate: '2025-06-10', amount: 800.00, status: 'En retard' },
];

export default function InvoicingPage() {
  const { toast } = useToast();
  const [invoices, setInvoices] = React.useState<Invoice[]>(initialInvoices);
  const [isFormOpen, setIsFormOpen] = React.useState(false);
  const [isAlertOpen, setIsAlertOpen] = React.useState(false);
  const [selectedInvoice, setSelectedInvoice] = React.useState<Invoice | null>(null);
  const [invoiceToDelete, setInvoiceToDelete] = React.useState<Invoice | null>(null);
  const [filters, setFilters] = React.useState({ customer: '', status: '' });
  
  const handleCreateClick = () => {
    setSelectedInvoice(null);
    setIsFormOpen(true);
  };

  const handleEditClick = (invoice: Invoice) => {
    setSelectedInvoice(invoice);
    setIsFormOpen(true);
  };

  const handleDeleteClick = (invoice: Invoice) => {
    setInvoiceToDelete(invoice);
    setIsAlertOpen(true);
  };

  const confirmDelete = () => {
    if (invoiceToDelete) {
      setInvoices(invoices.filter(inv => inv.id !== invoiceToDelete.id));
      toast({ title: "Succès", description: "Facture supprimée." });
      setInvoiceToDelete(null);
    }
  };

  const filteredInvoices = invoices.filter(invoice => {
    const customerMatch = !filters.customer || invoice.customer.toLowerCase().includes(filters.customer.toLowerCase());
    const statusMatch = !filters.status || invoice.status === filters.status;
    return customerMatch && statusMatch;
  });

  const handleSaveInvoice = (invoiceData: Invoice) => {
    if (selectedInvoice) {
      // Edit
      setInvoices(invoices.map(inv => inv.id === invoiceData.id ? invoiceData : inv));
      toast({ title: "Succès", description: "Facture modifiée." });
    } else {
      // Create
      const newInvoiceNumber = `FACT-${String(invoices.length + 1).padStart(3, '0')}`;
      setInvoices([...invoices, { ...invoiceData, id: uuidv4(), invoiceNumber: newInvoiceNumber }]);
      toast({ title: "Succès", description: "Facture créée." });
    }
  };

  return (
    <div className="p-4 md:p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Facturation</h1>
          <p className="text-muted-foreground mt-2">Gérez vos factures ici.</p>
        </div>
        <div className="flex items-center gap-2">
          <InvoiceFilters filters={filters} onFiltersChange={setFilters} />
          <Button onClick={handleCreateClick}>
            <FilePlus className="mr-2 h-4 w-4" />
            Créer une facture
          </Button>
        </div>
      </div>
      
      <InvoiceTable
        invoices={filteredInvoices}
        onEdit={handleEditClick}
        onDelete={handleDeleteClick}
      />

      <InvoiceFormDialog
        isOpen={isFormOpen}
        setIsOpen={setIsFormOpen}
        invoice={selectedInvoice}
        onSave={handleSaveInvoice}
      />
      
      <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Êtes-vous sûr ?</AlertDialogTitle>
            <AlertDialogDescription>
              Cette action est irréversible. La facture sera supprimée définitivement.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setInvoiceToDelete(null)}>Annuler</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete}>Supprimer</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
