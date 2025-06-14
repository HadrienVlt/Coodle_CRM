
import { useSearchParams, Link } from "react-router-dom";
import { contacts } from "@/data/contacts";
import { users } from "@/data/users";
import { pages } from "@/data/pages";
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
import { ArrowRight } from "lucide-react";

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const [genderFilter, setGenderFilter] = useState("all");

  const searchTerm = query.toLowerCase();

  const contactSearchResults = contacts.filter((contact) => {
    if (!query) return false;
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
    return (
      user.firstName.toLowerCase().includes(searchTerm) ||
      user.lastName.toLowerCase().includes(searchTerm) ||
      user.email.toLowerCase().includes(searchTerm) ||
      user.role.toLowerCase().includes(searchTerm) ||
      user.phone.toLowerCase().includes(searchTerm)
    );
  });

  const pageSearchResults = pages.filter((page) => {
    if (!query) return false;
    return (
      page.name.toLowerCase().includes(searchTerm) ||
      page.keywords.some((k) => k.includes(searchTerm))
    );
  });
  
  const filteredContactResults = contactSearchResults.filter((contact) => {
    if (genderFilter === 'all') return true;
    return contact.gender === genderFilter;
  });

  const totalResults = filteredContactResults.length + userSearchResults.length + pageSearchResults.length;

  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight">
        Résultats de recherche pour "{query}"
      </h1>
      <p className="mt-2 text-muted-foreground">{totalResults} résultat(s) trouvé(s).</p>
      
      {pageSearchResults.length > 0 && (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Pages & Modules</CardTitle>
            <CardDescription>
              {pageSearchResults.length} page(s) correspondante(s).
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {pageSearchResults.map((page) => (
                <Link
                  to={page.path}
                  key={page.path}
                  className="flex items-center justify-between p-3 -m-3 rounded-lg hover:bg-muted transition-colors"
                >
                  <div>
                    <p className="font-medium">{page.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {page.description}
                    </p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-muted-foreground" />
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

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
