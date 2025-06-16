
import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { users as initialUsers } from "@/data/users";
import { UsersTable } from "@/components/UsersTable";
import { SyncUserContactDialog } from "@/components/sync/SyncUserContactDialog";
import { CreateUserDialog } from "@/components/users/CreateUserDialog";
import { User } from "@/types";

export default function UsersPage() {
  const [users, setUsers] = useState(initialUsers);
  const [genderFilter, setGenderFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const handleUserCreated = (newUser: User) => {
    setUsers(prev => [...prev, newUser]);
  };

  const filteredUsers = users.filter(user => {
    const matchesGender = genderFilter === "all" || user.gender === genderFilter;
    const matchesSearch = searchQuery === "" || 
      user.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.role.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesGender && matchesSearch;
  });

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">
          Gestion des utilisateurs
        </h1>
        <div className="flex items-center gap-2">
          <SyncUserContactDialog />
          <CreateUserDialog onUserCreated={handleUserCreated} />
        </div>
      </div>

      <div className="flex items-center gap-4 mt-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Rechercher un utilisateur..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-8"
          />
        </div>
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

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Utilisateurs ({filteredUsers.length})</CardTitle>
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
