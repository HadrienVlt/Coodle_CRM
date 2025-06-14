
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function PayrollPage() {
  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Génération des feuilles de paie</h1>
      </div>
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Gérez les feuilles de paie</CardTitle>
          <CardDescription>
            Bientôt, vous pourrez générer et consulter les feuilles de paie ici.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center h-64 border-2 border-dashed rounded-lg">
            <p className="text-muted-foreground">La fonctionnalité de génération de feuilles de paie est en cours de développement.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
