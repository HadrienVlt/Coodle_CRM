
import React from 'react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Search, X } from 'lucide-react';
import { Product } from './InventoryApp';

interface InventoryFiltersProps {
  filters: {
    search: string;
    category: string;
    status: string;
    location: string;
  };
  onFiltersChange: (filters: any) => void;
  products: Product[];
}

export const InventoryFilters: React.FC<InventoryFiltersProps> = ({ 
  filters, 
  onFiltersChange, 
  products 
}) => {
  const categories = [...new Set(products.map(p => p.category))];
  const locations = [...new Set(products.map(p => p.location))];

  const clearFilters = () => {
    onFiltersChange({
      search: '',
      category: '',
      status: '',
      location: ''
    });
  };

  const hasActiveFilters = filters.search || filters.category || filters.status || filters.location;

  return (
    <div className="flex flex-wrap items-center gap-4 p-4 bg-muted/50 rounded-lg">
      <div className="flex-1 min-w-[200px]">
        <div className="relative">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Rechercher un produit ou SKU..."
            value={filters.search}
            onChange={(e) => onFiltersChange({ ...filters, search: e.target.value })}
            className="pl-8"
          />
        </div>
      </div>

      <Select
        value={filters.category}
        onValueChange={(value) => onFiltersChange({ ...filters, category: value === 'all' ? '' : value })}
      >
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Catégorie" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Toutes les catégories</SelectItem>
          {categories.map((category) => (
            <SelectItem key={category} value={category}>
              {category}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={filters.status}
        onValueChange={(value) => onFiltersChange({ ...filters, status: value === 'all' ? '' : value })}
      >
        <SelectTrigger className="w-[150px]">
          <SelectValue placeholder="Statut" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Tous les statuts</SelectItem>
          <SelectItem value="in_stock">En stock</SelectItem>
          <SelectItem value="low_stock">Stock faible</SelectItem>
          <SelectItem value="out_of_stock">Rupture</SelectItem>
        </SelectContent>
      </Select>

      <Select
        value={filters.location}
        onValueChange={(value) => onFiltersChange({ ...filters, location: value === 'all' ? '' : value })}
      >
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Emplacement" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Tous les emplacements</SelectItem>
          {locations.map((location) => (
            <SelectItem key={location} value={location}>
              {location}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {hasActiveFilters && (
        <Button variant="ghost" size="sm" onClick={clearFilters}>
          <X className="h-4 w-4 mr-2" />
          Effacer
        </Button>
      )}
    </div>
  );
};
