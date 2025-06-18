
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Campaign } from './CampaignApp';
import { TrendingUp, Target, DollarSign, BarChart } from 'lucide-react';

interface CampaignStatsProps {
  campaigns: Campaign[];
}

export const CampaignStats: React.FC<CampaignStatsProps> = ({ campaigns }) => {
  const totalBudget = campaigns.reduce((sum, c) => sum + c.budget, 0);
  const totalSpent = campaigns.reduce((sum, c) => sum + c.spent, 0);
  const totalClicks = campaigns.reduce((sum, c) => sum + c.clicks, 0);
  const totalConversions = campaigns.reduce((sum, c) => sum + c.conversions, 0);
  const conversionRate = totalClicks > 0 ? (totalConversions / totalClicks * 100).toFixed(1) : '0';
  const activeCampaigns = campaigns.filter(c => c.status === 'active').length;

  const stats = [
    {
      title: 'Budget Total',
      value: `${totalBudget.toLocaleString()} €`,
      subtitle: `Dépensé: ${totalSpent.toLocaleString()} €`,
      icon: DollarSign,
      color: 'text-green-600'
    },
    {
      title: 'Campagnes Actives',
      value: activeCampaigns.toString(),
      subtitle: `Sur ${campaigns.length} total`,
      icon: Target,
      color: 'text-blue-600'
    },
    {
      title: 'Total Clics',
      value: totalClicks.toLocaleString(),
      subtitle: 'Tous types confondus',
      icon: BarChart,
      color: 'text-orange-600'
    },
    {
      title: 'Taux de Conversion',
      value: `${conversionRate}%`,
      subtitle: `${totalConversions} conversions`,
      icon: TrendingUp,
      color: 'text-purple-600'
    }
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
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
