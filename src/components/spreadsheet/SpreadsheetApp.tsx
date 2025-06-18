
import React, { useState, useCallback } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { SpreadsheetGrid } from './SpreadsheetGrid';
import { SpreadsheetToolbar } from './SpreadsheetToolbar';
import { FormulaBar } from './FormulaBar';
import { toast } from 'sonner';

export interface CellData {
  value: string;
  formula?: string;
  style?: {
    bold?: boolean;
    italic?: boolean;
    fontSize?: number;
    color?: string;
    backgroundColor?: string;
    textAlign?: 'left' | 'center' | 'right';
  };
}

export interface SpreadsheetData {
  [key: string]: CellData;
}

export const SpreadsheetApp = () => {
  const [data, setData] = useState<SpreadsheetData>({});
  const [selectedCell, setSelectedCell] = useState<string | null>(null);
  const [selectedRange, setSelectedRange] = useState<string[]>([]);

  const getCellValue = useCallback((cellId: string): string => {
    const cell = data[cellId];
    if (!cell) return '';
    
    // Si c'est une formule, calculer le résultat
    if (cell.formula && cell.formula.startsWith('=')) {
      return evaluateFormula(cell.formula, data);
    }
    
    return cell.value || '';
  }, [data]);

  const updateCell = useCallback((cellId: string, updates: Partial<CellData>) => {
    setData(prev => ({
      ...prev,
      [cellId]: {
        ...prev[cellId],
        ...updates
      }
    }));
  }, []);

  const formatCells = useCallback((style: Partial<CellData['style']>) => {
    const cellsToUpdate = selectedRange.length > 0 ? selectedRange : selectedCell ? [selectedCell] : [];
    
    cellsToUpdate.forEach(cellId => {
      updateCell(cellId, {
        style: {
          ...data[cellId]?.style,
          ...style
        }
      });
    });
    
    if (cellsToUpdate.length > 0) {
      toast.success(`Formatage appliqué à ${cellsToUpdate.length} cellule(s)`);
    }
  }, [selectedCell, selectedRange, updateCell, data]);

  const clearCells = useCallback(() => {
    const cellsToUpdate = selectedRange.length > 0 ? selectedRange : selectedCell ? [selectedCell] : [];
    
    cellsToUpdate.forEach(cellId => {
      setData(prev => {
        const newData = { ...prev };
        delete newData[cellId];
        return newData;
      });
    });
    
    if (cellsToUpdate.length > 0) {
      toast.success(`${cellsToUpdate.length} cellule(s) supprimée(s)`);
    }
  }, [selectedCell, selectedRange]);

  const exportToCSV = useCallback(() => {
    const maxRow = Math.max(...Object.keys(data).map(cellId => parseInt(cellId.match(/\d+/)?.[0] || '0')), 10);
    const maxCol = Math.max(...Object.keys(data).map(cellId => cellId.charCodeAt(0) - 65), 25);
    
    let csv = '';
    for (let row = 1; row <= maxRow; row++) {
      const rowData = [];
      for (let col = 0; col <= maxCol; col++) {
        const cellId = `${String.fromCharCode(65 + col)}${row}`;
        const value = getCellValue(cellId);
        rowData.push(`"${value.replace(/"/g, '""')}"`);
      }
      csv += rowData.join(',') + '\n';
    }
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'feuille_calcul.csv';
    a.click();
    URL.revokeObjectURL(url);
    
    toast.success('Feuille exportée en CSV');
  }, [data, getCellValue]);

  return (
    <div className="space-y-4">
      <Card>
        <CardContent className="p-4">
          <div className="space-y-4">
            <SpreadsheetToolbar
              onFormat={formatCells}
              onClear={clearCells}
              onExport={exportToCSV}
              selectedCell={selectedCell}
              selectedRange={selectedRange}
            />
            
            <FormulaBar
              selectedCell={selectedCell}
              cellData={selectedCell ? data[selectedCell] : undefined}
              onUpdateCell={updateCell}
            />
            
            <SpreadsheetGrid
              data={data}
              onCellSelect={setSelectedCell}
              onRangeSelect={setSelectedRange}
              onCellUpdate={updateCell}
              getCellValue={getCellValue}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

// Fonction simple d'évaluation de formules
function evaluateFormula(formula: string, data: SpreadsheetData): string {
  try {
    // Remplacer les références de cellules par leurs valeurs
    let expression = formula.substring(1); // Enlever le '='
    
    // Remplacer les références de cellules (A1, B2, etc.)
    expression = expression.replace(/[A-Z]+\d+/g, (match) => {
      const cell = data[match];
      if (!cell) return '0';
      
      const value = cell.formula && cell.formula.startsWith('=') 
        ? evaluateFormula(cell.formula, data)
        : cell.value || '0';
      
      return isNaN(Number(value)) ? '0' : value;
    });
    
    // Évaluation simple (attention: eval est dangereux en production)
    // Ici c'est acceptable car c'est côté client uniquement
    const result = Function('"use strict"; return (' + expression + ')')();
    return isNaN(result) ? '#ERREUR' : result.toString();
  } catch (error) {
    return '#ERREUR';
  }
}
