
import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User } from "@/types";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const users: User[] = [
  {
    id: "1",
    firstName: "Jean",
    lastName: "Dupont",
    avatar: "https://i.pravatar.cc/40?u=a",
    email: "jean.dupont@example.com",
    phone: "01 23 45 67 89",
    role: "Admin",
    gender: "Homme",
  },
  {
    id: "2",
    firstName: "Marie",
    lastName: "Curie",
    avatar: "https://i.pravatar.cc/40?u=b",
    email: "marie.curie@example.com",
    phone: "09 87 65 43 21",
    role: "Développeur",
    gender: "Femme",
  },
  {
    id: "3",
    firstName: "Pierre",
    lastName: "Martin",
    avatar: "https://i.pravatar.cc/40?u=c",
    email: "pierre.martin@example.com",
    phone: "06 12 34 56 78",
    role: "Designer",
    gender: "Homme",
  },
  {
    id: "4",
    firstName: "Sophie",
    lastName: "Lefebvre",
    avatar: "https://i.pravatar.cc/40?u=d",
    email: "sophie.lefebvre@example.com",
    phone: "07 12 34 56 78",
    role: "Chef de projet",
    gender: "Femme",
  },
];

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
          <CardTitle>Utilisateurs</CardTitle>
          <CardDescription>
            Consultez et gérez les utilisateurs de votre organisation.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Utilisateur</TableHead>
                <TableHead>Téléphone</TableHead>
                <TableHead>Poste</TableHead>
                <TableHead>Genre</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={user.avatar} />
                        <AvatarFallback>
                          {user.firstName.charAt(0)}
                          {user.lastName.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">
                          {user.firstName} {user.lastName}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {user.email}
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{user.phone}</TableCell>
                  <TableCell>{user.role}</TableCell>
                  <TableCell>{user.gender}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
