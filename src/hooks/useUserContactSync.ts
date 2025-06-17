
import { useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/components/ui/use-toast';
import { useQueryClient } from '@tanstack/react-query';

interface SyncResult {
  success: boolean;
  matched: number;
  created: number;
  updated: number;
  errors: string[];
}

export function useUserContactSync() {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const syncUsersToContacts = useCallback(async (): Promise<SyncResult> => {
    setIsLoading(true);
    const result: SyncResult = {
      success: false,
      matched: 0,
      created: 0,
      updated: 0,
      errors: []
    };

    try {
      // Récupérer tous les utilisateurs
      const { data: users, error: usersError } = await supabase
        .from('users')
        .select('*');

      if (usersError) throw usersError;

      // Récupérer tous les contacts existants
      const { data: existingContacts, error: contactsError } = await supabase
        .from('contacts')
        .select('*');

      if (contactsError) throw contactsError;

      for (const user of users) {
        const existingContact = existingContacts?.find(
          contact => contact.email.toLowerCase() === user.email.toLowerCase()
        );

        if (existingContact) {
          // Mettre à jour le contact existant
          const { error } = await supabase
            .from('contacts')
            .update({
              first_name: user.first_name,
              last_name: user.last_name,
              phone: user.phone,
              gender: user.gender,
              company: existingContact.company || user.role,
            })
            .eq('id', existingContact.id);

          if (error) {
            result.errors.push(`Erreur mise à jour contact ${user.email}: ${error.message}`);
          } else {
            result.updated++;
          }
        } else {
          // Créer un nouveau contact
          const { error } = await supabase
            .from('contacts')
            .insert({
              first_name: user.first_name,
              last_name: user.last_name,
              phone: user.phone,
              avatar: user.avatar,
              email: user.email,
              company: user.role,
              status: 'active',
              gender: user.gender
            });

          if (error) {
            result.errors.push(`Erreur création contact ${user.email}: ${error.message}`);
          } else {
            result.created++;
          }
        }
        result.matched++;
      }

      queryClient.invalidateQueries({ queryKey: ['contacts'] });
      result.success = result.errors.length === 0;
      return result;
    } catch (error) {
      result.errors.push(error instanceof Error ? error.message : 'Erreur inconnue');
      return result;
    } finally {
      setIsLoading(false);
    }
  }, [queryClient]);

  const syncContactsToUsers = useCallback(async (): Promise<SyncResult> => {
    setIsLoading(true);
    const result: SyncResult = {
      success: false,
      matched: 0,
      created: 0,
      updated: 0,
      errors: []
    };

    try {
      // Récupérer tous les contacts
      const { data: contacts, error: contactsError } = await supabase
        .from('contacts')
        .select('*');

      if (contactsError) throw contactsError;

      // Récupérer tous les utilisateurs existants
      const { data: existingUsers, error: usersError } = await supabase
        .from('users')
        .select('*');

      if (usersError) throw usersError;

      for (const contact of contacts) {
        const existingUser = existingUsers?.find(
          user => user.email.toLowerCase() === contact.email.toLowerCase()
        );

        if (existingUser) {
          // Mettre à jour l'utilisateur existant
          const { error } = await supabase
            .from('users')
            .update({
              first_name: contact.first_name,
              last_name: contact.last_name,
              phone: contact.phone,
              gender: contact.gender,
            })
            .eq('id', existingUser.id);

          if (error) {
            result.errors.push(`Erreur mise à jour utilisateur ${contact.email}: ${error.message}`);
          } else {
            result.updated++;
          }
        } else {
          // Créer un nouvel utilisateur
          const { error } = await supabase
            .from('users')
            .insert({
              first_name: contact.first_name,
              last_name: contact.last_name,
              avatar: contact.avatar,
              email: contact.email,
              phone: contact.phone,
              role: contact.company || 'Contact',
              gender: contact.gender
            });

          if (error) {
            result.errors.push(`Erreur création utilisateur ${contact.email}: ${error.message}`);
          } else {
            result.created++;
          }
        }
        result.matched++;
      }

      queryClient.invalidateQueries({ queryKey: ['users'] });
      result.success = result.errors.length === 0;
      return result;
    } catch (error) {
      result.errors.push(error instanceof Error ? error.message : 'Erreur inconnue');
      return result;
    } finally {
      setIsLoading(false);
    }
  }, [queryClient]);

  const showSyncResult = useCallback((result: SyncResult, direction: 'users-to-contacts' | 'contacts-to-users') => {
    const directionText = direction === 'users-to-contacts' 
      ? 'utilisateurs vers contacts' 
      : 'contacts vers utilisateurs';

    if (result.success) {
      toast({
        title: "Synchronisation réussie",
        description: `${directionText}: ${result.matched} éléments traités, ${result.created} créés, ${result.updated} mis à jour`,
      });
    } else {
      toast({
        title: "Erreur de synchronisation",
        description: `Échec de la synchronisation ${directionText}: ${result.errors.join(', ')}`,
        variant: "destructive",
      });
    }
  }, [toast]);

  return {
    isLoading,
    syncUsersToContacts,
    syncContactsToUsers,
    showSyncResult
  };
}
