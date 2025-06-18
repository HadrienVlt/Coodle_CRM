
import React from 'react';
import { Product } from './InventoryApp';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useForm } from 'react-hook-form';

interface ProductFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: Omit<Product, 'id' | 'lastUpdated' | 'status'>) => void;
  initialData?: Product | null;
}

type FormData = Omit<Product, 'id' | 'lastUpdated' | 'status'>;

export const ProductFormDialog: React.FC<ProductFormDialogProps> = ({
  open,
  onOpenChange,
  onSubmit,
  initialData
}) => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
    defaultValues: initialData || {
      name: '',
      sku: '',
      category: '',
      currentStock: 0,
      minStock: 0,
      maxStock: 0,
      unitPrice: 0,
      supplier: '',
      location: ''
    }
  });

  React.useEffect(() => {
    if (open) {
      reset(initialData || {
        name: '',
        sku: '',
        category: '',
        currentStock: 0,
        minStock: 0,
        maxStock: 0,
        unitPrice: 0,
        supplier: '',
        location: ''
      });
    }
  }, [open, initialData, reset]);

  const onFormSubmit = (data: FormData) => {
    onSubmit(data);
    reset();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            {initialData ? 'Modifier le produit' : 'Nouveau produit'}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nom du produit</Label>
              <Input
                id="name"
                {...register('name', { required: 'Le nom est requis' })}
                placeholder="Nom du produit"
              />
              {errors.name && (
                <p className="text-sm text-red-600">{errors.name.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="sku">SKU</Label>
              <Input
                id="sku"
                {...register('sku', { required: 'Le SKU est requis' })}
                placeholder="Code produit"
              />
              {errors.sku && (
                <p className="text-sm text-red-600">{errors.sku.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="category">Catégorie</Label>
              <Input
                id="category"
                {...register('category', { required: 'La catégorie est requise' })}
                placeholder="Catégorie"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="supplier">Fournisseur</Label>
              <Input
                id="supplier"
                {...register('supplier')}
                placeholder="Nom du fournisseur"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="location">Emplacement</Label>
            <Input
              id="location"
              {...register('location')}
              placeholder="Emplacement dans l'entrepôt"
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="currentStock">Stock actuel</Label>
              <Input
                id="currentStock"
                type="number"
                {...register('currentStock', { 
                  required: 'Le stock actuel est requis',
                  min: { value: 0, message: 'Le stock doit être positif' }
                })}
                placeholder="0"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="minStock">Stock minimum</Label>
              <Input
                id="minStock"
                type="number"
                {...register('minStock', { 
                  min: { value: 0, message: 'Le stock minimum doit être positif' }
                })}
                placeholder="0"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="maxStock">Stock maximum</Label>
              <Input
                id="maxStock"
                type="number"
                {...register('maxStock', { 
                  min: { value: 0, message: 'Le stock maximum doit être positif' }
                })}
                placeholder="0"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="unitPrice">Prix unitaire (€)</Label>
            <Input
              id="unitPrice"
              type="number"
              step="0.01"
              {...register('unitPrice', { 
                required: 'Le prix unitaire est requis',
                min: { value: 0, message: 'Le prix doit être positif' }
              })}
              placeholder="0.00"
            />
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Annuler
            </Button>
            <Button type="submit">
              {initialData ? 'Mettre à jour' : 'Créer'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
