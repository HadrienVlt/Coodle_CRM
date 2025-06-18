
import { SignatureCanvas } from '@/components/signature/SignatureCanvas';

export default function SignaturePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Signature Numérique</h1>
        <p className="text-muted-foreground mt-2">
          Créez et sauvegardez votre signature numérique en dessinant avec votre souris.
        </p>
      </div>
      
      <SignatureCanvas />
    </div>
  );
}
