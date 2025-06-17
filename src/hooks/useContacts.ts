
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Contact } from '@/types';
import { useToast } from '@/components/ui/use-toast';

export function useContacts() {
  return useQuery({
    queryKey: ['contacts'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('contacts')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      
      return data.map(contact => ({
        id: contact.id,
        firstName: contact.first_name,
        lastName: contact.last_name,
        phone: contact.phone || '',
        avatar: contact.avatar || `https://i.pravatar.cc/40?u=${contact.email}`,
        email: contact.email,
        company: contact.company || '',
        status: contact.status as 'active' | 'archived' | 'new',
        gender: contact.gender as 'Homme' | 'Femme'
      })) as Contact[];
    }
  });
}

export function useCreateContact() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (contactData: Omit<Contact, 'id'>) => {
      const { data, error } = await supabase
        .from('contacts')
        .insert({
          first_name: contactData.firstName,
          last_name: contactData.lastName,
          email: contactData.email,
          phone: contactData.phone,
          company: contactData.company,
          status: contactData.status,
          gender: contactData.gender,
          avatar: contactData.avatar
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contacts'] });
      toast({
        title: "Contact créé",
        description: "Le contact a été créé avec succès.",
      });
    },
    onError: (error) => {
      toast({
        title: "Erreur",
        description: "Impossible de créer le contact: " + error.message,
        variant: "destructive",
      });
    }
  });
}
