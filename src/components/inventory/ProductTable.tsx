
import React from 'react';
import { Product } from './InventoryApp';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Edit, Trash2, AlertTriangle } from 'lucide-react';

interface ProductTableProps {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (productId: string) => void;
}

export const ProductTable: React.FC<ProductTableProps> = ({ products, onEdit, onDelete }) => {
  const getStatusBadge = (status: Product['status']) => {
    switch (status) {
      case 'in_stock':
        return <Badge variant="default" className="bg-green-100 text-green-800">En stock</Badge>;
      case 'low_stock':
        return <Badge variant="default" className="bg-orange-100 text-orange-800">Stock faible</Badge>;
      case 'out_of_stock':
        return <Badge variant="destructive">Rupture</Badge>;
      default:
        return null;
    }
  };

  const getStockIndicator = (product: Product) => {
    if (product.currentStock <= product.minStock) {
      return <AlertTriangle className="h-4 w-4 text-orange-500" />;
    }
    return null;
  };

  return (
    <div className="bg-white rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Produit</TableHead>
            <TableHead>SKU</TableHead>
            <TableHead>Catégorie</TableHead>
            <TableHead className="text-center">Stock Actuel</TableHead>
            <TableHead className="text-center">Min/Max</TableHead>
            <TableHead className="text-right">Prix Unitaire</TableHead>
            <TableHead>Emplacement</TableHead>
            <TableHead>Statut</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products.map((product) => (
            <TableRow key={product.id}>
              <TableCell>
                <div className="flex items-center gap-2">
                  {getStockIndicator(product)}
                  <div>
                    <div className="font-medium">{product.name}</div>
                    <div className="text-sm text-muted-foreground">{product.supplier}</div>
                  </div>
                </div>
              </TableCell>
              <TableCell className="font-mono text-sm">{product.sku}</TableCell>
              <TableCell>{product.category}</TableCell>
              <TableCell className="text-center">
                <span className={`font-medium ${
                  product.currentStock <= product.minStock ? 'text-orange-600' : 'text-green-600'
                }`}>
                  {product.currentStock}
                </span>
              </TableCell>
              <TableCell className="text-center text-sm text-muted-foreground">
                {product.minStock} / {product.maxStock}
              </TableCell>
              <TableCell className="text-right">
                {product.unitPrice.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
              </TableCell>
              <TableCell className="text-sm">{product.location}</TableCell>
              <TableCell>{getStatusBadge(product.status)}</TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onEdit(product)}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDelete(product.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};
