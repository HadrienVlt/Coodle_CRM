
import React, { useState } from 'react';
import { InventoryStats } from './InventoryStats';
import { ProductTable } from './ProductTable';
import { ProductFormDialog } from './ProductFormDialog';
import { MovementFormDialog } from './MovementFormDialog';
import { InventoryFilters } from './InventoryFilters';
import { Button } from '@/components/ui/button';
import { Plus, Package, TrendingUp } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  currentStock: number;
  minStock: number;
  maxStock: number;
  unitPrice: number;
  supplier: string;
  location: string;
  lastUpdated: string;
  status: 'in_stock' | 'low_stock' | 'out_of_stock';
}

export interface Movement {
  id: string;
  productId: string;
  productName: string;
  type: 'in' | 'out' | 'adjustment';
  quantity: number;
  reason: string;
  date: string;
  user: string;
}

const initialProducts: Product[] = [
  {
    id: '1',
    name: 'Ordinateur portable HP',
    sku: 'HP-LAPTOP-001',
    category: 'Informatique',
    currentStock: 15,
    minStock: 5,
    maxStock: 50,
    unitPrice: 899.99,
    supplier: 'HP France',
    location: 'Entrepôt A - Allée 1',
    lastUpdated: '2024-01-15',
    status: 'in_stock'
  },
  {
    id: '2',
    name: 'Souris sans fil Logitech',
    sku: 'LOG-MOUSE-002',
    category: 'Informatique',
    currentStock: 3,
    minStock: 10,
    maxStock: 100,
    unitPrice: 29.99,
    supplier: 'Logitech',
    location: 'Entrepôt A - Allée 2',
    lastUpdated: '2024-01-14',
    status: 'low_stock'
  },
  {
    id: '3',
    name: 'Chaise de bureau ergonomique',
    sku: 'CHAIR-ERG-003',
    category: 'Mobilier',
    currentStock: 0,
    minStock: 2,
    maxStock: 20,
    unitPrice: 249.99,
    supplier: 'Bureau Plus',
    location: 'Entrepôt B - Zone 1',
    lastUpdated: '2024-01-13',
    status: 'out_of_stock'
  }
];

const initialMovements: Movement[] = [
  {
    id: '1',
    productId: '1',
    productName: 'Ordinateur portable HP',
    type: 'in',
    quantity: 10,
    reason: 'Réception commande fournisseur',
    date: '2024-01-15',
    user: 'Marie Dubois'
  },
  {
    id: '2',
    productId: '2',
    productName: 'Souris sans fil Logitech',
    type: 'out',
    quantity: 7,
    reason: 'Vente client',
    date: '2024-01-14',
    user: 'Pierre Martin'
  }
];

