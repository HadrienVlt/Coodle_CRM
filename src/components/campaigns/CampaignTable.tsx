
import React from 'react';
import { Campaign } from './CampaignApp';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Edit, Trash2 } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

interface CampaignTableProps {
  campaigns: Campaign[];
  onEdit: (campaign: Campaign) => void;
  onDelete: (id: string) => void;
}

export const CampaignTable: React.FC<CampaignTableProps> = ({
  campaigns,
  onEdit,
  onDelete
}) => {
  const getStatusBadge = (status: Campaign['status']) => {
    const statusConfig = {
      draft: { label: 'Brouillon', className: 'bg-gray-100 text-gray-800' },
      active: { label: 'Active', className: 'bg-green-100 text-green-800' },
      paused: { label: 'En pause', className: 'bg-yellow-100 text-yellow-800' },
      completed: { label: 'Terminée', className: 'bg-blue-100 text-blue-800' }
    };

    const config = statusConfig[status];
    return <Badge className={config.className}>{config.label}</Badge>;
  };

  const getTypeBadge = (type: Campaign['type']) => {
    const typeConfig = {
      email: { label: 'E-mail', className: 'bg-purple-100 text-purple-800' },
      sms: { label: 'SMS', className: 'bg-orange-100 text-orange-800' },
      social: { label: 'Social', className: 'bg-blue-100 text-blue-800' },
      display: { label: 'Display', className: 'bg-pink-100 text-pink-800' }
    };

    const config = typeConfig[type];
    return <Badge variant="outline" className={config.className}>{config.label}</Badge>;
  };

  const calculateROI = (campaign: Campaign) => {
    if (campaign.spent === 0) return '0%';
    const revenue = campaign.conversions * 50; // Estimation: 50€ par conversion
    const roi = ((revenue - campaign.spent) / campaign.spent * 100).toFixed(1);
    return `${roi}%`;
  };

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nom</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Statut</TableHead>
            <TableHead>Budget</TableHead>
            <TableHead>Dépensé</TableHead>
            <TableHead>Clics</TableHead>
            <TableHead>Conversions</TableHead>
            <TableHead>ROI</TableHead>
            <TableHead>Période</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {campaigns.map((campaign) => (
            <TableRow key={campaign.id}>
              <TableCell className="font-medium">{campaign.name}</TableCell>
              <TableCell>{getTypeBadge(campaign.type)}</TableCell>
              <TableCell>{getStatusBadge(campaign.status)}</TableCell>
              <TableCell>{campaign.budget.toLocaleString()} €</TableCell>
              <TableCell>{campaign.spent.toLocaleString()} €</TableCell>
              <TableCell>{campaign.clicks.toLocaleString()}</TableCell>
              <TableCell>{campaign.conversions}</TableCell>
              <TableCell className="font-medium">{calculateROI(campaign)}</TableCell>
              <TableCell>
                <div className="text-sm">
                  <div>{new Date(campaign.startDate).toLocaleDateString()}</div>
                  <div className="text-muted-foreground">
                    → {new Date(campaign.endDate).toLocaleDateString()}
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <div className="flex gap-2">
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => onEdit(campaign)}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => onDelete(campaign.id)}
                    className="text-red-600 hover:text-red-700"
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
