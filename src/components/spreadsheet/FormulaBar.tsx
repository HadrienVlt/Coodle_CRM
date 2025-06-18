
import React, { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Check, X } from 'lucide-react';
import type { CellData } from './SpreadsheetApp';

interface FormulaBarProps {
  selectedCell: string | null;
  cellData?: CellData;
  onUpdateCell: (cellId: string, updates: Partial<CellData>) => void;
}

export const FormulaBar: React.FC<FormulaBarProps> = ({
  selectedCell,
  cellData,
  onUpdateCell
}) => {
  const [formulaValue, setFormulaValue] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (selectedCell && cellData) {
      setFormulaValue(cellData.formula || cellData.value || '');
    } else {
      setFormulaValue('');
    }
    setIsEditing(false);
  }, [selectedCell, cellData]);

  const handleSubmit = () => {
    if (selectedCell) {
      const isFormula = formulaValue.startsWith('=');
      onUpdateCell(selectedCell, {
        value: isFormula ? '' : formulaValue,
        formula: isFormula ? formulaValue : undefined
      });
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    if (selectedCell && cellData) {
      setFormulaValue(cellData.formula || cellData.value || '');
    } else {
      setFormulaValue('');
    }
    setIsEditing(false);
  };

  return (
    <div className="flex items-center gap-2 p-2 border rounded-lg bg-white">
      <div className="flex items-center gap-2 min-w-0 flex-1">
        <span className="text-sm font-medium text-gray-600 whitespace-nowrap">
          {selectedCell || 'Aucune cellule sélectionnée'}
        </span>
        
        <div className="flex-1 flex items-center gap-2">
          <Input
            value={formulaValue}
            onChange={(e) => {
              setFormulaValue(e.target.value);
              setIsEditing(true);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleSubmit();
              } else if (e.key === 'Escape') {
                handleCancel();
              }
            }}
            placeholder={selectedCell ? "Saisissez une valeur ou une formule (=A1+B1)" : "Sélectionnez une cellule"}
            disabled={!selectedCell}
            className="font-mono text-sm"
          />
          
          {isEditing && (
            <div className="flex gap-1">
              <Button size="sm" onClick={handleSubmit} className="h-8 w-8 p-0">
                <Check className="h-4 w-4" />
              </Button>
              <Button size="sm" variant="outline" onClick={handleCancel} className="h-8 w-8 p-0">
                <X className="h-4 w-4" />
              </Button>
            </div>
          )}
        </div>
      </div>

      <div className="text-xs text-gray-500 whitespace-nowrap">
        Formules: =A1+B1, =SUM(A1:A5), =A1*2
      </div>
    </div>
  );
};
