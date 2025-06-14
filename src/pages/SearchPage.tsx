
import { useSearchParams } from "react-router-dom";
import { contacts } from "@/data/contacts";
import { users } from "@/data/users";
import { ContactsTable } from "@/components/ContactsTable";
import { UsersTable } from "@/components/UsersTable";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useState } from "react";

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const [genderFilter, setGenderFilter] = useState("all");

  const contactSearchResults = contacts.filter((contact) => {
    if (!query) return false;
    const searchTerm = query.toLowerCase();
    return (
      contact.firstName.toLowerCase().includes(searchTerm) ||
      contact.lastName.toLowerCase().includes(searchTerm) ||
      contact.email.toLowerCase().includes(searchTerm) ||
      contact.company.toLowerCase().includes(searchTerm) ||
      contact.phone.toLowerCase().includes(searchTerm)
    );
  });

  const userSearchResults = users.filter((user) => {
    if (!query) return false;
    const searchTerm = query.toLowerCase();
    return (
      user.firstName.toLowerCase().includes(searchTerm) ||
      user.lastName.toLowerCase().includes(searchTerm) ||
      user.email.toLowerCase().includes(searchTerm) ||
      user.role.toLowerCase().includes(searchTerm) ||
      user.phone.toLowerCase().includes(searchTerm)
    );
  });
  
  const filteredContactResults = contactSearchResults.filter((contact) => {
    if (genderFilter === 'all') return true;
    return contact.gender === genderFilter;
  });

  const totalResults = filteredContactResults.length + userSearchResults.length;

  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight">
        Résultats de recherche pour "{query}"
      </h1>
      <p className="mt-2 text-muted-foreground">{totalResults} résultat(s) trouvé(s).</p>
      
      {filteredContactResults.length > 0 && (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Contacts</CardTitle>
            <CardDescription>
              {filteredContactResults.length} contact(s) trouvé(s).
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ContactsTable 
              contacts={filteredContactResults} 
              genderFilter={genderFilter} 
              onGenderFilterChange={setGenderFilter} 
            />
          </CardContent>
        </Card>
      )}

      {userSearchResults.length > 0 && (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Utilisateurs</CardTitle>
            <CardDescription>
              {userSearchResults.length} utilisateur(s) trouvé(s).
            </CardDescription>
          </CardHeader>
          <CardContent>
            <UsersTable users={userSearchResults} />
          </CardContent>
        </Card>
      )}

      {totalResults === 0 && (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Aucun résultat</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Aucun élément ne correspond à votre recherche.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
