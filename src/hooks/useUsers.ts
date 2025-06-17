
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { User } from '@/types';
import { useToast } from '@/components/ui/use-toast';

export function useUsers() {
  return useQuery({
    queryKey: ['users'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      
      return data.map(user => ({
        id: user.id,
        firstName: user.first_name,
        lastName: user.last_name,
        avatar: user.avatar || `https://i.pravatar.cc/40?u=${user.email}`,
        email: user.email,
        phone: user.phone || '',
        role: user.role || '',
        gender: user.gender as 'Homme' | 'Femme'
      })) as User[];
    }
  });
}

export function useCreateUser() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (userData: Omit<User, 'id'>) => {
      const { data, error } = await supabase
        .from('users')
        .insert({
          first_name: userData.firstName,
          last_name: userData.lastName,
          email: userData.email,
          phone: userData.phone,
          role: userData.role,
          gender: userData.gender,
          avatar: userData.avatar
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      toast({
        title: "Utilisateur créé",
        description: "L'utilisateur a été créé avec succès.",
      });
    },
    onError: (error) => {
      toast({
        title: "Erreur",
        description: "Impossible de créer l'utilisateur: " + error.message,
        variant: "destructive",
      });
    }
  });
}
