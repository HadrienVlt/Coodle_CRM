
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
import { PlusCircle } from "lucide-react";
import { Contact } from "@/types";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const contacts: Contact[] = [
  {
    id: "1",
    firstName: "Alice",
    lastName: "Johnson",
    phone: "202-555-0181",
    avatar: "https://i.pravatar.cc/40?u=a",
    email: "alice.j@example.com",
    company: "Innovate Inc.",
    status: "active",
    gender: "Femme",
  },
  {
    id: "2",
    firstName: "Bob",
    lastName: "Williams",
    phone: "202-555-0192",
    avatar: "https://i.pravatar.cc/40?u=b",
    email: "bob.w@example.com",
    company: "Tech Solutions",
    status: "new",
    gender: "Homme",
  },
  {
    id: "3",
    firstName: "Charlie",
    lastName: "Brown",
    phone: "202-555-0147",
    avatar: "https://i.pravatar.cc/40?u=c",
    email: "charlie.b@example.com",
    company: "Creative Minds",
    status: "active",
    gender: "Homme",
  },
  {
    id: "4",
    firstName: "Diana",
    lastName: "Miller",
    phone: "202-555-0168",
    avatar: "https://i.pravatar.cc/40?u=d",
    email: "diana.m@example.com",
    company: "Data Systems",
    status: "archived",
    gender: "Femme",
  },
  {
    id: "5",
    firstName: "Ethan",
    lastName: "Davis",
    phone: "202-555-0121",
    avatar: "https://i.pravatar.cc/40?u=e",
    email: "ethan.d@example.com",
    company: "Future Forward",
    status: "active",
    gender: "Homme",
  },
];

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
          <ContactsTable contacts={filteredContacts} />
        </CardContent>
      </Card>
    </div>
  );
}
