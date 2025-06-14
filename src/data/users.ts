
import { User } from "@/types";

export const users: User[] = [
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
