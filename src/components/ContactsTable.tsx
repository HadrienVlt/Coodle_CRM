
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Filter } from "lucide-react";

const statusStyles = {
  active: "bg-green-100 text-green-800 border-green-200",
  new: "bg-blue-100 text-blue-800 border-blue-200",
  archived: "bg-gray-100 text-gray-800 border-gray-200",
};

interface ContactsTableProps {
  contacts: Contact[];
  genderFilter: string;
  onGenderFilterChange: (value: string) => void;
}

export function ContactsTable({
  contacts,
  genderFilter,
  onGenderFilterChange,
}: ContactsTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Company</TableHead>
          <TableHead>Phone</TableHead>
          <TableHead>
            <div className="flex items-center gap-1">
              Genre
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6 data-[state=open]:bg-accent"
                  >
                    <Filter className="h-4 w-4" />
                    <span className="sr-only">Filtrer</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                  <DropdownMenuRadioGroup
                    value={genderFilter}
                    onValueChange={onGenderFilterChange}
                  >
                    <DropdownMenuRadioItem value="all">
                      Tous les genres
                    </DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="Homme">
                      Homme
                    </DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="Femme">
                      Femme
                    </DropdownMenuRadioItem>
                  </DropdownMenuRadioGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </TableHead>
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
            <TableCell>{contact.gender}</TableCell>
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
