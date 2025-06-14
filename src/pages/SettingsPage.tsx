
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function SettingsPage() {
  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Paramètres</h1>
      </div>
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Langue</CardTitle>
          <CardDescription>
            Sélectionnez la langue que vous souhaitez utiliser dans l'application.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            <div className="grid w-full max-w-sm items-center gap-1.5">
              <Select defaultValue="fr">
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionnez une langue" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="fr">Français</SelectItem>
                  <SelectItem value="en">English (Anglais)</SelectItem>
                  <SelectItem value="es">Español (Espagnol)</SelectItem>
                  <SelectItem value="de">Deutsch (Allemand)</SelectItem>
                  <SelectItem value="it">Italiano (Italien)</SelectItem>
                  <SelectItem value="pt">Português (Portugais)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </form>
        </CardContent>
        <CardFooter className="flex justify-end border-t p-6">
          <Button>Enregistrer</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
