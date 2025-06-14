
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Contact } from "@/types";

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
  },
];

const statusStyles = {
  active: "bg-green-100 text-green-800 border-green-200",
  new: "bg-blue-100 text-blue-800 border-blue-200",
  archived: "bg-gray-100 text-gray-800 border-gray-200",
};

export function ContactsTable() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Company</TableHead>
          <TableHead>Phone</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {contacts.map((contact) => (
          <TableRow key={contact.id}>
            <TableCell>
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage src={contact.avatar} />
                  <AvatarFallback>
                    {contact.firstName.charAt(0)}
                    {contact.lastName.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-medium">
                    {contact.firstName} {contact.lastName}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {contact.email}
                  </div>
                </div>
              </div>
            </TableCell>
            <TableCell>{contact.company}</TableCell>
            <TableCell>{contact.phone}</TableCell>
            <TableCell>
              <Badge variant="outline" className={statusStyles[contact.status]}>
                {contact.status}
              </Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
