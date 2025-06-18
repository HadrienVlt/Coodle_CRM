
import { CampaignApp } from '@/components/campaigns/CampaignApp';

export default function CampaignsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Campagnes Marketing</h1>
        <p className="text-muted-foreground mt-2">
          Créez, gérez et suivez vos campagnes marketing pour optimiser vos performances.
        </p>
      </div>
      
      <CampaignApp />
    </div>
  );
}
