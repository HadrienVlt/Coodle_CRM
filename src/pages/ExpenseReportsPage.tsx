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
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { FilePlus, MoreHorizontal, FilePen, Trash2, Filter } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { v4 as uuidv4 } from 'uuid';

export type ExpenseReport = {
  id: string;
  employeeName: string;
  date: string;
  description: string;
  amount: number;
  status: "Approuvée" | "En attente" | "Rejetée" | "Brouillon";
};

const initialExpenseReports: ExpenseReport[] = [
  { id: '1', employeeName: 'Alice Martin', date: '2025-06-10', description: 'Déjeuner client', amount: 45.50, status: 'Approuvée' },
  { id: '2', employeeName: 'Bob Dupont', date: '2025-06-12', description: 'Fournitures de bureau', amount: 120.00, status: 'En attente' },
  { id: '3', employeeName: 'Alice Martin', date: '2025-06-14', description: 'Billet de train', amount: 89.90, status: 'Rejetée' },
];

const getStatusVariant = (status: ExpenseReport['status']): "default" | "secondary" | "destructive" | "outline" => {
  switch (status) {
    case 'Approuvée':
      return 'default';
    case 'En attente':
      return 'secondary';
    case 'Rejetée':
      return 'destructive';
    case 'Brouillon':
      return 'outline';
    default:
      return 'secondary';
  }
};

