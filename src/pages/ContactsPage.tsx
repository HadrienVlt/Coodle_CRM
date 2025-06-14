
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

export default function ContactsPage() {
  return (
    <div>
       <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Contacts</h1>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" /> Add Contact
        </Button>
      </div>
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>All Contacts</CardTitle>
          <CardDescription>Manage your contacts here.</CardDescription>
        </CardHeader>
        <CardContent>
          <ContactsTable />
        </CardContent>
      </Card>
    </div>
  );
}
