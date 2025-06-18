
import React from 'react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { 
  Bold, 
  Italic, 
  AlignLeft, 
  AlignCenter, 
  AlignRight,
  Trash2,
  Download,
  Type,
  Palette
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { CellData } from './SpreadsheetApp';

interface SpreadsheetToolbarProps {
  onFormat: (style: Partial<CellData['style']>) => void;
  onClear: () => void;
  onExport: () => void;
  selectedCell: string | null;
  selectedRange: string[];
}

export const SpreadsheetToolbar: React.FC<SpreadsheetToolbarProps> = ({
  onFormat,
  onClear,
  onExport,
  selectedCell,
  selectedRange
}) => {
  const hasSelection = selectedCell || selectedRange.length > 0;

  return (
    <div className="flex items-center gap-2 p-2 border rounded-lg bg-gray-50">
      {/* Formatage du texte */}
      <div className="flex items-center gap-1">
        <Button
          size="sm"
          variant="outline"
          onClick={() => onFormat({ bold: true })}
          disabled={!hasSelection}
        >
          <Bold className="h-4 w-4" />
        </Button>
        
        <Button
          size="sm"
          variant="outline"
          onClick={() => onFormat({ italic: true })}
          disabled={!hasSelection}
        >
          <Italic className="h-4 w-4" />
        </Button>
      </div>

      <Separator orientation="vertical" className="h-6" />

      {/* Taille de police */}
      <Select onValueChange={(value) => onFormat({ fontSize: parseInt(value) })}>
        <SelectTrigger className="w-20">
          <SelectValue placeholder="12" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="10">10</SelectItem>
          <SelectItem value="12">12</SelectItem>
          <SelectItem value="14">14</SelectItem>
          <SelectItem value="16">16</SelectItem>
          <SelectItem value="18">18</SelectItem>
          <SelectItem value="20">20</SelectItem>
        </SelectContent>
      </Select>

      <Separator orientation="vertical" className="h-6" />

      {/* Alignement */}
      <div className="flex items-center gap-1">
        <Button
          size="sm"
          variant="outline"
          onClick={() => onFormat({ textAlign: 'left' })}
          disabled={!hasSelection}
        >
          <AlignLeft className="h-4 w-4" />
        </Button>
        
        <Button
          size="sm"
          variant="outline"
          onClick={() => onFormat({ textAlign: 'center' })}
          disabled={!hasSelection}
        >
          <AlignCenter className="h-4 w-4" />
        </Button>
        
        <Button
          size="sm"
          variant="outline"
          onClick={() => onFormat({ textAlign: 'right' })}
          disabled={!hasSelection}
        >
          <AlignRight className="h-4 w-4" />
        </Button>
      </div>

      <Separator orientation="vertical" className="h-6" />

      {/* Couleurs */}
      <div className="flex items-center gap-1">
        <input
          type="color"
          onChange={(e) => onFormat({ color: e.target.value })}
          className="w-8 h-8 rounded border cursor-pointer"
          title="Couleur du texte"
          disabled={!hasSelection}
        />
        
        <input
          type="color"
          onChange={(e) => onFormat({ backgroundColor: e.target.value })}
          className="w-8 h-8 rounded border cursor-pointer"
          title="Couleur de fond"
          disabled={!hasSelection}
        />
      </div>

      <Separator orientation="vertical" className="h-6" />

      {/* Actions */}
      <Button
        size="sm"
        variant="outline"
        onClick={onClear}
        disabled={!hasSelection}
      >
        <Trash2 className="h-4 w-4" />
        Effacer
      </Button>

      <Button
        size="sm"
        variant="outline"
        onClick={onExport}
      >
        <Download className="h-4 w-4" />
        Exporter CSV
      </Button>

      {/* Info sélection */}
      {hasSelection && (
        <div className="ml-auto text-xs text-gray-600">
          {selectedRange.length > 0 
            ? `${selectedRange.length} cellules sélectionnées`
            : `Cellule ${selectedCell} sélectionnée`
          }
        </div>
      )}
    </div>
  );
};
