
import React, { useRef, useEffect, useState } from 'react';
import { Canvas as FabricCanvas } from 'fabric';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { toast } from 'sonner';

export const SignatureCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fabricCanvas, setFabricCanvas] = useState<FabricCanvas | null>(null);
  const [brushWidth, setBrushWidth] = useState(2);
  const [brushColor, setBrushColor] = useState('#000000');

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = new FabricCanvas(canvasRef.current, {
      width: 800,
      height: 400,
      backgroundColor: '#ffffff',
    });

    // Initialize drawing mode and brush settings
    canvas.isDrawingMode = true;
    
    // Initialize the freeDrawingBrush right after canvas creation
    if (canvas.freeDrawingBrush) {
      canvas.freeDrawingBrush.color = brushColor;
      canvas.freeDrawingBrush.width = brushWidth;
    }

    setFabricCanvas(canvas);
    toast.success('Canvas prêt ! Commencez à dessiner !');

    return () => {
      canvas.dispose();
    };
  }, []);

  useEffect(() => {
    if (fabricCanvas && fabricCanvas.freeDrawingBrush) {
      fabricCanvas.freeDrawingBrush.color = brushColor;
      fabricCanvas.freeDrawingBrush.width = brushWidth;
    }
  }, [brushColor, brushWidth, fabricCanvas]);

  const handleClear = () => {
    if (!fabricCanvas) return;
    fabricCanvas.clear();
    fabricCanvas.backgroundColor = '#ffffff';
    fabricCanvas.renderAll();
    toast.success('Signature effacée');
  };

  const handleSave = () => {
    if (!fabricCanvas) return;
    
    const dataURL = fabricCanvas.toDataURL({
      format: 'png',
      quality: 1,
      multiplier: 1,
    });
    
    const link = document.createElement('a');
    link.download = 'signature.png';
    link.href = dataURL;
    link.click();
    
    toast.success('Signature sauvegardée');
  };

  const handleUndo = () => {
    if (!fabricCanvas) return;
    
    const objects = fabricCanvas.getObjects();
    if (objects.length > 0) {
      fabricCanvas.remove(objects[objects.length - 1]);
      fabricCanvas.renderAll();
      toast.success('Action annulée');
    }
  };

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle>Créer votre signature</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Contrôles */}
        <div className="flex flex-wrap gap-4 items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <label htmlFor="brush-width" className="text-sm font-medium">
                Épaisseur :
              </label>
              <div className="w-32">
                <Slider
                  id="brush-width"
                  min={1}
                  max={10}
                  step={1}
                  value={[brushWidth]}
                  onValueChange={(value) => setBrushWidth(value[0])}
                />
              </div>
              <span className="text-sm text-muted-foreground">{brushWidth}px</span>
            </div>
            
            <div className="flex items-center gap-2">
              <label htmlFor="brush-color" className="text-sm font-medium">
                Couleur :
              </label>
              <input
                id="brush-color"
                type="color"
                value={brushColor}
                onChange={(e) => setBrushColor(e.target.value)}
                className="w-8 h-8 rounded border border-gray-300 cursor-pointer"
              />
            </div>
          </div>

          <div className="flex gap-2">
            <Button onClick={handleUndo} variant="outline">
              Annuler
            </Button>
            <Button onClick={handleClear} variant="outline">
              Effacer
            </Button>
            <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700">
              Sauvegarder
            </Button>
          </div>
        </div>

        {/* Zone de signature */}
        <div className="border border-gray-200 rounded-lg shadow-sm overflow-hidden bg-white">
          <div className="p-4 bg-gray-50 border-b">
            <p className="text-sm text-gray-600">
              Utilisez votre souris pour dessiner votre signature dans la zone ci-dessous
            </p>
          </div>
          <div className="flex justify-center p-4">
            <canvas 
              ref={canvasRef} 
              className="border border-gray-300 rounded cursor-crosshair"
              style={{ maxWidth: '100%', height: 'auto' }}
            />
          </div>
        </div>

        {/* Instructions */}
        <div className="bg-blue-50 p-4 rounded-lg">
          <h3 className="font-medium text-blue-900 mb-2">Instructions :</h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• Utilisez votre souris pour dessiner votre signature</li>
            <li>• Ajustez l'épaisseur et la couleur selon vos préférences</li>
            <li>• Utilisez "Annuler" pour supprimer le dernier trait</li>
            <li>• Cliquez sur "Effacer" pour recommencer</li>
            <li>• Sauvegardez votre signature au format PNG</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
};
