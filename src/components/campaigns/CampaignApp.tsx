
import React, { useState } from 'react';
import { CampaignStats } from './CampaignStats';
import { CampaignTable } from './CampaignTable';
import { CampaignFormDialog } from './CampaignFormDialog';
import { CampaignFilters } from './CampaignFilters';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

export interface Campaign {
  id: string;
  name: string;
  type: 'email' | 'sms' | 'social' | 'display';
  status: 'draft' | 'active' | 'paused' | 'completed';
  budget: number;
  spent: number;
  startDate: string;
  endDate: string;
  clicks: number;
  impressions: number;
  conversions: number;
  description?: string;
}

export const CampaignApp: React.FC = () => {
  const [campaigns, setCampaigns] = useState<Campaign[]>([
    {
      id: '1',
      name: 'Campagne E-mail Printemps',
      type: 'email',
      status: 'active',
      budget: 5000,
      spent: 2340,
      startDate: '2024-03-01',
      endDate: '2024-04-30',
      clicks: 1230,
      impressions: 45600,
      conversions: 156,
      description: 'Promotion des nouveaux produits de printemps'
    },
    {
      id: '2',
      name: 'SMS Black Friday',
      type: 'sms',
      status: 'completed',
      budget: 3000,
      spent: 2850,
      startDate: '2024-11-20',
      endDate: '2024-11-30',
      clicks: 890,
      impressions: 12500,
      conversions: 234,
      description: 'Campagne promotionnelle Black Friday'
    },
    {
      id: '3',
      name: 'Publicité Réseaux Sociaux',
      type: 'social',
      status: 'paused',
      budget: 8000,
      spent: 3200,
      startDate: '2024-01-15',
      endDate: '2024-06-15',
      clicks: 2100,
      impressions: 89000,
      conversions: 312,
      description: 'Campagne de notoriété sur les réseaux sociaux'
    }
  ]);

  const [filteredCampaigns, setFilteredCampaigns] = useState<Campaign[]>(campaigns);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingCampaign, setEditingCampaign] = useState<Campaign | null>(null);

  const handleAddCampaign = (newCampaign: Omit<Campaign, 'id'>) => {
    const campaign: Campaign = {
      ...newCampaign,
      id: Date.now().toString()
    };
    const updatedCampaigns = [...campaigns, campaign];
    setCampaigns(updatedCampaigns);
    setFilteredCampaigns(updatedCampaigns);
    setIsDialogOpen(false);
  };

  const handleEditCampaign = (updatedCampaign: Campaign) => {
    const updatedCampaigns = campaigns.map(c => 
      c.id === updatedCampaign.id ? updatedCampaign : c
    );
    setCampaigns(updatedCampaigns);
    setFilteredCampaigns(updatedCampaigns);
    setEditingCampaign(null);
    setIsDialogOpen(false);
  };

  const handleDeleteCampaign = (id: string) => {
    const updatedCampaigns = campaigns.filter(c => c.id !== id);
    setCampaigns(updatedCampaigns);
    setFilteredCampaigns(updatedCampaigns);
  };

  const openEditDialog = (campaign: Campaign) => {
    setEditingCampaign(campaign);
    setIsDialogOpen(true);
  };

  const openAddDialog = () => {
    setEditingCampaign(null);
    setIsDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Suivi des Campagnes</h2>
          <p className="text-muted-foreground">
            Gérez et suivez vos campagnes marketing en temps réel
          </p>
        </div>
        <Button onClick={openAddDialog} className="bg-blue-600 hover:bg-blue-700">
          <Plus className="mr-2 h-4 w-4" />
          Nouvelle Campagne
        </Button>
      </div>

      {/* Statistiques */}
      <CampaignStats campaigns={filteredCampaigns} />

      {/* Filtres */}
      <CampaignFilters 
        campaigns={campaigns}
        onFilter={setFilteredCampaigns}
      />

      {/* Tableau des campagnes */}
      <CampaignTable 
        campaigns={filteredCampaigns}
        onEdit={openEditDialog}
        onDelete={handleDeleteCampaign}
      />

      {/* Dialog pour ajouter/modifier */}
      <CampaignFormDialog
        isOpen={isDialogOpen}
        onClose={() => {
          setIsDialogOpen(false);
          setEditingCampaign(null);
        }}
        onSubmit={editingCampaign ? handleEditCampaign : handleAddCampaign}
        campaign={editingCampaign}
      />
    </div>
  );
};
