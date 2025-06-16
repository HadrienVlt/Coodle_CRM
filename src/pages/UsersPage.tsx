
import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { users } from "@/data/users";
import { UsersTable } from "@/components/UsersTable";
import { SyncUserContactDialog } from "@/components/sync/SyncUserContactDialog";

export default function UsersPage() {
  const [genderFilter, setGenderFilter] = useState("all");

  const filteredUsers = users.filter(user => {
    if (genderFilter === "all") return true;
    return user.gender === genderFilter;
  });

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">
          Gestion des utilisateurs
        </h1>
        <div className="flex items-center gap-2">
          <SyncUserContactDialog />
          <Select value={genderFilter} onValueChange={setGenderFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filtrer par genre" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous les genres</SelectItem>
              <SelectItem value="Homme">Homme</SelectItem>
              <SelectItem value="Femme">Femme</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Utilisateurs</CardTitle>
          <CardDescription>
            Consultez et gérez les utilisateurs de votre organisation.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <UsersTable users={filteredUsers} />
        </CardContent>
      </Card>
    </div>
  );
}
