
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Product, Movement } from './InventoryApp';
import { Package, AlertTriangle, TrendingUp, DollarSign } from 'lucide-react';

interface InventoryStatsProps {
  products: Product[];
  movements: Movement[];
}

export const InventoryStats: React.FC<InventoryStatsProps> = ({ products, movements }) => {
  const totalProducts = products.length;
  const totalValue = products.reduce((sum, product) => sum + (product.currentStock * product.unitPrice), 0);
  const lowStockProducts = products.filter(p => p.status === 'low_stock').length;
  const outOfStockProducts = products.filter(p => p.status === 'out_of_stock').length;
  
  // Mouvements des 7 derniers jours
  const recentMovements = movements.filter(m => {
    const movementDate = new Date(m.date);
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return movementDate >= weekAgo;
  }).length;

  const stats = [
    {
      title: 'Total Produits',
      value: totalProducts.toString(),
      subtitle: 'Références actives',
      icon: Package,
      color: 'text-blue-600'
    },
    {
      title: 'Valeur Stock',
      value: `${totalValue.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}`,
      subtitle: 'Valeur totale inventaire',
      icon: DollarSign,
      color: 'text-green-600'
    },
    {
      title: 'Stock Faible',
      value: lowStockProducts.toString(),
      subtitle: 'Produits sous le minimum',
      icon: AlertTriangle,
      color: 'text-orange-600'
    },
    {
      title: 'Ruptures',
      value: outOfStockProducts.toString(),
      subtitle: 'Produits en rupture',
      icon: AlertTriangle,
      color: 'text-red-600'
    },
    {
      title: 'Mouvements',
      value: recentMovements.toString(),
      subtitle: '7 derniers jours',
      icon: TrendingUp,
      color: 'text-purple-600'
    }
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
      {stats.map((stat, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className={`h-4 w-4 ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground">{stat.subtitle}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};
