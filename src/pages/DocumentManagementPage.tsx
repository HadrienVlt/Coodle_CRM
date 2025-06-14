
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function DocumentManagementPage() {
  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Gestion documentaire</h1>
      </div>
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Gérez vos documents</CardTitle>
          <CardDescription>
            Bientôt, vous pourrez téléverser, visualiser et organiser vos documents ici.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center h-64 border-2 border-dashed rounded-lg">
            <p className="text-muted-foreground">La fonctionnalité de gestion de documents est en cours de développement.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
