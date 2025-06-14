
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function UsersPage() {
  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Gestion des utilisateurs</h1>
      </div>
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Gérez les utilisateurs</CardTitle>
          <CardDescription>
            Bientôt, vous pourrez gérer les utilisateurs et leurs permissions ici.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center h-64 border-2 border-dashed rounded-lg">
            <p className="text-muted-foreground">La fonctionnalité de gestion des utilisateurs est en cours de développement.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
