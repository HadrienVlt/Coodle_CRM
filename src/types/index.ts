
export type Contact = {
  id: string;
  name: string;
  avatar: string;
  email: string;
  company: string;
  status: 'active' | 'archived' | 'new';
};