export const InventoryApp: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [movements, setMovements] = useState<Movement[]>(initialMovements);
  const [isProductDialogOpen, setIsProductDialogOpen] = useState(false);
  const [isMovementDialogOpen, setIsMovementDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    status: '',
    location: ''
  });

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(filters.search.toLowerCase()) ||
                         product.sku.toLowerCase().includes(filters.search.toLowerCase());
    const matchesCategory = !filters.category || product.category === filters.category;
    const matchesStatus = !filters.status || product.status === filters.status;
    const matchesLocation = !filters.location || product.location.includes(filters.location);
    
    return matchesSearch && matchesCategory && matchesStatus && matchesLocation;
  });

  const handleCreateProduct = (productData: Omit<Product, 'id' | 'lastUpdated' | 'status'>) => {
    const newProduct: Product = {
      ...productData,
      id: Math.random().toString(36).substr(2, 9),
      lastUpdated: new Date().toISOString().split('T')[0],
      status: productData.currentStock <= productData.minStock ? 
        (productData.currentStock === 0 ? 'out_of_stock' : 'low_stock') : 'in_stock'
    };
    
    setProducts(prev => [...prev, newProduct]);
    setIsProductDialogOpen(false);
  };

  const handleUpdateProduct = (productData: Omit<Product, 'id' | 'lastUpdated' | 'status'>) => {
    if (!editingProduct) return;
    
    const updatedProduct: Product = {
      ...productData,
      id: editingProduct.id,
      lastUpdated: new Date().toISOString().split('T')[0],
      status: productData.currentStock <= productData.minStock ? 
        (productData.currentStock === 0 ? 'out_of_stock' : 'low_stock') : 'in_stock'
    };
    
    setProducts(prev => prev.map(p => p.id === editingProduct.id ? updatedProduct : p));
    setEditingProduct(null);
    setIsProductDialogOpen(false);
  };

  const handleDeleteProduct = (productId: string) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
  };

  const handleCreateMovement = (movementData: Omit<Movement, 'id' | 'date' | 'user' | 'productName'>) => {
    const product = products.find(p => p.id === movementData.productId);
    if (!product) return;

    const newMovement: Movement = {
      ...movementData,
      id: Math.random().toString(36).substr(2, 9),
      productName: product.name,
      date: new Date().toISOString().split('T')[0],
      user: 'Utilisateur actuel'
    };

    // Update product stock
    const stockChange = movementData.type === 'in' ? movementData.quantity : 
                       movementData.type === 'out' ? -movementData.quantity : 
                       movementData.quantity; // For adjustments, quantity can be positive or negative

    setProducts(prev => prev.map(p => {
      if (p.id === movementData.productId) {
        const newStock = Math.max(0, p.currentStock + stockChange);
        return {
          ...p,
          currentStock: newStock,
          lastUpdated: new Date().toISOString().split('T')[0],
          status: newStock <= p.minStock ? 
            (newStock === 0 ? 'out_of_stock' : 'low_stock') : 'in_stock'
        };
      }
      return p;
    }));

    setMovements(prev => [newMovement, ...prev]);
    setIsMovementDialogOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Gestion d'Inventaire</h2>
          <p className="text-muted-foreground">
            Gérez vos produits, stocks et mouvements d'inventaire
          </p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => setIsMovementDialogOpen(true)} variant="outline">
            <TrendingUp className="mr-2 h-4 w-4" />
            Mouvement
          </Button>
          <Button onClick={() => setIsProductDialogOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Nouveau Produit
          </Button>
        </div>
      </div>

      <InventoryStats products={products} movements={movements} />

      <Tabs defaultValue="products" className="space-y-4">
        <TabsList>
          <TabsTrigger value="products">
            <Package className="mr-2 h-4 w-4" />
            Produits
          </TabsTrigger>
          <TabsTrigger value="movements">
            <TrendingUp className="mr-2 h-4 w-4" />
            Mouvements
          </TabsTrigger>
        </TabsList>

        <TabsContent value="products" className="space-y-4">
          <InventoryFilters 
            filters={filters} 
            onFiltersChange={setFilters}
            products={products}
          />
          <ProductTable
            products={filteredProducts}
            onEdit={(product) => {
              setEditingProduct(product);
              setIsProductDialogOpen(true);
            }}
            onDelete={handleDeleteProduct}
          />
        </TabsContent>

        <TabsContent value="movements" className="space-y-4">
          <div className="bg-white rounded-lg border">
            <div className="p-4 border-b">
              <h3 className="text-lg font-semibold">Historique des Mouvements</h3>
            </div>
            <div className="p-4">
              <div className="space-y-4">
                {movements.map((movement) => (
                  <div key={movement.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className={`w-3 h-3 rounded-full ${
                        movement.type === 'in' ? 'bg-green-500' :
                        movement.type === 'out' ? 'bg-red-500' : 'bg-blue-500'
                      }`} />
                      <div>
                        <p className="font-medium">{movement.productName}</p>
                        <p className="text-sm text-muted-foreground">{movement.reason}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`font-medium ${
                        movement.type === 'in' ? 'text-green-600' :
                        movement.type === 'out' ? 'text-red-600' : 'text-blue-600'
                      }`}>
                        {movement.type === 'in' ? '+' : movement.type === 'out' ? '-' : ''}{movement.quantity}
                      </p>
                      <p className="text-sm text-muted-foreground">{movement.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>

      <ProductFormDialog
        open={isProductDialogOpen}
        onOpenChange={setIsProductDialogOpen}
        onSubmit={editingProduct ? handleUpdateProduct : handleCreateProduct}
        initialData={editingProduct}
      />

      <MovementFormDialog
        open={isMovementDialogOpen}
        onOpenChange={setIsMovementDialogOpen}
        onSubmit={handleCreateMovement}
        products={products}
      />
    </div>
  );
};
