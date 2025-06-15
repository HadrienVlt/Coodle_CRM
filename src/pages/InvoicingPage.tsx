import * as React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FilePlus, MoreHorizontal, FilePen, Trash2, Filter } from "lucide-react";
import type { Invoice } from "@/types";
import { useToast } from "@/components/ui/use-toast";
import { v4 as uuidv4 } from 'uuid';

const initialInvoices: Invoice[] = [
  { id: '1', invoiceNumber: 'FACT-001', customer: 'Acme Inc.', date: '2025-06-01', dueDate: '2025-07-01', amount: 1200.00, status: 'Payée' },
  { id: '2', invoiceNumber: 'FACT-002', customer: 'Stark Industries', date: '2025-06-05', dueDate: '2025-07-05', amount: 2500.50, status: 'En attente' },
  { id: '3', invoiceNumber: 'FACT-003', customer: 'Wayne Enterprises', date: '2025-05-10', dueDate: '2025-06-10', amount: 800.00, status: 'En retard' },
];

const getStatusVariant = (status: Invoice['status']): "default" | "secondary" | "destructive" | "outline" => {
  switch (status) {
    case 'Payée':
      return 'default';
    case 'En attente':
      return 'secondary';
    case 'En retard':
      return 'destructive';
    case 'Brouillon':
      return 'outline';
    default:
      return 'secondary';
  }
};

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

  return (
    <div className="p-4 md:p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Facturation</h1>
          <p className="text-muted-foreground mt-2">Gérez vos factures ici.</p>
        </div>
        <div className="flex items-center gap-2">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline">
                <Filter className="mr-2 h-4 w-4" />
                Filtrer
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80">
              <div className="grid gap-4">
                <div className="space-y-2">
                  <h4 className="font-medium leading-none">Filtres</h4>
                  <p className="text-sm text-muted-foreground">
                    Affinez votre recherche de factures.
                  </p>
                </div>
                <div className="grid gap-2">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="customer-filter" className="text-right">Client</Label>
                    <Input
                      id="customer-filter"
                      placeholder="Nom du client..."
                      value={filters.customer}
                      onChange={(e) => setFilters(prev => ({ ...prev, customer: e.target.value }))}
                      className="col-span-3"
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="status-filter" className="text-right">Statut</Label>
                    <Select
                      value={filters.status}
                      onValueChange={(value) => setFilters(prev => ({ ...prev, status: value === 'all' ? '' : value }))}
                    >
                      <SelectTrigger id="status-filter" className="col-span-3">
                        <SelectValue placeholder="Tous" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Tous</SelectItem>
                        <SelectItem value="Payée">Payée</SelectItem>
                        <SelectItem value="En attente">En attente</SelectItem>
                        <SelectItem value="En retard">En retard</SelectItem>
                        <SelectItem value="Brouillon">Brouillon</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </PopoverContent>
          </Popover>
          <Button onClick={handleCreateClick}>
            <FilePlus className="mr-2 h-4 w-4" />
            Créer une facture
          </Button>
        </div>
      </div>
      
      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Numéro</TableHead>
              <TableHead>Client</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Échéance</TableHead>
              <TableHead className="text-right">Montant</TableHead>
              <TableHead>Statut</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredInvoices.map((invoice) => (
              <TableRow key={invoice.id}>
                <TableCell className="font-medium">{invoice.invoiceNumber}</TableCell>
                <TableCell>{invoice.customer}</TableCell>
                <TableCell>{invoice.date}</TableCell>
                <TableCell>{invoice.dueDate}</TableCell>
                <TableCell className="text-right">
                  {invoice.amount.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
                </TableCell>
                <TableCell>
                  <Badge variant={getStatusVariant(invoice.status)}>{invoice.status}</Badge>
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0">
                        <span className="sr-only">Ouvrir le menu</span>
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuItem onClick={() => handleEditClick(invoice)}>
                        <FilePen className="mr-2 h-4 w-4" />
                        Modifier
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        className="text-red-600 focus:text-red-600"
                        onClick={() => handleDeleteClick(invoice)}
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Supprimer
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <InvoiceFormDialog
        isOpen={isFormOpen}
        setIsOpen={setIsFormOpen}
        invoice={selectedInvoice}
        onSave={(invoiceData) => {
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
        }}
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

interface InvoiceFormDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  invoice: Invoice | null;
  onSave: (invoice: Invoice) => void;
}

function InvoiceFormDialog({ isOpen, setIsOpen, invoice, onSave }: InvoiceFormDialogProps) {
  const [formData, setFormData] = React.useState<Partial<Invoice>>({});

  React.useEffect(() => {
    if (isOpen) {
      setFormData(invoice || {
        customer: '',
        amount: 0,
        date: new Date().toISOString().split('T')[0],
        dueDate: '',
        status: 'Brouillon',
      });
    }
  }, [isOpen, invoice]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: name === 'amount' ? parseFloat(value) : value }));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData as Invoice);
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>{invoice ? "Modifier la facture" : "Créer une facture"}</DialogTitle>
            <DialogDescription>
              Remplissez les détails de la facture ci-dessous.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="customer" className="text-right">Client</Label>
              <Input id="customer" name="customer" value={formData.customer || ''} onChange={handleChange} className="col-span-3" required />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="amount" className="text-right">Montant</Label>
              <Input id="amount" name="amount" type="number" value={formData.amount || ''} onChange={handleChange} className="col-span-3" required />
            </div>
             <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="date" className="text-right">Date</Label>
              <Input id="date" name="date" type="date" value={formData.date || ''} onChange={handleChange} className="col-span-3" required />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="dueDate" className="text-right">Échéance</Label>
              <Input id="dueDate" name="dueDate" type="date" value={formData.dueDate || ''} onChange={handleChange} className="col-span-3" required />
            </div>
             <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="status" className="text-right">Statut</Label>
               <select id="status" name="status" value={formData.status || 'Brouillon'} onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value as Invoice['status'] }))} className="col-span-3 flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                <option>Brouillon</option>
                <option>En attente</option>
                <option>Payée</option>
                <option>En retard</option>
              </select>
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="secondary">Annuler</Button>
            </DialogClose>
            <Button type="submit">Enregistrer</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
