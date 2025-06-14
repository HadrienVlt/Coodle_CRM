
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function SettingsPage() {
  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Paramètres</h1>
      </div>
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Gérez vos paramètres</CardTitle>
          <CardDescription>
            Bientôt, vous pourrez gérer les paramètres de votre application ici.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center h-64 border-2 border-dashed rounded-lg">
            <p className="text-muted-foreground">La page des paramètres est en cours de développement.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
