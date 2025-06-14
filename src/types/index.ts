
export type Page = {
  name: string;
  path: string;
  keywords: string[];
  description: string;
};

export type Contact = {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  avatar: string;
  email: string;
  company: string;
  status: 'active' | 'archived' | 'new';
  gender: 'Homme' | 'Femme';
};

export type User = {
  id: string;
  firstName: string;
  lastName: string;
  avatar: string;
  email: string;
  phone: string;
  role: string;
  gender: 'Homme' | 'Femme';
};
