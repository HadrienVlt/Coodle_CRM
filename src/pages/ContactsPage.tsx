
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ContactsTable } from "@/components/ContactsTable";
import { SyncUserContactDialog } from "@/components/sync/SyncUserContactDialog";
import { PlusCircle } from "lucide-react";
import { contacts } from "@/data/contacts";

export default function ContactsPage() {
  const [genderFilter, setGenderFilter] = useState("all");

  const filteredContacts = contacts.filter((contact) => {
    if (genderFilter === "all") return true;
    return contact.gender === genderFilter;
  });

  return (
    <div>
       <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Contacts</h1>
        <div className="flex items-center gap-2">
          <SyncUserContactDialog />
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" /> Add Contact
          </Button>
        </div>
      </div>
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>All Contacts</CardTitle>
          <CardDescription>Manage your contacts here.</CardDescription>
        </CardHeader>
        <CardContent>
          <ContactsTable
            contacts={filteredContacts}
            genderFilter={genderFilter}
            onGenderFilterChange={setGenderFilter}
          />
        </CardContent>
      </Card>
    </div>
  );
}
