
import { SpreadsheetApp } from '@/components/spreadsheet/SpreadsheetApp';

export default function SpreadsheetPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Feuille de Calcul</h1>
        <p className="text-muted-foreground mt-2">
          Créez et gérez vos feuilles de calcul avec des formules, formatage et export CSV.
        </p>
      </div>
      
      <SpreadsheetApp />
    </div>
  );
}
