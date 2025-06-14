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
import { Calendar, Clock, Currency, FileDown, FileUp } from "lucide-react";
import { currencies } from "@/lib/currencies";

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

      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Currency className="h-5 w-5" />
            Monnaie
          </CardTitle>
          <CardDescription>
            Sélectionnez la devise que vous souhaitez utiliser dans l'application.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            <div className="grid w-full max-w-sm items-center gap-1.5">
              <Select defaultValue="eur">
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionnez une devise" />
                </SelectTrigger>
                <SelectContent>
                  {currencies.map((currency) => (
                    <SelectItem key={currency.code} value={currency.code}>
                      {currency.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </form>
        </CardContent>
        <CardFooter className="flex justify-end border-t p-6">
          <Button>Enregistrer</Button>
        </CardFooter>
      </Card>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Format de l'heure
          </CardTitle>
          <CardDescription>
            Choisissez le format d'heure que vous souhaitez utiliser.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            <div className="grid w-full max-w-sm items-center gap-1.5">
              <Select defaultValue="24h">
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionnez un format" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="24h">Format 24 heures</SelectItem>
                  <SelectItem value="12h">Format 12 heures (AM/PM)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </form>
        </CardContent>
        <CardFooter className="flex justify-end border-t p-6">
          <Button>Enregistrer</Button>
        </CardFooter>
      </Card>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Format de la date
          </CardTitle>
          <CardDescription>
            Choisissez le format de date que vous souhaitez utiliser dans
            l'application.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            <div className="grid w-full max-w-sm items-center gap-1.5">
              <Select defaultValue="dd/mm/yyyy">
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionnez un format" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="dd/mm/yyyy">
                    JJ/MM/AAAA (ex: 14/06/2025)
                  </SelectItem>
                  <SelectItem value="mm/dd/yyyy">
                    MM/JJ/AAAA (ex: 06/14/2025)
                  </SelectItem>
                  <SelectItem value="yyyy-mm-dd">
                    AAAA-MM-JJ (ex: 2025-06-14)
                  </SelectItem>
                  <SelectItem value="d mmmm yyyy">14 juin 2025</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </form>
        </CardContent>
        <CardFooter className="flex justify-end border-t p-6">
          <Button>Enregistrer</Button>
        </CardFooter>
      </Card>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileUp className="h-5 w-5" />
            Import de données
          </CardTitle>
          <CardDescription>
            Sélectionner le format et la source souhaités.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            <div className="grid w-full max-w-sm items-center gap-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium">
                  Format
                </label>
                <Select defaultValue="csv">
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionnez un format" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="csv">Fichiers CSV</SelectItem>
                    <SelectItem value="excel">Fichiers Excel</SelectItem>
                    <SelectItem value="sheets">Google Sheets</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium">
                  Source
                </label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionnez une source" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="skyvia">Skyvia</SelectItem>
                    <SelectItem value="aws">AWS</SelectItem>
                    <SelectItem value="azure">Azure</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </form>
        </CardContent>
        <CardFooter className="flex justify-end border-t p-6">
          <Button>Enregistrer</Button>
        </CardFooter>
      </Card>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileDown className="h-5 w-5" />
            Export de données
          </CardTitle>
          <CardDescription>
            Sélectionner le format et la source souhaités.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            <div className="grid w-full max-w-sm items-center gap-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium">
                  Format
                </label>
                <Select defaultValue="csv">
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionnez un format" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="csv">Fichiers CSV</SelectItem>
                    <SelectItem value="excel">Fichiers Excel</SelectItem>
                    <SelectItem value="sheets">Google Sheets</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium">
                  Source
                </label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionnez une source" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="skyvia">Skyvia</SelectItem>
                    <SelectItem value="aws">AWS</SelectItem>
                    <SelectItem value="azure">Azure</SelectItem>
                  </SelectContent>
                </Select>
              </div>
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
