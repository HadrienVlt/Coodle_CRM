
import { useSearchParams } from "react-router-dom";
import { contacts } from "@/data/contacts";
import { ContactsTable } from "@/components/ContactsTable";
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

  const searchResults = contacts.filter((contact) => {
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
  
  const filteredResults = searchResults.filter((contact) => {
    if (genderFilter === 'all') return true;
    return contact.gender === genderFilter;
  });

  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight">
        Résultats de recherche pour "{query}"
      </h1>
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Contacts trouvés</CardTitle>
          <CardDescription>
            {filteredResults.length} contact(s) trouvé(s).
          </CardDescription>
        </CardHeader>
        <CardContent>
          {filteredResults.length > 0 ? (
            <ContactsTable 
              contacts={filteredResults} 
              genderFilter={genderFilter} 
              onGenderFilterChange={setGenderFilter} 
            />
          ) : (
            <p>Aucun contact ne correspond à votre recherche.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
