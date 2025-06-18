
import React, { useState, useCallback } from 'react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import type { SpreadsheetData, CellData } from './SpreadsheetApp';

interface SpreadsheetGridProps {
  data: SpreadsheetData;
  onCellSelect: (cellId: string | null) => void;
  onRangeSelect: (cellIds: string[]) => void;
  onCellUpdate: (cellId: string, updates: Partial<CellData>) => void;
  getCellValue: (cellId: string) => string;
}

export const SpreadsheetGrid: React.FC<SpreadsheetGridProps> = ({
  data,
  onCellSelect,
  onRangeSelect,
  onCellUpdate,
  getCellValue
}) => {
  const [editingCell, setEditingCell] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');
  const [isSelecting, setIsSelecting] = useState(false);
  const [selectionStart, setSelectionStart] = useState<string | null>(null);

  const rows = 20;
  const cols = 10; // A à J

  const getCellId = (row: number, col: number) => {
    return `${String.fromCharCode(65 + col)}${row + 1}`;
  };

  const handleCellClick = useCallback((cellId: string, event: React.MouseEvent) => {
    if (event.shiftKey && selectionStart) {
      // Sélection de plage
      const range = getCellRange(selectionStart, cellId);
      onRangeSelect(range);
    } else {
      // Sélection simple
      onCellSelect(cellId);
      onRangeSelect([]);
      setSelectionStart(cellId);
    }
  }, [selectionStart, onCellSelect, onRangeSelect]);

  const handleCellDoubleClick = (cellId: string) => {
    const cell = data[cellId];
    setEditingCell(cellId);
    setEditValue(cell?.formula || cell?.value || '');
  };

  const handleEditSubmit = () => {
    if (editingCell) {
      const isFormula = editValue.startsWith('=');
      onCellUpdate(editingCell, {
        value: isFormula ? '' : editValue,
        formula: isFormula ? editValue : undefined
      });
    }
    setEditingCell(null);
    setEditValue('');
  };

  const getCellRange = (start: string, end: string): string[] => {
    const startRow = parseInt(start.match(/\d+/)?.[0] || '1') - 1;
    const startCol = start.charCodeAt(0) - 65;
    const endRow = parseInt(end.match(/\d+/)?.[0] || '1') - 1;
    const endCol = end.charCodeAt(0) - 65;

    const minRow = Math.min(startRow, endRow);
    const maxRow = Math.max(startRow, endRow);
    const minCol = Math.min(startCol, endCol);
    const maxCol = Math.max(startCol, endCol);

    const range = [];
    for (let row = minRow; row <= maxRow; row++) {
      for (let col = minCol; col <= maxCol; col++) {
        range.push(getCellId(row, col));
      }
    }
    return range;
  };

  return (
    <div className="border rounded-lg overflow-auto max-h-96">
      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th className="w-12 h-8 border bg-gray-100 text-xs font-medium"></th>
            {Array.from({ length: cols }, (_, col) => (
              <th key={col} className="w-24 h-8 border bg-gray-100 text-xs font-medium">
                {String.fromCharCode(65 + col)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rows }, (_, row) => (
            <tr key={row}>
              <td className="border bg-gray-100 text-center text-xs font-medium px-2">
                {row + 1}
              </td>
              {Array.from({ length: cols }, (_, col) => {
                const cellId = getCellId(row, col);
                const cell = data[cellId];
                const isEditing = editingCell === cellId;
                const isSelected = selectionStart === cellId;
                
                return (
                  <td key={col} className="border p-0 relative">
                    {isEditing ? (
                      <Input
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        onBlur={handleEditSubmit}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            handleEditSubmit();
                          } else if (e.key === 'Escape') {
                            setEditingCell(null);
                            setEditValue('');
                          }
                        }}
                        className="border-0 rounded-none h-8 text-xs"
                        autoFocus
                      />
                    ) : (
                      <div
                        className={cn(
                          "h-8 px-2 py-1 cursor-cell text-xs overflow-hidden",
                          isSelected && "bg-blue-200",
                          cell?.style?.bold && "font-bold",
                          cell?.style?.italic && "italic"
                        )}
                        style={{
                          fontSize: cell?.style?.fontSize || 12,
                          color: cell?.style?.color,
                          backgroundColor: isSelected ? undefined : cell?.style?.backgroundColor,
                          textAlign: cell?.style?.textAlign || 'left'
                        }}
                        onClick={(e) => handleCellClick(cellId, e)}
                        onDoubleClick={() => handleCellDoubleClick(cellId)}
                      >
                        {getCellValue(cellId)}
                      </div>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