export default function ExpenseReportsPage() {
  const { toast } = useToast();
  const [expenseReports, setExpenseReports] = React.useState<ExpenseReport[]>(initialExpenseReports);
  const [isFormOpen, setIsFormOpen] = React.useState(false);
  const [isAlertOpen, setIsAlertOpen] = React.useState(false);
  const [selectedExpenseReport, setSelectedExpenseReport] = React.useState<ExpenseReport | null>(null);
  const [expenseReportToDelete, setExpenseReportToDelete] = React.useState<ExpenseReport | null>(null);

  const [isFilterOpen, setIsFilterOpen] = React.useState(false);
  const [filters, setFilters] = React.useState<{ employeeName: string, status: ExpenseReport['status'] | '' }>({ employeeName: '', status: '' });
  const [tempFilters, setTempFilters] = React.useState(filters);

  React.useEffect(() => {
    if (isFilterOpen) {
      setTempFilters(filters);
    }
  }, [isFilterOpen, filters]);

  const handleApplyFilters = () => {
    setFilters(tempFilters);
    setIsFilterOpen(false);
  };

  const handleResetFilters = () => {
    const reset = { employeeName: '', status: '' as ExpenseReport['status'] | '' };
    setFilters(reset);
    setTempFilters(reset);
    setIsFilterOpen(false);
  };

  const filteredExpenseReports = React.useMemo(() => {
    return expenseReports.filter(report => {
      const employeeMatch = filters.employeeName ? report.employeeName.toLowerCase().includes(filters.employeeName.toLowerCase()) : true;
      const statusMatch = filters.status ? report.status === filters.status : true;
      return employeeMatch && statusMatch;
    });
  }, [expenseReports, filters]);

  const handleCreateClick = () => {
    setSelectedExpenseReport(null);
    setIsFormOpen(true);
  };

  const handleEditClick = (report: ExpenseReport) => {
    setSelectedExpenseReport(report);
    setIsFormOpen(true);
  };

  const handleDeleteClick = (report: ExpenseReport) => {
    setExpenseReportToDelete(report);
    setIsAlertOpen(true);
  };

  const confirmDelete = () => {
    if (expenseReportToDelete) {
      setExpenseReports(expenseReports.filter(rep => rep.id !== expenseReportToDelete.id));
      toast({ title: "Succès", description: "Note de frais supprimée." });
      setExpenseReportToDelete(null);
    }
  };

  return (
    <div className="p-4 md:p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Notes de frais</h1>
          <p className="text-muted-foreground mt-2">Gérez vos notes de frais ici.</p>
        </div>
        <div className="flex items-center gap-2">
          <Sheet open={isFilterOpen} onOpenChange={setIsFilterOpen}>
            <SheetTrigger asChild>
              <Button variant="outline">
                <Filter className="mr-2 h-4 w-4" />
                Filtres
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Filtrer les notes de frais</SheetTitle>
                <SheetDescription>
                  Affinez votre recherche à l'aide des filtres ci-dessous.
                </SheetDescription>
              </SheetHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="filter-employeeName" className="text-right">Employé</Label>
                  <Input
                    id="filter-employeeName"
                    value={tempFilters.employeeName}
                    onChange={(e) => setTempFilters(prev => ({ ...prev, employeeName: e.target.value }))}
                    className="col-span-3"
                    placeholder="Rechercher par nom..."
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="filter-status" className="text-right">Statut</Label>
                   <Select
                    value={tempFilters.status || 'all'}
                    onValueChange={(value) => setTempFilters(prev => ({ ...prev, status: value === 'all' ? '' : value as ExpenseReport['status'] }))}
                  >
                    <SelectTrigger className="col-span-3">
                      <SelectValue placeholder="Sélectionner un statut" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tous les statuts</SelectItem>
                      <SelectItem value="Brouillon">Brouillon</SelectItem>
                      <SelectItem value="En attente">En attente</SelectItem>
                      <SelectItem value="Approuvée">Approuvée</SelectItem>
                      <SelectItem value="Rejetée">Rejetée</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <SheetFooter>
                <Button variant="outline" onClick={handleResetFilters}>
                  Réinitialiser
                </Button>
                <Button onClick={handleApplyFilters}>Appliquer</Button>
              </SheetFooter>
            </SheetContent>
          </Sheet>
          <Button onClick={handleCreateClick}>
            <FilePlus className="mr-2 h-4 w-4" />
            Créer une note de frais
          </Button>
        </div>
      </div>
      
      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Employé</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Description</TableHead>
              <TableHead className="text-right">Montant</TableHead>
              <TableHead>Statut</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredExpenseReports.map((report) => (
              <TableRow key={report.id}>
                <TableCell className="font-medium">{report.employeeName}</TableCell>
                <TableCell>{report.date}</TableCell>
                <TableCell>{report.description}</TableCell>
                <TableCell className="text-right">
                  {report.amount.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
                </TableCell>
                <TableCell>
                  <Badge variant={getStatusVariant(report.status)}>{report.status}</Badge>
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
                      <DropdownMenuItem onClick={() => handleEditClick(report)}>
                        <FilePen className="mr-2 h-4 w-4" />
                        Modifier
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        className="text-red-600 focus:text-red-600"
                        onClick={() => handleDeleteClick(report)}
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

      <ExpenseReportFormDialog
        isOpen={isFormOpen}
        setIsOpen={setIsFormOpen}
        expenseReport={selectedExpenseReport}
        onSave={(reportData) => {
          if (selectedExpenseReport) {
            // Edit
            setExpenseReports(expenseReports.map(rep => rep.id === reportData.id ? reportData : rep));
            toast({ title: "Succès", description: "Note de frais modifiée." });
          } else {
            // Create
            setExpenseReports([...expenseReports, { ...reportData, id: uuidv4() }]);
            toast({ title: "Succès", description: "Note de frais créée." });
          }
        }}
      />
      
      <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Êtes-vous sûr ?</AlertDialogTitle>
            <AlertDialogDescription>
              Cette action est irréversible. La note de frais sera supprimée définitivement.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setExpenseReportToDelete(null)}>Annuler</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete}>Supprimer</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

interface ExpenseReportFormDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  expenseReport: ExpenseReport | null;
  onSave: (report: ExpenseReport) => void;
}

function ExpenseReportFormDialog({ isOpen, setIsOpen, expenseReport, onSave }: ExpenseReportFormDialogProps) {
  const [formData, setFormData] = React.useState<Partial<ExpenseReport>>({});

  React.useEffect(() => {
    if (isOpen) {
      setFormData(expenseReport || {
        employeeName: '',
        description: '',
        amount: 0,
        date: new Date().toISOString().split('T')[0],
        status: 'Brouillon',
      });
    }
  }, [isOpen, expenseReport]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: name === 'amount' ? parseFloat(value) || 0 : value }));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.employeeName && formData.description && formData.amount && formData.date && formData.status) {
        onSave(formData as ExpenseReport);
        setIsOpen(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>{expenseReport ? "Modifier la note de frais" : "Créer une note de frais"}</DialogTitle>
            <DialogDescription>
              Remplissez les détails de la note de frais ci-dessous.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="employeeName" className="text-right">Employé</Label>
              <Input id="employeeName" name="employeeName" value={formData.employeeName || ''} onChange={handleChange} className="col-span-3" required />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="description" className="text-right">Description</Label>
              <Input id="description" name="description" value={formData.description || ''} onChange={handleChange} className="col-span-3" required />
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
              <Label htmlFor="status" className="text-right">Statut</Label>
               <select id="status" name="status" value={formData.status || 'Brouillon'} onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value as ExpenseReport['status'] }))} className="col-span-3 flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                <option>Brouillon</option>
                <option>En attente</option>
                <option>Approuvée</option>
                <option>Rejetée</option>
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
